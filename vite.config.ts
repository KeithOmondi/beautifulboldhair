import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// On Vercel the page is a static file, so the link-preview placeholders (which the Node server fills in per branch) are replaced once at build time.
// When the Node server serves the site, the placeholders are left for it.
const staticPreviews = () => ({
  name: 'static-previews',
  transformIndexHtml(html: string) {
    if (!process.env.VERCEL) return html
    const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ''
    return html
      .replaceAll('__OG_TITLE__', 'Zelvani Hair Studio | Book online')
      .replaceAll('__OG_DESC__', 'Book your appointment online or shop wigs and hair. Instant confirmation.')
      .replaceAll('__OG_URL__', site)
      .replaceAll('__OG_IMAGE__', `${site}/brand-mark.svg`)
  },
})

// The demo build (VITE_DEMO=true) is served by its own demo server; see server/DEMO.md.
const demoBuild = () => ({
  name: 'demo-build',
  transformIndexHtml(html: string) {
    if (process.env.VITE_DEMO !== 'true') return html
    // vercel.json sends /api to the real salon's server, so a demo on Vercel would show and change real data.
    if (process.env.VERCEL) throw new Error('The demo must not be deployed on Vercel: vercel.json points at the real server. See DEMO.md in the server project.')
    return html
      .replaceAll('/brand-mark.svg', '/demo/mark.svg')
      .replace('</title>', '</title>\n    <meta name="robots" content="noindex, nofollow" />')
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticPreviews(), demoBuild(), babel({ presets: [reactCompilerPreset()] })],
  server: {
    // Same-origin API in development, so the session cookie behaves exactly like production.
    proxy: {
      '/api': { target: process.env.VITE_API_PROXY ?? 'http://localhost:8000', changeOrigin: false },
    },
  },
})
