import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET() {
  const supabase = createServiceClient()
  const { data } = await supabase.from('configuracoes').select('*').order('chave')
  return NextResponse.json(data || [])
}

export async function POST(req: NextRequest) {
  const { configs } = await req.json()
  const supabase = createServiceClient()
  const updates = Object.entries(configs).map(([chave, valor]) => ({ chave, valor: String(valor || '') }))
  for (const u of updates) {
    await supabase.from('configuracoes').upsert(u, { onConflict: 'chave' })
  }
  return NextResponse.json({ success: true })
}
