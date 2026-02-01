import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LoginDto } from '../dto/login.dto';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(private configService: ConfigService) {}

  async login(loginDto: LoginDto): Promise<{ token: string; expiresIn: string }> {
    const validUsername = this.configService.get<string>('AUTH_USERNAME', 'admin');
    const validPassword = this.configService.get<string>('AUTH_PASSWORD', 'admin123');

    if (loginDto.username !== validUsername || loginDto.password !== validPassword) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Generar token JWT-like (simplificado)
    const token = this.generateToken(loginDto.username);
    
    return {
      token,
      expiresIn: '24h',
    };
  }

  private generateToken(username: string): string {
    const secret = this.configService.get<string>('JWT_SECRET', 'default-secret-key');
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 horas
    
    const payload = {
      username,
      exp: expiresAt,
      iat: Date.now(),
    };

    const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signature = crypto
      .createHmac('sha256', secret)
      .update(payloadBase64)
      .digest('base64url');

    return `${payloadBase64}.${signature}`;
  }

  validateToken(token: string): boolean {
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
