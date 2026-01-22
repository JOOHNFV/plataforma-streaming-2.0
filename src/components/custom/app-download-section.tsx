'use client';

import { Smartphone, Globe, Apple } from 'lucide-react';

export function AppDownloadSection() {
  return (
    <div className="bg-gradient-to-b from-black via-gray-900 to-black py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Baixe o FlixVerse
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
            Assista onde quiser, quando quiser. Disponível para iOS, Android e Web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
          {/* iOS App */}
          <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-[#E50914] transition-all duration-300 hover:scale-105">
            <div className="bg-[#E50914] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Apple className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white text-center mb-4">
              iOS
            </h3>
            <p className="text-gray-400 text-sm sm:text-base text-center mb-6">
              Disponível para iPhone e iPad na App Store
            </p>
            <a
              href="https://apps.apple.com/br/app/flixverse"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#E50914] hover:bg-[#B20710] text-white py-3 rounded-lg font-semibold text-center transition-colors"
            >
              Baixar na App Store
            </a>
            <p className="text-gray-500 text-xs text-center mt-4">
              Requer iOS 14.0 ou superior
            </p>
          </div>

          {/* Android App */}
          <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-[#E50914] transition-all duration-300 hover:scale-105">
            <div className="bg-[#E50914] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Smartphone className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white text-center mb-4">
              Android
            </h3>
            <p className="text-gray-400 text-sm sm:text-base text-center mb-6">
              Disponível para dispositivos Android na Google Play
            </p>
            <a
              href="https://play.google.com/store/apps/details?id=com.flixverse.app"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#E50914] hover:bg-[#B20710] text-white py-3 rounded-lg font-semibold text-center transition-colors"
            >
              Baixar na Google Play
            </a>
            <p className="text-gray-500 text-xs text-center mt-4">
              Requer Android 8.0 ou superior
            </p>
          </div>

          {/* Web App */}
          <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-[#E50914] transition-all duration-300 hover:scale-105">
            <div className="bg-[#E50914] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white text-center mb-4">
              Web
            </h3>
            <p className="text-gray-400 text-sm sm:text-base text-center mb-6">
              Acesse diretamente pelo navegador, sem downloads
            </p>
            <a
              href="https://flixverse.app"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#E50914] hover:bg-[#B20710] text-white py-3 rounded-lg font-semibold text-center transition-colors"
            >
              Acessar Site
            </a>
            <p className="text-gray-500 text-xs text-center mt-4">
              Compatível com todos os navegadores modernos
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-800 max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              Recursos Disponíveis em Todas as Plataformas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-gray-400 text-sm sm:text-base">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-[#E50914] rounded-full"></div>
                <span>Download offline</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-[#E50914] rounded-full"></div>
                <span>Qualidade 4K</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-[#E50914] rounded-full"></div>
                <span>Múltiplos perfis</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-[#E50914] rounded-full"></div>
                <span>Sincronização</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
