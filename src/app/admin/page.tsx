'use client';

import { useState } from 'react';
import { Play, Database, Loader2 } from 'lucide-react';
import { populateContent } from '@/scripts/populate-content';

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [progress, setProgress] = useState(0);

  const handlePopulate = async () => {
    setLoading(true);
    setMessage('Iniciando população do banco de dados...');
    setProgress(0);

    try {
      await populateContent();
      setMessage('✅ Banco de dados populado com sucesso! 10.000 conteúdos adicionados (5.000 animes + 5.000 desenhos infantis)');
      setProgress(100);
    } catch (error) {
      console.error('Erro ao popular banco:', error);
      setMessage('❌ Erro ao popular banco de dados. Verifique o console para mais detalhes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gradient-to-b from-black to-transparent px-4 sm:px-8 md:px-16 py-4 sm:py-6 border-b border-gray-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-[#E50914] p-2 rounded">
              <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-current" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#E50914]">
              FlixVerse Admin
            </h1>
          </div>
          <a 
            href="/"
            className="bg-gray-800 hover:bg-gray-700 text-white px-4 sm:px-6 py-2 rounded font-semibold transition-colors text-sm sm:text-base"
          >
            Voltar ao Site
          </a>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 md:p-12 border border-gray-800">
          <div className="text-center mb-8">
            <div className="bg-[#E50914] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Database className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Popular Banco de Dados
            </h2>
            <p className="text-gray-400 text-lg">
              Adicione 10.000 conteúdos ao FlixVerse
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-black rounded-lg p-6 border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">O que será adicionado:</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-[#E50914] text-2xl">⚔️</span>
                  <div>
                    <strong className="text-white">5.000 Séries de Animes</strong>
                    <p className="text-sm text-gray-400">
                      Incluindo Naruto, One Piece, Dragon Ball, Attack on Titan, My Hero Academia e muito mais!
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#E50914] text-2xl">🎨</span>
                  <div>
                    <strong className="text-white">5.000 Desenhos Infantis</strong>
                    <p className="text-sm text-gray-400">
                      Turma da Mônica, Bob Esponja, Peppa Pig, Patrulha Canina e muitos outros!
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4">
              <p className="text-yellow-200 text-sm">
                ⚠️ <strong>Atenção:</strong> Este processo pode levar alguns minutos. 
                Não feche esta página até a conclusão.
              </p>
            </div>

            {message && (
              <div className={`rounded-lg p-4 ${
                message.includes('✅') 
                  ? 'bg-green-900/20 border border-green-600/30' 
                  : message.includes('❌')
                  ? 'bg-red-900/20 border border-red-600/30'
                  : 'bg-blue-900/20 border border-blue-600/30'
              }`}>
                <p className={`${
                  message.includes('✅') 
                    ? 'text-green-200' 
                    : message.includes('❌')
                    ? 'text-red-200'
                    : 'text-blue-200'
                }`}>
                  {message}
                </p>
              </div>
            )}

            {loading && progress > 0 && (
              <div className="space-y-2">
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-[#E50914] h-full transition-all duration-300 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-center text-gray-400 text-sm">{progress}% concluído</p>
              </div>
            )}

            <button
              onClick={handlePopulate}
              disabled={loading}
              className="w-full bg-[#E50914] hover:bg-[#B20710] disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Populando banco de dados...
                </>
              ) : (
                <>
                  <Database className="w-6 h-6" />
                  Iniciar População
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Após a conclusão, volte para a página inicial para ver o conteúdo
          </p>
        </div>
      </div>
    </div>
  );
}
