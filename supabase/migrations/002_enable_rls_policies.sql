-- VisionStream Pro - Row Level Security (RLS) Policies
-- Configuração de políticas de segurança para todas as tabelas
-- Execute este arquivo em segundo lugar!

-- =====================================================
-- HABILITAR RLS em todas as tabelas
-- =====================================================
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;
ALTER TABLE channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE watch_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_list_items ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- POLÍTICAS: categories (Leitura pública)
-- =====================================================
CREATE POLICY "Categorias são visíveis para todos"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Usuários autenticados podem criar categorias"
  ON categories FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- =====================================================
-- POLÍTICAS: content (Leitura pública, escrita restrita)
-- =====================================================
CREATE POLICY "Conteúdo é visível para todos"
  ON content FOR SELECT
  USING (true);

CREATE POLICY "Usuários autenticados podem criar conteúdo"
  ON content FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Usuários autenticados podem atualizar conteúdo"
  ON content FOR UPDATE
  USING (auth.uid() IS NOT NULL);

-- =====================================================
-- POLÍTICAS: channels (Leitura pública)
-- =====================================================
CREATE POLICY "Canais são visíveis para todos"
  ON channels FOR SELECT
  USING (true);

CREATE POLICY "Usuários autenticados podem gerenciar canais"
  ON channels FOR ALL
  USING (auth.uid() IS NOT NULL);

-- =====================================================
-- POLÍTICAS: subscription_plans (Leitura pública)
-- =====================================================
CREATE POLICY "Planos são visíveis para todos"
  ON subscription_plans FOR SELECT
  USING (true);

CREATE POLICY "Usuários autenticados podem gerenciar planos"
  ON subscription_plans FOR ALL
  USING (auth.uid() IS NOT NULL);

-- =====================================================
-- POLÍTICAS: profiles (Usuários gerenciam seu próprio perfil)
-- =====================================================
CREATE POLICY "Perfis públicos são visíveis para todos"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Usuários podem atualizar seu próprio perfil"
  ON profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Usuários podem inserir seu próprio perfil"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- =====================================================
-- POLÍTICAS: favorites (Usuários gerenciam seus favoritos)
-- =====================================================
CREATE POLICY "Usuários veem seus próprios favoritos"
  ON favorites FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem adicionar favoritos"
  ON favorites FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem atualizar seus favoritos"
  ON favorites FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem remover favoritos"
  ON favorites FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- POLÍTICAS: watch_history (Usuários gerenciam seu histórico)
-- =====================================================
CREATE POLICY "Usuários veem seu próprio histórico"
  ON watch_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem adicionar ao histórico"
  ON watch_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem atualizar seu histórico"
  ON watch_history FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem limpar seu histórico"
  ON watch_history FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- POLÍTICAS: notifications (Usuários veem suas notificações)
-- =====================================================
CREATE POLICY "Usuários veem suas próprias notificações"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Sistema pode criar notificações para qualquer usuário"
  ON notifications FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Usuários podem marcar notificações como lidas"
  ON notifications FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem deletar suas notificações"
  ON notifications FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- POLÍTICAS: reviews (Leitura pública, escrita do próprio usuário)
-- =====================================================
CREATE POLICY "Reviews aprovadas são visíveis para todos"
  ON reviews FOR SELECT
  USING (is_approved = true OR auth.uid() = user_id);

CREATE POLICY "Usuários podem criar reviews"
  ON reviews FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem atualizar suas próprias reviews"
  ON reviews FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem deletar suas reviews"
  ON reviews FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- POLÍTICAS: custom_lists (Listas públicas ou do usuário)
-- =====================================================
CREATE POLICY "Listas públicas são visíveis para todos"
  ON custom_lists FOR SELECT
  USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Usuários podem criar suas listas"
  ON custom_lists FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem atualizar suas listas"
  ON custom_lists FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem deletar suas listas"
  ON custom_lists FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- POLÍTICAS: custom_list_items (Itens das listas)
-- =====================================================
CREATE POLICY "Itens de listas públicas são visíveis"
  ON custom_list_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM custom_lists
      WHERE custom_lists.id = custom_list_items.list_id
      AND (custom_lists.is_public = true OR custom_lists.user_id = auth.uid())
    )
  );

CREATE POLICY "Usuários podem adicionar itens às suas listas"
  ON custom_list_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM custom_lists
      WHERE custom_lists.id = custom_list_items.list_id
      AND custom_lists.user_id = auth.uid()
    )
  );

CREATE POLICY "Usuários podem atualizar itens de suas listas"
  ON custom_list_items FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM custom_lists
      WHERE custom_lists.id = custom_list_items.list_id
      AND custom_lists.user_id = auth.uid()
    )
  );

CREATE POLICY "Usuários podem remover itens de suas listas"
  ON custom_list_items FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM custom_lists
      WHERE custom_lists.id = custom_list_items.list_id
      AND custom_lists.user_id = auth.uid()
    )
  );

-- =====================================================
-- Políticas RLS configuradas com sucesso!
-- =====================================================
