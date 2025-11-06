const WebSocket = require('ws')

;(async () => {
  const roosevelt = require('roosevelt')({
    onServerStart: async app => {
      const appEnv = app.get('env')
      const appName = app.get('appName')
      const logger = app.get('logger')
      const params = app.get('params')

      try {
        const wss = new WebSocket.Server({ server: app.get('httpsServer') })
        logger.info('🔌', `${appName} WebSocket server listening on port ${params.https.port} (${appEnv} mode) ➡️ wss://localhost:${params.https.port}`.bold)

        wss.on('connection', (ws) => {
          logger.info('🔌', 'New client connected'.bold)

          ws.on('message', (message) => {
            logger.log(`Received message: ${message}`.bold)
            ws.send('Server ')
            ws.send('received: ')
            ws.send(message.toString())
          })

          ws.on('close', () => {
            logger.log('Client disconnected'.bold)
          })
        })
      } catch (e) {
        // fail silently
      }
    }
  })

  await roosevelt.startServer()
})()
