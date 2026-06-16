'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Newspaper, Upload, Settings, LogOut, Menu, X, Building2, MapPin, Layers, Tag } from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Notícias', href: '/admin/noticias', icon: Newspaper },
  { label: 'Importar / IA', href: '/admin/importar', icon: Upload },
  { label: 'Bancas', href: '/admin/bancas', icon: Building2 },
  { label: 'Órgãos', href: '/admin/orgaos', icon: Building2 },
  { label: 'Áreas', href: '/admin/areas', icon: Tag },
  { label: 'Categorias', href: '/admin/categorias', icon: Layers },
  { label: 'Configurações', href: '/admin/configuracoes', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  if (pathname === '/admin/login') return <>{children}</>

  return (
    <div className="min-h-screen flex" style={{ background: '#f1f5f9' }}>
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-56 flex-col flex transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{ background: 'var(--navy)' }}>
        <div className="p-5 border-b border-gray-700">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-orange-500 text-white px-2 py-1 rounded font-bold text-xs">NCP</div>
            <span className="text-white text-sm font-semibold">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {navItems.map(item => {
            const active = pathname.startsWith(item.href)
            return (
              <Link key={item.href} href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-orange-500 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>
                <item.icon size={16} />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-3 border-t border-gray-700">
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:bg-red-900 hover:text-red-300 transition-colors w-full">
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:ml-56 min-h-screen flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 sticky top-0 z-20">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-1.5 rounded hover:bg-gray-100">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h1 className="font-semibold text-gray-800 text-sm">
            {navItems.find(n => pathname.startsWith(n.href))?.label || 'Admin'}
          </h1>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/" target="_blank" className="text-xs text-gray-500 hover:text-orange-600 transition-colors">
              Ver site ↗
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
