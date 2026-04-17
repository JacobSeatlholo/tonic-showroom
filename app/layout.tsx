import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tonic Design — Virtual Showroom | Kloof Street',
  description: 'Step inside the Tonic Design virtual showroom on Kloof Street, Cape Town. Explore handcrafted South African furniture in an immersive 3D environment.',
  openGraph: {
    title: 'Tonic Design — Virtual Showroom',
    description: 'Immersive 3D furniture showroom. Handcrafted by South African craftsmen.',
    url: 'https://showroom.kloofstreet.online',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
