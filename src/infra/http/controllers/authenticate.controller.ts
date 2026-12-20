import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { compare } from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../database/prisma/prisma.service';
import { z } from 'zod';

const authenticateSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

type CreateAccountInput = z.infer<typeof authenticateSchema>;

@Controller('sessions')
export class AuthenticateController {
  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
  ) {}
  @Post()
  async authenticate(@Body() body: CreateAccountInput) {
    const { email, password } = body;

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = this.jwt.sign({ sub: user.id });
    return { access_token: accessToken };
  }
}
