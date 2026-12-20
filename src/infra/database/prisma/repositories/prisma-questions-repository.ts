import { Injectable } from '@nestjs/common';
import { PaginationParams } from '@/core/repositories/pagination-params';
import { Question } from '@/domain/forum/enterprise/entities/question';
import { QuestionsRepository } from '@/domain/forum/application/repositories/questions-repository';
import { PrismaService } from '../prisma.service';
import { PrismaQuestionMappers } from '../mappers/prisma-question-mappers';

@Injectable()
export class PrismaQuestionsRepository implements QuestionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Question | null> {
    const question = await this.prisma.question.findUnique({
      where: { id },
    });

    if (!question) {
      return null;
    }

    return PrismaQuestionMappers.toDomain(question);
  }

  async findBySlug(slug: string): Promise<Question | null> {
    const question = await this.prisma.question.findUnique({
      where: { slug },
    });

    if (!question) {
      return null;
    }

    return PrismaQuestionMappers.toDomain(question);
  }

  async findManyRecent({
    page,
    perPage = 10,
  }: PaginationParams): Promise<Question[]> {
    const questions = await this.prisma.question.findMany({
      take: perPage,
      skip: (page - 1) * perPage,
      orderBy: { createdAt: 'desc' },
    });

    return questions.map(PrismaQuestionMappers.toDomain);
  }

  async create(question: Question): Promise<void> {
    const data = PrismaQuestionMappers.toPrisma(question);
    await this.prisma.question.create({
      data,
    });
  }

  async save(question: Question): Promise<void> {
    const data = PrismaQuestionMappers.toPrisma(question);
    await this.prisma.question.update({
      where: { id: data.id },
      data,
    });
  }

  async delete(question: Question): Promise<void> {
    const data = PrismaQuestionMappers.toPrisma(question);
    await this.prisma.question.delete({
      where: { id: data.id },
    });
  }
}
