'use client';

import { useState, useEffect } from 'react';
import { Heart, Star, MessageSquare, Share2, Loader2, List } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { supabase, type Content } from '@/lib/supabase';
import { FavoriteListsManager } from './favorite-lists-manager';

interface ContentActionsProps {
  content: Content;
}

export function ContentActions({ content }: ContentActionsProps) {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const [showLists, setShowLists] = useState(false);
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);
  const [avgRating, setAvgRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);

  useEffect(() => {
    if (user) {
      loadUserData();
    }
    loadRatingStats();
  }, [user, content.id]);

  const loadUserData = async () => {
    if (!user) return;

    // Verificar se está nos favoritos
    const { data: favData } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', user.id)
      .eq('content_id', content.id)
      .single();

    setIsFavorite(!!favData);

    // Carregar avaliação do usuário
    const { data: ratingData } = await supabase
      .from('ratings')
      .select('*')
      .eq('user_id', user.id)
      .eq('content_id', content.id)
      .single();

    if (ratingData) {
      setUserRating(ratingData.rating);
      setReview(ratingData.review || '');
    }
  };

  const loadRatingStats = async () => {
    const { data } = await supabase
      .from('ratings')
      .select('rating')
      .eq('content_id', content.id);

    if (data && data.length > 0) {
      const avg = data.reduce((acc, r) => acc + r.rating, 0) / data.length;
      setAvgRating(avg);
      setTotalRatings(data.length);
    }
  };

  const toggleFavorite = async () => {
    if (!user) return;
    setLoading(true);

    try {
      if (isFavorite) {
        // Remover dos favoritos (usando update para marcar como inativo)
        await supabase
          .from('favorites')
          .update({ active: false })
          .eq('user_id', user.id)
          .eq('content_id', content.id);
      } else {
        // Adicionar aos favoritos
        await supabase.from('favorites').insert({
          user_id: user.id,
          content_id: content.id,
        });
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('Erro ao atualizar favorito:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (rating: number) => {
    if (!user) return;
    setLoading(true);

    try {
      const { data: existing } = await supabase
        .from('ratings')
        .select('*')
        .eq('user_id', user.id)
        .eq('content_id', content.id)
        .single();

      if (existing) {
        await supabase
          .from('ratings')
          .update({ rating, review })
          .eq('id', existing.id);
      } else {
        await supabase.from('ratings').insert({
          user_id: user.id,
          content_id: content.id,
          rating,
          review,
        });
      }

      setUserRating(rating);
      await loadRatingStats();
    } catch (error) {
      console.error('Erro ao avaliar:', error);
    } finally {
      setLoading(false);
    }
  };

  const shareContent = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: content.title,
          text: content.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Erro ao compartilhar:', error);
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Estatísticas de Avaliação */}
      {totalRatings > 0 && (
        <div className="flex items-center gap-2 text-white">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-5 h-5 ${
                  star <= Math.round(avgRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-400">
            {avgRating.toFixed(1)} ({totalRatings} avaliações)
          </span>
        </div>
      )}

      {/* Botões de Ação */}
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={toggleFavorite}
          disabled={!user || loading}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
            isFavorite
              ? 'bg-gradient-to-r from-pink-600 to-red-600 text-white'
              : 'bg-gray-800 text-white hover:bg-gray-700'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white' : ''}`} />
          {isFavorite ? 'Favoritado' : 'Favoritar'}
        </button>

        <button
          onClick={() => setShowLists(!showLists)}
          disabled={!user}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <List className="w-5 h-5" />
          Minhas Listas
        </button>

        <button
          onClick={() => setShowReview(!showReview)}
          disabled={!user}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-gray-800 text-white hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Star className="w-5 h-5" />
          Avaliar
        </button>

        <button
          onClick={shareContent}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-gray-800 text-white hover:bg-gray-700 transition-all"
        >
          <Share2 className="w-5 h-5" />
          Compartilhar
        </button>
      </div>

      {/* Gerenciador de Listas */}
      {showLists && (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <FavoriteListsManager content={content} />
        </div>
      )}

      {/* Formulário de Avaliação */}
      {showReview && user && (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 space-y-4">
          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Sua Avaliação
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  disabled={loading}
                  className="transition-transform hover:scale-110 disabled:cursor-not-allowed"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= userRating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-600 hover:text-yellow-400'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Comentário (opcional)
            </label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Compartilhe sua opinião sobre este conteúdo..."
              className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-purple-500 outline-none resize-none"
              rows={3}
            />
          </div>

          <button
            onClick={() => handleRating(userRating)}
            disabled={loading || userRating === 0}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white py-2 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Salvando...
              </>
            ) : (
              'Salvar Avaliação'
            )}
          </button>
        </div>
      )}

      {!user && (
        <p className="text-gray-400 text-sm">
          Faça login para favoritar, criar listas e avaliar este conteúdo
        </p>
      )}
    </div>
  );
}
