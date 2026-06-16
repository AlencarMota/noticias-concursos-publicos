import { NextRequest, NextResponse } from 'next/server'

export const maxDuration = 120

export async function POST(req: NextRequest) {
  try {
    const { texto, quantidade, instrucoes } = await req.json()
    if (!texto) return NextResponse.json({ error: 'Texto é obrigatório' }, { status: 400 })

    const qtd = Math.min(Math.max(parseInt(quantidade) || 5, 1), 50)

    const systemPrompt = `Você é um redator especializado em concursos públicos brasileiros. 
Sua tarefa é gerar artigos de notícias sobre concursos públicos em formato JSON.

REGRAS OBRIGATÓRIAS:
- Retorne APENAS um array JSON válido, sem texto adicional
- Gere exatamente ${qtd} artigos de notícias diferentes
- Cada artigo deve ter conteúdo HTML completo com no mínimo 300 palavras
- Use os dados do texto fornecido como base
- Varie os títulos, conteúdos e detalhes para cada artigo
- Use as áreas disponíveis: Tribunais, Policiais, Administrativos, Fiscais, Controle e Gestão, Saúde, Bancários, Educação, Legislativos, Ministério Público
- Use siglas de estado brasileiro reais (SP, RJ, MG, etc.)
- tipo pode ser: "Notícia", "Aberto" ou "Previsto"

FORMATO OBRIGATÓRIO para cada item:
{
  "titulo": "string",
  "resumo": "string (1-2 frases)",
  "conteudo": "string (HTML com p, h2, h3, ul, li, strong)",
  "imagem": null,
  "estado": "sigla do estado ou null",
  "banca": "nome da banca ou null",
  "orgao": "nome do órgão ou null",
  "vagas": número ou null,
  "salario": "valor em reais ou null",
  "escolaridade": "Fundamental/Médio/Superior ou null",
  "area": "nome da área ou null",
  "tipo": "Notícia|Aberto|Previsto",
  "data_publicacao": "2026-06-16T00:00:00Z",
  "autor": "nome do autor"
}`

    const userPrompt = `Com base nas informações abaixo, gere ${qtd} artigos de notícias sobre concursos públicos.
${instrucoes ? `Instruções adicionais: ${instrucoes}` : ''}

CONTEÚDO BASE:
${texto.slice(0, 8000)}

Gere os ${qtd} artigos agora:`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 8000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    })

    if (!response.ok) throw new Error(`API error: ${response.status}`)
    const data = await response.json()
    const text = data.content?.[0]?.text || ''

    // Parse JSON from response
    let noticias = []
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      noticias = JSON.parse(jsonMatch[0])
    } else {
      throw new Error('Não foi possível extrair JSON da resposta')
    }

    return NextResponse.json({ success: true, noticias, total: noticias.length })
  } catch (err) {
    return NextResponse.json({ error: 'Erro ao gerar com IA: ' + String(err) }, { status: 500 })
  }
}
