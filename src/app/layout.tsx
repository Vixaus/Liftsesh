// app/layout.tsx
import './globals.css'
import { Roboto } from 'next/font/google'
// Next
import type { Viewport } from 'next'
// Vercel
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
// React Query
import Providers from './providers'

// Import and configure the font
const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
})

export const metadata = {
   title: 'Liftsesh – Free Workout Tracker',
   description: 'Liftsesh is a free online workout tracker and fitness app to log workouts, track progress, and reach your fitness goals. Analyze stats and see results — all for free.',
   openGraph: {
      title: 'Liftsesh – Free Workout Tracker',
      description: 'Liftsesh is a free online workout tracker and fitness app to log workouts, track progress, and reach your fitness goals. Analyze stats and see results — all for free.',
      url: `https://www.liftsesh.com`,
      siteName: 'Liftsesh',
      images: [
         {
            url: `https://www.liftsesh.com/images/og.jpg`,
            width: 1200,
            height: 630,
            alt: 'Liftsesh Logo',
          },
      ],
   },
   twitter: {
      card: 'summary_large_image',
      title: 'Liftsesh – Free Workout Tracker',
      description: 'Liftsesh is a free online workout tracker and fitness app to log workouts, track progress, and reach your fitness goals. Analyze stats and see results — all for free.',
      images: [
         { url: `https://www.liftsesh.com/images/og.jpg` },
      ],
   },
   robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        ['max-image-preview']: 'standard',
      },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
        { url: "/icon.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [
        { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },    
 };
 
export const viewport: Viewport = { themeColor: '#111827' }

export default function RootLayout({children}: {children: React.ReactNode}) {

   const siteNameLd = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Liftsesh",
      "alternateName": ["Liftsesh Workout Tracker"],
      "url": "https://www.liftsesh.com/",
    }

    
  return (
    <html lang="en" className={`${roboto.variable} scroll-smooth`}>
      <head>
         <link rel="preconnect" href="https://mcresoxmqsbkfzytxjtg.supabase.co" />
         <link rel="dns-prefetch" href="https://static.vecteezy.com" />
         <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNameLd) }}
         />
      </head>
      <body className='min-h-dvh bg-[#111827]'>
         <Providers>
            {children}
         </Providers>
         <Analytics />
         <SpeedInsights />
      </body>
    </html>
  )
}
