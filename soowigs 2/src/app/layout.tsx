import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Soowigs – Perruques & Mèches de Luxe | Dakar, Sénégal',
  description: 'Soowigs – Perruques mèches sur mesure, cheveux naturels et extensions premium. Livraison rapide à Dakar. Sicap Foire, près de la Dibiterie Koromack Faye.',
  keywords: 'perruques mèches Dakar, wigs Sénégal, perruques naturelles Dakar, soowigs',
  openGraph: {
    title: 'Soowigs – Perruques & Mèches de Luxe',
    description: 'Perruques mèches premium livrées à Dakar',
    url: 'https://soowigs.com',
    siteName: 'Soowigs',
    locale: 'fr_SN',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
