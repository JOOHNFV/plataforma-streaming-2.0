import { useEffect, useState } from 'react';
import { Play, Tv, Film, Sparkles, Search, Eye, User, LogOut, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection } from '@/components/custom/hero-section';
import { ContentRow } from '@/components/custom/content-row';
import { ChannelsSection } from '@/components/custom/channels-section';
import { PricingPlans } from '@/components/custom/pricing-plans';
import { AppDownloadSection } from '@/components/custom/app-download-section';
import { SecurityMonitor } from '@/components/custom/security-monitor';
import { AutoUpdateSystem } from '@/components/custom/auto-update-system';
import { AISearch } from '@/components/custom/ai-search';
import { AuthModal } from '@/components/custom/auth-modal';
import { Recommendations } from '@/components/custom/recommendations';
import { NotificationsCenter } from '@/components/custom/notifications-center';
import { SettingsPanel } from '@/components/custom/settings-panel';
import { useAuth } from '@/contexts/auth-context';
import { usePreferences } from '@/contexts/preferences-context';
import { supabase, type Content, type Channel, type SubscriptionPlan } from '@/lib/supabase';

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function HomePage() {
  const { user, profile, signOut } = useAuth();
  const { theme } = usePreferences();
  const [content, setContent] = useState<Content[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAISearch, setShowAISearch] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        // Buscar categorias
        const { data: categoriesData } = await supabase
          .from('categories')
          .select('*')
          .order('name');

        // Buscar conteúdo
        const { data: contentData } = await supabase
          .from('content')
          .select('*')
          .order('created_at', { ascending: false });

        // Buscar canais
        const { data: channelsData } = await supabase
          .from('channels')
          .select('*')
          .order('name');

        // Buscar planos
        const { data: plansData } = await supabase
          .from('subscription_plans')
          .select('*')
          .order('price');

        if (categoriesData) setCategories(categoriesData);
        if (contentData) setContent(contentData);
        if (channelsData) setChannels(channelsData);
        if (plansData) setPlans(plansData);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-gradient-to-br from-indigo-950 via-purple-950 to-fuchsia-950' : 'bg-gradient-to-br from-indigo-100 via-purple-100 to-fuchsia-100'} flex items-center justify-center`}>
        <div className="text-center">
          <div className={`w-16 h-16 border-4 ${theme === 'dark' ? 'border-indigo-500' : 'border-indigo-600'} border-t-transparent rounded-full animate-spin mx-auto mb-4`}></div>
          <p className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'} text-xl font-semibold`}>Carregando VisionStream Pro...</p>
        </div>
      </div>
    );
  }

  const premiumContent = content.filter(item => item.is_premium);
  const freeContent = content.filter(item => !item.is_premium);
  const movies = content.filter(item => item.type === 'movie');
  const series = content.filter(item => item.type === 'series');

  // Filtrar conteúdo por categoria
  const animeCategory = categories.find(cat => cat.slug === 'animes');
  const infantilCategory = categories.find(cat => cat.slug === 'infantil');
  
  const animes = animeCategory 
    ? content.filter(item => item.category_id === animeCategory.id)
    : [];
  
  const infantil = infantilCategory
    ? content.filter(item => item.category_id === infantilCategory.id)
    : [];

  const bgClass = theme === 'dark' 
    ? 'bg-gradient-to-br from-indigo-950 via-purple-950 to-fuchsia-950'
    : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-fuchsia-50';

  const textClass = theme === 'dark' ? 'text-white' : 'text-gray-900';

  return (
    <div className={`min-h-screen ${bgClass}`}>
      {/* Sistema de Segurança */}
      <SecurityMonitor />

      {/* Sistema de Atualização Automática */}
      <AutoUpdateSystem />

      {/* AI Search Modal */}
      {showAISearch && <AISearch onClose={() => setShowAISearch(false)} />}

      {/* Auth Modal */}
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 ${theme === 'dark' ? 'bg-gradient-to-b from-black/80 via-black/60 to-transparent' : 'bg-white/80'} backdrop-blur-md px-4 sm:px-8 md:px-16 py-4 sm:py-6 border-b ${theme === 'dark' ? 'border-white/10' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Logo Profissional */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 rounded-xl blur-lg opacity-60 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 p-2 rounded-xl shadow-2xl">
                <Eye className="w-6 h-6 sm:w-8 sm:h-8 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <h1 className={`text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent`}>
                VisionStream
              </h1>
              <p className="text-[10px] sm:text-xs text-indigo-300 font-semibold -mt-1">PRO</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setShowAISearch(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 hover:from-indigo-500 hover:via-purple-500 hover:to-fuchsia-500 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Busca com IA</span>
              <Search className="w-4 h-4 sm:hidden" />
            </button>
            
            {/* Notificações */}
            {user && <NotificationsCenter />}
            
            {/* Configurações */}
            <SettingsPanel />
            
            {user ? (
              <>
                <Link
                  href="/my-lists"
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all shadow-lg text-sm sm:text-base"
                >
                  <List className="w-4 h-4" />
                  <span className="hidden sm:inline">Minhas Listas</span>
                </Link>
                <button 
                  onClick={signOut}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all shadow-lg text-sm sm:text-base flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{profile?.username || 'Perfil'}</span>
                </button>
              </>
            ) : (
              <button 
                onClick={() => setShowAuthModal(true)}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all shadow-lg text-sm sm:text-base"
              >
                Entrar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />

      {/* Recomendações Personalizadas */}
      <div className="relative z-10 -mt-20 sm:-mt-32 pb-8 sm:pb-12">
        <Recommendations />
      </div>

      {/* Content Sections */}
      <div className="relative z-10 space-y-8 sm:space-y-12 pb-12 sm:pb-16">
        {premiumContent.length > 0 && (
          <ContentRow title="🔥 Lançamentos Exclusivos" items={premiumContent.slice(0, 20)} />
        )}
        
        {animes.length > 0 && (
          <ContentRow title="⚔️ Animes Dublados em Português" items={animes.slice(0, 20)} />
        )}
        
        {infantil.length > 0 && (
          <ContentRow title="🎨 Desenhos Infantis" items={infantil.slice(0, 20)} />
        )}
        
        {freeContent.length > 0 && (
          <ContentRow title="📺 Assista Grátis" items={freeContent.slice(0, 20)} />
        )}
        
        {movies.length > 0 && (
          <ContentRow title="🎬 Filmes em Destaque" items={movies.slice(0, 20)} />
        )}
        
        {series.length > 0 && (
          <ContentRow title="📺 Séries Populares" items={series.slice(0, 20)} />
        )}
      </div>

      {/* Channels Section */}
      {channels.length > 0 && <ChannelsSection channels={channels} />}

      {/* Features Section */}
      <div className={`${theme === 'dark' ? 'bg-gradient-to-b from-black/50 via-purple-950/30 to-black/50' : 'bg-gradient-to-b from-white/50 via-purple-100/30 to-white/50'} py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold ${textClass} text-center mb-8 sm:mb-12 md:mb-16`}>
            Por que escolher o <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">VisionStream Pro</span>?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
            <div className={`text-center space-y-4 ${theme === 'dark' ? 'bg-white/5' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl border ${theme === 'dark' ? 'border-white/10 hover:border-purple-500/50' : 'border-gray-200 hover:border-purple-400'} transition-all`}>
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Film className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className={`text-xl sm:text-2xl font-bold ${textClass}`}>Conteúdo Ilimitado</h3>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                Milhares de filmes, séries, animes e desenhos infantis para você assistir quando quiser
              </p>
            </div>

            <div className={`text-center space-y-4 ${theme === 'dark' ? 'bg-white/5' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl border ${theme === 'dark' ? 'border-white/10 hover:border-purple-500/50' : 'border-gray-200 hover:border-purple-400'} transition-all`}>
              <div className="bg-gradient-to-br from-purple-600 to-fuchsia-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Tv className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className={`text-xl sm:text-2xl font-bold ${textClass}`}>Dublado em Português</h3>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                Todo o conteúdo dublado em português para sua comodidade e diversão
              </p>
            </div>

            <div className={`text-center space-y-4 ${theme === 'dark' ? 'bg-white/5' : 'bg-white/80'} backdrop-blur-sm p-6 rounded-2xl border ${theme === 'dark' ? 'border-white/10 hover:border-purple-500/50' : 'border-gray-200 hover:border-purple-400'} transition-all`}>
              <div className="bg-gradient-to-br from-fuchsia-600 to-pink-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className={`text-xl sm:text-2xl font-bold ${textClass}`}>Qualidade Premium</h3>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                Desfrute de qualidade 4K Ultra HD e áudio surround em conteúdo selecionado
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div id="planos">
        {plans.length > 0 && <PricingPlans plans={plans} />}
      </div>

      {/* App Download Section */}
      <AppDownloadSection />

      {/* Creator Highlight Section */}
      <div className={`${theme === 'dark' ? 'bg-gradient-to-r from-indigo-950 via-purple-950 to-fuchsia-950' : 'bg-gradient-to-r from-indigo-100 via-purple-100 to-fuchsia-100'} py-12 sm:py-16 px-4 sm:px-8 md:px-16 border-y ${theme === 'dark' ? 'border-white/10' : 'border-gray-200'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 p-1 rounded-2xl">
              <div className={`${theme === 'dark' ? 'bg-black' : 'bg-white'} px-8 py-4 rounded-2xl`}>
                <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base mb-2`}>Criado e Desenvolvido por</p>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Josivane de França Vieira
                </h3>
                <div className="flex items-center justify-center gap-2 mt-3">
                  <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded"></div>
                  <Sparkles className="w-5 h-5 text-fuchsia-400" />
                  <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded"></div>
                </div>
              </div>
            </div>
          </div>
          <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base max-w-2xl mx-auto`}>
            Plataforma de streaming premium desenvolvida com tecnologia de ponta para proporcionar a melhor experiência de entretenimento digital
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className={`${theme === 'dark' ? 'bg-black/80' : 'bg-white/80'} backdrop-blur-md border-t ${theme === 'dark' ? 'border-white/10' : 'border-gray-200'} py-8 sm:py-12 px-4 sm:px-8 md:px-16`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
            <div>
              <h4 className={`${textClass} font-semibold mb-3 sm:mb-4 text-sm sm:text-base`}>VisionStream Pro</h4>
              <ul className={`space-y-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-xs sm:text-sm`}>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Imprensa</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`${textClass} font-semibold mb-3 sm:mb-4 text-sm sm:text-base`}>Ajuda</h4>
              <ul className={`space-y-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-xs sm:text-sm`}>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`${textClass} font-semibold mb-3 sm:mb-4 text-sm sm:text-base`}>Legal</h4>
              <ul className={`space-y-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-xs sm:text-sm`}>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Cookies</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`${textClass} font-semibold mb-3 sm:mb-4 text-sm sm:text-base`}>Social</h4>
              <ul className={`space-y-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-xs sm:text-sm`}>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Twitter</a></li>
              </ul>
            </div>
          </div>
          
          <div className={`border-t ${theme === 'dark' ? 'border-white/10' : 'border-gray-200'} pt-6 sm:pt-8 text-center space-y-2`}>
            <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-xs sm:text-sm`}>
              © 2024 VisionStream Pro. Todos os direitos reservados.
            </p>
            <p className={`${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'} text-xs`}>
              Desenvolvido por <span className="text-purple-400 font-semibold">Josivane de França Vieira</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
