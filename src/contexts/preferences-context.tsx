'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type Language = 'pt-BR' | 'en-US' | 'es-ES';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  'pt-BR': {
    home: 'Início',
    myLists: 'Minhas Listas',
    search: 'Buscar',
    login: 'Entrar',
    logout: 'Sair',
    profile: 'Perfil',
    settings: 'Configurações',
    movies: 'Filmes',
    series: 'Séries',
    watchNow: 'Assistir Agora',
    addToList: 'Adicionar à Lista',
    share: 'Compartilhar',
    rating: 'Avaliação',
    reviews: 'Avaliações',
    notifications: 'Notificações',
    language: 'Idioma',
    theme: 'Tema',
    darkMode: 'Modo Escuro',
    lightMode: 'Modo Claro',
  },
  'en-US': {
    home: 'Home',
    myLists: 'My Lists',
    search: 'Search',
    login: 'Login',
    logout: 'Logout',
    profile: 'Profile',
    settings: 'Settings',
    movies: 'Movies',
    series: 'Series',
    watchNow: 'Watch Now',
    addToList: 'Add to List',
    share: 'Share',
    rating: 'Rating',
    reviews: 'Reviews',
    notifications: 'Notifications',
    language: 'Language',
    theme: 'Theme',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
  },
  'es-ES': {
    home: 'Inicio',
    myLists: 'Mis Listas',
    search: 'Buscar',
    login: 'Iniciar Sesión',
    logout: 'Cerrar Sesión',
    profile: 'Perfil',
    settings: 'Configuración',
    movies: 'Películas',
    series: 'Series',
    watchNow: 'Ver Ahora',
    addToList: 'Añadir a Lista',
    share: 'Compartir',
    rating: 'Calificación',
    reviews: 'Reseñas',
    notifications: 'Notificaciones',
    language: 'Idioma',
    theme: 'Tema',
    darkMode: 'Modo Oscuro',
    lightMode: 'Modo Claro',
  },
};

interface PreferencesContextType {
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [language, setLanguageState] = useState<Language>('pt-BR');
  const [mounted, setMounted] = useState(false);

  // Carregar preferências do localStorage apenas após montar no cliente
  useEffect(() => {
    setMounted(true);
    
    if (typeof window !== 'undefined') {
      try {
        const savedTheme = localStorage.getItem('theme') as Theme | null;
        const savedLanguage = localStorage.getItem('language') as Language | null;

        if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
          setThemeState(savedTheme);
        }
        if (savedLanguage && ['pt-BR', 'en-US', 'es-ES'].includes(savedLanguage)) {
          setLanguageState(savedLanguage);
        }
      } catch (error) {
        console.error('Erro ao carregar preferências:', error);
      }
    }
  }, []);

  // Aplicar tema ao documento
  useEffect(() => {
    if (!mounted) return;
    
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      try {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(theme);
      } catch (error) {
        console.error('Erro ao aplicar tema:', error);
      }
    }
  }, [theme, mounted]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('theme', newTheme);
      } catch (error) {
        console.error('Erro ao salvar tema:', error);
      }
    }
  };

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('language', newLanguage);
      } catch (error) {
        console.error('Erro ao salvar idioma:', error);
      }
    }
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  // Evitar flash de conteúdo não estilizado
  if (!mounted) {
    return null;
  }

  return (
    <PreferencesContext.Provider value={{ theme, language, setTheme, setLanguage, t }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return context;
}
