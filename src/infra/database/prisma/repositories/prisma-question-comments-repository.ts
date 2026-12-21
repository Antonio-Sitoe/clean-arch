import { PaginationParams } from '@/core/repositories/pagination-params';
import { QuestionComment } from '@/domain/forum/enterprise/entities/question-comment';
import { QuestionCommentsRepository } from '@/domain/forum/application/repositories/question-comments-repository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PrismaQuestionCommentsRepository implements QuestionCommentsRepository {
  async findById(id: string): Promise<QuestionComment | null> {
    throw new Error('Not implemented');
  }

  async findManyByQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<QuestionComment[]> {
    throw new Error('Not implemented');
  }

  async create(questionComment: QuestionComment): Promise<void> {
    throw new Error('Not implemented');
  }

  async delete(questionComment: QuestionComment): Promise<void> {
    throw new Error('Not implemented');
  }
}
