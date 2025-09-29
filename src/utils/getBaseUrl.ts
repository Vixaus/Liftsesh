function stripTrailingSlash(u: string) {
   return u.endsWith('/') ? u.slice(0, -1) : u
 }
 
 export function getBaseUrl(): string {
   const fromEnv = process.env.NEXT_PUBLIC_SITE_URL
   if (fromEnv) return stripTrailingSlash(fromEnv)
 
   const vercel = process.env.VERCEL_URL
   if (vercel) return `https://${stripTrailingSlash(vercel)}`
 
   if (typeof window !== 'undefined' && window.location?.origin) {
     return stripTrailingSlash(window.location.origin)
   }
 
   return 'http://localhost:3000'
 }
 