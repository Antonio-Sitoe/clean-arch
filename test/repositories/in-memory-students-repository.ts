import { PaginationParams } from '@/core/repositories/pagination-params';
import { StudentRepository } from '@/domain/forum/application/repositories/student-repository';
import { Student } from '@/domain/forum/enterprise/entities/student';

export class InMemoryStudentsRepository implements StudentRepository {
  public items: Student[] = [];

  async findById(id: string) {
    return this.items.find((item) => item.id.toString() === id) ?? null;
  }

  async findByEmail(email: string) {
    return this.items.find((item) => item.email === email) ?? null;
  }

  async findManyRecent({ page, perPage = 20 }: PaginationParams) {
    return this.items.slice((page - 1) * perPage, page * perPage);
  }

  async save(student: Student) {
    const index = this.items.findIndex((item) => item.id.equals(student.id));
    this.items[index] = student;
  }

  async create(student: Student) {
    this.items.push(student);
  }

  async delete(student: Student) {
    this.items = this.items.filter((item) => !item.id.equals(student.id));
  }
}
