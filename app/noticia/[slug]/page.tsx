import { createServiceClient } from '@/lib/supabase'
import { Noticia } from '@/types'
import PublicLayout from '@/components/layout/PublicLayout'
import NewsCard from '@/components/news/NewsCard'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, MapPin, Building2, GraduationCap, Users, DollarSign, ChevronRight, Tag } from 'lucide-react'
import { formatDateTimeVerbose } from '@/lib/utils'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface Props { params: { slug: string } }

async function getNoticia(slug: string) {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('noticias')
    .select('*, estado:estados(*), banca:bancas(*), orgao:orgaos(*), area:areas(*), categoria:categorias(*)')
    .eq('slug', slug)
    .eq('status', 'publicado')
    .single()
  return data as Noticia | null
}

async function getRelated(noticia: Noticia) {
  const supabase = createServiceClient()
  let query = supabase.from('noticias')
    .select('*, estado:estados(sigla), area:areas(nome,slug)')
    .eq('status', 'publicado')
    .neq('id', noticia.id)
    .limit(4)
  if (noticia.area_id) query = query.eq('area_id', noticia.area_id)
  const { data } = await query.order('data_publicacao', { ascending: false })
  return (data || []) as Noticia[]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const noticia = await getNoticia(params.slug)
  if (!noticia) return {}
  return {
    title: noticia.meta_title || noticia.titulo,
    description: noticia.meta_description || noticia.resumo,
    openGraph: { title: noticia.titulo, description: noticia.resumo, images: noticia.imagem ? [noticia.imagem] : [] },
  }
}

export default async function ArticlePage({ params }: Props) {
  const noticia = await getNoticia(params.slug)
  if (!noticia) notFound()
  const related = await getRelated(noticia)

  // Increment views (fire and forget)
  const supabase = createServiceClient()
  supabase.rpc('increment_views', { p_slug: noticia.slug }).then(() => {})

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 mb-4 flex items-center gap-1 flex-wrap">
          <Link href="/" className="hover:text-orange-600">Início</Link>
          <ChevronRight size={12}/>
          <Link href="/noticias" className="hover:text-orange-600">Notícias de Concursos</Link>
          <ChevronRight size={12}/>
          <span className="text-gray-700 font-medium line-clamp-1">{noticia.titulo}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* MAIN ARTICLE */}
          <article className="lg:col-span-2">
            {/* Title block */}
            <div className="mb-6">
              {noticia.tipo !== 'Notícia' && (
                <span style={{background: noticia.tipo === 'Aberto' ? '#16a34a' : 'var(--accent)'}} className="text-white text-xs font-bold px-3 py-1 rounded inline-block mb-3">
                  {noticia.tipo === 'Aberto' ? 'CONCURSO ABERTO' : 'CONCURSO PREVISTO'}
                </span>
              )}
              <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4" style={{color:'var(--navy)'}}>
                {noticia.titulo}
              </h1>
              {noticia.resumo && (
                <p className="text-lg text-gray-600 leading-relaxed border-l-4 pl-4 mb-4" style={{borderColor:'var(--accent)'}}>
                  {noticia.resumo}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 pb-4 border-b border-gray-200">
                {noticia.autor && (
                  <span className="flex items-center gap-1 font-semibold" style={{color:'var(--accent)'}}>
                    <User size={14}/> {noticia.autor}
                  </span>
                )}
                <span className="flex items-center gap-1"><Calendar size={14}/> Publicado em: {formatDateTimeVerbose(noticia.data_publicacao)}</span>
                {noticia.data_atualizacao !== noticia.data_publicacao && (
                  <span className="flex items-center gap-1"><Calendar size={14}/> Atualizado em: {formatDateTimeVerbose(noticia.data_atualizacao)}</span>
                )}
              </div>
            </div>

            {/* Featured image */}
            {noticia.imagem && (
              <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden mb-6">
                <Image src={noticia.imagem} alt={noticia.titulo} fill className="object-cover"
                  onError={e => {(e.target as HTMLImageElement).style.display='none'}}/>
              </div>
            )}

            {/* Info card */}
            {(noticia.vagas || noticia.salario || noticia.escolaridade || noticia.estado || noticia.banca || noticia.orgao) && (
              <div className="bg-gray-50 rounded-xl p-5 mb-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                {noticia.orgao && (
                  <div className="flex items-start gap-2">
                    <Building2 size={16} className="text-orange-500 mt-0.5 flex-shrink-0"/>
                    <div><p className="text-xs text-gray-500">Órgão</p><p className="text-sm font-semibold text-gray-800">{noticia.orgao.nome}</p></div>
                  </div>
                )}
                {noticia.estado && (
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-orange-500 mt-0.5 flex-shrink-0"/>
                    <div><p className="text-xs text-gray-500">Estado</p><p className="text-sm font-semibold text-gray-800">{noticia.estado.nome} ({noticia.estado.sigla})</p></div>
                  </div>
                )}
                {noticia.banca && (
                  <div className="flex items-start gap-2">
                    <Building2 size={16} className="text-orange-500 mt-0.5 flex-shrink-0"/>
                    <div><p className="text-xs text-gray-500">Banca</p><p className="text-sm font-semibold text-gray-800">{noticia.banca.nome}</p></div>
                  </div>
                )}
                {noticia.vagas && (
                  <div className="flex items-start gap-2">
                    <Users size={16} className="text-orange-500 mt-0.5 flex-shrink-0"/>
                    <div><p className="text-xs text-gray-500">Vagas</p><p className="text-sm font-semibold text-green-700">{noticia.vagas} vagas</p></div>
                  </div>
                )}
                {noticia.salario && (
                  <div className="flex items-start gap-2">
                    <DollarSign size={16} className="text-orange-500 mt-0.5 flex-shrink-0"/>
                    <div><p className="text-xs text-gray-500">Remuneração</p><p className="text-sm font-semibold text-gray-800">R$ {noticia.salario}</p></div>
                  </div>
                )}
                {noticia.escolaridade && (
                  <div className="flex items-start gap-2">
                    <GraduationCap size={16} className="text-orange-500 mt-0.5 flex-shrink-0"/>
                    <div><p className="text-xs text-gray-500">Escolaridade</p><p className="text-sm font-semibold text-gray-800">{noticia.escolaridade}</p></div>
                  </div>
                )}
              </div>
            )}

            {/* Article body */}
            {noticia.conteudo && (
              <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: noticia.conteudo }}
              />
            )}

            {/* Tags */}
            {noticia.area && (
              <div className="mt-6 pt-4 border-t border-gray-200 flex flex-wrap gap-2">
                <Link href={`/area/${noticia.area.slug}`}
                  className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-orange-100 hover:text-orange-700 transition-colors">
                  <Tag size={11}/> {noticia.area.nome}
                </Link>
                {noticia.estado && (
                  <Link href={`/estado/${noticia.estado.sigla.toLowerCase()}`}
                    className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-orange-100 hover:text-orange-700 transition-colors">
                    <MapPin size={11}/> {noticia.estado.sigla}
                  </Link>
                )}
              </div>
            )}
          </article>

          {/* SIDEBAR */}
          <aside className="space-y-6">
            {related.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Mais Notícias</h3>
                {related.map(n => <NewsCard key={n.id} noticia={n} variant="horizontal"/>)}
              </div>
            )}
          </aside>
        </div>
      </div>
    </PublicLayout>
  )
}

export const revalidate = 300
