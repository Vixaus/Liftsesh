// app/layout.tsx
import './globals.css'
import { Roboto } from 'next/font/google'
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
  description: 'Workout Tracker',
  themeColor: '#111827',
  appleWebApp: {
      statusBarStyle: 'black-translucent'
  }
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${roboto.variable} scroll-smooth`}>
      <body>
         <Providers>
            {children}
         </Providers>
      </body>
    </html>
  )
}
