import { PaginationParams } from '@/core/repositories/pagination-params';
import { Student } from '@/domain/forum/enterprise/entities/student';

export abstract class StudentRepository {
  abstract findById(id: string): Promise<Student | null>;
  abstract findByEmail(email: string): Promise<Student | null>;
  abstract findManyRecent(params: PaginationParams): Promise<Student[]>;
  abstract save(student: Student): Promise<void>;
  abstract create(student: Student): Promise<void>;
  abstract delete(student: Student): Promise<void>;
}
