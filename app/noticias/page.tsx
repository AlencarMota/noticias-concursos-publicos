import { createServiceClient } from '@/lib/supabase'
import { Noticia } from '@/types'
import PublicLayout from '@/components/layout/PublicLayout'
import NewsCard from '@/components/news/NewsCard'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Notícias de Concursos Públicos', description: 'Todas as notícias sobre concursos públicos do Brasil' }

export default async function NoticiasPage({ searchParams }: { searchParams: { page?: string } }) {
  const page = parseInt(searchParams.page || '1')
  const perPage = 20
  const supabase = createServiceClient()
  const { data: noticias, count } = await supabase
    .from('noticias')
    .select('*, estado:estados(sigla,nome), area:areas(nome,slug)', { count: 'exact' })
    .eq('status', 'publicado')
    .order('data_publicacao', { ascending: false })
    .range((page-1)*perPage, page*perPage-1)

  const total = count || 0
  const totalPages = Math.ceil(total / perPage)

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2" style={{color:'var(--navy)'}}>Notícias de Concursos Públicos</h1>
        <p className="text-gray-500 text-sm mb-6">{total} notícias encontradas</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(noticias||[]).map((n: Noticia) => <NewsCard key={n.id} noticia={n}/>)}
        </div>
        {totalPages > 1 && (
          <div className="flex gap-2 mt-8 justify-center">
            {page > 1 && <a href={`?page=${page-1}`} className="px-4 py-2 border rounded hover:bg-gray-50 text-sm">Anterior</a>}
            <span className="px-4 py-2 text-sm text-gray-500">Página {page} de {totalPages}</span>
            {page < totalPages && <a href={`?page=${page+1}`} className="px-4 py-2 border rounded hover:bg-gray-50 text-sm">Próxima</a>}
          </div>
        )}
      </div>
    </PublicLayout>
  )
}
export const revalidate = 60
