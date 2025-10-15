import { MetadataRoute } from 'next'
import { getBaseUrl } from '@/src/utils/getBaseUrl'

export default function robots(): MetadataRoute.Robots {
   return {
      rules: {
         userAgent: '*',
         allow: '/',
         disallow: '/laboratory/,/auth/,/welcome/',
      },
         sitemap: `${getBaseUrl()}/sitemap.xml`,
   }
}