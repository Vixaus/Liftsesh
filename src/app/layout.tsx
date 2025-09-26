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
   title: 'Liftsesh',
   description: 'Liftsesh is a free workout tracker to help you with your fitness journey. Everything in our platform is free.',
 };
 
 export const viewport: Viewport = {
   themeColor: [
      { media: "(prefers-color-scheme: light)", color: "#ffffff" },
      { media: "(prefers-color-scheme: dark)", color: "#111827" },
   ],
 }


export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${roboto.variable} scroll-smooth`}>
       <head>
         <meta name="theme-color" content="#111827" />
         <meta name="mobile-web-app-capable" content="yes" />
         <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body>
         <Providers>
            {children}
         </Providers>
      </body>
    </html>
  )
}
