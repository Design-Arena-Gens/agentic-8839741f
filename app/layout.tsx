import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AR Views - 3D Model Viewer',
  description: 'Visualize GLB and USDZ 3D models with AR capabilities',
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
