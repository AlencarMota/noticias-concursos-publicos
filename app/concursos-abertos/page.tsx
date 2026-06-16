import { createServiceClient } from '@/lib/supabase'
import { Noticia } from '@/types'
import PublicLayout from '@/components/layout/PublicLayout'
import NewsCard from '@/components/news/NewsCard'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Concursos Abertos', description: 'Todos os concursos públicos abertos com inscrições vigentes' }

export default async function AbertosPage() {
  const supabase = createServiceClient()
  const { data } = await supabase.from('noticias').select('*, estado:estados(sigla,nome), area:areas(nome,slug), orgao:orgaos(nome)').eq('status','publicado').eq('tipo','Aberto').order('data_publicacao',{ascending:false})
  const noticias = (data||[]) as Noticia[]
  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"/>
          <h1 className="text-2xl font-bold" style={{color:'var(--navy)'}}>Concursos Abertos</h1>
          <span className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full">{noticias.length} concursos</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {noticias.map(n => <NewsCard key={n.id} noticia={n}/>)}
        </div>
        {noticias.length === 0 && <p className="text-center text-gray-500 py-12">Nenhum concurso aberto no momento.</p>}
      </div>
    </PublicLayout>
  )
}
export const revalidate = 60
