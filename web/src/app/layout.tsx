import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SmartApply AI',
  description: 'A private workspace for your job search.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
