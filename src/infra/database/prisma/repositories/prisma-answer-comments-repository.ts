import { PaginationParams } from '@/core/repositories/pagination-params';
import { AnswerComment } from '@/domain/forum/enterprise/entities/answer-comment';
import { AnswerCommentsRepository } from '@/domain/forum/enterprise/repositories/answer-comments-repository';

export class PrismaAnswerCommentsRepository implements AnswerCommentsRepository {
  async findById(id: string): Promise<AnswerComment | null> {
    // Implement the method
  }

  async findManyByAnswerId(
    answerId: string,
    params: PaginationParams,
  ): Promise<AnswerComment[]> {
    // Implement the method
  }

  async create(answerComment: AnswerComment): Promise<void> {
    // Implement the method
  }

  async delete(answerComment: AnswerComment): Promise<void> {
    // Implement the method
  }
}
