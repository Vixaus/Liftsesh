import withPlaiceholder from '@plaiceholder/next'

const nextConfig = {
   images: {
     remotePatterns: [
       {
         protocol: 'https',
         hostname: 'mcresoxmqsbkfzytxjtg.supabase.co',
       },
       {
         protocol: 'https',
         hostname: 'static.vecteezy.com',
       },
     ],
     formats: ['image/webp', 'image/avif'],
     minimumCacheTTL: 60 * 60 * 24 * 30,
     dangerouslyAllowSVG: true,
     contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
     deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
     imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
   },
   compress: true,
   experimental: {
     optimizeCss: true,
     optimizePackageImports: ['@mui/material', '@mui/icons-material'],
   },
 };
 
export default withPlaiceholder(nextConfig)