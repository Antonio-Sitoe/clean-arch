import {
  Body,
  Controller,
  HttpCode,
  Post,
  UsePipes,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { StudentsAlreadyExistsError } from '@/domain/forum/application/use-cases/error/student-already-exists-error';
import { RegisterStudentUseCase } from '@/domain/forum/application/use-cases/register-student';
import { z } from 'zod';
import { ZodValidationPipe } from '../pipes/zod-validation-pipe';

const createSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  password: z.string().min(6),
});

type CreateAccountInput = z.infer<typeof createSchema>;

@Controller('/accounts')
export class CreateAccountController {
  constructor(private registerStudent: RegisterStudentUseCase) {}

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(createSchema))
  async handle(@Body() body: CreateAccountInput) {
    const { name, email, password } = createSchema.parse(body);

    const student = await this.registerStudent.execute({
      name,
      email,
      password,
    });

    if (student.isLeft()) {
      const error = student.value;

      switch (error.constructor) {
        case StudentsAlreadyExistsError:
          throw new ConflictException(error.message);
        default:
          throw new BadRequestException(error.message);
      }
    }

    return student;
  }
}
