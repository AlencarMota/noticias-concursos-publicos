import Link from 'next/link'

const estados = [
  { sigla: 'AC' }, { sigla: 'AL' }, { sigla: 'AM' }, { sigla: 'BA' },
  { sigla: 'CE' }, { sigla: 'DF' }, { sigla: 'GO' }, { sigla: 'MG' },
  { sigla: 'PA' }, { sigla: 'PR' }, { sigla: 'PE' }, { sigla: 'RJ' },
  { sigla: 'RS' }, { sigla: 'SC' }, { sigla: 'SP' },
]

const bancas = ['CEBRASPE','FGV','VUNESP','IBFC','IBADE','CONSULPLAN','AOCP','CESPE']
const areas = [
  { nome: 'Tribunais', slug: 'tribunais' },
  { nome: 'Policiais', slug: 'policiais' },
  { nome: 'Fiscais', slug: 'fiscais' },
  { nome: 'Administrativos', slug: 'administrativos' },
  { nome: 'Saúde', slug: 'saude' },
  { nome: 'Bancários', slug: 'bancarios' },
  { nome: 'Educação', slug: 'educacao' },
  { nome: 'Legislativos', slug: 'legislativos' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)' }} className="text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Concursos</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/concursos-abertos" className="hover:text-orange-400 transition-colors">Concursos Abertos</Link></li>
              <li><Link href="/concursos-previstos" className="hover:text-orange-400 transition-colors">Concursos Previstos</Link></li>
              <li><Link href="/noticias" className="hover:text-orange-400 transition-colors">Notícias</Link></li>
              <li><Link href="/estados" className="hover:text-orange-400 transition-colors">Por Estado</Link></li>
              <li><Link href="/areas" className="hover:text-orange-400 transition-colors">Por Área</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Estados</h3>
            <ul className="space-y-1.5 text-sm">
              {estados.slice(0, 8).map(e => (
                <li key={e.sigla}>
                  <Link href={`/estado/${e.sigla.toLowerCase()}`} className="hover:text-orange-400 transition-colors">
                    Concursos {e.sigla}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Bancas</h3>
            <ul className="space-y-1.5 text-sm">
              {bancas.map(b => (
                <li key={b}>
                  <Link href={`/banca/${b.toLowerCase().replace(/[\s\/]/g, '-')}`} className="hover:text-orange-400 transition-colors">{b}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Áreas</h3>
            <ul className="space-y-1.5 text-sm">
              {areas.map(a => (
                <li key={a.slug}>
                  <Link href={`/area/${a.slug}`} className="hover:text-orange-400 transition-colors">{a.nome}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
            <span>© {new Date().getFullYear()} Notícias Concursos Públicos</span>
            <Link href="/termos-de-uso" className="hover:text-white transition-colors">Termos de uso</Link>
            <Link href="/politica-de-privacidade" className="hover:text-white transition-colors">Política de privacidade</Link>
            <Link href="/politica-de-cookies" className="hover:text-white transition-colors">Cookies</Link>
            <Link href="/lgpd" className="hover:text-white transition-colors">LGPD</Link>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <a href="#" className="px-3 py-1.5 rounded bg-gray-700 hover:bg-blue-600 transition-colors font-semibold">FB</a>
            <a href="#" className="px-3 py-1.5 rounded bg-gray-700 hover:bg-sky-500 transition-colors font-semibold">TW</a>
            <a href="#" className="px-3 py-1.5 rounded bg-gray-700 hover:bg-pink-600 transition-colors font-semibold">IG</a>
            <a href="#" className="px-3 py-1.5 rounded bg-gray-700 hover:bg-red-600 transition-colors font-semibold">YT</a>
            <a href="#" className="px-3 py-1.5 rounded bg-gray-700 hover:bg-blue-700 transition-colors font-semibold">LI</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
