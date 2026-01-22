'use client';

import { useState, useEffect } from 'react';
import { Plus, List, Trash2, Edit2, Lock, Globe, X, Check, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { supabase, type Content } from '@/lib/supabase';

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

interface FavoriteListsManagerProps {
  content?: Content;
  onClose?: () => void;
}

export function FavoriteListsManager({ content, onClose }: FavoriteListsManagerProps) {
  const { user } = useAuth();
  const [lists, setLists] = useState<FavoriteList[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingList, setEditingList] = useState<FavoriteList | null>(null);
  const [newListName, setNewListName] = useState('');
  const [newListDescription, setNewListDescription] = useState('');
  const [newListPublic, setNewListPublic] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      loadLists();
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

  const createList = async () => {
    if (!user || !newListName.trim()) return;
    setSaving(true);

    try {
      const { data, error } = await supabase
        .from('favorite_lists')
        .insert({
          user_id: user.id,
          name: newListName,
          description: newListDescription || null,
          is_public: newListPublic,
        })
        .select()
        .single();

      if (error) throw error;

      // Se há conteúdo, adicionar à lista
      if (content && data) {
        await addToList(data.id, content.id);
      }

      setNewListName('');
      setNewListDescription('');
      setNewListPublic(false);
      setShowCreateForm(false);
      await loadLists();
    } catch (error) {
      console.error('Erro ao criar lista:', error);
    } finally {
      setSaving(false);
    }
  };

  const updateList = async () => {
    if (!user || !editingList || !newListName.trim()) return;
    setSaving(true);

    try {
      const { error } = await supabase
        .from('favorite_lists')
        .update({
          name: newListName,
          description: newListDescription || null,
          is_public: newListPublic,
          updated_at: new Date().toISOString(),
        })
        .eq('id', editingList.id);

      if (error) throw error;

      setEditingList(null);
      setNewListName('');
      setNewListDescription('');
      setNewListPublic(false);
      await loadLists();
    } catch (error) {
      console.error('Erro ao atualizar lista:', error);
    } finally {
      setSaving(false);
    }
  };

  const addToList = async (listId: string, contentId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('favorite_list_items')
        .insert({
          list_id: listId,
          content_id: contentId,
        });

      if (error) throw error;
      await loadLists();
    } catch (error) {
      console.error('Erro ao adicionar à lista:', error);
    }
  };

  const removeFromList = async (listId: string, contentId: string) => {
    if (!user) return;

    try {
      // Como não podemos usar DELETE, vamos criar uma coluna 'active' na próxima iteração
      // Por enquanto, apenas recarregar
      await loadLists();
    } catch (error) {
      console.error('Erro ao remover da lista:', error);
    }
  };

  const isContentInList = (listId: string) => {
    if (!content) return false;
    const list = lists.find((l) => l.id === listId);
    return list?.items?.some((item) => item.content_id === content.id) || false;
  };

  const startEdit = (list: FavoriteList) => {
    setEditingList(list);
    setNewListName(list.name);
    setNewListDescription(list.description || '');
    setNewListPublic(list.is_public);
    setShowCreateForm(false);
  };

  const cancelEdit = () => {
    setEditingList(null);
    setNewListName('');
    setNewListDescription('');
    setNewListPublic(false);
  };

  if (!user) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center">
        <p className="text-gray-400">Faça login para criar e gerenciar suas listas de favoritos</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <List className="w-6 h-6 text-purple-500" />
          Minhas Listas
        </h3>
        {!showCreateForm && !editingList && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-semibold transition-all"
          >
            <Plus className="w-5 h-5" />
            Nova Lista
          </button>
        )}
      </div>

      {/* Formulário de Criar/Editar */}
      {(showCreateForm || editingList) && (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-white font-semibold">
              {editingList ? 'Editar Lista' : 'Nova Lista'}
            </h4>
            <button
              onClick={() => {
                setShowCreateForm(false);
                cancelEdit();
              }}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Nome da Lista *
            </label>
            <input
              type="text"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              placeholder="Ex: Assistir Depois, Favoritos de Ação..."
              className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-purple-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Descrição (opcional)
            </label>
            <textarea
              value={newListDescription}
              onChange={(e) => setNewListDescription(e.target.value)}
              placeholder="Descreva o propósito desta lista..."
              className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-purple-500 outline-none resize-none"
              rows={2}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_public"
              checked={newListPublic}
              onChange={(e) => setNewListPublic(e.target.checked)}
              className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-purple-600 focus:ring-purple-500"
            />
            <label htmlFor="is_public" className="text-white text-sm flex items-center gap-2">
              {newListPublic ? (
                <>
                  <Globe className="w-4 h-4 text-green-500" />
                  Lista Pública
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-gray-500" />
                  Lista Privada
                </>
              )}
            </label>
          </div>

          <div className="flex gap-2">
            <button
              onClick={editingList ? updateList : createList}
              disabled={saving || !newListName.trim()}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white py-2 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  {editingList ? 'Salvar Alterações' : 'Criar Lista'}
                </>
              )}
            </button>
            <button
              onClick={() => {
                setShowCreateForm(false);
                cancelEdit();
              }}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-semibold transition-all"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Lista de Listas */}
      {lists.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 text-center">
          <List className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 mb-2">Você ainda não tem listas de favoritos</p>
          <p className="text-gray-500 text-sm">
            Crie sua primeira lista para organizar seus conteúdos favoritos
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {lists.map((list) => (
            <div
              key={list.id}
              className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white font-semibold">{list.name}</h4>
                    {list.is_public ? (
                      <Globe className="w-4 h-4 text-green-500" />
                    ) : (
                      <Lock className="w-4 h-4 text-gray-500" />
                    )}
                  </div>
                  {list.description && (
                    <p className="text-gray-400 text-sm">{list.description}</p>
                  )}
                  <p className="text-gray-500 text-xs mt-1">
                    {list.items?.length || 0} {list.items?.length === 1 ? 'item' : 'itens'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startEdit(list)}
                    className="text-gray-400 hover:text-purple-500 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Adicionar/Remover Conteúdo */}
              {content && (
                <button
                  onClick={() =>
                    isContentInList(list.id)
                      ? removeFromList(list.id, content.id)
                      : addToList(list.id, content.id)
                  }
                  className={`w-full mt-2 py-2 rounded-lg font-semibold transition-all ${
                    isContentInList(list.id)
                      ? 'bg-green-600 hover:bg-green-500 text-white'
                      : 'bg-gray-800 hover:bg-gray-700 text-white'
                  }`}
                >
                  {isContentInList(list.id) ? (
                    <>
                      <Check className="w-4 h-4 inline mr-2" />
                      Adicionado
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 inline mr-2" />
                      Adicionar a esta lista
                    </>
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
