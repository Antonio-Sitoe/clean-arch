import { Injectable } from '@nestjs/common';
import { PaginationParams } from '@/core/repositories/pagination-params';
import { Student } from '@/domain/forum/enterprise/entities/student';
import { StudentRepository } from '@/domain/forum/application/repositories/student-repository';
import { PrismaService } from '../prisma.service';
import { PrismaStudentMappers } from '../mappers/prisma-student-mappers';

@Injectable()
export class PrismaStudentsRepository implements StudentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Student | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      return null;
    }

    return PrismaStudentMappers.toDomain(user);
  }

  async findByEmail(email: string): Promise<Student | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return null;
    }

    return PrismaStudentMappers.toDomain(user);
  }

  async findManyRecent({
    page,
    perPage = 10,
  }: PaginationParams): Promise<Student[]> {
    const users = await this.prisma.user.findMany({
      take: perPage,
      skip: (page - 1) * perPage,
      orderBy: { createdAt: 'desc' },
    });

    return users.map(PrismaStudentMappers.toDomain);
  }

  async create(student: Student): Promise<void> {
    const data = PrismaStudentMappers.toPrisma(student);
    await this.prisma.user.create({ data });
  }

  async save(student: Student): Promise<void> {
    const data = PrismaStudentMappers.toPrisma(student);
    await this.prisma.user.update({
      where: { id: data.id },
      data,
    });
  }

  async delete(student: Student): Promise<void> {
    await this.prisma.user.delete({
      where: { id: student.id.toString() },
    });
  }
}
