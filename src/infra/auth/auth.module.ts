import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Env } from '../env';
import { JwtStrategy } from './jwt.strategy';

@Module({
  providers: [JwtStrategy],
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      global: true,
      useFactory: (config: ConfigService<Env, true>) => {
        const jwtSecret = config.get<string>('JWT_SECRET');
        const publicKey = config.get<string>('JWT_PUBLIC_KEY');
        const privateKey = config.get<string>('JWT_PRIVATE_KEY');
        return {
          secret: jwtSecret,
          privateKey: Buffer.from(privateKey, 'base64'),
          publicKey: Buffer.from(publicKey, 'base64'),
          signOptions: { expiresIn: '1h', algorithm: 'RS256' },
        };
      },
    }),
  ],
})
export class AuthModule {}
