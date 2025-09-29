// src/utils/getBaseUrl.ts
function stripTrailingSlash(u: string) {
   return u.endsWith('/') ? u.slice(0, -1) : u
 }
 
 export function getBaseUrl(): string {
   // 1) ใช้ค่าที่เราตั้งเอง (ควรตั้งเฉพาะ Production)
   const fromEnv = process.env.NEXT_PUBLIC_SITE_URL
   if (fromEnv) return stripTrailingSlash(fromEnv)
 
   // 2) บน Vercel Preview/Production จะมี VERCEL_URL (ไม่มี protocol)
   const vercel = process.env.VERCEL_URL
   if (vercel) return `https://${stripTrailingSlash(vercel)}`
 
   // 3) ฝั่ง client (เช่นใน browser)
   if (typeof window !== 'undefined' && window.location?.origin) {
     return stripTrailingSlash(window.location.origin)
   }
 
   // 4) fallback ตอนรัน local server-side
   return 'http://localhost:3000'
 }
 