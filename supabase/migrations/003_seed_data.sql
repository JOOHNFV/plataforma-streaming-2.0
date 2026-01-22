-- VisionStream Pro - Dados de Exemplo
-- Inserção de dados iniciais para teste
-- Conteúdo de demonstração

-- Categorias
INSERT INTO categories (name, slug, description, icon) VALUES
  ('Animes', 'animes', 'Animes dublados em português', '⚔️'),
  ('Infantil', 'infantil', 'Desenhos e conteúdo para crianças', '🎨'),
  ('Ação', 'acao', 'Filmes e séries de ação', '💥'),
  ('Comédia', 'comedia', 'Conteúdo de comédia', '😂'),
  ('Drama', 'drama', 'Dramas e novelas', '🎭')
ON CONFLICT (slug) DO NOTHING;

-- Planos de Assinatura
INSERT INTO subscription_plans (name, description, price, features, max_screens, quality) VALUES
  ('Gratuito', 'Acesso limitado', 0.00, '["Conteúdo gratuito", "1 tela", "SD"]'::jsonb, 1, 'SD'),
  ('Básico', 'Acesso básico', 19.90, '["Todo conteúdo", "2 telas", "HD"]'::jsonb, 2, 'HD'),
  ('Premium', 'Qualidade máxima', 34.90, '["Todo conteúdo", "4 telas", "4K"]'::jsonb, 4, '4K'),
  ('Família', 'Melhor plano', 49.90, '["Todo conteúdo", "6 telas", "4K"]'::jsonb, 6, '4K')
ON CONFLICT DO NOTHING;

-- Conteúdo de Exemplo
WITH anime_cat AS (SELECT id FROM categories WHERE slug = 'animes' LIMIT 1)
INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, genre, category_id, is_premium)
SELECT
  'Naruto',
  'Um jovem ninja busca reconhecimento',
  'series',
  'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400',
  'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200',
  8.5,
  2002,
  'Ação, Aventura',
  anime_cat.id,
  false
FROM anime_cat
ON CONFLICT DO NOTHING;

WITH anime_cat AS (SELECT id FROM categories WHERE slug = 'animes' LIMIT 1)
INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, genre, category_id, is_premium)
SELECT
  'One Piece',
  'As aventuras de Luffy e sua tripulação',
  'series',
  'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400',
  'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=1200',
  9.0,
  1999,
  'Aventura',
  anime_cat.id,
  true
FROM anime_cat
ON CONFLICT DO NOTHING;

WITH infantil_cat AS (SELECT id FROM categories WHERE slug = 'infantil' LIMIT 1)
INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, genre, category_id, is_premium)
SELECT
  'Turma da Mônica',
  'Aventuras da Mônica e amigos',
  'series',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200',
  8.0,
  2018,
  'Infantil',
  infantil_cat.id,
  false
FROM infantil_cat
ON CONFLICT DO NOTHING;

-- Canais
INSERT INTO channels (name, logo_url, category, is_premium) VALUES
  ('Globo', 'https://via.placeholder.com/200', 'Aberta', false),
  ('SBT', 'https://via.placeholder.com/200', 'Aberta', false),
  ('HBO Max', 'https://via.placeholder.com/200', 'Premium', true),
  ('ESPN', 'https://via.placeholder.com/200', 'Esportes', true)
ON CONFLICT DO NOTHING;
