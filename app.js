const WebSocket = require('ws')

;(async () => {
  const roosevelt = require('roosevelt')({
    onServerStart: async app => {
      const logger = app.get('logger')
      const expressSession = app.get('expressSession')

      try {
        const wss = new WebSocket.Server({ server: app.get('httpsServer') })
        logger.info('🔌', `${app.get('appName')} WebSocket server listening on port ${app.get('params').https.port} (${app.get('env')} mode) ➡️ wss://localhost:${app.get('params').https.port}`.bold)

        wss.on('connection', (ws, req) => {
          expressSession(req, {}, () => {
            logger.info('🔌', 'New client connected'.bold)

            if (!req?.session?.wssMessages) req.session.wssMessages = []

            ws.on('message', (message) => {
              logger.log(`Received message: ${message}`.bold)

              req.session.wssMessages.push(message.toString())
              req.session.save()

              ws.send('Server ')
              ws.send('received: ')
              req.session.wssMessages.forEach((msg) => { ws.send(msg + ' ') })
            })

            ws.on('close', () => {
              logger.log('Client disconnected'.bold)
            })
          })
        })
      } catch (e) {
        // fail silently
      }
    }
  })

  await roosevelt.startServer()
})()
