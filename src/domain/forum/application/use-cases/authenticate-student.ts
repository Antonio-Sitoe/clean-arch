import { Injectable } from '@nestjs/common';
import { Student } from '@/domain/forum/enterprise/entities/student';
import { StudentRepository } from '../repositories/student-repository';
import { Either, left, right } from '@/core/either';
import { StudentsAlreadyExistsError } from './error/student-already-exists-error';
import { Hasher } from '../../cryptograph/hasher';
import { Encrypter } from '../../cryptograph/encrypter';
import { WrongCredentialsError } from './error/wrong-credentials-error';

interface AuthenticateStudentUseCaseRequest {
  email: string;
  password: string;
}

type AuthenticateStudentUseCaseResponse = Either<
  WrongCredentialsError,
  {
    student: Student;
    access_token: string;
  }
>;

@Injectable()
export class AuthenticateStudentUseCase {
  constructor(
    private studentRepository: StudentRepository,
    private hashHasher: Hasher,
    private encrypter: Encrypter,
  ) {}

  async execute({
    email,
    password,
  }: AuthenticateStudentUseCaseRequest): Promise<AuthenticateStudentUseCaseResponse> {
    const studentWithEmail = await this.studentRepository.findByEmail(email);

    if (!studentWithEmail) {
      return left(new WrongCredentialsError());
    }
    const hashedPassword = await this.hashHasher.compare(
      password,
      studentWithEmail.password,
    );

    if (!hashedPassword) {
      return left(new WrongCredentialsError());
    }

    const access_token = await this.encrypter.encrypt({
      sub: studentWithEmail.id.toString(),
    });

    return right({ student: studentWithEmail, access_token });
  }
}
