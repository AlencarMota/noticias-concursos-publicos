'use client'
import { useEffect, useState, use } from 'react'
import { Trash2, Plus } from 'lucide-react'

const ENTITY = 'categorias'
const LABEL = 'Categorias'

interface Item { id: string; nome: string; slug: string }

export default function CrudPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [newNome, setNewNome] = useState('')
  const [adding, setAdding] = useState(false)

  async function load() {
    setLoading(true)
    const res = await fetch(`/api/admin/${ENTITY}`)
    const data = await res.json()
    setItems(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function add() {
    if (!newNome.trim()) return
    setAdding(true)
    await fetch(`/api/admin/${ENTITY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: newNome }) })
    setNewNome(''); setAdding(false); load()
  }

  async function remove(id: string) {
    if (!confirm('Excluir este registro?')) return
    await fetch(`/api/admin/${ENTITY}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    load()
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">{LABEL}</h2>
        <p className="text-gray-500 text-sm mt-0.5">{items.length} registros</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="flex gap-3">
            <input type="text" value={newNome} onChange={e => setNewNome(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && add()}
              placeholder="Nome..." className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
            <button onClick={add} disabled={adding || !newNome.trim()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-60"
              style={{background:'var(--accent)'}}>
              <Plus size={14}/> Adicionar
            </button>
          </div>
        </div>
        {loading ? <div className="text-center py-8 text-gray-400 text-sm">Carregando...</div> : (
          <div className="divide-y divide-gray-50">
            {items.map(item => (
              <div key={item.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50">
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.nome}</p>
                  <p className="text-xs text-gray-400">/{ENTITY}/{item.slug}</p>
                </div>
                <button onClick={() => remove(item.id)} className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 size={14}/>
                </button>
              </div>
            ))}
            {items.length === 0 && <p className="text-center text-gray-400 py-8 text-sm">Nenhum registro ainda.</p>}
          </div>
        )}
      </div>
    </div>
  )
}
