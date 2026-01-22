'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, CheckCircle, Film, Tv, Radio, Bell } from 'lucide-react';

interface UpdateNotification {
  id: string;
  type: 'movie' | 'series' | 'channel';
  title: string;
  timestamp: Date;
}

export function AutoUpdateSystem() {
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [notifications, setNotifications] = useState<UpdateNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [newContentCount, setNewContentCount] = useState(0);

  // Simula busca de novos conteúdos a cada 30 segundos
  useEffect(() => {
    const checkForUpdates = async () => {
      setIsUpdating(true);
      
      // Simula delay de verificação
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simula descoberta de novos conteúdos (20% de chance)
      if (Math.random() > 0.8) {
        const contentTypes = [
          { type: 'movie' as const, titles: ['Novo Filme de Ação', 'Comédia Romântica', 'Thriller Psicológico', 'Aventura Épica'] },
          { type: 'series' as const, titles: ['Nova Temporada Disponível', 'Série Original', 'Drama Policial', 'Ficção Científica'] },
          { type: 'channel' as const, titles: ['Novo Canal de Esportes', 'Canal de Notícias 24h', 'Canal Infantil', 'Canal de Documentários'] }
        ];
        
        const randomType = contentTypes[Math.floor(Math.random() * contentTypes.length)];
        const randomTitle = randomType.titles[Math.floor(Math.random() * randomType.titles.length)];
        
        const newNotification: UpdateNotification = {
          id: Date.now().toString(),
          type: randomType.type,
          title: randomTitle,
          timestamp: new Date()
        };
        
        setNotifications(prev => [newNotification, ...prev].slice(0, 10));
        setNewContentCount(prev => prev + 1);
        
        // Auto-hide notification count after 5 seconds
        setTimeout(() => {
          setNewContentCount(0);
        }, 5000);
      }
      
      setLastUpdate(new Date());
      setIsUpdating(false);
    };

    // Verificação inicial
    checkForUpdates();
    
    // Verificação periódica a cada 30 segundos
    const interval = setInterval(checkForUpdates, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'movie':
        return <Film className="w-4 h-4" />;
      case 'series':
        return <Tv className="w-4 h-4" />;
      case 'channel':
        return <Radio className="w-4 h-4" />;
      default:
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diff < 60) return 'agora mesmo';
    if (diff < 3600) return `${Math.floor(diff / 60)}m atrás`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h atrás`;
    return `${Math.floor(diff / 86400)}d atrás`;
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Notification Badge */}
      {newContentCount > 0 && (
        <div className="absolute -top-2 -right-2 bg-[#E50914] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse z-10">
          {newContentCount}
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="bg-gradient-to-r from-[#E50914] to-[#B20710] text-white p-3 rounded-full shadow-2xl hover:shadow-[#E50914]/50 transition-all duration-300 hover:scale-110 relative group"
        title="Sistema de Atualização Automática"
      >
        <RefreshCw 
          className={`w-6 h-6 ${isUpdating ? 'animate-spin' : ''}`} 
        />
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
          <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap shadow-xl border border-gray-700">
            <div className="font-semibold mb-1">Atualização Automática</div>
            <div className="text-gray-400">
              {isUpdating ? 'Verificando...' : `Última: ${formatTime(lastUpdate)}`}
            </div>
          </div>
        </div>
      </button>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="absolute bottom-16 right-0 w-80 bg-gray-900 rounded-lg shadow-2xl border border-gray-700 overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#E50914] to-[#B20710] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-white" />
                <h3 className="text-white font-bold">Atualizações</h3>
              </div>
              <div className="flex items-center gap-2">
                {isUpdating && (
                  <RefreshCw className="w-4 h-4 text-white animate-spin" />
                )}
                <span className="text-white text-xs bg-white/20 px-2 py-1 rounded">
                  {notifications.length} novos
                </span>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="p-3 bg-gray-800 border-b border-gray-700">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-300">
                Sistema ativo • Verificando a cada 30s
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Última verificação: {formatTime(lastUpdate)}
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <CheckCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">
                  Nenhuma atualização recente
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  Novos conteúdos aparecerão aqui
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-800">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="p-4 hover:bg-gray-800/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-[#E50914] p-2 rounded-lg flex-shrink-0">
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-[#E50914] uppercase">
                            {notification.type === 'movie' && 'Filme'}
                            {notification.type === 'series' && 'Série'}
                            {notification.type === 'channel' && 'Canal'}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatTime(notification.timestamp)}
                          </span>
                        </div>
                        <p className="text-white text-sm font-medium truncate">
                          {notification.title}
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                          Disponível agora na plataforma
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 bg-gray-800 border-t border-gray-700">
            <button
              onClick={() => setNotifications([])}
              className="w-full text-center text-sm text-gray-400 hover:text-white transition-colors"
            >
              Limpar todas as notificações
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
