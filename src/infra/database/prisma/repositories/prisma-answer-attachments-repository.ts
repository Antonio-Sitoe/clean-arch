import { Injectable } from '@nestjs/common';
import { AnswerAttachment } from '@/domain/forum/enterprise/entities/answer-attachment';
import { AnswerAttachmentsRepository } from '@/domain/forum/application/repositories/answer-attachments-repository';

@Injectable()
export class PrismaAnswerAttachmentsRepository implements AnswerAttachmentsRepository {
  async findManyByAnswerId(answerId: string): Promise<AnswerAttachment[]> {
    throw new Error('Not implemented');
  }

  async deleteManyByAnswerId(answerId: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
