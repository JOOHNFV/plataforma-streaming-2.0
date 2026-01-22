-- VisionStream Pro - Segurança RLS
-- Ativação de Row Level Security
-- Políticas otimizadas

-- Habilitar RLS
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

-- Políticas de Leitura Pública
CREATE POLICY "public_read_categories" ON categories FOR SELECT USING (true);
CREATE POLICY "public_read_content" ON content FOR SELECT USING (true);
CREATE POLICY "public_read_channels" ON channels FOR SELECT USING (true);
CREATE POLICY "public_read_plans" ON subscription_plans FOR SELECT USING (true);
CREATE POLICY "public_read_profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "public_read_reviews" ON reviews FOR SELECT USING (is_approved = true);

-- Políticas de Escrita Autenticada
CREATE POLICY "auth_write_categories" ON categories FOR ALL USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_write_content" ON content FOR ALL USING (auth.uid() IS NOT NULL);
CREATE POLICY "auth_write_channels" ON channels FOR ALL USING (auth.uid() IS NOT NULL);

-- Políticas de Dados Pessoais
CREATE POLICY "users_own_profiles" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "users_own_favorites" ON favorites FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "users_own_history" ON watch_history FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "users_own_notifications" ON notifications FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "users_own_reviews" ON reviews FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "users_own_lists" ON custom_lists FOR ALL USING (auth.uid() = user_id);

-- Políticas para Listas Públicas
CREATE POLICY "public_read_lists" ON custom_lists FOR SELECT USING (is_public = true OR auth.uid() = user_id);
CREATE POLICY "read_list_items" ON custom_list_items FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM custom_lists
    WHERE custom_lists.id = custom_list_items.list_id
    AND (custom_lists.is_public = true OR custom_lists.user_id = auth.uid())
  )
);
CREATE POLICY "manage_list_items" ON custom_list_items FOR ALL USING (
  EXISTS (
    SELECT 1 FROM custom_lists
    WHERE custom_lists.id = custom_list_items.list_id
    AND custom_lists.user_id = auth.uid()
  )
);
