// @ts-check
// Sitemap configuration — the only project-specific part of the sitemap service.
// Docs: https://github.com/huzaifa10x/dynamic-sitemap-service
import { apiSource, createSitemap, routesSource } from '@huzaifa10x/dynamic-sitemap-service'
import routes from './sitemap.routes.mjs'

export const sitemap = createSitemap({
  baseUrl: process.env.SITE_URL || 'https://professionalneon.ae',
  trailingSlash: true, // keep in step with next.config

  sources: [
    // Every static page under app/ (manifest refreshed by `dynamic-sitemap scan` before dev/build).
    routesSource(routes),

    // Backend records. The loop walks every page / "Load More" batch until the API says there is no more.
    // apiSource({
    //   name: 'cars',
    //   url: 'https://api.example.com/v1/cars',
    //   pagination: { type: 'next-url', nextUrl: 'next_page_url' },          // Laravel style
    //   // pagination: { type: 'page', sizeParam: 'per_page', size: 100, totalPages: 'meta.last_page' },
    //   // pagination: { type: 'cursor', cursor: 'meta.next_cursor' },
    //   // pagination: { type: 'offset', limit: 100, total: 'total' },
    //   items: 'data',
    //   map: (item) => item.published && { path: `/cars/${item.slug}`, updatedAt: item.updated_at },
    //   priority: 0.9,
    //   changefreq: 'daily',
    // }),
  ],

  // Never list private areas.
  exclude: ['/api/**', '/auth/**', '/dashboard/**', '/admin/**', '/login', '/register'],

  rules: [{ match: '/', priority: 1.0, changefreq: 'daily' }],
  defaults: { priority: 0.7, changefreq: 'weekly' },

  // Fetch the pages like a crawler and drop anything that 404s, redirects or is noindex;
  // fingerprint the visible content so edits move lastmod.
  // On a VPS set SITEMAP_VERIFY_ORIGIN=http://127.0.0.1:<port>. SITEMAP_VERIFY=0 turns it off.
  verify: process.env.SITEMAP_VERIFY === '0' ? false : {
    origin: process.env.SITEMAP_VERIFY_ORIGIN,
    budgetMs: 8000,
    recheckAfterMs: 6 * 60 * 60 * 1000,
  },
})

export default sitemap
