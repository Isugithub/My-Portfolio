import './globals.css'
import React from 'react'

export const metadata = {
  title: 'My Portfolio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Suppress hydration warnings on <body> — browser extensions can inject attributes that differ from server HTML */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
