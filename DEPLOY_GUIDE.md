# 🚀 Guia de Deploy - VisionStream Pro

## ✅ Pré-requisitos Concluídos

- ✅ Código sem erros TypeScript
- ✅ Build de produção funcionando (7.5s)
- ✅ Banco de dados Supabase configurado
- ✅ Segurança RLS ativa
- ✅ Dados de teste prontos
- ✅ Repositório Git organizado

---

## 📋 Variáveis de Ambiente Necessárias

Antes de fazer o deploy, você precisa ter estas informações:

### 1. Supabase (Obrigatório)
```bash
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_aqui
```

**Onde encontrar:**
- Acesse: https://supabase.com/dashboard
- Selecione seu projeto
- Vá em: Settings → API
- Copie: Project URL e anon/public key

### 2. OpenAI (Opcional - para busca com IA)
```bash
OPENAI_API_KEY=sk-sua_chave_openai_aqui
```

**Onde encontrar:**
- Acesse: https://platform.openai.com/api-keys
- Crie uma nova chave se necessário

---

## 🚀 Deploy na Vercel

### Opção 1: Deploy Automático via Git (Recomendado)

1. **Acesse a Vercel**
   - Vá para: https://vercel.com
   - Faça login com sua conta

2. **Importe o Projeto**
   - Clique em "Add New" → "Project"
   - Selecione o repositório do VisionStream Pro
   - Clique em "Import"

3. **Configure o Projeto**
   - Framework Preset: **Next.js** (detectado automaticamente)
   - Root Directory: `./` (deixe padrão)
   - Build Command: `npm run build` (padrão)
   - Output Directory: `.next` (padrão)

4. **Adicione as Variáveis de Ambiente**
   - Clique em "Environment Variables"
   - Adicione uma por uma:
     ```
     NEXT_PUBLIC_SUPABASE_URL = https://seu-projeto.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY = sua_chave_aqui
     OPENAI_API_KEY = sk-sua_chave_aqui (opcional)
     ```

5. **Deploy!**
   - Clique em "Deploy"
   - Aguarde 2-3 minutos
   - Pronto! 🎉

---

### Opção 2: Deploy via CLI

```bash
# Instalar Vercel CLI (se ainda não tiver)
npm i -g vercel

# Fazer login
vercel login

# Deploy
vercel

# Adicionar variáveis de ambiente
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add OPENAI_API_KEY

# Deploy em produção
vercel --prod
```

---

## 🔧 Configuração Pós-Deploy

### 1. Verificar o Deploy
- Acesse a URL fornecida pela Vercel
- Teste o login/cadastro
- Verifique se o conteúdo aparece

### 2. Configurar Domínio Personalizado (Opcional)
- Na Vercel, vá em: Settings → Domains
- Adicione seu domínio
- Configure os DNS conforme instruções

### 3. Ativar Analytics (Opcional)
- Na Vercel, vá em: Analytics
- Ative o Vercel Analytics
- Monitore o desempenho da aplicação

---

## 🐛 Solução de Problemas

### Erro: "SUPABASE_URL is not defined"
- **Solução**: Adicione as variáveis de ambiente na Vercel
- Vá em: Settings → Environment Variables
- Adicione todas as variáveis necessárias
- Faça um novo deploy

### Erro: "Build failed"
- **Solução**: Verifique os logs de build na Vercel
- Geralmente é falta de variáveis de ambiente
- Ou alguma dependência faltando

### Erro: "Database connection failed"
- **Solução**: Verifique se as credenciais do Supabase estão corretas
- Teste localmente primeiro com `npm run dev`
- Confira se o RLS está configurado corretamente

---

## 📊 Monitoramento

Após o deploy, monitore:
- **Performance**: Vercel Analytics
- **Erros**: Vercel Logs
- **Banco de Dados**: Supabase Dashboard
- **Usuários**: Google Analytics (se configurado)

---

## 🎉 Pronto!

Seu VisionStream Pro está no ar! 🚀

**Próximos passos:**
- Compartilhe o link com amigos/clientes
- Configure um domínio personalizado
- Adicione mais conteúdo ao catálogo
- Monitore o uso e feedback dos usuários

---

**Desenvolvido por Josivane de França Vieira**
