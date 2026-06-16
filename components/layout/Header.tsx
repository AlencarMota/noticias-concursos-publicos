'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Search, Menu, X, ChevronDown } from 'lucide-react'
import { useRouter } from 'next/navigation'

const navItems = [
  { label: 'Início', href: '/' },
  { label: 'Concursos Abertos', href: '/concursos-abertos' },
  { label: 'Concursos Previstos', href: '/concursos-previstos' },
  { label: 'Notícias', href: '/noticias' },
  {
    label: 'Filtrar',
    href: '#',
    children: [
      { label: 'Por Banca', href: '/bancas' },
      { label: 'Por Órgão', href: '/orgaos' },
      { label: 'Por Estado', href: '/estados' },
      { label: 'Por Área', href: '/areas' },
    ],
  },
  { label: 'Sobre', href: '/sobre' },
]

const estados = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQ, setSearchQ] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const router = useRouter()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (searchQ.trim()) {
      router.push(`/busca?q=${encodeURIComponent(searchQ.trim())}`)
      setSearchOpen(false)
      setSearchQ('')
    }
  }

  return (
    <>
      {/* Top bar */}
      <div style={{ background: 'var(--navy)' }} className="text-white text-xs py-1">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <span>O portal mais completo de concursos públicos do Brasil</span>
          <div className="flex gap-4">
            <Link href="/sobre" className="hover:text-orange-400 transition-colors">Sobre</Link>
            <Link href="/contato" className="hover:text-orange-400 transition-colors">Contato</Link>
          </div>
        </div>
      </div>

      {/* States bar */}
      <div style={{ background: '#162236' }} className="text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 py-1 overflow-x-auto scrollbar-hide">
            <span className="text-gray-400 text-xs mr-2 whitespace-nowrap">NACIONAL</span>
            {estados.map(uf => (
              <Link
                key={uf}
                href={`/estado/${uf.toLowerCase()}`}
                className="text-xs px-2 py-0.5 rounded hover:bg-orange-500 hover:text-white transition-colors whitespace-nowrap font-medium"
              >
                {uf}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div style={{ background: 'var(--navy)' }} className="text-white px-3 py-1.5 rounded font-bold text-sm">
                <span className="text-orange-400">NCP</span>
              </div>
              <div>
                <div className="font-bold text-sm leading-tight" style={{ color: 'var(--navy)' }}>Notícias Concursos</div>
                <div className="text-xs text-gray-500 leading-tight">Públicos</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.label} className="relative group">
                    <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors">
                      {item.label} <ChevronDown size={14} />
                    </button>
                    <div className="absolute top-full left-0 bg-white border border-gray-200 rounded-lg shadow-xl py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                      {item.children.map(child => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Search + mobile */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Buscar"
              >
                <Search size={20} className="text-gray-600" />
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Search bar */}
          {searchOpen && (
            <div className="pb-3">
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  autoFocus
                  type="text"
                  value={searchQ}
                  onChange={e => setSearchQ(e.target.value)}
                  placeholder="Buscar concursos, editais, notícias..."
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <button
                  type="submit"
                  style={{ background: 'var(--accent)' }}
                  className="text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Buscar
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm font-medium text-gray-700 hover:text-orange-600"
                  >
                    {item.label}
                  </Link>
                  {item.children?.map(child => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 pl-4 text-sm text-gray-500 hover:text-orange-600"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  )
}
