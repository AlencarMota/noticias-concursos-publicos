import { createServiceClient } from './supabase'

const ADMIN_COOKIE = 'ncp_admin_session'
const SECRET = process.env.ADMIN_JWT_SECRET || 'ncp_admin_secret_2026_secure'

export interface AdminSession {
  id: string
  email: string
  nome: string
  role: string
  exp: number
}

// Simple base64-based token (not real JWT, but sufficient for this use case)
export function createAdminToken(payload: Omit<AdminSession, 'exp'>): string {
  const session: AdminSession = { ...payload, exp: Date.now() + 24 * 60 * 60 * 1000 }
  const data = JSON.stringify(session)
  const encoded = Buffer.from(data).toString('base64url')
  const sig = Buffer.from(`${encoded}.${SECRET}`).toString('base64url').slice(0, 16)
  return `${encoded}.${sig}`
}

export function verifyAdminToken(token: string): AdminSession | null {
  try {
    const [encoded, sig] = token.split('.')
    const expectedSig = Buffer.from(`${encoded}.${SECRET}`).toString('base64url').slice(0, 16)
    if (sig !== expectedSig) return null

    const data = JSON.parse(Buffer.from(encoded, 'base64url').toString())
    if (Date.now() > data.exp) return null
    return data as AdminSession
  } catch {
    return null
  }
}

export async function verifyAdminLogin(email: string, password: string) {
  const supabase = createServiceClient()
  const { data, error } = await supabase.rpc('verify_admin_login', {
    p_email: email,
    p_password: password,
  })
  if (error || !data || data.length === 0) return null
  return data[0] as { id: string; email: string; nome: string; role: string }
}

export const ADMIN_COOKIE_NAME = ADMIN_COOKIE
