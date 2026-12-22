import { Encrypter } from '@/domain/forum/cryptograph/encrypter';
import { JwtService } from '@nestjs/jwt';

export class JwtEncrypt implements Encrypter {
  constructor(private readonly jwtService: JwtService) {}
  encrypt(payload: Record<string, unknown>): Promise<string> {
    return this.jwtService.signAsync(payload);
  }
}
