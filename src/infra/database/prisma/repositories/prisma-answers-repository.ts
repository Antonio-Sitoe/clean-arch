import { PaginationParams } from '@/core/repositories/pagination-params';
import { Answer } from '../../enterprise/entities/answer';

import { AnswersRepository } from '@/domain/forum/enterprise/repositories/answers-repository';

export class PrismaAnswersRepository implements AnswersRepository {
  async findById(id: string): Promise<Answer | null> {
    // Implement the method
  }

  async findManyByQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<Answer[]> {
    // Implement the method
  }

  async create(answer: Answer): Promise<void> {
    // Implement the method
  }

  async save(answer: Answer): Promise<void> {
    // Implement the method
  }

  async delete(answer: Answer): Promise<void> {
    // Implement the method
  }
}
