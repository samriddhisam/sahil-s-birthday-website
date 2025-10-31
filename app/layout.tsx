import type { Metadata } from 'next'
import Providers from '@/components/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Happy 25th Birthday, Sahil! 🎉',
  description: 'A heartfelt journey through 25 years of life, love, and dreams - Created with ❤️ by Samriddhi',
  keywords: 'birthday, love, memories, dreams, journey, celebration',
  authors: [{ name: 'Samriddhi' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Happy 25th Birthday, Sahil! 🎉',
    description: 'A heartfelt journey through 25 years of life, love, and dreams',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎂</text></svg>" />
      </head>
      <body className="font-cursive">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
