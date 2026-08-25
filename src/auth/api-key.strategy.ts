import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { HeaderAPIKeyStrategy } from 'passport-headerapikey';
import { AuthService } from './auth.service';

@Injectable()
export class ApiKeyStrategy extends PassportStrategy(HeaderAPIKeyStrategy, 'api-key') {
  constructor(private authService: AuthService) {
    // 1. A super() SOLO se le pasa la configuración.
    // El segundo parámetro (false) indica que no necesitamos leer todo el Request.
    // NestJS se encargará de conectar automáticamente esto con el método validate() de abajo.
    super(
      { header: 'X-API-KEY', prefix: '' },
      false 
    );
  }

  // 2. NestJS exige implementar este método "validate"
  public async validate(apiKey: string): Promise<boolean> {
    const isValid = await this.authService.validateApiKey(apiKey);
    
    if (!isValid) {
      // Lanzar una excepción aquí hace que NestJS devuelva un error 401 automáticamente
      // (Equivale a hacer return done(error, false) en Passport puro)
      throw new UnauthorizedException('Credencial inválida o inactiva.');
    }
    
    // Retornar true le avisa a NestJS que el Guard fue exitoso
    // (Equivale a hacer return done(null, true))
    return true; 
  }
}