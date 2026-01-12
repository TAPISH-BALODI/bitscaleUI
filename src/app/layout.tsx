import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bitscale Grid UI - Data Management Dashboard',
  description: 'Modern, responsive data grid component with advanced features',
  icons: {
    icon: '/favicon.ico',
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gray-50 text-black">
        {children}
      </body>
    </html>
  )
}
