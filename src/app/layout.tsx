// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'Kalingadha Mahantesh | Frontend Engineer & React Developer',
  description: 'Results-driven Frontend Engineer specializing in React, Next.js, TypeScript, and real-time applications. Building scalable web solutions with 2.5+ years of experience.',
  keywords: 'React Developer, Next.js Developer, Frontend Engineer, TypeScript, Web Developer, India, Portfolio, Real-time Applications, AI Integration',
  authors: [{ name: 'Kalingadha Mahantesh' }],
  creator: 'Kalingadha Mahantesh',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://kalingadha.dev',
    siteName: 'Kalingadha Mahantesh Portfolio',
    title: 'Kalingadha Mahantesh | Frontend Engineer',
    description: 'Building scalable web applications with React, Next.js & TypeScript',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Kalingadha Mahantesh Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kalingadha Mahantesh | Frontend Engineer',
    description: 'Building scalable web applications with React, Next.js & TypeScript',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-dark text-white min-h-screen flex flex-col" suppressHydrationWarning={true}>
        <Navigation />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}