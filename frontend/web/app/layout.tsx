import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bucket Box - Turn dreams into doable plans',
  description: 'Location-aware life-experience engine that matches your bucket list with nearby places and events.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
