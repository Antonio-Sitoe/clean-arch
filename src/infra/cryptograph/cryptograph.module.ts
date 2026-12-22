import { Module } from '@nestjs/common';
import { BycryptHasher } from './bycrypt-hasher';
import { JwtEncrypt } from './jwt-encrypt';
import { Encrypter } from '@/domain/forum/cryptograph/encrypter';

@Module({
  providers: [
    {
      provide: BycryptHasher,
      useClass: JwtEncrypt,
    },
    {
      provide: Encrypter,
      useClass: JwtEncrypt,
    },
  ],
  exports: [BycryptHasher, JwtEncrypt, Encrypter],
})
export class CryptoGraphModule {}
