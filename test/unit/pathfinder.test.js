'use strict'

const assert = require('node:assert/strict')
const test = require('ava').default
const sinon = require('sinon')
const { EventEmitter } = require('events')
const TlsResolver = require('@lib/pathfinder')
const dnsPacket = require('dns-packet')

const conf = {
  tls: {},
  maxQueriesPerSecond: 1,
  queryTimeoutMs: 10000,
  pathfinderTimeoutMs: 5000,
  keepAliveIntervalMs: 45000
}

const createSocket = () => {
  const socket = new EventEmitter()
  socket.destroy = sinon.fake()
  socket.write = sinon.fake()
  socket.getPeerCertificate = () => 'Mock peer certificate'
  return socket
}

const connectWith = (socket) => sinon.fake((opts, cb) => {
  setImmediate(cb)
  return socket
})

// NAPTR answer as Pathfinder returns it for a known number
const naptrAnswer = dnsPacket.streamDecode(Buffer.from('00c760b784000001000100020001013101380131013801300130013701300135013201320865313634656e756d036e65740000230001c00c00230001000003840048000a003201750c4532552b7073746e3a74656c33215e282e2a29242174656c3a5c313b73706e3d32333538303b6d63633d3631323b6d6e633d30333b715f737461743d3130392100c0180002000100000384000e036e7332036e6574046770727300c0180002000100000384000e036e7331036e65740467707273000000291400000000000000', 'hex')).answers[0]

// Connects a resolver to a socket that answers each query with the given answers
const answeringResolver = async (answers) => {
  const socket = createSocket()
  socket.write = buf => {
    const { id } = dnsPacket.streamDecode(buf)
    setImmediate(() => socket.emit('data', dnsPacket.streamEncode({ type: 'response', id, answers })))
  }
  const resolver = new TlsResolver(conf)
  await resolver.connect(connectWith(socket))
  return resolver
}

test('query resolves with the mcc and mnc of a NAPTR answer', async t => {
  const resolver = await answeringResolver([naptrAnswer])
  const result = await resolver.query('22507008181')
  assert.equal(result.mcc, '612')
  assert.equal(result.mnc, '03')
  t.deepEqual(resolver.messagesInFlight, {})
  resolver.close()
})

test('query resolves with no mcc and mnc when there is no answer', async t => {
  const resolver = await answeringResolver([])
  assert.deepEqual(await resolver.query(''), {})
  t.deepEqual(resolver.messagesInFlight, {})
  resolver.close()
})

test('query rejects when there are several answers', async t => {
  const resolver = await answeringResolver([naptrAnswer, naptrAnswer])
  const err = await t.throwsAsync(resolver.query('22507008181'))
  assert.match(err.message, /^Multiple answers received from pathfinder/)
  resolver.close()
})

test('close rejects pending queries, stops timers and closes the socket', async t => {
  const socket = createSocket()
  const resolver = new TlsResolver(conf)
  await resolver.connect(connectWith(socket))
  resolver.keepAlive()
  // the first query is sent, the second waits in the queue
  const sent = resolver.query('22507008181')
  const queued = resolver.query('22504004762')
  await new Promise(resolve => setImmediate(resolve))

  resolver.close()

  await t.throwsAsync(sent, { message: 'Pathfinder resolver closed' })
  await t.throwsAsync(queued, { message: 'Pathfinder resolver closed' })
  sinon.assert.calledOnce(socket.destroy)
  t.is(resolver.socket, null)
  t.is(resolver.keepAliveTimer, null)
  t.is(resolver.pendingCb, null)

  t.notThrows(() => resolver.close())
  sinon.assert.calledOnce(socket.destroy)
})

test('a closed resolver does not reconnect', async t => {
  const socket = createSocket()
  const connect = connectWith(socket)
  const resolver = new TlsResolver(conf)
  await resolver.connect(connect)
  resolver.close()

  resolver._attemptReconnect()
  sinon.assert.calledOnce(connect)
  t.is(resolver.socket, null)
})

test('a failed reconnect is treated as fatal', async t => {
  const resolver = new TlsResolver(conf)
  const err = new Error('ECONNREFUSED')
  const failedConnect = sinon.stub(resolver, 'connect').rejects(err)
  const fail = sinon.stub(resolver, '_failReconnect')

  t.notThrows(() => resolver._attemptReconnect())
  await new Promise(resolve => setImmediate(resolve))

  sinon.assert.calledOnce(failedConnect)
  sinon.assert.calledOnceWithExactly(fail, err)
})

test('a fatal reconnect failure is rethrown', t => {
  const err = new Error('ECONNREFUSED')
  assert.equal(t.throws(() => new TlsResolver(conf)._failReconnect(err)), err)
})

// Un-awaited paths: the socket 'data' listener and the queue timer must not throw, since a throw
// there reaches the process and stops the service.

const fakeLogger = () => ({ debug: sinon.fake(), info: sinon.fake(), warn: sinon.fake(), error: sinon.fake() })

// Connects a resolver to a socket that records each query id instead of answering it
const silentResolver = async ({ logger = fakeLogger() } = {}) => {
  const socket = createSocket()
  const ids = []
  socket.write = buf => ids.push(dnsPacket.streamDecode(buf).id)
  const resolver = new TlsResolver({ ...conf, maxQueriesPerSecond: 1000 }, { logger })
  await resolver.connect(connectWith(socket))
  return { resolver, socket, ids, logger }
}

const sent = () => new Promise(resolve => setTimeout(resolve, 5))
const response = id => dnsPacket.streamEncode({ type: 'response', id, answers: [naptrAnswer] })

test('connect does not log the TLS key or certificates', async t => {
  const logger = fakeLogger()
  const resolver = new TlsResolver({ ...conf, tls: { host: 'pf', port: 7007, rejectUnauthorized: true, key: 'KEY', cert: 'CERT', ca: ['CA'] } }, { logger })
  await resolver.connect(connectWith(createSocket()))
  sinon.assert.calledWith(logger.info, 'Using TLS socket options:', { host: 'pf', port: 7007, rejectUnauthorized: true })
  const logged = JSON.stringify(Object.values(logger).map(log => log.args))
  t.notRegex(logged, /"(KEY|CERT|CA)"/)
  resolver.close()
})

test('a response split anywhere across chunks resolves its query', async t => {
  const { resolver, socket, ids } = await silentResolver()
  const queries = ['22507008181', '22504004762', '447455888660'].map(n => resolver.query(n))
  await sent()
  // the first chunk ends 2 bytes short, then 1 byte short, then just after the length prefix
  const splits = [b => b.byteLength - 2, b => b.byteLength - 1, () => 1]
  ids.forEach((id, i) => {
    const buf = response(id)
    const at = splits[i](buf)
    t.notThrows(() => socket.emit('data', buf.subarray(0, at)))
    t.notThrows(() => socket.emit('data', buf.subarray(at)))
  })
  for (const result of await Promise.all(queries)) {
    assert.equal(result.mcc, '612')
  }
  resolver.close()
})

test('several responses in one chunk resolve every query', async t => {
  const { resolver, socket, ids } = await silentResolver()
  const queries = [resolver.query('22507008181'), resolver.query('22504004762')]
  await sent()
  t.notThrows(() => socket.emit('data', Buffer.concat(ids.map(response))))
  const results = await Promise.all(queries)
  assert.deepEqual(results.map(result => result.mcc), ['612', '612'])
  resolver.close()
})

test('a response that cannot be decoded is logged and dropped, later responses still resolve', async t => {
  const { resolver, socket, ids, logger } = await silentResolver()
  const query = resolver.query('22507008181')
  await sent()
  // a length-prefixed frame whose DNS message is truncated
  const malformed = Buffer.from('000500010203ff', 'hex')

  t.notThrows(() => socket.emit('data', malformed))
  sinon.assert.calledOnce(logger.error)
  t.regex(logger.error.firstCall.args[0], /^Failed to handle a Pathfinder response/)
  t.true(logger.error.firstCall.args[1] instanceof Error)

  socket.emit('data', response(ids[0]))
  assert.equal((await query).mcc, '612')
  resolver.close()
})

test('a partial response does not carry over to the next connection', async t => {
  const { resolver, socket, ids } = await silentResolver()
  socket.emit('data', response(1).subarray(0, 10))
  resolver.destroy()
  t.is(resolver.data.response, null)
  resolver.socket = socket
  const query = resolver.query('22507008181')
  await sent()
  socket.emit('data', response(ids[0]))
  assert.equal((await query).mcc, '612')
  resolver.close()
})

test('a query that cannot be sent is rejected and logged, the queue carries on', async t => {
  const { resolver, ids, logger } = await silentResolver()
  const err = new Error('no message id')
  sinon.stub(resolver, '_genMessageId').onFirstCall().throws(err).callThrough()

  const failed = resolver.query('22507008181')
  const next = resolver.query('22504004762')
  await t.throwsAsync(failed, { is: err })
  await sent()

  sinon.assert.calledOnceWithExactly(logger.error, 'Failed to send a Pathfinder query.', err)
  t.deepEqual(Object.keys(resolver.messagesInFlight).map(Number), ids)
  t.is(ids.length, 1)
  resolver.close()
  await t.throwsAsync(next, { message: 'Pathfinder resolver closed' })
})

test('a failed send leaves no unhandled rejection or uncaught exception behind', async t => {
  const escaped = []
  const onEscape = e => escaped.push(e)
  process.on('unhandledRejection', onEscape)
  process.on('uncaughtException', onEscape)
  try {
    const { resolver, socket } = await silentResolver()
    sinon.stub(resolver, '_genMessageId').throws(new Error('no message id'))
    await t.throwsAsync(resolver.query('22507008181'))
    socket.emit('data', Buffer.from('000500010203ff', 'hex'))
    await sent()
    resolver.close()
  } finally {
    process.off('unhandledRejection', onEscape)
    process.off('uncaughtException', onEscape)
  }
  assert.deepEqual(escaped, [])
})
