import { Question } from '@/domain/forum/enterprise/entities/question';
import { sl } from 'zod/v4/locales';

export class QuestionPresenter {
  static toHTTP(question: Question) {
    return {
      id: question.id,
      title: question.title,
      slug: question.slug.value,
      bestAnswerId: question.bestAnswerId?.toString(),
      content: question.content,
      createdAt: question.createdAt,
      updatedAt: question.updatedAt,
    };
  }
}
