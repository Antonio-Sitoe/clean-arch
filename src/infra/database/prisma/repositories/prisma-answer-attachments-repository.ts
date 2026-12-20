import { AnswerAttachment } from '@/domain/forum/enterprise/entities/answer-attachment';
import { AnswerAttachmentsRepository } from '@/domain/forum/enterprise/repositories/answer-attachments-repository';

export class PrismaAnswerAttachmentsRepository implements AnswerAttachmentsRepository {
  async findManyByAnswerId(answerId: string): Promise<AnswerAttachment[]> {
    // Implement the method
  }

  async deleteManyByAnswerId(answerId: string): Promise<void> {
    // Implement the method
  }
}
