import { PaginationParams } from '@/core/repositories/pagination-params';
import { QuestionComment } from '@/domain/forum/enterprise/entities/question-comment';
import { QuestionCommentsRepository } from '@/domain/forum/enterprise/repositories/question-comments-repository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PrismaQuestionCommentsRepository implements QuestionCommentsRepository {
  async findById(id: string): Promise<QuestionComment | null> {
    // Implement the method
  }

  async findManyByQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<QuestionComment[]> {
    // Implement the method
  }

  async create(questionComment: QuestionComment): Promise<void> {
    // Implement the method
  }

  async delete(questionComment: QuestionComment): Promise<void> {
    // Implement the method
  }
}
