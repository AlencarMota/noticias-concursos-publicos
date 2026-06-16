export interface Noticia {
  id: string
  titulo: string
  slug: string
  resumo?: string
  conteudo?: string
  imagem?: string
  imagem_alt?: string
  autor: string
  status: 'publicado' | 'rascunho' | 'arquivado'
  tipo: 'Notícia' | 'Aberto' | 'Previsto'
  destaque: boolean
  estado_id?: string
  banca_id?: string
  orgao_id?: string
  area_id?: string
  categoria_id?: string
  vagas?: number
  salario?: string
  escolaridade?: string
  data_publicacao: string
  data_atualizacao: string
  visualizacoes: number
  meta_title?: string
  meta_description?: string
  created_at: string
  updated_at: string
  // Joined
  estado?: Estado
  banca?: Banca
  orgao?: Orgao
  area?: Area
  categoria?: Categoria
  tags?: Tag[]
}

export interface Area {
  id: string
  nome: string
  slug: string
  icone?: string
}

export interface Estado {
  id: string
  nome: string
  sigla: string
  regiao?: string
}

export interface Banca {
  id: string
  nome: string
  slug: string
  site?: string
}

export interface Orgao {
  id: string
  nome: string
  slug: string
  sigla?: string
}

export interface Categoria {
  id: string
  nome: string
  slug: string
  descricao?: string
}

export interface Tag {
  id: string
  nome: string
  slug: string
}

export interface Configuracao {
  id: string
  chave: string
  valor?: string
}

export interface Pagina {
  id: string
  titulo: string
  slug: string
  conteudo?: string
  meta_title?: string
  meta_description?: string
  publicado: boolean
}

export interface Importacao {
  id: string
  nome_arquivo?: string
  total_registros: number
  criados: number
  atualizados: number
  erros: number
  detalhes?: Record<string, unknown>[]
  status: string
  created_at: string
}

export interface DashboardStats {
  total_noticias: number
  total_abertos: number
  total_previstos: number
  total_estados: number
  total_visualizacoes: number
}

export interface JsonNoticia {
  titulo: string
  resumo?: string
  conteudo?: string
  imagem?: string
  estado?: string
  banca?: string
  orgao?: string
  vagas?: number
  salario?: string
  escolaridade?: string
  area?: string
  tipo?: string
  data_publicacao?: string
  autor?: string
  tags?: string[]
  destaque?: boolean
}
