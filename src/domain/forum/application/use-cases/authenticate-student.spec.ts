import { AuthenticateStudentUseCase } from './authenticate-student';
import { WrongCredentialsError } from './error/wrong-credentials-error';
import { InMemoryStudentsRepository } from 'test/repositories/in-memory-students-repository';
import { FakeHasher } from 'test/cryptograph/fake-hasher';
import { FakeEncrypter } from 'test/cryptograph/fake-encrypter';
import { Student } from '../../enterprise/entities/student';

let inMemoryStudentsRepository: InMemoryStudentsRepository;
let fakeHasher: FakeHasher;
let fakeEncrypter: FakeEncrypter;
let sut: AuthenticateStudentUseCase;

describe('Authenticate Student', () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    fakeHasher = new FakeHasher();
    fakeEncrypter = new FakeEncrypter();
    sut = new AuthenticateStudentUseCase(
      inMemoryStudentsRepository,
      fakeHasher,
      fakeEncrypter,
    );
  });

  it('should be able to authenticate a student', async () => {
    const student = Student.create({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: await fakeHasher.hash('123456'),
    });
    inMemoryStudentsRepository.items.push(student);

    const result = await sut.execute({
      email: 'johndoe@example.com',
      password: '123456',
    });

    expect(result.isRight()).toBe(true);
    expect(result.value).toEqual({
      student,
      access_token: JSON.stringify({ sub: student.id.toString() }),
    });
  });

  it('should not authenticate with an unknown email', async () => {
    const result = await sut.execute({
      email: 'unknown@example.com',
      password: '123456',
    });

    expect(result.isLeft()).toBe(true);
    expect(result.value).toBeInstanceOf(WrongCredentialsError);
  });

  it('should not authenticate with a wrong password', async () => {
    inMemoryStudentsRepository.items.push(
      Student.create({
        name: 'John Doe',
        email: 'johndoe@example.com',
        password: await fakeHasher.hash('123456'),
      }),
    );

    const result = await sut.execute({
      email: 'johndoe@example.com',
      password: 'wrong-password',
    });

    expect(result.isLeft()).toBe(true);
    expect(result.value).toBeInstanceOf(WrongCredentialsError);
  });
});
