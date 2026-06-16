#!/bin/bash
# Run this script to deploy to Vercel

echo "🚀 Portal Notícias Concursos Públicos - Deploy"
echo ""
echo "1. Faça login no Vercel:"
vercel login

echo ""
echo "2. Criando projeto no Vercel..."
vercel link --yes

echo ""
echo "3. Configurando variáveis de ambiente..."
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add NEXT_PUBLIC_SITE_URL production
vercel env add ADMIN_JWT_SECRET production

echo ""
echo "4. Fazendo deploy..."
vercel deploy --prod

echo ""
echo "✅ Deploy concluído!"
