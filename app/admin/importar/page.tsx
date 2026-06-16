'use client'
import { useState, useRef } from 'react'
import { Upload, FileJson, Sparkles, CheckCircle, XCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'

interface ImportResult {
  success: boolean
  criados: number
  atualizados: number
  erros: number
  detalhes: { titulo: string; status: string; slug?: string; erro?: string }[]
}

export default function ImportarPage() {
  const [tab, setTab] = useState<'json' | 'ia'>('ia')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ImportResult | null>(null)
  const [error, setError] = useState('')
  const [jsonText, setJsonText] = useState('')
  const [iaTexto, setIaTexto] = useState('')
  const [iaQtd, setIaQtd] = useState(5)
  const [iaInstrucoes, setIaInstrucoes] = useState('')
  const [iaPreview, setIaPreview] = useState<Record<string,unknown>[] | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const [step, setStep] = useState<'idle' | 'generating' | 'importing' | 'done'>('idle')
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleJsonImport() {
    setLoading(true); setError(''); setResult(null); setStep('importing')
    try {
      let noticias
      try { noticias = JSON.parse(jsonText) } catch { throw new Error('JSON inválido. Verifique a formatação.') }
      if (!Array.isArray(noticias)) throw new Error('O JSON deve ser um array de notícias.')
      const res = await fetch('/api/importar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noticias, nomeArquivo: 'importacao-manual.json' }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setResult(data); setStep('done')
    } catch(e) { setError(String(e)); setStep('idle') } finally { setLoading(false) }
  }

  async function handleFileLoad(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return
    const text = await file.text()
    setJsonText(text)
  }

  async function handleIaGenerate() {
    if (!iaTexto.trim()) { setError('Cole um texto ou informações base para gerar os artigos.'); return }
    setLoading(true); setError(''); setIaPreview(null); setStep('generating')
    try {
      const res = await fetch('/api/importar-ia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: iaTexto, quantidade: iaQtd, instrucoes: iaInstrucoes }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setIaPreview(data.noticias)
      setStep('idle')
    } catch(e) { setError(String(e)); setStep('idle') } finally { setLoading(false) }
  }

  async function handleIaImport() {
    if (!iaPreview) return
    setLoading(true); setStep('importing')
    try {
      const res = await fetch('/api/importar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noticias: iaPreview, nomeArquivo: 'importacao-ia.json' }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setResult(data); setIaPreview(null); setStep('done')
    } catch(e) { setError(String(e)); setStep('idle') } finally { setLoading(false) }
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Importar Notícias</h2>
        <p className="text-gray-500 text-sm mt-1">Gere artigos com IA ou importe via JSON</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => { setTab('ia'); setResult(null); setError('') }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === 'ia' ? 'bg-orange-500 text-white shadow' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
          <Sparkles size={15}/> Gerar com IA
        </button>
        <button onClick={() => { setTab('json'); setResult(null); setError('') }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === 'json' ? 'bg-orange-500 text-white shadow' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
          <FileJson size={15}/> Upload JSON
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-5 flex items-start gap-2">
          <XCircle size={16} className="mt-0.5 flex-shrink-0"/>{error}
        </div>
      )}

      {/* Success result */}
      {result && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle size={20} className="text-green-600"/>
            <h3 className="font-bold text-green-800">Importação concluída!</h3>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-white rounded-lg p-3 text-center border border-green-100">
              <div className="text-2xl font-bold text-green-600">{result.criados}</div>
              <div className="text-xs text-gray-500">Criados</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border border-green-100">
              <div className="text-2xl font-bold text-blue-600">{result.atualizados}</div>
              <div className="text-xs text-gray-500">Atualizados</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border border-green-100">
              <div className="text-2xl font-bold text-red-500">{result.erros}</div>
              <div className="text-xs text-gray-500">Erros</div>
            </div>
          </div>
          {result.detalhes?.length > 0 && (
            <button onClick={() => setShowDetails(!showDetails)} className="text-sm text-green-700 flex items-center gap-1 hover:underline">
              {showDetails ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
              {showDetails ? 'Ocultar' : 'Ver'} detalhes ({result.detalhes.length} registros)
            </button>
          )}
          {showDetails && (
            <div className="mt-3 max-h-48 overflow-y-auto space-y-1">
              {result.detalhes.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-xs py-1 border-b border-green-100">
                  {d.status === 'criado' && <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"/>}
                  {d.status === 'atualizado' && <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"/>}
                  {d.status === 'erro' && <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0"/>}
                  <span className="text-gray-700 flex-1">{d.titulo}</span>
                  <span className={`font-medium ${d.status === 'criado' ? 'text-green-600' : d.status === 'atualizado' ? 'text-blue-600' : 'text-red-600'}`}>{d.status}</span>
                </div>
              ))}
            </div>
          )}
          <button onClick={() => { setResult(null); setStep('idle') }} className="mt-4 text-sm text-orange-600 hover:underline font-medium">
            ← Nova importação
          </button>
        </div>
      )}

      {/* IA Tab */}
      {tab === 'ia' && !result && (
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start gap-3 mb-5">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles size={20} className="text-orange-500"/>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Geração em Lote com IA</h3>
                <p className="text-sm text-gray-500 mt-0.5">Cole qualquer texto (notícia, edital, lista de concursos) e a IA gera múltiplos artigos prontos para publicar.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Texto base <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={iaTexto}
                  onChange={e => setIaTexto(e.target.value)}
                  rows={8}
                  placeholder="Cole aqui qualquer texto sobre concursos: editais, listas de vagas, notícias, informações de bancas, etc. Quanto mais detalhes, melhores os artigos gerados."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantidade de artigos</label>
                  <div className="flex items-center gap-3">
                    <input type="range" min={1} max={50} value={iaQtd} onChange={e => setIaQtd(parseInt(e.target.value))}
                      className="flex-1 accent-orange-500"/>
                    <span className="w-12 text-center bg-orange-50 border border-orange-200 rounded-lg py-1 text-sm font-bold text-orange-700">{iaQtd}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Máximo: 50 artigos por importação</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Instruções adicionais (opcional)</label>
                  <input type="text" value={iaInstrucoes} onChange={e => setIaInstrucoes(e.target.value)}
                    placeholder="Ex: foco em MG, estilo jornalístico, nível superior..."
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"/>
                </div>
              </div>

              <button onClick={handleIaGenerate} disabled={loading || !iaTexto.trim()}
                className="w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60 transition-opacity"
                style={{background:'var(--accent)'}}>
                {loading && step === 'generating' ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/> Gerando {iaQtd} artigos com IA...</>
                ) : (
                  <><Sparkles size={16}/> Gerar {iaQtd} artigo{iaQtd > 1 ? 's' : ''} com IA</>
                )}
              </button>
            </div>
          </div>

          {/* Preview */}
          {iaPreview && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-500"/>
                  {iaPreview.length} artigos gerados — pronto para publicar
                </h3>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-2 mb-5">
                {iaPreview.map((n: Record<string,unknown>, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold flex-shrink-0">{i+1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 line-clamp-1">{String(n.titulo || '')}</p>
                      <div className="flex gap-3 mt-0.5 text-xs text-gray-500">
                        {n.tipo !== undefined && <span className={`font-medium ${String(n.tipo) === 'Aberto' ? 'text-green-600' : String(n.tipo) === 'Previsto' ? 'text-orange-600' : 'text-blue-600'}`}>{String(n.tipo)}</span>}
                        {n.estado !== undefined && <span>📍 {String(n.estado)}</span>}
                        {n.vagas !== undefined && <span>👥 {String(n.vagas)} vagas</span>}
                        {n.area !== undefined && <span>🏷️ {String(n.area)}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={handleIaImport} disabled={loading}
                  className="flex-1 py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60"
                  style={{background:'#16a34a'}}>
                  {loading && step === 'importing' ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/> Publicando...</>
                  ) : (
                    <><Upload size={16}/> Publicar {iaPreview.length} artigos agora</>
                  )}
                </button>
                <button onClick={() => setIaPreview(null)} className="px-4 py-3 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                  Descartar
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* JSON Tab */}
      {tab === 'json' && !result && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload de arquivo JSON</label>
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition-all">
              <Upload size={32} className="mx-auto text-gray-400 mb-2"/>
              <p className="text-sm font-medium text-gray-600">Clique para selecionar um arquivo JSON</p>
              <p className="text-xs text-gray-400 mt-1">Formato: array de notícias</p>
            </div>
            <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleFileLoad}/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Ou cole o JSON diretamente</label>
            <textarea
              value={jsonText}
              onChange={e => setJsonText(e.target.value)}
              rows={10}
              placeholder={'[\n  {\n    "titulo": "Concurso TRF6 terá edital em 2026",\n    "resumo": "...",\n    "conteudo": "<p>...</p>",\n    "estado": "MG",\n    "banca": "Cebraspe",\n    "tipo": "Previsto",\n    "vagas": 150\n  }\n]'}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
            />
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-xs text-blue-700">
            <AlertCircle size={14} className="inline mr-1"/> Campos disponíveis: titulo*, resumo, conteudo, imagem, estado (sigla), banca, orgao, vagas, salario, escolaridade, area, tipo (Notícia/Aberto/Previsto), data_publicacao, autor
          </div>

          <button onClick={handleJsonImport} disabled={loading || !jsonText.trim()}
            className="w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60"
            style={{background:'var(--accent)'}}>
            {loading && step === 'importing' ? (
              <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/> Importando...</>
            ) : (
              <><Upload size={16}/> Importar Notícias</>
            )}
          </button>
        </div>
      )}
    </div>
  )
}
