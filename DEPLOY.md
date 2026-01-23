# 🚀 Guia de Deploy

## Opção 1: Deploy na Vercel (Recomendado) ⭐

A Vercel é a plataforma criada pelos desenvolvedores do Next.js e oferece a melhor experiência para projetos Next.js.

### Passos:

#### 1. Criar repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique em "New repository"
3. Dê um nome ao seu projeto (ex: "meu-streaming-app")
4. Deixe como **público** ou **privado**
5. **NÃO** inicialize com README, .gitignore ou licença
6. Clique em "Create repository"

#### 2. Enviar código para o GitHub

No terminal do seu computador, execute:

```bash
# Remover origin antigo
git remote remove origin

# Adicionar novo repositório (substitua SEU-USUARIO e SEU-REPO)
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git

# Enviar código
git branch -M main
git push -u origin main
```

#### 3. Deploy na Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta do GitHub
3. Clique em "Add New Project"
4. Selecione seu repositório
5. Configure as variáveis de ambiente:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://hgunuvmenjztajcnzbkx.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhndW51dm1lbmp6dGFqY256Ymt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwMjMwNTYsImV4cCI6MjA4NDU5OTA1Nn0.mRPV5KYBpcmb562B49xFLFwIfZm3i3l9nOlK8OZuNz0`
   - `SUPABASE_SERVICE_ROLE_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhndW51dm1lbmp6dGFqY256Ymt4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTAyMzA1NiwiZXhwIjoyMDg0NTk5MDU2fQ.50voBB-4_VaLR6ZaKBURzSwKwrfg-ZbfRlIrQBGlpyo`
6. Clique em "Deploy"
7. Aguarde 2-3 minutos ⏳
8. Pronto! Seu app estará online 🎉

**Vantagens da Vercel:**
- ✅ Deploy automático a cada push no GitHub
- ✅ Preview de cada pull request
- ✅ HTTPS automático
- ✅ CDN global (super rápido)
- ✅ 100% grátis para projetos pessoais
- ✅ Logs e analytics integrados

---

## Opção 2: Deploy no Netlify

1. Acesse [netlify.com](https://netlify.com)
2. Faça login com GitHub
3. Clique em "Add new site" → "Import an existing project"
4. Selecione seu repositório no GitHub
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Adicione as mesmas variáveis de ambiente do passo 3 da Vercel
7. Clique em "Deploy"

---

## Opção 3: Deploy no Railway

1. Acesse [railway.app](https://railway.app)
2. Faça login com GitHub
3. Clique em "New Project" → "Deploy from GitHub repo"
4. Selecione seu repositório
5. Adicione as variáveis de ambiente
6. O Railway detectará automaticamente que é Next.js e fará o deploy

---

## ⚠️ Importante: Configuração do Supabase

Após o deploy, você precisa adicionar o domínio do seu app na lista de URLs permitidas do Supabase:

1. Acesse [supabase.com](https://supabase.com)
2. Entre no seu projeto
3. Vá em "Authentication" → "URL Configuration"
4. Adicione a URL do seu app em "Site URL"
5. Adicione também em "Redirect URLs":
   - `https://seu-app.vercel.app/*`
   - `https://seu-app.vercel.app/auth/callback`

---

## 🔧 Troubleshooting

### Build falha com erro de TypeScript
```bash
# Localmente, rode para verificar erros:
npm run build

# Se houver erros, corrija-os antes de fazer deploy
```

### Variáveis de ambiente não funcionam
- Certifique-se de que as variáveis começam com `NEXT_PUBLIC_` para serem acessíveis no navegador
- Após adicionar variáveis, faça um novo deploy (Vercel: Settings → Redeploy)

### Página 404 no deploy
- Verifique se o build rodou com sucesso
- Verifique os logs no painel da plataforma

---

## 📊 Após o Deploy

Seu app estará disponível em uma URL como:
- Vercel: `https://seu-projeto.vercel.app`
- Netlify: `https://seu-projeto.netlify.app`
- Railway: `https://seu-projeto.up.railway.app`

Você pode configurar um domínio personalizado nas configurações da plataforma!

---

**Recomendação:** Use a **Vercel** para a melhor experiência com Next.js! 🚀
