# Deploy Instructions

## 1. Get Your Supabase Service Role Key

Go to: https://supabase.com/dashboard/project/ywjahnbhzqigbdscntgw/settings/api

Copy the **service_role** key (not the anon key).

## 2. Push to GitHub

```bash
# Create a new repo at github.com then:
git remote add origin https://github.com/YOUR_USERNAME/noticias-concursos.git
git push -u origin main
```

## 3. Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel deploy --prod
```

When prompted, set these environment variables:
- NEXT_PUBLIC_SUPABASE_URL = https://ywjahnbhzqigbdscntgw.supabase.co
- NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3amFobmJoenFpZ2Jkc2NudGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2MTk1NDMsImV4cCI6MjA5NzE5NTU0M30.0p2rDPGdbvBD4coa2jpzvAdKt3Lac5ijKCqN7H9JcfQ
- SUPABASE_SERVICE_ROLE_KEY = [Cole sua service_role key aqui]
- NEXT_PUBLIC_SITE_URL = https://[seu-projeto].vercel.app
- ADMIN_JWT_SECRET = ncp_admin_secret_2026_secure

## 4. Admin Access

URL: https://[seu-site]/admin/login
Email: alencarmota.creator@gmail.com
Senha: 36380571
