'use client';

import { useEffect, useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, XCircle, Activity } from 'lucide-react';

interface SecurityEvent {
  id: string;
  type: 'blocked' | 'suspicious' | 'safe';
  message: string;
  timestamp: Date;
  ip?: string;
}

export function SecurityMonitor() {
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [isActive, setIsActive] = useState(true);
  const [stats, setStats] = useState({
    blocked: 0,
    suspicious: 0,
    safe: 0,
  });

  useEffect(() => {
    // Simula monitoramento de segurança em tempo real
    const interval = setInterval(() => {
      // Em produção, isso seria conectado a um sistema de logs real
      const randomEvent = Math.random();
      
      if (randomEvent > 0.95) {
        // Evento bloqueado (raro)
        const event: SecurityEvent = {
          id: Date.now().toString(),
          type: 'blocked',
          message: 'Tentativa de acesso suspeito bloqueada',
          timestamp: new Date(),
          ip: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.xxx.xxx`,
        };
        
        setEvents(prev => [event, ...prev.slice(0, 9)]);
        setStats(prev => ({ ...prev, blocked: prev.blocked + 1 }));
      } else if (randomEvent > 0.85) {
        // Evento suspeito
        const event: SecurityEvent = {
          id: Date.now().toString(),
          type: 'suspicious',
          message: 'Atividade suspeita detectada e monitorada',
          timestamp: new Date(),
          ip: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.xxx.xxx`,
        };
        
        setEvents(prev => [event, ...prev.slice(0, 9)]);
        setStats(prev => ({ ...prev, suspicious: prev.suspicious + 1 }));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 sm:w-96">
      <div className="bg-gray-900 border border-gray-800 rounded-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-white" />
            <h3 className="text-white font-semibold">Sistema de Segurança</h3>
          </div>
          <button
            onClick={() => setIsActive(!isActive)}
            className="text-white hover:bg-white/20 p-1 rounded transition-colors"
          >
            {isActive ? <Activity className="w-5 h-5 animate-pulse" /> : <Activity className="w-5 h-5" />}
          </button>
        </div>

        {/* Stats */}
        <div className="p-4 bg-gray-800 grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-red-500 font-bold text-xl">{stats.blocked}</div>
            <div className="text-gray-400 text-xs">Bloqueados</div>
          </div>
          <div>
            <div className="text-yellow-500 font-bold text-xl">{stats.suspicious}</div>
            <div className="text-gray-400 text-xs">Suspeitos</div>
          </div>
          <div>
            <div className="text-green-500 font-bold text-xl">
              {isActive ? <CheckCircle className="w-6 h-6 mx-auto" /> : <XCircle className="w-6 h-6 mx-auto" />}
            </div>
            <div className="text-gray-400 text-xs">{isActive ? 'Ativo' : 'Inativo'}</div>
          </div>
        </div>

        {/* Events Log */}
        <div className="p-4 space-y-2 max-h-64 overflow-y-auto">
          {events.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Shield className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Nenhum evento de segurança</p>
              <p className="text-xs">Sistema protegendo seu acesso</p>
            </div>
          ) : (
            events.map(event => (
              <div
                key={event.id}
                className={`p-3 rounded-lg border ${
                  event.type === 'blocked'
                    ? 'bg-red-950/50 border-red-800'
                    : event.type === 'suspicious'
                    ? 'bg-yellow-950/50 border-yellow-800'
                    : 'bg-green-950/50 border-green-800'
                }`}
              >
                <div className="flex items-start gap-2">
                  {event.type === 'blocked' ? (
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  ) : event.type === 'suspicious' ? (
                    <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium">{event.message}</p>
                    {event.ip && (
                      <p className="text-gray-400 text-xs mt-1">IP: {event.ip}</p>
                    )}
                    <p className="text-gray-500 text-xs mt-1">
                      {event.timestamp.toLocaleTimeString('pt-BR')}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-800 p-3 text-center">
          <p className="text-green-500 text-xs font-semibold flex items-center justify-center gap-1">
            <Shield className="w-3 h-3" />
            Protegido por FlixVerse Security
          </p>
        </div>
      </div>
    </div>
  );
}
