'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Pencil, Trash2, Eye, EyeOff, Search, ChevronLeft, ChevronRight } from 'lucide-react'

interface Noticia { id: string; titulo: string; slug: string; status: string; tipo: string; data_publicacao: string; visualizacoes: number; estado?: { sigla: string }; area?: { nome: string } }

export default function NoticiasAdminPage() {
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')

  async function load() {
    setLoading(true)
    const res = await fetch(`/api/admin/noticias?page=${page}`)
    const data = await res.json()
    setNoticias(data.data || [])
    setCount(data.count || 0)
    setLoading(false)
  }

  useEffect(() => { load() }, [page])

  async function toggleStatus(n: Noticia) {
    const newStatus = n.status === 'publicado' ? 'rascunho' : 'publicado'
    await fetch('/api/admin/noticias', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: n.id, status: newStatus }) })
    load()
  }

  async function deleteNoticia(id: string) {
    if (!confirm('Excluir esta notícia?')) return
    await fetch('/api/admin/noticias', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    load()
  }

  const filtered = q ? noticias.filter(n => n.titulo.toLowerCase().includes(q.toLowerCase())) : noticias
  const totalPages = Math.ceil(count / 20)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Notícias</h2>
          <p className="text-gray-500 text-sm mt-0.5">{count} notícias no total</p>
        </div>
        <Link href="/admin/importar" className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white" style={{background:'var(--accent)'}}>
          + Importar
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-2.5 text-gray-400"/>
            <input type="text" value={q} onChange={e => setQ(e.target.value)} placeholder="Filtrar por título..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
          </div>
        </div>
        {loading ? (
          <div className="text-center py-12 text-gray-400">Carregando...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-4 py-3 font-semibold text-gray-600 text-xs uppercase">Título</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-xs uppercase hidden md:table-cell">Tipo</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-xs uppercase hidden lg:table-cell">Estado</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-xs uppercase hidden lg:table-cell">Área</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-xs uppercase">Status</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-xs uppercase hidden md:table-cell">Views</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-xs uppercase">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(n => (
                  <tr key={n.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 max-w-xs">
                      <p className="font-medium text-gray-800 line-clamp-1">{n.titulo}</p>
                      <p className="text-xs text-gray-400">{new Date(n.data_publicacao).toLocaleDateString('pt-BR')}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${n.tipo === 'Aberto' ? 'bg-green-100 text-green-700' : n.tipo === 'Previsto' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                        {n.tipo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">{n.estado?.sigla || '-'}</td>
                    <td className="px-4 py-3 text-gray-600 hidden lg:table-cell text-xs">{n.area?.nome || '-'}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${n.status === 'publicado' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {n.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{n.visualizacoes}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Link href={`/noticia/${n.slug}`} target="_blank"
                          className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-blue-600 transition-colors" title="Ver">
                          <Eye size={14}/>
                        </Link>
                        <button onClick={() => toggleStatus(n)}
                          className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-orange-600 transition-colors" title={n.status === 'publicado' ? 'Despublicar' : 'Publicar'}>
                          {n.status === 'publicado' ? <EyeOff size={14}/> : <Eye size={14}/>}
                        </button>
                        <button onClick={() => deleteNoticia(n.id)}
                          className="p-1.5 rounded hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors" title="Excluir">
                          <Trash2 size={14}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-500">Página {page} de {totalPages}</span>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
                className="p-1.5 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40">
                <ChevronLeft size={14}/>
              </button>
              <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}
                className="p-1.5 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40">
                <ChevronRight size={14}/>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
