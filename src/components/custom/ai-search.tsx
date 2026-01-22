'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Mic, MicOff, Sparkles, X, Loader2 } from 'lucide-react';
import { supabase, type Content } from '@/lib/supabase';

interface AISearchProps {
  onClose?: () => void;
}

export function AISearch({ onClose }: AISearchProps) {
  const [isListening, setIsListening] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<Content[]>([]);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Inicializar Web Speech API
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'pt-BR';

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcriptText = event.results[current][0].transcript;
        setTranscript(transcriptText);
        setSearchQuery(transcriptText);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        if (transcript) {
          handleSearch(transcript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Erro no reconhecimento de voz:', event.error);
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [transcript]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Reconhecimento de voz não suportado neste navegador. Use Chrome ou Edge.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setSearchQuery('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      // Buscar no Supabase usando busca inteligente
      const { data, error } = await supabase
        .from('content')
        .select('*')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%,genre.ilike.%${query}%`)
        .limit(12);

      if (error) throw error;

      setResults(data || []);
    } catch (error) {
      console.error('Erro ao buscar:', error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-start justify-center overflow-y-auto">
      <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 md:p-8 min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Busca Inteligente com IA
            </h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Search Bar */}
        <form onSubmit={handleManualSearch} className="mb-8">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Digite ou fale o que você procura..."
              className="w-full bg-gray-900 text-white px-6 py-4 sm:py-5 rounded-xl border-2 border-gray-800 focus:border-purple-600 outline-none text-base sm:text-lg pr-32"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleListening}
                className={`p-3 rounded-lg transition-all ${
                  isListening
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white animate-pulse'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {isListening ? (
                  <Mic className="w-5 h-5" />
                ) : (
                  <MicOff className="w-5 h-5" />
                )}
              </button>
              <button
                type="submit"
                disabled={isSearching || !searchQuery.trim()}
                className="p-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSearching ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Voice Status */}
        {isListening && (
          <div className="mb-6 p-4 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-fuchsia-600/20 border border-purple-600/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                <div className="w-1 h-8 bg-purple-500 rounded-full animate-pulse"></div>
                <div className="w-1 h-6 bg-purple-500 rounded-full animate-pulse delay-75"></div>
                <div className="w-1 h-10 bg-purple-500 rounded-full animate-pulse delay-150"></div>
              </div>
              <div>
                <p className="text-white font-semibold">Escutando...</p>
                <p className="text-gray-400 text-sm">Fale o nome do filme ou série que procura</p>
              </div>
            </div>
          </div>
        )}

        {/* Transcript */}
        {transcript && !isListening && (
          <div className="mb-6 p-4 bg-gray-900 border border-gray-800 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">Você disse:</p>
            <p className="text-white text-lg">&ldquo;{transcript}&rdquo;</p>
          </div>
        )}

        {/* Results */}
        {isSearching ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-purple-500 animate-spin mx-auto mb-4" />
              <p className="text-white text-lg">Buscando com IA...</p>
            </div>
          </div>
        ) : results.length > 0 ? (
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
              Encontramos {results.length} resultado{results.length !== 1 ? 's' : ''}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {results.map((item) => (
                <div
                  key={item.id}
                  className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
                >
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2">
                    <img
                      src={item.thumbnail_url || 'https://via.placeholder.com/300x450?text=VisionStream+Pro'}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p className="text-white text-xs line-clamp-2">{item.description}</p>
                      </div>
                    </div>
                    {item.is_premium && (
                      <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-xs font-bold px-2 py-1 rounded">
                        PREMIUM
                      </div>
                    )}
                  </div>
                  <h4 className="text-white font-semibold text-sm line-clamp-1 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-gray-400 text-xs">
                    {item.type === 'movie' ? 'Filme' : 'Série'}{item.genre ? ` • ${item.genre}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : searchQuery && !isSearching ? (
          <div className="text-center py-20">
            <div className="bg-gray-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-600" />
            </div>
            <p className="text-white text-xl mb-2">Nenhum resultado encontrado</p>
            <p className="text-gray-400">Tente buscar por outro título ou gênero</p>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <p className="text-white text-xl mb-2">Busca Inteligente com IA</p>
            <p className="text-gray-400 mb-6">
              Digite ou use o microfone para falar o que você procura
            </p>
            <div className="max-w-md mx-auto space-y-3 text-left">
              <div className="flex items-start gap-3 text-gray-400">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <p className="text-sm">Clique no microfone e fale o nome do filme ou série</p>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
                <p className="text-sm">A IA vai processar sua voz e buscar automaticamente</p>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
                <p className="text-sm">Veja os resultados e escolha o que assistir</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
