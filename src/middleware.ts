import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Sistema de Segurança Anti-Hack FlixVerse
// Detecta e bloqueia atividades suspeitas automaticamente

interface SecurityLog {
  ip: string;
  timestamp: number;
  requests: number;
  suspicious: boolean;
}

// Cache de IPs suspeitos (em produção, use Redis ou banco de dados)
const securityCache = new Map<string, SecurityLog>();

// Padrões suspeitos de ataque
const SUSPICIOUS_PATTERNS = [
  /(\.\.|\/etc\/|\/proc\/|\/sys\/)/i, // Path traversal
  /(union|select|insert|update|delete|drop|create|alter|exec|script)/i, // SQL Injection
  /(<script|javascript:|onerror=|onload=)/i, // XSS
  /(\.\.\/|\.\.\\)/g, // Directory traversal
  /(%00|%0d%0a|%0a|%0d)/i, // Null byte injection
];

// Limites de segurança
const MAX_REQUESTS_PER_MINUTE = 60;
const MAX_REQUESTS_PER_HOUR = 500;
const BLOCK_DURATION = 15 * 60 * 1000; // 15 minutos

function getClientIP(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function detectSuspiciousActivity(request: NextRequest): boolean {
  const url = request.url;
  const userAgent = request.headers.get('user-agent') || '';
  
  // Verifica padrões suspeitos na URL
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (pattern.test(url)) {
      return true;
    }
  }
  
  // Verifica user-agent suspeito
  const suspiciousAgents = ['sqlmap', 'nikto', 'nmap', 'masscan', 'metasploit'];
  if (suspiciousAgents.some(agent => userAgent.toLowerCase().includes(agent))) {
    return true;
  }
  
  // Verifica requisições sem user-agent (bots maliciosos)
  if (!userAgent) {
    return true;
  }
  
  return false;
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const log = securityCache.get(ip);
  
  if (!log) {
    securityCache.set(ip, {
      ip,
      timestamp: now,
      requests: 1,
      suspicious: false,
    });
    return true;
  }
  
  // Limpa cache antigo (mais de 1 hora)
  if (now - log.timestamp > 60 * 60 * 1000) {
    securityCache.set(ip, {
      ip,
      timestamp: now,
      requests: 1,
      suspicious: false,
    });
    return true;
  }
  
  // Verifica se está bloqueado
  if (log.suspicious && now - log.timestamp < BLOCK_DURATION) {
    return false;
  }
  
  // Incrementa contador
  log.requests++;
  
  // Verifica limite por minuto
  const requestsPerMinute = log.requests / ((now - log.timestamp) / 60000);
  if (requestsPerMinute > MAX_REQUESTS_PER_MINUTE) {
    log.suspicious = true;
    log.timestamp = now;
    return false;
  }
  
  // Verifica limite por hora
  if (log.requests > MAX_REQUESTS_PER_HOUR) {
    log.suspicious = true;
    log.timestamp = now;
    return false;
  }
  
  return true;
}

export function middleware(request: NextRequest) {
  const ip = getClientIP(request);
  
  // Verifica atividade suspeita
  if (detectSuspiciousActivity(request)) {
    console.warn(`🚨 SEGURANÇA: Atividade suspeita detectada de ${ip}`);
    
    // Marca IP como suspeito
    const log = securityCache.get(ip) || {
      ip,
      timestamp: Date.now(),
      requests: 0,
      suspicious: false,
    };
    log.suspicious = true;
    log.timestamp = Date.now();
    securityCache.set(ip, log);
    
    return new NextResponse(
      JSON.stringify({
        error: 'Acesso bloqueado',
        message: 'Atividade suspeita detectada. Seu acesso foi temporariamente bloqueado por segurança.',
        code: 'SECURITY_BLOCK',
      }),
      {
        status: 403,
        headers: {
          'Content-Type': 'application/json',
          'X-Security-Block': 'true',
        },
      }
    );
  }
  
  // Verifica rate limit
  if (!checkRateLimit(ip)) {
    console.warn(`🚨 SEGURANÇA: Rate limit excedido para ${ip}`);
    
    return new NextResponse(
      JSON.stringify({
        error: 'Muitas requisições',
        message: 'Você excedeu o limite de requisições. Tente novamente em alguns minutos.',
        code: 'RATE_LIMIT',
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': '900', // 15 minutos
          'X-Rate-Limit': 'exceeded',
        },
      }
    );
  }
  
  // Adiciona headers de segurança
  const response = NextResponse.next();
  
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
  );
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
