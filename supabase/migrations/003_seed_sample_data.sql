-- VisionStream Pro - Dados de Exemplo
-- Inserção de dados de teste para demonstração da plataforma
-- Execute este arquivo por último!

-- =====================================================
-- CATEGORIAS
-- =====================================================
INSERT INTO categories (name, slug, description, icon) VALUES
  ('Animes', 'animes', 'Animes dublados em português', '⚔️'),
  ('Infantil', 'infantil', 'Desenhos e conteúdo para crianças', '🎨'),
  ('Ação', 'acao', 'Filmes e séries de ação', '💥'),
  ('Comédia', 'comedia', 'Conteúdo de comédia e humor', '😂'),
  ('Drama', 'drama', 'Dramas e novelas', '🎭'),
  ('Terror', 'terror', 'Filmes e séries de terror', '👻'),
  ('Ficção Científica', 'ficcao-cientifica', 'Sci-fi e futurismo', '🚀'),
  ('Romance', 'romance', 'Filmes e séries românticos', '💕')
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- PLANOS DE ASSINATURA
-- =====================================================
INSERT INTO subscription_plans (name, description, price, features, max_screens, quality) VALUES
  (
    'Gratuito',
    'Acesso limitado ao conteúdo',
    0.00,
    '["Conteúdo gratuito", "Qualidade SD", "1 tela", "Anúncios"]'::jsonb,
    1,
    'SD'
  ),
  (
    'Básico',
    'Acesso básico sem anúncios',
    19.90,
    '["Todo o conteúdo", "Qualidade HD", "2 telas", "Sem anúncios"]'::jsonb,
    2,
    'HD'
  ),
  (
    'Premium',
    'Acesso premium com qualidade máxima',
    34.90,
    '["Todo o conteúdo", "Qualidade 4K", "4 telas", "Sem anúncios", "Downloads"]'::jsonb,
    4,
    '4K'
  ),
  (
    'Família',
    'Melhor plano para toda a família',
    49.90,
    '["Todo o conteúdo", "Qualidade 4K", "6 telas", "Sem anúncios", "Downloads", "Perfis infantis"]'::jsonb,
    6,
    '4K'
  )
ON CONFLICT DO NOTHING;

-- =====================================================
-- CONTEÚDO - ANIMES
-- =====================================================
INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'Naruto',
  'Um jovem ninja busca reconhecimento e sonha em se tornar o Hokage.',
  'series',
  'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400',
  'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200',
  8.5,
  2002,
  24,
  'Ação, Aventura',
  c.id,
  false
FROM categories c WHERE c.slug = 'animes'
ON CONFLICT DO NOTHING;

INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'One Piece',
  'As aventuras de Luffy e sua tripulação em busca do tesouro lendário.',
  'series',
  'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400',
  'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=1200',
  9.0,
  1999,
  24,
  'Aventura, Comédia',
  c.id,
  true
FROM categories c WHERE c.slug = 'animes'
ON CONFLICT DO NOTHING;

INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'Attack on Titan',
  'Humanidade luta pela sobrevivência contra titãs gigantes.',
  'series',
  'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400',
  'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200',
  9.2,
  2013,
  24,
  'Ação, Drama',
  c.id,
  true
FROM categories c WHERE c.slug = 'animes'
ON CONFLICT DO NOTHING;

-- =====================================================
-- CONTEÚDO - INFANTIL
-- =====================================================
INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'Turma da Mônica',
  'As aventuras da Mônica, Cebolinha e amigos.',
  'series',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200',
  8.0,
  2018,
  22,
  'Infantil, Comédia',
  c.id,
  false
FROM categories c WHERE c.slug = 'infantil'
ON CONFLICT DO NOTHING;

INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'Patrulha Canina',
  'Cachorrinhos heróis em missões de resgate.',
  'series',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200',
  7.5,
  2013,
  23,
  'Infantil, Aventura',
  c.id,
  false
FROM categories c WHERE c.slug = 'infantil'
ON CONFLICT DO NOTHING;

-- =====================================================
-- CONTEÚDO - FILMES DE AÇÃO
-- =====================================================
INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'Velozes e Furiosos',
  'Corridas ilegais e muita adrenalina.',
  'movie',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200',
  7.8,
  2001,
  106,
  'Ação, Crime',
  c.id,
  true
FROM categories c WHERE c.slug = 'acao'
ON CONFLICT DO NOTHING;

INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'John Wick',
  'Um assassino aposentado busca vingança.',
  'movie',
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400',
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200',
  8.5,
  2014,
  101,
  'Ação, Thriller',
  c.id,
  true
FROM categories c WHERE c.slug = 'acao'
ON CONFLICT DO NOTHING;

-- =====================================================
-- CONTEÚDO - COMÉDIA
-- =====================================================
INSERT INTO content (title, description, type, thumbnail_url, banner_url, rating, release_year, duration, genre, category_id, is_premium)
SELECT
  'Se Beber Não Case',
  'Amigos em Las Vegas em uma despedida de solteiro inesquecível.',
  'movie',
  'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=400',
  'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=1200',
  7.7,
  2009,
  100,
  'Comédia',
  c.id,
  false
FROM categories c WHERE c.slug = 'comedia'
ON CONFLICT DO NOTHING;

-- =====================================================
-- CANAIS DE TV
-- =====================================================
INSERT INTO channels (name, logo_url, category, is_premium) VALUES
  ('Globo', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Rede_Globo_logo_%282014%29.svg/200px-Rede_Globo_logo_%282014%29.svg.png', 'Aberta', false),
  ('SBT', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/SBT_logo_2014.svg/200px-SBT_logo_2014.svg.png', 'Aberta', false),
  ('Record', 'https://upload.wikimedia.org/wikipedia/pt/thumb/9/93/RecordTV_2020.svg/200px-RecordTV_2020.svg.png', 'Aberta', false),
  ('Band', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Band_logo_2011.svg/200px-Band_logo_2011.svg.png', 'Aberta', false),
  ('HBO Max', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/HBO_Max_Logo.svg/200px-HBO_Max_Logo.svg.png', 'Premium', true),
  ('ESPN', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/ESPN_wordmark.svg/200px-ESPN_wordmark.svg.png', 'Esportes', true),
  ('Discovery Kids', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/2016_Discovery_Kids_logo.svg/200px-2016_Discovery_Kids_logo.svg.png', 'Infantil', false),
  ('Cartoon Network', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Cartoon_Network_2010_logo.svg/200px-Cartoon_Network_2010_logo.svg.png', 'Infantil', false)
ON CONFLICT DO NOTHING;

-- =====================================================
-- Dados de exemplo inseridos com sucesso!
-- =====================================================
