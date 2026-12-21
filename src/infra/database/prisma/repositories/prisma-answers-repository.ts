import { Injectable } from '@nestjs/common';
import { PaginationParams } from '@/core/repositories/pagination-params';
import { Answer } from '@/domain/forum/enterprise/entities/answer';

import { AnswersRepository } from '@/domain/forum/application/repositories/answers-repository';

@Injectable()
export class PrismaAnswersRepository implements AnswersRepository {
  async findById(id: string): Promise<Answer | null> {
    throw new Error('Not implemented');
  }

  async findManyByQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<Answer[]> {
    throw new Error('Not implemented');
  }

  async create(answer: Answer): Promise<void> {
    throw new Error('Not implemented');
  }

  async save(answer: Answer): Promise<void> {
    throw new Error('Not implemented');
  }

  async delete(answer: Answer): Promise<void> {
    throw new Error('Not implemented');
  }
}
