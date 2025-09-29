import { MetadataRoute } from 'next'
import { getBaseUrl } from '@/src/utils/getBaseUrl'

export const robots: MetadataRoute.Robots = {
   rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/test/',
   },
   sitemap: `${getBaseUrl()}/sitemap.xml`,
}