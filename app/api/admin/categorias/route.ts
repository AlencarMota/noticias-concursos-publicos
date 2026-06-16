import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { generateSlug } from '@/lib/utils'

const TABLE = 'categorias'

export async function GET() {
  const supabase = createServiceClient()
  const { data } = await supabase.from(TABLE).select('*').order('nome')
  return NextResponse.json(data || [])
}

export async function POST(req: NextRequest) {
  const { nome } = await req.json()
  if (!nome?.trim()) return NextResponse.json({ error: 'Nome obrigatório' }, { status: 400 })
  const supabase = createServiceClient()
  const slug = generateSlug(nome.trim())
  const { data, error } = await supabase.from(TABLE).insert({ nome: nome.trim(), slug }).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json()
  const supabase = createServiceClient()
  await supabase.from(TABLE).delete().eq('id', id)
  return NextResponse.json({ success: true })
}
