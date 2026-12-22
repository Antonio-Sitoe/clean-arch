import {
  Controller,
  Post,
  Body,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { z } from 'zod';
import { AuthenticateStudentUseCase } from '@/domain/forum/application/use-cases/authenticate-student';
import { WrongCredentialsError } from '@/domain/forum/application/use-cases/error/wrong-credentials-error';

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
      const error = user.value;

      switch (error.constructor) {
        case WrongCredentialsError:
          throw new UnauthorizedException(error.message);
        default:
          throw new BadRequestException(error.message);
      }
    }

    const accessToken = user.value.access_token;
    return { access_token: accessToken };
  }
}
