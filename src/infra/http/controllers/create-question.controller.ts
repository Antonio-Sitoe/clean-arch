import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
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
  constructor(private readonly prima: PrismaService) {}

  @Post()
  async handle(
    @Body(bodyValidationPipe) body: CreateQuestionInput,
    @currentUser() user: UserPayload,
  ) {
    const { title, content } = body;
    const authorId = user.sub;
    const slug = this.convertSlug(title);

    await this.prima.question.create({
      data: {
        title,
        content,
        slug,
        authorId,
      },
    });

    console.log(user.sub);
    console.log(body);
  }

  private convertSlug(slug: string) {
    return slug
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
  }
}
