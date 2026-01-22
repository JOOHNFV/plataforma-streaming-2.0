'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Content } from '@/lib/supabase';

interface ContentRowProps {
  title: string;
  items: Content[];
  showTitle?: boolean;
}

export function ContentRow({ title, items, showTitle = true }: ContentRowProps) {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById(`scroll-${title}`);
    if (!container) return;

    const scrollAmount = direction === 'left' ? -800 : 800;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setScrollPosition(container.scrollLeft + scrollAmount);
  };

  return (
    <div className="space-y-2 sm:space-y-4 px-4 sm:px-8 md:px-16 py-4">
      {showTitle && (
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{title}</h2>
      )}
      
      <div className="relative group">
        {/* Scroll Left Button */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-20 w-12 sm:w-16 bg-black/50 hover:bg-black/80 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
        >
          <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
        </button>

        {/* Content Scroll Container */}
        <div
          id={`scroll-${title}`}
          className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="relative flex-shrink-0 w-40 sm:w-48 md:w-64 group/item cursor-pointer transition-transform duration-300 hover:scale-110 hover:z-10"
            >
              <img
                src={item.thumbnail_url}
                alt={item.title}
                className="w-full h-56 sm:h-64 md:h-80 object-cover rounded"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 rounded flex flex-col justify-end p-3 sm:p-4">
                <h3 className="text-white font-bold text-sm sm:text-base mb-1 sm:mb-2">{item.title}</h3>
                <div className="flex items-center gap-1 text-xs text-gray-300 mb-2 sm:mb-3">
                  <span className="text-green-400 font-bold">{item.rating}</span>
                  <span>•</span>
                  <span>{item.release_year}</span>
                  {item.is_premium && (
                    <>
                      <span>•</span>
                      <span className="px-1.5 py-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs rounded">Premium</span>
                    </>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-white hover:bg-gray-200 text-black rounded-full p-2">
                    <Play className="w-4 h-4 fill-current" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-full p-2">
                    <Plus className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-full p-2">
                    <ThumbsUp className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Right Button */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-20 w-12 sm:w-16 bg-black/50 hover:bg-black/80 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
        >
          <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
        </button>
      </div>
    </div>
  );
}
