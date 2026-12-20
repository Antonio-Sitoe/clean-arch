import { UniqueEntityID } from '@/core/entities/unique-entity-id';
import { Question } from '@/domain/forum/enterprise/entities/question';
import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug';
import { Question as PrismaQuestion } from '@prisma-gen/client';

export class PrismaQuestionMappers {
  static toDomain(raw: PrismaQuestion): Question {
    return Question.create(
      {
        authorId: new UniqueEntityID(raw.authorId),
        slug: Slug.create(raw.slug),
        bestAnswerId: undefined,
        title: raw.title,
        content: raw.content,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id ? new UniqueEntityID(raw.id) : undefined,
    );
  }

  static toPrisma(question: Question): PrismaQuestion {
    return {
      id: question.id.toString(),
      authorId: question.authorId.toString(),
      slug: question.slug.value,
      title: question.title,
      content: question.content,
      createdAt: question.createdAt,
      updatedAt: question.updatedAt ?? question.createdAt,
    };
  }
}
