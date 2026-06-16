# 🏛️ Notícias Concursos Públicos

Portal completo de notícias sobre concursos públicos com:
- ✅ Geração de artigos em lote com IA (1-50 artigos de uma vez)
- ✅ Import via JSON
- ✅ Design profissional (azul escuro + laranja)
- ✅ SEO completo, Sitemap, Schema.org
- ✅ Painel Admin completo
- ✅ Banco Supabase já configurado

## Supabase já configurado!

**Projeto:** `ywjahnbhzqigbdscntgw` (sa-east-1 - São Paulo)
**Admin:** alencarmota.creator@gmail.com / 36380571

## 🔑 Você só precisa de:

### 1. Service Role Key do Supabase
Acesse: https://supabase.com/dashboard/project/ywjahnbhzqigbdscntgw/settings/api
Copie a chave `service_role`

### 2. Deploy no Vercel
Acesse: https://vercel.com/new
- Faça upload do ZIP ou conecte ao GitHub
- Configure as variáveis de ambiente abaixo

## ⚙️ Variáveis de Ambiente (Vercel)

| Variável | Valor |
|----------|-------|
| NEXT_PUBLIC_SUPABASE_URL | https://ywjahnbhzqigbdscntgw.supabase.co |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3amFobmJoenFpZ2Jkc2NudGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2MTk1NDMsImV4cCI6MjA5NzE5NTU0M30.0p2rDPGdbvBD4coa2jpzvAdKt3Lac5ijKCqN7H9JcfQ |
| SUPABASE_SERVICE_ROLE_KEY | [pegar no Supabase > Settings > API] |
| NEXT_PUBLIC_SITE_URL | https://[seu-projeto].vercel.app |
| ADMIN_JWT_SECRET | ncp_admin_secret_2026_secure |

## 📱 Como usar Import por IA

1. Login: `/admin/login`  
2. Vá em **Importar / IA**
3. Cole qualquer texto sobre concursos
4. Defina quantos artigos quer (até 50)
5. Clique **Gerar com IA** → **Publicar**

## 🏗️ Estrutura

```
app/
├── page.tsx           # Home
├── noticia/[slug]/    # Artigo individual
├── concursos-abertos/ # Listagem de abertos
├── concursos-previstos/
├── estado/[sigla]/    # Por estado
├── banca/[slug]/      # Por banca
├── area/[slug]/       # Por área
├── busca/             # Busca
├── admin/             # Painel admin
│   ├── login/
│   ├── dashboard/
│   ├── noticias/
│   ├── importar/      # ⭐ Import por IA
│   ├── bancas/
│   ├── orgaos/
│   ├── areas/
│   └── configuracoes/
└── api/
    ├── auth/login|logout
    ├── importar/      # Import JSON
    ├── importar-ia/   # IA geração
    └── admin/         # CRUD admin
```
