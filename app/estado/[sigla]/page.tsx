import { createServiceClient } from '@/lib/supabase'
import { Noticia } from '@/types'
import PublicLayout from '@/components/layout/PublicLayout'
import NewsCard from '@/components/news/NewsCard'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface Props { params: { sigla: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Concursos no ${params.sigla.toUpperCase()}`, description: `Notícias e concursos públicos no estado de ${params.sigla.toUpperCase()}` }
}

export default async function EstadoPage({ params }: Props) {
  const supabase = createServiceClient()
  const { data: estado } = await supabase.from('estados').select('*').eq('sigla', params.sigla.toUpperCase()).single()
  if (!estado) notFound()
  const { data } = await supabase.from('noticias').select('*, estado:estados(sigla,nome), area:areas(nome,slug)').eq('status','publicado').eq('estado_id', estado.id).order('data_publicacao',{ascending:false})
  const noticias = (data||[]) as Noticia[]
  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2" style={{color:'var(--navy)'}}>Concursos em {estado.nome}</h1>
        <p className="text-gray-500 text-sm mb-6">{noticias.length} notícias encontradas</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {noticias.map((n: Noticia) => <NewsCard key={n.id} noticia={n}/>)}
        </div>
        {noticias.length === 0 && <p className="text-center text-gray-500 py-12">Nenhuma notícia para {estado.nome} ainda.</p>}
      </div>
    </PublicLayout>
  )
}
export const revalidate = 300
