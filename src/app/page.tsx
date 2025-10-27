// app/page.tsx  (SERVER wrapper)
import type { Metadata } from 'next'
import ClientHome from './ClientHome'

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      ['max-image-preview']: 'none',
    },
  },
}

export default function Page() {
  return <ClientHome />
}
