'use strict'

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
  t.is(result.mcc, '612')
  t.is(result.mnc, '03')
  resolver.close()
})

test('query resolves with no mcc and mnc when there is no answer', async t => {
  const resolver = await answeringResolver([])
  t.deepEqual(await resolver.query(''), {})
  resolver.close()
})

test('query rejects when there are several answers', async t => {
  const resolver = await answeringResolver([naptrAnswer, naptrAnswer])
  await t.throwsAsync(resolver.query('22507008181'), { message: /^Multiple answers received from pathfinder/ })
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
  t.assert(socket.destroy.calledOnce)
  t.is(resolver.socket, null)
  t.is(resolver.keepAliveTimer, null)
  t.is(resolver.pendingCb, null)

  t.notThrows(() => resolver.close())
  t.assert(socket.destroy.calledOnce)
})

test('a closed resolver does not reconnect', async t => {
  const socket = createSocket()
  const connect = connectWith(socket)
  const resolver = new TlsResolver(conf)
  await resolver.connect(connect)
  resolver.close()

  resolver._attemptReconnect()
  t.assert(connect.calledOnce)
})

test('a failed reconnect is treated as fatal', async t => {
  const resolver = new TlsResolver(conf)
  const err = new Error('ECONNREFUSED')
  const failedConnect = sinon.stub(resolver, 'connect').rejects(err)
  const fail = sinon.stub(resolver, '_failReconnect')

  resolver._attemptReconnect()
  await new Promise(resolve => setImmediate(resolve))

  t.assert(failedConnect.calledOnce)
  t.assert(fail.calledOnceWithExactly(err))
})

test('a fatal reconnect failure is rethrown', t => {
  const err = new Error('ECONNREFUSED')
  t.is(t.throws(() => new TlsResolver(conf)._failReconnect(err)), err)
})
