import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  
  async validateApiKey(apiKey: string): Promise<boolean> {
    const [clientId, apiSecret] = apiKey.split('.');

    if (!clientId || !apiSecret) return false;

    const clientRecord = await this.findClientById(clientId);
    if (!clientRecord) return false;

    const isMatch = await bcrypt.compare(apiSecret, clientRecord.hashedSecret);
    return isMatch;
  }

  private async findClientById(id: string) {
    const mockDatabase = {
      'cliente_123': { 
        hashedSecret: '$2b$10$X7dG...' // Este es un hash simulado
      }
    };
    return mockDatabase[id];
  }
}