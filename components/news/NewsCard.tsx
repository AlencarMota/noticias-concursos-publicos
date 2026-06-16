import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, MapPin, Building } from 'lucide-react'
import { Noticia } from '@/types'
import { formatDateTimeVerbose } from '@/lib/utils'

interface NewsCardProps {
  noticia: Noticia
  variant?: 'default' | 'horizontal' | 'compact' | 'featured'
}

export default function NewsCard({ noticia, variant = 'default' }: NewsCardProps) {
  const imgSrc = noticia.imagem || '/placeholder-news.jpg'

  if (variant === 'featured') {
    return (
      <Link href={`/noticia/${noticia.slug}`} className="group block relative overflow-hidden rounded-xl">
        <div className="relative h-[420px]">
          <Image
            src={imgSrc}
            alt={noticia.titulo}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { (e.target as HTMLImageElement).src = '/placeholder-news.jpg' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          {noticia.tipo !== 'Notícia' && (
            <span style={{ background: 'var(--accent)' }} className="text-white text-xs font-bold px-2.5 py-1 rounded mb-3 inline-block">
              {noticia.tipo === 'Aberto' ? 'ABERTO' : 'PREVISTO'}
            </span>
          )}
          <h2 className="text-white font-bold text-xl md:text-2xl leading-tight mb-3 group-hover:text-orange-300 transition-colors">
            {noticia.titulo}
          </h2>
          <div className="flex items-center gap-3 text-gray-300 text-xs">
            <span className="flex items-center gap-1"><Calendar size={11} /> {formatDateTimeVerbose(noticia.data_publicacao)}</span>
            {noticia.autor && <span className="flex items-center gap-1"><User size={11} /> {noticia.autor}</span>}
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'horizontal') {
    return (
      <Link href={`/noticia/${noticia.slug}`} className="group flex gap-3 py-3 border-b border-gray-100 last:border-0">
        <div className="relative w-24 h-16 flex-shrink-0 rounded overflow-hidden">
          <Image
            src={imgSrc}
            alt={noticia.titulo}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={e => { (e.target as HTMLImageElement).src = '/placeholder-news.jpg' }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-orange-600 transition-colors leading-snug">
            {noticia.titulo}
          </h3>
          <p className="text-xs text-gray-500 mt-1">{formatDateTimeVerbose(noticia.data_publicacao)} por {noticia.autor}</p>
        </div>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/noticia/${noticia.slug}`} className="group block">
        <div className="relative h-40 rounded-lg overflow-hidden mb-3">
          <Image
            src={imgSrc}
            alt={noticia.titulo}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={e => { (e.target as HTMLImageElement).src = '/placeholder-news.jpg' }}
          />
          {noticia.tipo !== 'Notícia' && (
            <div className="absolute top-2 left-2">
              <span style={{ background: 'var(--accent)' }} className="text-white text-xs font-bold px-2 py-0.5 rounded">
                {noticia.tipo === 'Aberto' ? 'ABERTO' : 'PREVISTO'}
              </span>
            </div>
          )}
        </div>
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-orange-600 transition-colors leading-snug">
          {noticia.titulo}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{formatDateTimeVerbose(noticia.data_publicacao)} por {noticia.autor}</p>
      </Link>
    )
  }

  // Default card
  return (
    <Link href={`/noticia/${noticia.slug}`} className="group block bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300">
      <div className="relative h-48">
        <Image
          src={imgSrc}
          alt={noticia.titulo}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => { (e.target as HTMLImageElement).src = '/placeholder-news.jpg' }}
        />
        {noticia.tipo !== 'Notícia' && (
          <div className="absolute top-3 left-3">
            <span style={{ background: noticia.tipo === 'Aberto' ? '#16a34a' : 'var(--accent)' }} className="text-white text-xs font-bold px-2.5 py-1 rounded">
              {noticia.tipo === 'Aberto' ? 'ABERTO' : 'PREVISTO'}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        {noticia.area && (
          <span className="text-xs font-semibold text-orange-600 uppercase tracking-wide">{noticia.area.nome}</span>
        )}
        <h3 className="font-bold text-gray-900 mt-1 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors leading-snug text-[0.95rem]">
          {noticia.titulo}
        </h3>
        {noticia.resumo && (
          <p className="text-gray-500 text-sm line-clamp-2 mb-3">{noticia.resumo}</p>
        )}
        <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-50">
          <span className="flex items-center gap-1"><Calendar size={11} /> {formatDateTimeVerbose(noticia.data_publicacao)}</span>
          {noticia.estado && (
            <span className="flex items-center gap-1"><MapPin size={11} /> {noticia.estado.sigla}</span>
          )}
        </div>
        {(noticia.vagas || noticia.salario) && (
          <div className="flex items-center gap-3 mt-2 text-xs">
            {noticia.vagas && <span className="text-green-600 font-semibold">{noticia.vagas} vagas</span>}
            {noticia.salario && <span className="text-gray-600">R$ {noticia.salario}</span>}
          </div>
        )}
      </div>
    </Link>
  )
}
