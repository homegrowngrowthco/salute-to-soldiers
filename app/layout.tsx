import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Salute to Soldiers Foundation',
    template: '%s | Salute to Soldiers Foundation',
  },
  description:
    'Honoring those who served. The Salute to Soldiers Foundation raises funds through an annual golf tournament to provide service dogs to disabled veterans, active-duty service members, and first responders via America\'s VetDogs.',
  keywords: ['veterans', 'service dogs', 'charity', 'golf tournament', 'nonprofit', 'VetDogs'],
  openGraph: {
    siteName: 'Salute to Soldiers Foundation',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
