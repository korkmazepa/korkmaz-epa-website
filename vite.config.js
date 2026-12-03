import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ROUTE_SEO, SITE_URL } from './src/seoConfig.js'

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

function generateRouteHtmlPlugin() {
  return {
    name: 'generate-route-seo-html',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const baseHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(baseHtmlPath)) return

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8')

      for (const [routePath, config] of Object.entries(ROUTE_SEO)) {
        if (routePath === '/') continue

        const canonicalUrl = `${SITE_URL}${routePath}`
        const title = config.tr.title
        const description = escapeAttr(config.tr.description)
        const escapedTitle = escapeAttr(title)

        let html = baseHtml
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${canonicalUrl}" />`
          )
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(
            /<meta name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${description}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${escapedTitle}" />`
          )
          .replace(
            /<meta property="og:description"[\s\S]*?\/>/,
            `<meta property="og:description" content="${description}" />`
          )

        const outPath = path.join(distDir, config.file)
        fs.mkdirSync(path.dirname(outPath), { recursive: true })
        fs.writeFileSync(outPath, html, 'utf-8')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), generateRouteHtmlPlugin()],
  server: {
    allowedHosts: ['two-llamas-poke.loca.lt', '.loca.lt']
  }
})
