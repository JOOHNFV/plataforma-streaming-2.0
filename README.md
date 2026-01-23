# VisionStream Pro

Uma plataforma de streaming premium desenvolvida com Next.js 15, React 19, TypeScript e Tailwind CSS.

## 🚀 Tecnologias

- **Next.js 15.5.7** - Framework React com Turbopack
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilização
- **Supabase** - Backend e autenticação
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones

## 📋 Funcionalidades

- ✨ Busca com IA integrada
- 🎬 Catálogo de filmes, séries e animes
- 📺 Canais de TV ao vivo
- 👤 Sistema de autenticação
- ⭐ Favoritos e listas personalizadas
- 🔔 Central de notificações
- 🎨 Temas claro e escuro
- 🔒 Sistema de segurança anti-hack
- 🔄 Atualizações automáticas
- 📱 Design responsivo

## 🛠️ Configuração

### Variáveis de Ambiente

Para o projeto funcionar corretamente, você precisa configurar as seguintes variáveis de ambiente:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase

# OpenAI (para busca com IA)
OPENAI_API_KEY=sua_chave_da_openai
```

**Importante:** Antes de fazer o deploy, você precisa:
1. Conectar seu projeto Supabase
2. Criar as tabelas necessárias no banco de dados
3. Configurar as variáveis de ambiente na plataforma de deploy

**📖 Guia Completo de Deploy:** Veja [DEPLOY.md](./DEPLOY.md) para instruções passo a passo

### Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Rodar em produção
npm start
```

## 🗄️ Estrutura do Banco de Dados (Supabase)

O projeto requer as seguintes tabelas no Supabase:

- `content` - Conteúdo (filmes, séries, animes)
- `channels` - Canais de TV
- `categories` - Categorias de conteúdo
- `subscription_plans` - Planos de assinatura
- `profiles` - Perfis de usuários
- `favorites` - Favoritos dos usuários
- `watch_history` - Histórico de visualização
- `notifications` - Notificações dos usuários

## 🚀 Deploy

### Deploy Rápido

O projeto está pronto para deploy! Todas as configurações estão corretas:

- ✅ Build otimizado e testado
- ✅ Repositório Git configurado
- ✅ TypeScript sem erros
- ✅ Middleware de segurança ativo
- ✅ Sistema de rate limiting

### Plataformas Recomendadas

- **Vercel** (recomendado para Next.js)
- **Netlify**
- **Railway**
- **Render**

## 📱 Recursos

- Sistema de recomendações baseado em IA
- Busca inteligente de conteúdo
- Player de vídeo integrado
- Sistema de avaliações e reviews
- Compartilhamento social
- Download de apps para iOS e Android
- Painel administrativo

## 🔒 Segurança

O projeto inclui:
- Proteção contra SQL Injection
- Proteção contra XSS
- Rate limiting por IP
- Detecção de atividades suspeitas
- Headers de segurança configurados
- Middleware de proteção anti-hack

## 👨‍💻 Desenvolvedor

**Josivane de França Vieira**

## 📄 Licença

© 2024 VisionStream Pro. Todos os direitos reservados.
