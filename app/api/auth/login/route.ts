import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminLogin, createAdminToken, ADMIN_COOKIE_NAME } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 })

    const user = await verifyAdminLogin(email, password)
    if (!user) return NextResponse.json({ error: 'Email ou senha incorretos' }, { status: 401 })

    const token = createAdminToken(user)
    const res = NextResponse.json({ success: true, user })
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60,
      path: '/',
    })
    return res
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
