// app/layout.tsx
import './globals.css'
import { Roboto } from 'next/font/google'
// Next
import type { Viewport } from 'next'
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
      url: 'https://liftsesh.com',
      siteName: 'Liftsesh',
      images: [
         {
            url: 'https://liftsesh.com/images/logo.png',
            width: 1200,
            height: 630,
            alt: 'Liftsesh Logo',
          },
      ],
   },
 };
 
 export const viewport: Viewport = {
   themeColor: [
      { media: "(prefers-color-scheme: light)", color: "#111827" },
      { media: "(prefers-color-scheme: dark)", color: "#111827" },
   ],
 }


export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${roboto.variable} scroll-smooth`}>
      <body className='min-h-dvh bg-[#111827]'>
         <Providers>
            {children}
         </Providers>
      </body>
    </html>
  )
}
