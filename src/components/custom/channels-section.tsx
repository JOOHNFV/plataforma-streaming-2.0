'use client';

import { Tv, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Channel } from '@/lib/supabase';

interface ChannelsSectionProps {
  channels: Channel[];
}

export function ChannelsSection({ channels }: ChannelsSectionProps) {
  return (
    <div className="bg-black py-12 sm:py-16 px-4 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <Tv className="w-8 h-8 sm:w-10 sm:h-10 text-[#E50914]" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Canais ao Vivo
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {channels.map((channel) => (
            <div
              key={channel.id}
              className="relative group cursor-pointer bg-gray-900 rounded-lg p-4 sm:p-6 border border-gray-800 hover:border-[#E50914] transition-all duration-300 hover:scale-105"
            >
              {channel.is_premium && (
                <div className="absolute top-2 right-2 bg-[#E50914] rounded-full p-1.5">
                  <Lock className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
              )}
              
              <div className="aspect-square mb-3 sm:mb-4 flex items-center justify-center">
                <img
                  src={channel.logo_url}
                  alt={channel.name}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              
              <h3 className="text-white font-semibold text-sm sm:text-base text-center mb-1 sm:mb-2">
                {channel.name}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm text-center mb-3 sm:mb-4">
                {channel.category}
              </p>
              
              <Button 
                size="sm" 
                className="w-full bg-[#E50914] hover:bg-[#B20710] text-white text-xs sm:text-sm py-2"
              >
                Assistir Ao Vivo
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
