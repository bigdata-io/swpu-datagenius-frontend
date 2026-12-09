import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('.', import.meta.url))
const port = Number.parseInt(process.env.PORT ?? '3000', 10) || 3000

const server = await createServer({
  root,
  configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)),
  server: {
    host: '0.0.0.0',
    port,
    allowedHosts: true,
  },
})

await server.listen()
server.printUrls()
