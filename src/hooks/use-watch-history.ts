'use client';

import { useEffect, useCallback } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { supabase } from '@/lib/supabase';

interface UseWatchHistoryProps {
  contentId: string;
  onProgressUpdate?: (percentage: number) => void;
}

export function useWatchHistory({ contentId, onProgressUpdate }: UseWatchHistoryProps) {
  const { user } = useAuth();

  const updateWatchHistory = useCallback(
    async (watchedPercentage: number) => {
      if (!user) return;

      try {
        // Verificar se já existe registro
        const { data: existing } = await supabase
          .from('watch_history')
          .select('*')
          .eq('user_id', user.id)
          .eq('content_id', contentId)
          .single();

        if (existing) {
          // Atualizar registro existente
          await supabase
            .from('watch_history')
            .update({
              watched_percentage: Math.max(existing.watched_percentage, watchedPercentage),
              last_watched: new Date().toISOString(),
            })
            .eq('id', existing.id);
        } else {
          // Criar novo registro
          await supabase.from('watch_history').insert({
            user_id: user.id,
            content_id: contentId,
            watched_percentage: watchedPercentage,
          });
        }

        onProgressUpdate?.(watchedPercentage);
      } catch (error) {
        console.error('Erro ao atualizar histórico:', error);
      }
    },
    [user, contentId, onProgressUpdate]
  );

  const markAsWatched = useCallback(async () => {
    await updateWatchHistory(100);
  }, [updateWatchHistory]);

  const getWatchProgress = useCallback(async () => {
    if (!user) return 0;

    try {
      const { data } = await supabase
        .from('watch_history')
        .select('watched_percentage')
        .eq('user_id', user.id)
        .eq('content_id', contentId)
        .single();

      return data?.watched_percentage || 0;
    } catch (error) {
      return 0;
    }
  }, [user, contentId]);

  return {
    updateWatchHistory,
    markAsWatched,
    getWatchProgress,
  };
}
