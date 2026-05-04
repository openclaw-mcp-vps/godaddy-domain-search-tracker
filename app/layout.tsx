import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DomainGuard — Track Domain Searches & Prevent Registrar Sniping',
  description: 'Log your domain searches across registrars and get alerted if they get registered within 24-48 hours. Protect your domain ideas from registrar sniping.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c6120441-d43b-46db-813b-2f36446e6c95"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
