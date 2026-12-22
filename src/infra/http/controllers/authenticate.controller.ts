import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { z } from 'zod';
import { AuthenticateStudentUseCase } from '@/domain/forum/application/use-cases/authenticate-student';

const authenticateSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

type CreateAccountInput = z.infer<typeof authenticateSchema>;

@Controller('sessions')
export class AuthenticateController {
  constructor(private authenticateStudentUseCase: AuthenticateStudentUseCase) {}
  @Post()
  async authenticate(@Body() body: CreateAccountInput) {
    const { email, password } = body;

    const user = await this.authenticateStudentUseCase.execute({
      email,
      password,
    });

    if (user.isLeft()) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = user.value.access_token;
    return { access_token: accessToken };
  }
}
