import { Module } from '@nestjs/common';
import { BycryptHasher } from './bycrypt-hasher';
import { JwtEncrypt } from './jwt-encrypt';
import { Encrypter } from '@/domain/forum/cryptograph/encrypter';
import { Hasher } from '@/domain/forum/cryptograph/hasher';

@Module({
  providers: [
    { provide: Hasher, useClass: BycryptHasher },
    { provide: Encrypter, useClass: JwtEncrypt },
  ],
  exports: [Hasher, Encrypter],
})
export class CryptoGraphModule {}
