import type { Metadata } from 'next'
import { DM_Sans, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans-body',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Centro Óptico del Norte — Lentes y servicios en Matagalpa y Managua',
  description:
    'Especialistas en calidad visual. Sucursales en Matagalpa (Gas Central) y Managua (El Colonial). Lentes, exámenes y asesoría óptica. Nicaragua.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/images/logo.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/images/logo.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/images/logo.jpg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
