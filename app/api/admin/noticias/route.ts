import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const supabase = createServiceClient()
  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get('page') || '1')
  const perPage = 20
  const { data, count } = await supabase.from('noticias')
    .select('*, estado:estados(sigla), area:areas(nome), banca:bancas(nome)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range((page-1)*perPage, page*perPage-1)
  return NextResponse.json({ data: data||[], count: count||0 })
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json()
  const supabase = createServiceClient()
  await supabase.from('noticias').delete().eq('id', id)
  return NextResponse.json({ success: true })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const { id, ...updates } = body
  const supabase = createServiceClient()
  await supabase.from('noticias').update({ ...updates, updated_at: new Date().toISOString() }).eq('id', id)
  return NextResponse.json({ success: true })
}
