import { Injectable } from '@nestjs/common';
import { PaginationParams } from '@/core/repositories/pagination-params';
import { AnswerComment } from '@/domain/forum/enterprise/entities/answer-comment';
import { AnswerCommentsRepository } from '@/domain/forum/application/repositories/answer-comments-repository';

@Injectable()
export class PrismaAnswerCommentsRepository implements AnswerCommentsRepository {
  async findById(id: string): Promise<AnswerComment | null> {
    throw new Error('Not implemented');
  }

  async findManyByAnswerId(
    answerId: string,
    params: PaginationParams,
  ): Promise<AnswerComment[]> {
    throw new Error('Not implemented');
  }

  async create(answerComment: AnswerComment): Promise<void> {
    throw new Error('Not implemented');
  }

  async delete(answerComment: AnswerComment): Promise<void> {
    throw new Error('Not implemented');
  }
}
