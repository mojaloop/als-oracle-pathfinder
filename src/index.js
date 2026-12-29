'use strict'

const util = require('util')
const Logger = require('@mojaloop/central-services-logger')
const { Util } = require('@mojaloop/central-services-shared')
const Pathfinder = require('@lib/pathfinder')
const Config = require('./config')
const Db = require('./db')
const Server = require('./server')

// How long server.stop() waits for in-flight requests before closing their connections
const SERVER_STOP_TIMEOUT_MS = 5000

// Wrap logger methods for pathfinder lib
const pfLogger = {
  debug: (...args) => Logger.debug(util.format(...args)),
  info: (...args) => Logger.info(util.format(...args)),
  warn: (...args) => Logger.warn(util.format(...args)),
  error: (...args) => Logger.error(util.format(...args))
}

// What start() has opened, so that stop() can close it
let resources = {}

/**
 * Starts the oracle: loads the config, connects to Pathfinder, starts the API server and runs the
 * initial health check. Throws if any of these fail, so that Util.startingProcess stops whatever
 * was opened and exits with a non-zero code.
 */
const start = async () => {
  pfLogger.info('Configuration:\n', Config.defaultConf)
  const config = await Config.init()

  // Set log level to info
  Logger.transports.forEach(t => { t.level = config.logLevel })

  resources.centralLedgerDb = new Db.CentralLedgerDatabase(config.db)
  // The resolver logs socket errors, reconnects and responses it cannot handle through the service logger
  resources.pathfinder = new Pathfinder(config.pathfinder, { logger: pfLogger })

  const server = await Server.createServer({
    config,
    centralLedgerDb: resources.centralLedgerDb,
    pathfinder: resources.pathfinder
  })
  resources.server = server

  // Perform initial healthcheck
  const unhealthy = await server.app.healthCheck()
  if (unhealthy) {
    throw new Error(unhealthy.message)
  }

  server.log('info', `Server running on ${server.info.host}:${server.info.port}`)
  return server
}

/**
 * Stops what start() opened: the API server (letting in-flight requests finish), then the
 * Pathfinder connection, then the database pool. Every step runs even if an earlier one fails;
 * the failures are thrown together at the end. Safe to call more than once and after a partial
 * start.
 */
const stop = async () => {
  const { server, pathfinder, centralLedgerDb } = resources
  resources = {}
  const steps = [
    server && (async () => {
      await server.stop({ timeout: SERVER_STOP_TIMEOUT_MS })
      Logger.info('Server stopped')
    }),
    pathfinder && (() => pathfinder.close()),
    centralLedgerDb && (() => centralLedgerDb.disconnect())
  ]
  const failures = []
  for (const step of steps.filter(Boolean)) {
    try {
      await step()
    } catch (err) {
      failures.push(err)
    }
  }
  if (failures.length) throw new AggregateError(failures, 'stop failed')
}

module.exports = {
  start,
  stop
}

if (require.main === module) {
  Util.startingProcess(start, stop)
}
