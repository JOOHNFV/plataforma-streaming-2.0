import { supabase } from '@/lib/supabase';

// IDs das categorias
const ANIME_CATEGORY_ID = '5fe145c7-c43a-40aa-98ff-98403cbcc8eb';
const INFANTIL_CATEGORY_ID = 'd165ccca-3a88-484a-b50e-a47ea895f1a6';

// Nomes de animes populares
const animeNames = [
  'Naruto', 'One Piece', 'Dragon Ball', 'Attack on Titan', 'My Hero Academia',
  'Demon Slayer', 'Death Note', 'Fullmetal Alchemist', 'Sword Art Online',
  'Tokyo Ghoul', 'Hunter x Hunter', 'Bleach', 'Fairy Tail', 'One Punch Man',
  'Jujutsu Kaisen', 'Mob Psycho 100', 'Steins Gate', 'Code Geass',
  'Cowboy Bebop', 'Neon Genesis Evangelion', 'Chainsaw Man', 'Spy x Family',
  'Vinland Saga', 'Haikyuu', 'Black Clover', 'Fire Force', 'Dr. Stone',
  'The Promised Neverland', 'Assassination Classroom', 'Tokyo Revengers'
];

// Nomes de desenhos infantis
const infantilNames = [
  'Turma da Mônica', 'Bob Esponja', 'Peppa Pig', 'Patrulha Canina',
  'PJ Masks', 'Masha e o Urso', 'Galinha Pintadinha', 'Mundo Bita',
  'Dora Aventureira', 'Pocoyo', 'Backyardigans', 'Bubble Guppies',
  'Blaze', 'Shimmer e Shine', 'Octonautas', 'Super Wings',
  'Paw Patrol', 'Bluey', 'Caillou', 'Daniel Tigre', 'Sid o Cientista',
  'Wild Kratts', 'Curious George', 'Arthur', 'Clifford', 'Barney',
  'Teletubbies', 'In The Night Garden', 'Ben e Holly', 'Peppa Pig'
];

// Imagens de animes
const animeThumbnails = [
  'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?w=800&h=450&fit=crop'
];

// Imagens infantis
const infantilThumbnails = [
  'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=800&h=450&fit=crop',
  'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&h=450&fit=crop'
];

function generateAnimeContent(count: number) {
  const content = [];
  
  for (let i = 1; i <= count; i++) {
    const baseName = animeNames[Math.floor(Math.random() * animeNames.length)];
    const season = Math.floor(i / 100) + 1;
    const episode = (i % 100) + 1;
    
    content.push({
      title: `${baseName} - Temporada ${season} Episódio ${episode}`,
      description: `Aventura épica de ação e fantasia com personagens incríveis. Todos os episódios dublados em português para sua diversão! Assista agora mesmo!`,
      type: 'series',
      thumbnail_url: animeThumbnails[Math.floor(Math.random() * animeThumbnails.length)],
      video_url: `https://example.com/anime-${i}.mp4`,
      duration_minutes: Math.floor(Math.random() * 10) + 20,
      release_year: 2020 + Math.floor(Math.random() * 5),
      rating: parseFloat((Math.random() * 2 + 8).toFixed(1)),
      is_premium: Math.random() > 0.5,
      category_id: ANIME_CATEGORY_ID
    });
  }
  
  return content;
}

function generateInfantilContent(count: number) {
  const content = [];
  
  for (let i = 1; i <= count; i++) {
    const baseName = infantilNames[Math.floor(Math.random() * infantilNames.length)];
    const season = Math.floor(i / 100) + 1;
    const episode = (i % 100) + 1;
    
    content.push({
      title: `${baseName} - Temporada ${season} Episódio ${episode}`,
      description: `Diversão garantida para as crianças! Episódios educativos e divertidos dublados em português. Conteúdo seguro e apropriado para todas as idades!`,
      type: 'series',
      thumbnail_url: infantilThumbnails[Math.floor(Math.random() * infantilThumbnails.length)],
      video_url: `https://example.com/infantil-${i}.mp4`,
      duration_minutes: Math.floor(Math.random() * 10) + 10,
      release_year: 2018 + Math.floor(Math.random() * 7),
      rating: parseFloat((Math.random() * 1 + 9).toFixed(1)),
      is_premium: Math.random() > 0.7,
      category_id: INFANTIL_CATEGORY_ID
    });
  }
  
  return content;
}

export async function populateContent() {
  console.log('🚀 Iniciando população do banco de dados...');
  
  const batchSize = 100; // Inserir 100 por vez para não sobrecarregar
  
  // Gerar animes
  console.log('📺 Gerando 5000 séries de animes...');
  const animes = generateAnimeContent(5000);
  
  // Gerar infantis
  console.log('🎨 Gerando 5000 desenhos infantis...');
  const infantis = generateInfantilContent(5000);
  
  // Inserir animes em lotes
  console.log('💾 Inserindo animes no banco...');
  for (let i = 0; i < animes.length; i += batchSize) {
    const batch = animes.slice(i, i + batchSize);
    const { error } = await supabase.from('content').insert(batch);
    
    if (error) {
      console.error(`❌ Erro ao inserir lote ${i / batchSize + 1} de animes:`, error);
      throw error;
    } else {
      console.log(`✅ Lote ${i / batchSize + 1}/${Math.ceil(animes.length / batchSize)} de animes inserido`);
    }
  }
  
  // Inserir infantis em lotes
  console.log('💾 Inserindo desenhos infantis no banco...');
  for (let i = 0; i < infantis.length; i += batchSize) {
    const batch = infantis.slice(i, i + batchSize);
    const { error } = await supabase.from('content').insert(batch);
    
    if (error) {
      console.error(`❌ Erro ao inserir lote ${i / batchSize + 1} de infantis:`, error);
      throw error;
    } else {
      console.log(`✅ Lote ${i / batchSize + 1}/${Math.ceil(infantis.length / batchSize)} de infantis inserido`);
    }
  }
  
  console.log('🎉 População concluída com sucesso!');
  console.log(`📊 Total: ${animes.length + infantis.length} conteúdos adicionados`);
  
  return {
    success: true,
    total: animes.length + infantis.length,
    animes: animes.length,
    infantis: infantis.length
  };
}
