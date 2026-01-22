'use client';

import { useEffect, useState } from 'react';
import { Sparkles, TrendingUp, Clock } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { supabase, type Content } from '@/lib/supabase';
import { ContentRow } from './content-row';

interface WatchHistoryItem {
  content_id: string;
  content: Content;
  watched_percentage: number;
}

interface FavoriteItem {
  content_id: string;
  content: Content;
}

interface RecommendationEngine {
  basedOnHistory: Content[];
  trending: Content[];
  continueWatching: Content[];
  similarToFavorites: Content[];
}

export function Recommendations() {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState<RecommendationEngine>({
    basedOnHistory: [],
    trending: [],
    continueWatching: [],
    similarToFavorites: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadRecommendations();
    } else {
      loadPublicRecommendations();
    }
  }, [user]);

  const loadRecommendations = async () => {
    if (!user) return;

    try {
      // 1. Buscar histórico de visualização do usuário
      const { data: watchHistory } = await supabase
        .from('watch_history')
        .select('content_id, content(*), watched_percentage')
        .eq('user_id', user.id)
        .order('last_watched', { ascending: false })
        .limit(20) as { data: WatchHistoryItem[] | null };

      // 2. Buscar favoritos do usuário
      const { data: favorites } = await supabase
        .from('favorites')
        .select('content_id, content(*)')
        .eq('user_id', user.id)
        .eq('active', true) as { data: FavoriteItem[] | null };

      // 3. Extrair categorias e gêneros assistidos
      const watchedCategories = new Set<string>();
      const watchedGenres = new Set<string>();
      const continueWatching: Content[] = [];

      watchHistory?.forEach((item) => {
        if (item.content) {
          if (item.content.category_id) {
            watchedCategories.add(item.content.category_id);
          }
          if (item.content.genre) {
            watchedGenres.add(item.content.genre);
          }
          // Adicionar a "Continuar Assistindo" se não terminou
          if (item.watched_percentage < 90) {
            continueWatching.push(item.content);
          }
        }
      });

      favorites?.forEach((item) => {
        if (item.content) {
          if (item.content.category_id) {
            watchedCategories.add(item.content.category_id);
          }
          if (item.content.genre) {
            watchedGenres.add(item.content.genre);
          }
        }
      });

      // 4. Buscar conteúdo similar baseado em categorias e gêneros
      const { data: similarContent } = await supabase
        .from('content')
        .select('*')
        .or(
          `category_id.in.(${Array.from(watchedCategories).join(',')}),genre.in.(${Array.from(watchedGenres).join(',')})`
        )
        .limit(30);

      // Filtrar conteúdo já assistido
      const watchedIds = new Set(watchHistory?.map((h) => h.content_id) || []);
      const basedOnHistory = similarContent?.filter(
        (c) => !watchedIds.has(c.id)
      ) || [];

      // 5. Buscar conteúdo similar aos favoritos
      const favoriteIds = favorites?.map((f) => f.content_id) || [];
      const { data: similarToFavs } = await supabase
        .from('content')
        .select('*')
        .or(
          `category_id.in.(${Array.from(watchedCategories).join(',')}),genre.in.(${Array.from(watchedGenres).join(',')})`
        )
        .not('id', 'in', `(${favoriteIds.join(',')})`)
        .limit(20);

      // 6. Buscar conteúdo em alta (mais visualizado recentemente)
      const { data: trendingData } = await supabase
        .from('content')
        .select('*, watch_history(count)')
        .order('created_at', { ascending: false })
        .limit(20);

      setRecommendations({
        basedOnHistory: basedOnHistory.slice(0, 20),
        trending: trendingData || [],
        continueWatching: continueWatching.slice(0, 10),
        similarToFavorites: similarToFavs || [],
      });
    } catch (error) {
      console.error('Erro ao carregar recomendações:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPublicRecommendations = async () => {
    try {
      // Para usuários não logados, mostrar conteúdo popular
      const { data: trending } = await supabase
        .from('content')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      setRecommendations({
        basedOnHistory: [],
        trending: trending || [],
        continueWatching: [],
        similarToFavorites: [],
      });
    } catch (error) {
      console.error('Erro ao carregar recomendações públicas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="px-4 sm:px-8 md:px-16 py-8">
        <div className="flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-8 sm:space-y-12">
        {recommendations.trending.length > 0 && (
          <ContentRow
            title="🔥 Em Alta Agora"
            items={recommendations.trending}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Continuar Assistindo */}
      {recommendations.continueWatching.length > 0 && (
        <div className="px-4 sm:px-8 md:px-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Continuar Assistindo
            </h2>
          </div>
          <ContentRow
            title=""
            items={recommendations.continueWatching}
            showTitle={false}
          />
        </div>
      )}

      {/* Recomendado Para Você */}
      {recommendations.basedOnHistory.length > 0 && (
        <div className="px-4 sm:px-8 md:px-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Recomendado Para Você
            </h2>
            <span className="text-sm text-gray-400 hidden sm:inline">
              Baseado no seu histórico
            </span>
          </div>
          <ContentRow
            title=""
            items={recommendations.basedOnHistory}
            showTitle={false}
          />
        </div>
      )}

      {/* Similar aos Seus Favoritos */}
      {recommendations.similarToFavorites.length > 0 && (
        <div className="px-4 sm:px-8 md:px-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-pink-600 to-red-600 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Porque Você Curtiu
            </h2>
            <span className="text-sm text-gray-400 hidden sm:inline">
              Similar aos seus favoritos
            </span>
          </div>
          <ContentRow
            title=""
            items={recommendations.similarToFavorites}
            showTitle={false}
          />
        </div>
      )}

      {/* Em Alta */}
      {recommendations.trending.length > 0 && (
        <div className="px-4 sm:px-8 md:px-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Em Alta Agora
            </h2>
          </div>
          <ContentRow
            title=""
            items={recommendations.trending}
            showTitle={false}
          />
        </div>
      )}
    </div>
  );
}
