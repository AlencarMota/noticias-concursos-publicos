import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET() {
  const supabase = createServiceClient()
  const { data } = await supabase.rpc('get_dashboard_stats')
  return NextResponse.json(data || {})
}
