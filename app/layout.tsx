import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '1 Point Plumbing & Heating',
  description: 'Professional 24/7 plumbers and Gas Safe engineers serving Glasgow',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
