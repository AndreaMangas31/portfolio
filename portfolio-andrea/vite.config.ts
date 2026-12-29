import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { site } from './src/config/site'

const escapeHtml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// index.html can't import site, so fill %SITE_NAME% / %SITE_ROLE% here
const siteHtml = (): Plugin => ({
  name: 'site-html',
  transformIndexHtml: (html) =>
    html.replaceAll('%SITE_NAME%', escapeHtml(site.name)).replaceAll('%SITE_ROLE%', escapeHtml(site.role)),
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), siteHtml()],
})
