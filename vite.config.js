import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Runs the /api/apply serverless function during `npm run dev`, so the Careers
// form works locally. On Vercel the same file in /api runs as a real function.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      for (const k of ['RESEND_API_KEY', 'CAREERS_TO_EMAIL', 'RESEND_FROM']) {
        if (env[k] && !process.env[k]) process.env[k] = env[k]
      }
      server.middlewares.use('/api/apply', async (req, res) => {
        let raw = ''
        for await (const chunk of req) raw += chunk
        try { req.body = raw ? JSON.parse(raw) : {} } catch { req.body = null }
        const { default: handler } = await server.ssrLoadModule('/api/apply.js')
        await handler(req, res)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), localApi()],
  css: {
    modules: {
      // write classes in kebab-case in CSS, use them as camelCase in JSX (styles.btnPrimary)
      localsConvention: 'camelCaseOnly',
    },
  },
})
