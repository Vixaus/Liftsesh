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
         url: `${getBaseUrl()}/login`,
         lastModified: new Date(),
         priority: 0.8,
      },
      {
         url: `${getBaseUrl()}/overview`,
         lastModified: new Date(),
         priority: 0.5,
      },
      {
         url: `${getBaseUrl()}/record/routine`,
         lastModified: new Date(),
         priority: 0.5,
      },
      {
         url: `${getBaseUrl()}/record/weight`,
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