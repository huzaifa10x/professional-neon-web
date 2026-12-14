import { createRefreshRoute } from '@huzaifa10x/dynamic-sitemap-service/next'
import { sitemap } from '../../../../../sitemap.config.mjs'

// POST /api/sitemap/refresh   with   Authorization: Bearer <SITEMAP_REFRESH_SECRET>
// Syncs now and purges the cached /sitemap.xml — for a backend webhook or a cron job.
export const dynamic = 'force-dynamic'
export const maxDuration = 60

export const { GET, POST } = createRefreshRoute(sitemap)
