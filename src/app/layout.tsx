import type { Metadata } from 'next'
import { Orbitron, Outfit } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/CustomCursor'
import ParticleCanvas from '@/components/ParticleCanvas'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Prop Candor — Delhi NCR's #1 Property Intelligence Firm",
  description:
    "Prop Candor is Delhi NCR's leading property intelligence firm offering transparent, fast, and trusted real estate services for residential, commercial, luxury, and plot investments.",
  keywords: ['real estate', 'Delhi NCR', 'property', 'RERA', 'investment', 'Noida', 'Gurugram'],
  openGraph: {
    title: "Prop Candor — Delhi NCR's #1 Property Intelligence Firm",
    description: 'Experience property buying, selling, and investment with unprecedented transparency, speed, and intelligence.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${outfit.variable}`}>
      <body>
        <CustomCursor />
        <ParticleCanvas />
        {children}
      </body>
    </html>
  )
}
