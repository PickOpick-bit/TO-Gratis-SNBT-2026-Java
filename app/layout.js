// /app/layout.js
// Root layout for the Next.js App Router.
// Uses next/font/google for optimal font loading (no layout shift, no external requests).

import { Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Load Plus Jakarta Sans via next/font (self-hosted, no external Google request)
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export const metadata = {
  title: 'CBT SNBT 2026 – Paten Drilling',
  description: 'Computer Based Test Simulasi UTBK SNBT 2026',
}

import { Analytics } from "@vercel/analytics/react"

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="bg-slate-50 text-slate-800 min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
