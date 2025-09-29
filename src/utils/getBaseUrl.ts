function stripTrailingSlash(u: string) {
   return u.endsWith('/') ? u.slice(0, -1) : u
 }
 
 export function getBaseUrl(): string {

   const vercel = process.env.VERCEL_URL
   if (vercel) {
      const url = `https://${stripTrailingSlash(vercel)}`
      console.log('Using VERCEL_URL:', url)
      return url
   }

   const fromEnv = process.env.NEXT_PUBLIC_SITE_URL
   if (fromEnv) {
      console.log('Using NEXT_PUBLIC_SITE_URL:', fromEnv)
      return stripTrailingSlash(fromEnv)
   }

   if (typeof window !== 'undefined' && window.location?.origin) {
      console.log('Using window.location.origin:', window.location.origin)
      return stripTrailingSlash(window.location.origin)
   }

   console.log('Using default localhost')
   return 'http://localhost:3000'
 }
 