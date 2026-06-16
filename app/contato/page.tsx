import { createServiceClient } from '@/lib/supabase'
import PublicLayout from '@/components/layout/PublicLayout'

export default async function Page() {
  const supabase = createServiceClient()
  const { data } = await supabase.from('paginas').select('*').eq('slug','contato').single()
  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-6" style={{color:'var(--navy)'}}>{data?.titulo || 'contato'}</h1>
        <div className="article-content prose max-w-none" dangerouslySetInnerHTML={{__html: data?.conteudo || ''}}/>
      </div>
    </PublicLayout>
  )
}
