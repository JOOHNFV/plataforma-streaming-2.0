'use client';

import { useState, useEffect } from 'react';
import { Star, MessageSquare, ThumbsUp, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/auth-context';
import { supabase } from '@/lib/supabase';

interface Review {
  id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  profiles?: {
    username: string;
  };
}

interface ReviewsSectionProps {
  contentId: string;
}

export function ReviewsSection({ contentId }: ReviewsSectionProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [hoveredStar, setHoveredStar] = useState(0);

  useEffect(() => {
    loadReviews();
  }, [contentId]);

  async function loadReviews() {
    const { data } = await supabase
      .from('reviews')
      .select(`
        *,
        profiles:user_id (username)
      `)
      .eq('content_id', contentId)
      .order('created_at', { ascending: false });

    if (data) setReviews(data);
  }

  async function handleSubmit() {
    if (!user || !rating) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('reviews')
        .upsert({
          user_id: user.id,
          content_id: contentId,
          rating,
          comment,
          updated_at: new Date().toISOString(),
        });

      if (!error) {
        setRating(0);
        setComment('');
        loadReviews();
      }
    } catch (error) {
      console.error('Erro ao enviar avaliação:', error);
    } finally {
      setLoading(false);
    }
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-6 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      {/* Header com estatísticas */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-purple-400" />
            Avaliações e Comentários
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            {reviews.length} {reviews.length === 1 ? 'avaliação' : 'avaliações'}
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center gap-2">
            <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            <span className="text-4xl font-bold text-white">{averageRating}</span>
          </div>
          <p className="text-gray-400 text-xs">Média</p>
        </div>
      </div>

      {/* Formulário de avaliação */}
      {user && (
        <div className="space-y-4 bg-black/20 rounded-xl p-4 border border-white/5">
          <div>
            <label className="text-white font-semibold mb-2 block">Sua Avaliação</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= (hoveredStar || rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-600'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-white font-semibold mb-2 block">Seu Comentário</label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Compartilhe sua opinião sobre este conteúdo..."
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 min-h-[100px]"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!rating || loading}
            className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500"
          >
            <Send className="w-4 h-4 mr-2" />
            {loading ? 'Enviando...' : 'Publicar Avaliação'}
          </Button>
        </div>
      )}

      {!user && (
        <div className="bg-black/20 rounded-xl p-6 text-center border border-white/5">
          <MessageSquare className="w-12 h-12 text-purple-400 mx-auto mb-3" />
          <p className="text-white font-semibold mb-2">Faça login para avaliar</p>
          <p className="text-gray-400 text-sm">
            Entre na sua conta para deixar sua avaliação e comentário
          </p>
        </div>
      )}

      {/* Lista de avaliações */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-black/20 rounded-xl p-4 border border-white/5 space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white font-semibold">
                  {review.profiles?.username || 'Usuário'}
                </p>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= review.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-gray-500 text-xs">
                {new Date(review.created_at).toLocaleDateString('pt-BR')}
              </span>
            </div>
            {review.comment && (
              <p className="text-gray-300 text-sm leading-relaxed">{review.comment}</p>
            )}
          </div>
        ))}

        {reviews.length === 0 && (
          <div className="text-center py-8">
            <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">Nenhuma avaliação ainda</p>
            <p className="text-gray-500 text-sm">Seja o primeiro a avaliar!</p>
          </div>
        )}
      </div>
    </div>
  );
}
