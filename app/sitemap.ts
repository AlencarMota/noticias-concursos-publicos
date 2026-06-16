import { createServiceClient } from '@/lib/supabase'
import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://noticias-concursos.vercel.app'
  const supabase = createServiceClient()

  const { data: noticias } = await supabase.from('noticias').select('slug, updated_at').eq('status','publicado').order('updated_at', { ascending: false }).limit(1000)
  const { data: bancas } = await supabase.from('bancas').select('slug')
  const { data: areas } = await supabase.from('areas').select('slug')

  const estados = ['ac','al','ap','am','ba','ce','df','es','go','ma','mt','ms','mg','pa','pb','pr','pe','pi','rj','rn','rs','ro','rr','sc','sp','se','to']

  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'hourly', priority: 1 },
    { url: `${siteUrl}/noticias`, lastModified: new Date(), changeFrequency: 'hourly', priority: 0.9 },
    { url: `${siteUrl}/concursos-abertos`, lastModified: new Date(), changeFrequency: 'hourly', priority: 0.9 },
    { url: `${siteUrl}/concursos-previstos`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
    ...estados.map(e => ({ url: `${siteUrl}/estado/${e}`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.7 })),
    ...(bancas||[]).map(b => ({ url: `${siteUrl}/banca/${b.slug}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.6 })),
    ...(areas||[]).map(a => ({ url: `${siteUrl}/area/${a.slug}`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.7 })),
    ...(noticias||[]).map(n => ({ url: `${siteUrl}/noticia/${n.slug}`, lastModified: new Date(n.updated_at), changeFrequency: 'weekly' as const, priority: 0.8 })),
  ]
}
