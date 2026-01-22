'use client';

import { Play, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-end pb-20 px-4 sm:px-8 md:px-16">
        <div className="max-w-2xl space-y-4 sm:space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white drop-shadow-2xl">
            Vingadores da Galáxia
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 drop-shadow-lg">
            Heróis se unem para salvar o universo de uma ameaça intergaláctica. 
            Uma jornada épica cheia de ação, humor e emoção.
          </p>
          <div className="flex items-center gap-2 text-sm sm:text-base text-gray-300">
            <span className="px-2 py-1 bg-[#E50914] text-white font-bold rounded">8.5</span>
            <span>2024</span>
            <span>•</span>
            <span>2h 15min</span>
            <span>•</span>
            <span className="px-2 py-1 border border-gray-400 rounded text-xs">16+</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button 
              size="lg" 
              className="bg-white hover:bg-gray-200 text-black font-semibold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded transition-all duration-300 hover:scale-105"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 fill-current" />
              Assistir Agora
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-gray-500/70 hover:bg-gray-500/90 text-white border-0 font-semibold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded transition-all duration-300 hover:scale-105"
            >
              <Info className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
              Mais Informações
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
