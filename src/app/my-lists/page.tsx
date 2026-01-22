'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { supabase, type Content } from '@/lib/supabase';
import { List, Eye, ArrowLeft, Trash2, Loader2, Globe, Lock } from 'lucide-react';
import Link from 'next/link';
import { FavoriteListsManager } from '@/components/custom/favorite-lists-manager';

interface FavoriteList {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  items?: FavoriteListItem[];
}

interface FavoriteListItem {
  id: string;
  list_id: string;
  content_id: string;
  added_at: string;
  notes: string | null;
  content?: Content;
}

export default function MyListsPage() {
  const { user } = useAuth();
  const [lists, setLists] = useState<FavoriteList[]>([]);
  const [selectedList, setSelectedList] = useState<FavoriteList | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadLists();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadLists = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const { data: listsData, error } = await supabase
        .from('favorite_lists')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Carregar itens de cada lista
      const listsWithItems = await Promise.all(
        (listsData || []).map(async (list) => {
          const { data: items } = await supabase
            .from('favorite_list_items')
            .select('*, content(*)')
            .eq('list_id', list.id);

          return { ...list, items: items || [] };
        })
      );

      setLists(listsWithItems);
    } catch (error) {
      console.error('Erro ao carregar listas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-fuchsia-950 flex items-center justify-center p-4">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 text-center max-w-md">
          <List className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Acesso Restrito</h2>
          <p className="text-gray-400 mb-6">
            Faça login para acessar suas listas de favoritos
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-6 py-3 rounded-lg font-semibold transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar para Home
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-fuchsia-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-purple-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-xl font-semibold">Carregando suas listas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-fuchsia-950">
      {/* Header */}
      <header className="bg-black/80 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 md:px-16 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 p-3 rounded-xl shadow-lg">
              <List className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Minhas Listas</h1>
              <p className="text-gray-400">Organize seus conteúdos favoritos</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-16 py-8">
        {selectedList ? (
          // Visualização de Lista Individual
          <div className="space-y-6">
            <button
              onClick={() => setSelectedList(null)}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar para todas as listas
            </button>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-2xl font-bold text-white">{selectedList.name}</h2>
                    {selectedList.is_public ? (
                      <Globe className="w-5 h-5 text-green-500" />
                    ) : (
                      <Lock className="w-5 h-5 text-gray-500" />
                    )}
                  </div>
                  {selectedList.description && (
                    <p className="text-gray-400">{selectedList.description}</p>
                  )}
                  <p className="text-gray-500 text-sm mt-2">
                    {selectedList.items?.length || 0}{' '}
                    {selectedList.items?.length === 1 ? 'item' : 'itens'}
                  </p>
                </div>
              </div>

              {/* Grid de Conteúdos */}
              {selectedList.items && selectedList.items.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {selectedList.items.map((item) => (
                    <div
                      key={item.id}
                      className="group relative aspect-[2/3] rounded-lg overflow-hidden cursor-pointer transform transition-all hover:scale-105 hover:z-10"
                    >
                      <img
                        src={item.content?.thumbnail_url || 'https://images.unsplash.com/photo-1574267432644-f610a4ab9a6c?w=400&h=600&fit=crop'}
                        alt={item.content?.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-white font-semibold text-sm mb-1">
                            {item.content?.title}
                          </h3>
                          {item.notes && (
                            <p className="text-gray-300 text-xs">{item.notes}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <List className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Esta lista está vazia</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Adicione conteúdos navegando pela plataforma
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Visualização de Todas as Listas
          <div className="space-y-6">
            <FavoriteListsManager />

            {lists.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {lists.map((list) => (
                  <div
                    key={list.id}
                    onClick={() => setSelectedList(list)}
                    className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-purple-500/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                            {list.name}
                          </h3>
                          {list.is_public ? (
                            <Globe className="w-4 h-4 text-green-500" />
                          ) : (
                            <Lock className="w-4 h-4 text-gray-500" />
                          )}
                        </div>
                        {list.description && (
                          <p className="text-gray-400 text-sm mb-3">{list.description}</p>
                        )}
                        <p className="text-gray-500 text-sm">
                          {list.items?.length || 0}{' '}
                          {list.items?.length === 1 ? 'item' : 'itens'}
                        </p>
                      </div>
                      <Eye className="w-5 h-5 text-gray-600 group-hover:text-purple-500 transition-colors" />
                    </div>

                    {/* Preview de Thumbnails */}
                    {list.items && list.items.length > 0 && (
                      <div className="grid grid-cols-4 gap-2">
                        {list.items.slice(0, 4).map((item) => (
                          <div
                            key={item.id}
                            className="aspect-[2/3] rounded overflow-hidden"
                          >
                            <img
                              src={item.content?.thumbnail_url || 'https://images.unsplash.com/photo-1574267432644-f610a4ab9a6c?w=200&h=300&fit=crop'}
                              alt={item.content?.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
