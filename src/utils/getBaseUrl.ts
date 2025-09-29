function stripTrailingSlash(u: string) {
   return u.endsWith('/') ? u.slice(0, -1) : u
 }
 
 export function getBaseUrl(): string {
   // Priority 1: Explicit environment variable
   const fromEnv = process.env.NEXT_PUBLIC_SITE_URL
   if (fromEnv) {
      console.log('Using NEXT_PUBLIC_SITE_URL:', fromEnv)
      return stripTrailingSlash(fromEnv)
   }

   // Priority 2: Vercel URL (for production)
   const vercel = process.env.VERCEL_URL
   if (vercel) {
      const url = `https://${stripTrailingSlash(vercel)}`
      console.log('Using VERCEL_URL:', url)
      return url
   }

   // Priority 3: Client-side origin (fallback)
   if (typeof window !== 'undefined' && window.location?.origin) {
      console.log('Using window.location.origin:', window.location.origin)
      return stripTrailingSlash(window.location.origin)
   }

   // Priority 4: Default localhost
   console.log('Using default localhost')
   return 'http://localhost:3000'
 }
 