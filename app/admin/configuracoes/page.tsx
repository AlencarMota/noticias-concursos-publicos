'use client'
import { useEffect, useState } from 'react'
import { Save, CheckCircle } from 'lucide-react'

interface Config { chave: string; valor: string }

const GROUPS = [
  { label: '🌐 Site', keys: ['site_nome','site_descricao'] },
  { label: '📊 Google Analytics', keys: ['google_analytics','google_search_console'] },
  { label: '💰 AdSense - Home', keys: ['adsense_header','adsense_home_topo','adsense_home_meio','adsense_home_rodape'] },
  { label: '📰 AdSense - Notícias', keys: ['adsense_noticia_antes','adsense_noticia_meio','adsense_noticia_apos'] },
  { label: '📱 Redes Sociais', keys: ['redes_facebook','redes_instagram','redes_twitter','redes_youtube','redes_tiktok','redes_linkedin'] },
]
const LABELS: Record<string,string> = {
  site_nome:'Nome do Site', site_descricao:'Descrição do Site',
  google_analytics:'Google Analytics ID (G-XXXXXX)', google_search_console:'Google Search Console (meta tag)',
  adsense_header:'Código AdSense Cabeçalho', adsense_home_topo:'AdSense Home Topo', adsense_home_meio:'AdSense Home Meio', adsense_home_rodape:'AdSense Home Rodapé',
  adsense_noticia_antes:'AdSense Antes do Conteúdo', adsense_noticia_meio:'AdSense Meio do Conteúdo', adsense_noticia_apos:'AdSense Após o Conteúdo',
  redes_facebook:'Facebook URL', redes_instagram:'Instagram URL', redes_twitter:'Twitter/X URL', redes_youtube:'YouTube URL', redes_tiktok:'TikTok URL', redes_linkedin:'LinkedIn URL',
}

export default function ConfiguracoesPage() {
  const [configs, setConfigs] = useState<Record<string,string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/admin/configuracoes').then(r => r.json()).then(d => {
      const map: Record<string,string> = {}
      ;(d || []).forEach((c: Config) => { map[c.chave] = c.valor || '' })
      setConfigs(map); setLoading(false)
    })
  }, [])

  async function handleSave() {
    setSaving(true)
    await fetch('/api/admin/configuracoes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ configs }) })
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 3000)
  }

  if (loading) return <div className="text-gray-400 py-12 text-center">Carregando...</div>

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Configurações</h2>
          <p className="text-gray-500 text-sm mt-0.5">Gerencie as configurações do portal</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white disabled:opacity-60"
          style={{background: saved ? '#16a34a' : 'var(--accent)'}}>
          {saved ? <><CheckCircle size={15}/> Salvo!</> : saving ? 'Salvando...' : <><Save size={15}/> Salvar</>}
        </button>
      </div>

      <div className="space-y-6">
        {GROUPS.map(group => (
          <div key={group.label} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
              <h3 className="font-semibold text-gray-700 text-sm">{group.label}</h3>
            </div>
            <div className="p-5 space-y-4">
              {group.keys.map(key => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{LABELS[key] || key}</label>
                  {key.includes('adsense') || key.includes('analytics') || key.includes('console') ? (
                    <textarea value={configs[key] || ''} onChange={e => setConfigs(c => ({...c, [key]: e.target.value}))} rows={3}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"/>
                  ) : (
                    <input type="text" value={configs[key] || ''} onChange={e => setConfigs(c => ({...c, [key]: e.target.value}))}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
