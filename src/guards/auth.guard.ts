import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import * as crypto from 'crypto';

@Injectable()
export class AuthGuard implements CanActivate {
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
    
    // Permitir acceso a Swagger sin token
    const path = request.path;
    if (path.startsWith('/swagger') || path.startsWith('/api-json') || path.startsWith('/api-yaml')) {
      return true;
    }

    const token = this.extractToken(request);

    if (!token) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    // Primero intentar validar como token estático (API_TOKEN)
    const staticToken = this.configService.get<string>('API_TOKEN');
    if (staticToken && token === staticToken) {
      return true;
    }

    // Si no es token estático, validar como JWT
    if (!this.validateJwtToken(token)) {
      throw new UnauthorizedException('Token inválido o expirado');
    }

    return true;
  }

  private extractToken(request: Request): string | undefined {
    // Buscar en header Authorization: Bearer <token>
    const authHeader = request.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }

    // Buscar en header X-API-Key
    const apiKey = request.headers['x-api-key'];
    if (apiKey) {
      return Array.isArray(apiKey) ? apiKey[0] : apiKey;
    }

    // Buscar en query param ?token=xxx
    const queryToken = request.query.token;
    if (queryToken && typeof queryToken === 'string') {
      return queryToken;
    }

    return undefined;
  }

  private validateJwtToken(token: string): boolean {
    try {
      const secret = this.configService.get<string>('JWT_SECRET', 'default-secret-key');
      const [payloadBase64, signature] = token.split('.');

      if (!payloadBase64 || !signature) {
        return false;
      }

      // Verificar firma
      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payloadBase64)
        .digest('base64url');

      if (signature !== expectedSignature) {
        return false;
      }

      // Verificar expiración
      const payload = JSON.parse(Buffer.from(payloadBase64, 'base64url').toString());
      if (payload.exp < Date.now()) {
        return false;
      }

      return true;
    } catch {
      return false;
    }
  }
}