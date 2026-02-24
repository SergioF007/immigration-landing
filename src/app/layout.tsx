import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Servicios de Inmigración - Expertos en Procesos Migratorios',
  description: 'Empresa líder en servicios de inmigración. Asesoría profesional para visas, ciudadanía y procesos migratorios.',
  keywords: 'inmigración, visas, ciudadanía, servicios migratorios, asesoría legal',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}