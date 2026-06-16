import { createServiceClient } from '@/lib/supabase'
import { Noticia } from '@/types'
import PublicLayout from '@/components/layout/PublicLayout'
import NewsCard from '@/components/news/NewsCard'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Busca de Concursos', description: 'Busque concursos públicos por palavra-chave, estado, banca ou área' }

export default async function BuscaPage({ searchParams }: { searchParams: { q?: string, estado?: string, area?: string } }) {
  const q = searchParams.q || ''
  const supabase = createServiceClient()
  let query = supabase.from('noticias').select('*, estado:estados(sigla,nome), area:areas(nome,slug)').eq('status','publicado')
  if (q) query = query.or(`titulo.ilike.%${q}%,resumo.ilike.%${q}%`)
  const { data, count } = await query.order('data_publicacao',{ascending:false}).limit(40)
  const noticias = (data||[]) as Noticia[]
  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2" style={{color:'var(--navy)'}}>
          {q ? `Resultados para "${q}"` : 'Busca de Concursos'}
        </h1>
        <p className="text-gray-500 text-sm mb-6">{noticias.length} resultados encontrados</p>
        {noticias.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {noticias.map(n => <NewsCard key={n.id} noticia={n}/>)}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-lg font-medium">Nenhum resultado encontrado</p>
            <p className="text-sm mt-2">Tente pesquisar por outras palavras-chave</p>
          </div>
        )}
      </div>
    </PublicLayout>
  )
}
