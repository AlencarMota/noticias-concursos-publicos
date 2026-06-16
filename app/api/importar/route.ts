import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { generateSlug } from '@/lib/utils'
import { JsonNoticia } from '@/types'

export const maxDuration = 60

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { noticias, nomeArquivo } = body as { noticias: JsonNoticia[]; nomeArquivo?: string }

    if (!Array.isArray(noticias) || noticias.length === 0) {
      return NextResponse.json({ error: 'JSON inválido ou vazio' }, { status: 400 })
    }

    const supabase = createServiceClient()
    const resultados = { criados: 0, atualizados: 0, erros: 0, detalhes: [] as Record<string, unknown>[] }

    for (const item of noticias) {
      try {
        if (!item.titulo) { resultados.erros++; continue }

        // Resolve or create: Estado
        let estadoId: string | null = null
        if (item.estado) {
          const sigla = item.estado.toUpperCase().trim().slice(0, 2)
          const { data: est } = await supabase.from('estados').select('id').eq('sigla', sigla).single()
          estadoId = est?.id || null
        }

        // Resolve or create: Banca
        let bancaId: string | null = null
        if (item.banca) {
          const bancaNome = item.banca.trim()
          const bancaSlug = generateSlug(bancaNome)
          const { data: banca } = await supabase.from('bancas').upsert({ nome: bancaNome, slug: bancaSlug }, { onConflict: 'slug', ignoreDuplicates: false }).select('id').single()
          bancaId = banca?.id || null
          if (!bancaId) {
            const { data: bExist } = await supabase.from('bancas').select('id').eq('slug', bancaSlug).single()
            bancaId = bExist?.id || null
          }
        }

        // Resolve or create: Orgao
        let orgaoId: string | null = null
        if (item.orgao) {
          const orgaoNome = item.orgao.trim()
          const orgaoSlug = generateSlug(orgaoNome)
          const { data: orgao } = await supabase.from('orgaos').upsert({ nome: orgaoNome, slug: orgaoSlug }, { onConflict: 'slug', ignoreDuplicates: false }).select('id').single()
          orgaoId = orgao?.id || null
          if (!orgaoId) {
            const { data: oExist } = await supabase.from('orgaos').select('id').eq('slug', orgaoSlug).single()
            orgaoId = oExist?.id || null
          }
        }

        // Resolve: Area
        let areaId: string | null = null
        if (item.area) {
          const areaSlug = generateSlug(item.area.trim().replace('Controle e Gestão', 'controle-gestao'))
          const { data: area } = await supabase.from('areas').select('id').eq('slug', areaSlug).single()
          areaId = area?.id || null
          if (!areaId) {
            const { data: area2 } = await supabase.from('areas').select('id').ilike('nome', `%${item.area.trim()}%`).single()
            areaId = area2?.id || null
          }
        }

        // Resolve: Categoria
        let categoriaId: string | null = null
        const tipo = item.tipo || 'Notícia'
        const catSlug = tipo === 'Aberto' ? 'concursos-abertos' : tipo === 'Previsto' ? 'concursos-previstos' : 'noticias'
        const { data: cat } = await supabase.from('categorias').select('id').eq('slug', catSlug).single()
        categoriaId = cat?.id || null

        // Generate slug
        const baseSlug = generateSlug(item.titulo)
        let finalSlug = baseSlug
        let suffix = 1
        while (true) {
          const { data: existing } = await supabase.from('noticias').select('id,slug').eq('slug', finalSlug).single()
          if (!existing) break
          // If same title, we'll update
          finalSlug = `${baseSlug}-${suffix++}`
          if (suffix > 99) break
        }

        const noticiaData = {
          titulo: item.titulo.trim(),
          slug: finalSlug,
          resumo: item.resumo?.trim() || null,
          conteudo: item.conteudo?.trim() || null,
          imagem: item.imagem?.trim() || null,
          autor: item.autor?.trim() || 'Redação',
          status: 'publicado',
          tipo: (['Aberto', 'Previsto', 'Notícia'].includes(tipo) ? tipo : 'Notícia') as 'Aberto' | 'Previsto' | 'Notícia',
          destaque: item.destaque || false,
          estado_id: estadoId,
          banca_id: bancaId,
          orgao_id: orgaoId,
          area_id: areaId,
          categoria_id: categoriaId,
          vagas: item.vagas || null,
          salario: item.salario?.toString().trim() || null,
          escolaridade: item.escolaridade?.trim() || null,
          data_publicacao: item.data_publicacao || new Date().toISOString(),
          data_atualizacao: new Date().toISOString(),
          meta_title: item.titulo.trim(),
          meta_description: item.resumo?.trim().slice(0, 160) || null,
        }

        // Check if exists by original slug
        const { data: existingBySlug } = await supabase.from('noticias').select('id').eq('slug', baseSlug).single()

        if (existingBySlug) {
          await supabase.from('noticias').update({ ...noticiaData, slug: baseSlug, updated_at: new Date().toISOString() }).eq('id', existingBySlug.id)
          resultados.atualizados++
          resultados.detalhes.push({ titulo: item.titulo, status: 'atualizado', slug: baseSlug })
        } else {
          await supabase.from('noticias').insert(noticiaData)
          resultados.criados++
          resultados.detalhes.push({ titulo: item.titulo, status: 'criado', slug: finalSlug })
        }
      } catch (err) {
        resultados.erros++
        resultados.detalhes.push({ titulo: item.titulo, status: 'erro', erro: String(err) })
      }
    }

    // Log import
    await supabase.from('importacoes').insert({
      nome_arquivo: nomeArquivo || 'importacao.json',
      total_registros: noticias.length,
      criados: resultados.criados,
      atualizados: resultados.atualizados,
      erros: resultados.erros,
      detalhes: resultados.detalhes,
      status: 'concluido',
    })

    return NextResponse.json({ success: true, ...resultados })
  } catch (err) {
    return NextResponse.json({ error: 'Erro na importação: ' + String(err) }, { status: 500 })
  }
}
