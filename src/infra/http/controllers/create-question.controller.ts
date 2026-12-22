import {
  BadRequestException,
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateQuestionUseCase } from '@/domain/forum/application/use-cases/create-question';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { currentUser } from '../../auth/current-user-decorator';
import type { TokenPayload } from '../../auth/jwt.strategy';
import { z } from 'zod';
import { ZodValidationPipe } from '../pipes/zod-validation-pipe';

type UserPayload = TokenPayload;

const createQuestionSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

type CreateQuestionInput = z.infer<typeof createQuestionSchema>;

const bodyValidationPipe = new ZodValidationPipe(createQuestionSchema);

@Controller('/questions')
@UseGuards(JwtAuthGuard)
export class CreateQuestionController {
  constructor(private questionUseCase: CreateQuestionUseCase) {}

  @Post()
  async handle(
    @Body(bodyValidationPipe) body: CreateQuestionInput,
    @currentUser() user: UserPayload,
  ) {
    const { title, content } = body;
    const authorId = user.sub;

    const result = await this.questionUseCase.execute({
      title,
      content,
      authorId,
      attachmentsIds: [],
    });

    if (result.isLeft()) {
      throw new BadRequestException();
    }
    return result.value;
  }
}
