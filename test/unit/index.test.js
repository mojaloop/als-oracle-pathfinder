'use strict'

const path = require('path')
// Every test stubs shared modules, so the tests in this file run one at a time
const test = require('ava').default.serial
const sinon = require('sinon')

const root = path.resolve(__dirname, '../..')
const Config = require(path.resolve(root, 'src/config'))
const Db = require(path.resolve(root, 'src/db'))
const Server = require(path.resolve(root, 'src/server'))
const { start, stop } = require(path.resolve(root, 'src/index'))

// Shut the logger up
const Logger = require('@mojaloop/central-services-logger')
Logger.transports.forEach(t => { t.silent = true })

const config = {
  logLevel: 'error',
  db: {},
  pathfinder: { maxQueriesPerSecond: 50, tls: {} }
}

const fakeServer = ({ unhealthy } = {}) => ({
  app: { healthCheck: sinon.fake.resolves(unhealthy) },
  info: { host: 'localhost', port: 3000 },
  log: sinon.fake(),
  stop: sinon.fake.resolves()
})

test.beforeEach(t => {
  const db = { disconnect: sinon.fake.resolves() }
  t.context = { db }
  sinon.stub(Config, 'init').resolves(config)
  sinon.stub(Db, 'CentralLedgerDatabase').returns(db)
})

test.afterEach.always(async () => {
  await stop()
  sinon.restore()
})

test('start creates the server and runs the health check, stop closes everything once', async t => {
  const server = fakeServer()
  sinon.stub(Server, 'createServer').resolves(server)

  t.is(await start(), server)
  sinon.assert.calledOnce(server.app.healthCheck)
  const { pathfinder } = Server.createServer.firstCall.args[0]
  const order = []
  server.stop = sinon.fake(async () => { order.push('server') })
  pathfinder.close = sinon.fake(() => { order.push('pathfinder') })
  t.context.db.disconnect = sinon.fake(async () => { order.push('db') })

  await stop()
  sinon.assert.calledOnceWithExactly(server.stop, { timeout: 5000 })
  t.deepEqual(order, ['server', 'pathfinder', 'db'])

  await stop()
  sinon.assert.calledOnce(server.stop)
  sinon.assert.calledOnce(t.context.db.disconnect)
})

test('start throws when the initial health check fails, stop still closes the server', async t => {
  const server = fakeServer({ unhealthy: { message: 'Database not connected' } })
  sinon.stub(Server, 'createServer').resolves(server)

  const err = await t.throwsAsync(start())
  t.is(err.message, 'Database not connected')

  await stop()
  sinon.assert.calledOnce(server.stop)
  sinon.assert.calledOnce(t.context.db.disconnect)
})

test('start throws when the server cannot be created, stop closes what was opened', async t => {
  sinon.stub(Server, 'createServer').rejects(new Error('ECONNREFUSED'))

  const err = await t.throwsAsync(start())
  t.is(err.message, 'ECONNREFUSED')

  await stop()
  sinon.assert.calledOnce(t.context.db.disconnect)
})

test('stop runs every step when some fail and throws the failures together', async t => {
  const server = fakeServer()
  sinon.stub(Server, 'createServer').resolves(server)
  await start()
  const { pathfinder } = Server.createServer.firstCall.args[0]
  const serverError = new Error('server stop failed')
  const pathfinderError = new Error('pathfinder close failed')
  server.stop = sinon.fake.rejects(serverError)
  pathfinder.close = sinon.fake.throws(pathfinderError)

  const err = await t.throwsAsync(stop(), { instanceOf: AggregateError, message: 'stop failed' })
  t.deepEqual(err.errors, [serverError, pathfinderError])
  sinon.assert.calledOnce(server.stop)
  sinon.assert.calledOnce(pathfinder.close)
  sinon.assert.calledOnce(t.context.db.disconnect)

  await t.notThrowsAsync(stop())
  sinon.assert.calledOnce(server.stop)
  sinon.assert.calledOnce(t.context.db.disconnect)
})

test('stop does nothing before start', async t => {
  await t.notThrowsAsync(stop())
  sinon.assert.notCalled(t.context.db.disconnect)
})

test('start gives the Pathfinder resolver the service logger', async t => {
  sinon.stub(Server, 'createServer').resolves(fakeServer())
  const error = sinon.stub(Logger, 'error')
  await start()
  const { pathfinder } = Server.createServer.firstCall.args[0]

  t.deepEqual(Object.keys(pathfinder.logger), ['debug', 'info', 'warn', 'error'])
  pathfinder.logger.error('Socket error %s.', 'ECONNRESET')
  sinon.assert.calledOnceWithExactly(error, 'Socket error ECONNRESET.')
})
