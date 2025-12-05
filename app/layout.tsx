import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tharun Reddy Challabotla - Software Engineer & MS CS Student',
  description: 'Portfolio of Tharun Reddy Challabotla - Software Engineer & MS CS Student at Texas A&M University',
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

