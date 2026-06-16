import { createServiceClient } from '@/lib/supabase'
import { Noticia } from '@/types'
import PublicLayout from '@/components/layout/PublicLayout'
import NewsCard from '@/components/news/NewsCard'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Concursos - Banca ${params.slug}`, description: `Concursos públicos organizados pela banca ${params.slug}` }
}

export default async function BancaPage({ params }: Props) {
  const supabase = createServiceClient()
  const { data: banca } = await supabase.from('bancas').select('*').eq('slug', params.slug).single()
  if (!banca) notFound()
  const { data } = await supabase.from('noticias').select('*, estado:estados(sigla,nome), area:areas(nome,slug)').eq('status','publicado').eq('banca_id', banca.id).order('data_publicacao',{ascending:false})
  const noticias = (data||[]) as Noticia[]
  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2" style={{color:'var(--navy)'}}>Concursos - {banca.nome}</h1>
        <p className="text-gray-500 text-sm mb-6">{noticias.length} notícias encontradas</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {noticias.map((n: Noticia) => <NewsCard key={n.id} noticia={n}/>)}
        </div>
        {noticias.length === 0 && <p className="text-center text-gray-500 py-12">Nenhuma notícia para esta banca ainda.</p>}
      </div>
    </PublicLayout>
  )
}
export const revalidate = 300
