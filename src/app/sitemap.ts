import { MetadataRoute } from 'next'
import { getBaseUrl } from '@/src/utils/getBaseUrl'

export default function sitemap(): MetadataRoute.Sitemap {
   return [
      {
         url: `${getBaseUrl()}`,
         lastModified: new Date(),
         priority: 1,
      },
   ]
}