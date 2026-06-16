import { createServiceClient } from '@/lib/supabase'
import { Noticia, Area } from '@/types'
import PublicLayout from '@/components/layout/PublicLayout'
import NewsCard from '@/components/news/NewsCard'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

async function getData() {
  const supabase = createServiceClient()
  const [{ data: noticias }, { data: abertos }, { data: previstos }, { data: areas }] = await Promise.all([
    supabase.from('noticias').select('*, estado:estados(sigla,nome), area:areas(nome,slug), banca:bancas(nome,slug)').eq('status','publicado').order('data_publicacao',{ascending:false}).limit(12),
    supabase.from('noticias').select('*, estado:estados(sigla,nome), orgao:orgaos(nome,slug)').eq('status','publicado').eq('tipo','Aberto').order('data_publicacao',{ascending:false}).limit(4),
    supabase.from('noticias').select('*, estado:estados(sigla,nome)').eq('status','publicado').eq('tipo','Previsto').order('data_publicacao',{ascending:false}).limit(4),
    supabase.from('areas').select('*').order('nome'),
  ])
  return {
    noticias: (noticias||[]) as Noticia[],
    abertos: (abertos||[]) as Noticia[],
    previstos: (previstos||[]) as Noticia[],
    areas: (areas||[]) as Area[],
  }
}

const AREA_ICONS: Record<string, string> = {
  'tribunais':'⚖️','policiais':'🛡️','administrativos':'📋','fiscais':'💰',
  'controle-gestao':'🔧','saude':'❤️','bancarios':'🏦','educacao':'🎓',
  'legislativos':'📜','ministerio-publico':'⚖️',
}

export default async function HomePage() {
  const { noticias, abertos, previstos, areas } = await getData()
  const featured = noticias[0]
  const recent = noticias.slice(1, 7)
  const moreNews = noticias.slice(7)

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2">
            {featured ? (
              <NewsCard noticia={featured} variant="featured" />
            ) : (
              <div className="h-[420px] bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm">Nenhuma notícia disponível ainda. Importe via /admin/importar</div>
            )}
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900">Últimas Notícias</h2>
              <Link href="/noticias" className="text-xs text-orange-600 hover:underline flex items-center gap-1">Ver mais <ChevronRight size={12}/></Link>
            </div>
            {recent.map(n => <NewsCard key={n.id} noticia={n} variant="horizontal"/>)}
            {recent.length === 0 && <p className="text-sm text-gray-400">Nenhuma notícia disponível</p>}
          </div>
        </section>

        {/* AREAS */}
        <section className="mb-10">
          <p className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-1">Por Carreira</p>
          <h2 className="text-xl font-bold mb-5" style={{color:'var(--navy)'}}>Notícias e conteúdos por carreira</h2>
          <div className="flex gap-6 overflow-x-auto pb-2">
            {areas.map(area => (
              <Link key={area.id} href={`/area/${area.slug}`} className="flex flex-col items-center gap-2 min-w-[72px] group">
                <div className="w-16 h-16 rounded-full bg-gray-50 border-2 border-gray-200 flex items-center justify-center text-2xl group-hover:border-orange-400 group-hover:bg-orange-50 transition-all">
                  {AREA_ICONS[area.slug] || '📌'}
                </div>
                <span className="text-xs text-center font-medium text-gray-700 group-hover:text-orange-600 transition-colors leading-tight">{area.nome}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* CONCURSOS ABERTOS */}
        {abertos.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full mb-2">● ABERTOS</span>
                <h2 className="text-xl font-bold" style={{color:'var(--navy)'}}>Concursos Abertos</h2>
              </div>
              <Link href="/concursos-abertos" className="text-sm text-orange-600 hover:underline flex items-center gap-1 font-medium">Ver todos <ChevronRight size={14}/></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {abertos.map(n => <NewsCard key={n.id} noticia={n}/>)}
            </div>
          </section>
        )}

        {/* CONCURSOS PREVISTOS */}
        {previstos.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="inline-block bg-orange-100 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-full mb-2">◆ PREVISTOS</span>
                <h2 className="text-xl font-bold" style={{color:'var(--navy)'}}>Concursos Previstos</h2>
              </div>
              <Link href="/concursos-previstos" className="text-sm text-orange-600 hover:underline flex items-center gap-1 font-medium">Ver todos <ChevronRight size={14}/></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {previstos.map(n => <NewsCard key={n.id} noticia={n}/>)}
            </div>
          </section>
        )}

        {/* MORE NEWS */}
        {moreNews.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold" style={{color:'var(--navy)'}}>Mais Notícias</h2>
              <Link href="/noticias" className="text-sm text-orange-600 hover:underline flex items-center gap-1 font-medium">Ver todas <ChevronRight size={14}/></Link>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4">
              {moreNews.map(n => <NewsCard key={n.id} noticia={n} variant="horizontal"/>)}
            </div>
          </section>
        )}

        {/* ESTADOS */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-5" style={{color:'var(--navy)'}}>Concursos por Estado</h2>
          <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-9 gap-2">
            {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(uf => (
              <Link key={uf} href={`/estado/${uf.toLowerCase()}`}
                className="text-center py-2.5 rounded-lg border border-gray-200 text-sm font-bold text-gray-600 hover:border-orange-400 hover:text-orange-600 hover:bg-orange-50 transition-all">
                {uf}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  )
}

export const revalidate = 60
