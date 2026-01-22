'use client';

import { Settings, Moon, Sun, Globe, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePreferences } from '@/contexts/preferences-context';
import { useState } from 'react';

export function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, t } = usePreferences();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'pt-BR', name: 'Português (BR)', flag: '🇧🇷' },
    { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
    { code: 'es-ES', name: 'Español', flag: '🇪🇸' },
  ];

  return (
    <div className="relative">
      {/* Botão de configurações */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
      >
        <Settings className="w-6 h-6 text-white" />
      </button>

      {/* Painel de configurações */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Painel */}
          <div className="absolute right-0 top-12 w-80 bg-gray-900 border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-purple-900/50 to-fuchsia-900/50">
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                <Settings className="w-5 h-5" />
                {t('settings')}
              </h3>
            </div>

            {/* Conteúdo */}
            <div className="p-4 space-y-6">
              {/* Tema */}
              <div>
                <label className="text-white font-semibold text-sm mb-3 block flex items-center gap-2">
                  {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  {t('theme')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTheme('light')}
                    className={`p-3 rounded-lg border transition-all ${
                      theme === 'light'
                        ? 'bg-white text-gray-900 border-white'
                        : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <Sun className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-xs font-semibold">{t('lightMode')}</span>
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    className={`p-3 rounded-lg border transition-all ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-purple-500'
                        : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <Moon className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-xs font-semibold">{t('darkMode')}</span>
                  </button>
                </div>
              </div>

              {/* Idioma */}
              <div>
                <label className="text-white font-semibold text-sm mb-3 block flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  {t('language')}
                </label>
                <div className="space-y-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code as any)}
                      className={`w-full p-3 rounded-lg border transition-all text-left flex items-center gap-3 ${
                        language === lang.code
                          ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-purple-500'
                          : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <span className="text-2xl">{lang.flag}</span>
                      <span className="font-semibold text-sm">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Notificações */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-gray-400 text-xs text-center">
                  Mais configurações em breve
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
