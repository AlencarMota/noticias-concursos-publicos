#!/bin/bash
# 🚀 DEPLOY AUTOMÁTICO - Notícias Concursos Públicos
# Execute este script no seu terminal local após extrair o ZIP

set -e
echo "🏛️ Portal Notícias Concursos Públicos - Deploy Automático"
echo "=========================================================="

# Check dependencies
command -v git >/dev/null 2>&1 || { echo "❌ Git não encontrado. Instale em https://git-scm.com/"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "❌ Node.js não encontrado. Instale em https://nodejs.org/"; exit 1; }

echo ""
echo "📦 Instalando dependências..."
npm install

echo ""
echo "🔑 Para o deploy, você precisa de:"
echo "   1. Conta no Vercel (vercel.com)"
echo "   2. Service Role Key do Supabase"
echo ""
echo "📋 Supabase Service Role Key:"
echo "   Acesse: https://supabase.com/dashboard/project/ywjahnbhzqigbdscntgw/settings/api"
echo "   Copie a chave 'service_role'"
echo ""
read -p "Cole sua SUPABASE_SERVICE_ROLE_KEY aqui: " SERVICE_KEY

if [ -z "$SERVICE_KEY" ]; then
  echo "❌ Service Role Key é obrigatória"
  exit 1
fi

echo ""
echo "🚀 Instalando Vercel CLI..."
npm install -g vercel

echo ""
echo "🔐 Fazendo login no Vercel..."
vercel login

echo ""
echo "⚙️ Configurando variáveis de ambiente..."
echo "ywjahnbhzqigbdscntgw.supabase.co" | vercel env add NEXT_PUBLIC_SUPABASE_URL production --yes 2>/dev/null || \
  vercel env rm NEXT_PUBLIC_SUPABASE_URL production --yes 2>/dev/null && \
  echo "https://ywjahnbhzqigbdscntgw.supabase.co" | vercel env add NEXT_PUBLIC_SUPABASE_URL production

echo "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3amFobmJoenFpZ2Jkc2NudGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2MTk1NDMsImV4cCI6MjA5NzE5NTU0M30.0p2rDPGdbvBD4coa2jpzvAdKt3Lac5ijKCqN7H9JcfQ" | vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production

echo "$SERVICE_KEY" | vercel env add SUPABASE_SERVICE_ROLE_KEY production

echo "ncp_admin_secret_2026_secure" | vercel env add ADMIN_JWT_SECRET production

echo ""
echo "🚀 Fazendo deploy para produção..."
vercel deploy --prod

echo ""
echo "✅ Deploy concluído!"
echo ""
echo "🔐 Acesso ao Admin:"
echo "   URL: [seu-site]/admin/login"
echo "   Email: alencarmota.creator@gmail.com"
echo "   Senha: 36380571"
