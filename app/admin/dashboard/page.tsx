'use client'
import { useEffect, useState } from 'react'
import { Newspaper, CheckCircle, Clock, MapPin, Eye } from 'lucide-react'

interface Stats {
  total_noticias: number
  total_abertos: number
  total_previstos: number
  total_estados: number
  total_visualizacoes: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/stats').then(r => r.json()).then(d => { setStats(d); setLoading(false) })
  }, [])

  const cards = [
    { label: 'Total de Notícias', value: stats?.total_noticias || 0, icon: Newspaper, color: 'bg-blue-500' },
    { label: 'Concursos Abertos', value: stats?.total_abertos || 0, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Concursos Previstos', value: stats?.total_previstos || 0, icon: Clock, color: 'bg-orange-500' },
    { label: 'Estados Cobertos', value: stats?.total_estados || 0, icon: MapPin, color: 'bg-purple-500' },
    { label: 'Visualizações', value: stats?.total_visualizacoes || 0, icon: Eye, color: 'bg-pink-500' },
  ]

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 text-sm mt-1">Visão geral do portal</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map(card => (
          <div key={card.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className={`w-10 h-10 ${card.color} rounded-lg flex items-center justify-center mb-3`}>
              <card.icon size={20} className="text-white"/>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : card.value.toLocaleString('pt-BR')}
            </div>
            <div className="text-sm text-gray-500 mt-0.5">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href="/admin/importar" className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-orange-300 hover:border-orange-500 hover:bg-orange-50 transition-all group">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
              <Newspaper size={20} className="text-orange-600"/>
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Importar com IA</p>
              <p className="text-xs text-gray-500">Gerar artigos em lote</p>
            </div>
          </a>
          <a href="/admin/noticias" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Newspaper size={20} className="text-blue-600"/>
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Gerenciar Notícias</p>
              <p className="text-xs text-gray-500">Editar e publicar</p>
            </div>
          </a>
          <a href="/admin/configuracoes" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Eye size={20} className="text-purple-600"/>
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Configurações</p>
              <p className="text-xs text-gray-500">Site e AdSense</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
