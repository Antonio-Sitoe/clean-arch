import { Injectable } from '@nestjs/common';
import { Student } from '@/domain/forum/enterprise/entities/student';
import { StudentRepository } from '../repositories/student-repository';
import { Either, left, right } from '@/core/either';
import { StudentsAlreadyExistsError } from './error/student-already-exists-error';
import { Hasher } from '../../cryptograph/hasher';

interface RegisterStudentUseCaseRequest {
  name: string;
  email: string;
  password: string;
}

type RegisterStudentUseCaseResponse = Either<
  StudentsAlreadyExistsError,
  {
    student: Student;
  }
>;

@Injectable()
export class RegisterStudentUseCase {
  constructor(
    private studentRepository: StudentRepository,
    private hashHasher: Hasher,
  ) {}

  async execute({
    name,
    email,
    password,
  }: RegisterStudentUseCaseRequest): Promise<RegisterStudentUseCaseResponse> {
    const studentWithEmail = await this.studentRepository.findByEmail(email);

    if (studentWithEmail) {
      return left(new StudentsAlreadyExistsError(email));
    }

    const hashedPassword = await this.hashHasher.hash(password);

    const student = Student.create({
      name,
      email,
      password: hashedPassword,
    });

    await this.studentRepository.create(student);

    return right({ student });
  }
}
