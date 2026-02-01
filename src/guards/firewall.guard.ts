import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class FirewallGuard implements CanActivate {
  constructor(
    private configService: ConfigService,
    private reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    // Verificar si la ruta es pública
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    
    // Permitir acceso a Swagger sin restricción de IP
    const path = request.path;
    if (path.startsWith('/swagger') || path.startsWith('/api-json') || path.startsWith('/api-yaml')) {
      return true;
    }

    const clientIp = this.getClientIp(request);

    // Obtener IPs permitidas desde variable de entorno
    // Formato: ALLOWED_IPS=192.168.1.1,10.0.0.1,172.16.0.0/16
    const allowedIpsString = this.configService.get<string>('ALLOWED_IPS', '');
    
    // Si no hay IPs configuradas, permitir todo
    if (!allowedIpsString || allowedIpsString.trim() === '') {
      return true;
    }

    const allowedIps = allowedIpsString.split(',').map(ip => ip.trim());

    // Verificar si la IP está permitida
    if (!this.isIpAllowed(clientIp, allowedIps)) {
      throw new ForbiddenException(`Acceso denegado para IP: ${clientIp}`);
    }

    return true;
  }

  private getClientIp(request: Request): string {
    // Obtener IP real considerando proxies (Traefik, nginx, etc.)
    const forwardedFor = request.headers['x-forwarded-for'];
    const realIp = request.headers['x-real-ip'];
    
    if (forwardedFor) {
      const ips = Array.isArray(forwardedFor) 
        ? forwardedFor[0] 
        : forwardedFor.split(',')[0];
      return ips.trim();
    }
    
    if (realIp) {
      return Array.isArray(realIp) ? realIp[0] : realIp;
    }
    
    return request.ip || request.socket.remoteAddress || '';
  }

  private isIpAllowed(clientIp: string, allowedIps: string[]): boolean {
    // Limpiar IPv6 prefix si existe
    const cleanIp = clientIp.replace(/^::ffff:/, '');

    for (const allowed of allowedIps) {
      // Permitir localhost
      if (allowed === 'localhost' && (cleanIp === '127.0.0.1' || cleanIp === '::1')) {
        return true;
      }

      // Verificar CIDR (ej: 192.168.1.0/24)
      if (allowed.includes('/')) {
        if (this.isIpInCidr(cleanIp, allowed)) {
          return true;
        }
      } else {
        // Comparación directa
        if (cleanIp === allowed || clientIp === allowed) {
          return true;
        }
      }
    }

    return false;
  }

  private isIpInCidr(ip: string, cidr: string): boolean {
    try {
      const [range, bits] = cidr.split('/');
      const mask = ~(2 ** (32 - parseInt(bits)) - 1);
      
      const ipNum = this.ipToNumber(ip);
      const rangeNum = this.ipToNumber(range);
      
      return (ipNum & mask) === (rangeNum & mask);
    } catch {
      return false;
    }
  }

  private ipToNumber(ip: string): number {
    const parts = ip.split('.');
    return parts.reduce((acc, part) => (acc << 8) + parseInt(part), 0) >>> 0;
  }
}