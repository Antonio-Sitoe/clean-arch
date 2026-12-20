import { QuestionAttachment } from '../../enterprise/entities/question-attachment';
import { QuestionAttachmentsRepository } from '@/domain/forum/enterprise/repositories/question-attachments-repository';

export class PrismaQuestionAttachmentsRepository implements QuestionAttachmentsRepository {
  async findManyByQuestionId(
    questionId: string,
  ): Promise<QuestionAttachment[]> {
    // Implement the method
  }

  async deleteManyByQuestionId(questionId: string): Promise<void> {
    // Implement the method
  }
}
