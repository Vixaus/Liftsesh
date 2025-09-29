import { MetadataRoute } from 'next'
import { getBaseUrl } from '@/src/utils/getBaseUrl'

export default function sitemap(): MetadataRoute.Sitemap {
   return [
      {
         url: `${getBaseUrl()}`,
         lastModified: new Date(),
         priority: 1,
      },
      {
         url: `${getBaseUrl()}/home`,
         lastModified: new Date(),
         priority: 0.8,
      },
      {
         url: `${getBaseUrl()}/routine`,
         lastModified: new Date(),
         priority: 0.5,
      },
      {
         url: `${getBaseUrl()}/streak`,
         lastModified: new Date(),
         priority: 0.5,
      },
      {
         url: `${getBaseUrl()}/setting`,
         lastModified: new Date(),
         priority: 0.5,
      },
   ]
}