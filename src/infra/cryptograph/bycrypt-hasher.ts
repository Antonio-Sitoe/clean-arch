import { Injectable } from '@nestjs/common';
import { Hasher } from '@/domain/forum/cryptograph/hasher';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class BycryptHasher implements Hasher {
  async hash(value: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(value, salt);
  }

  async compare(value: string, hashedValue: string): Promise<boolean> {
    return bcrypt.compare(value, hashedValue);
  }
}
