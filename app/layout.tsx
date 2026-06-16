import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Notícias Concursos Públicos', template: '%s | Notícias Concursos Públicos' },
  description: 'O portal mais completo de notícias sobre concursos públicos do Brasil.',
  keywords: 'concursos públicos, concursos abertos, concursos previstos, editais, gabaritos',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://noticias-concursos.vercel.app'),
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Notícias Concursos Públicos' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
      </head>
      <body className="min-h-screen bg-white antialiased" style={{fontFamily:"'Inter',system-ui,-apple-system,sans-serif"}}>
        {children}
      </body>
    </html>
  )
}
