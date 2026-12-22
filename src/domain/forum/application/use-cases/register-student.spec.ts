import { RegisterStudentUseCase } from './register-student';
import { StudentsAlreadyExistsError } from './error/student-already-exists-error';
import { InMemoryStudentsRepository } from 'test/repositories/in-memory-students-repository';
import { FakeHasher } from 'test/cryptograph/fake-hasher';
import { Student } from '../../enterprise/entities/student';

let inMemoryStudentsRepository: InMemoryStudentsRepository;
let fakeHasher: FakeHasher;
let sut: RegisterStudentUseCase;

describe('Register Student', () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    fakeHasher = new FakeHasher();
    sut = new RegisterStudentUseCase(inMemoryStudentsRepository, fakeHasher);
  });

  it('should be able to register a new student', async () => {
    const result = await sut.execute({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: '123456',
    });

    expect(result.isRight()).toBe(true);
    expect(result.value).toEqual({
      student: inMemoryStudentsRepository.items[0],
    });
  });

  it('should hash the student password upon registration', async () => {
    await sut.execute({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: '123456',
    });

    expect(inMemoryStudentsRepository.items[0].password).toBe('123456-hashed');
  });

  it('should not be able to register with an email already in use', async () => {
    inMemoryStudentsRepository.items.push(
      Student.create({
        name: 'Existing',
        email: 'johndoe@example.com',
        password: 'hashed',
      }),
    );

    const result = await sut.execute({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: '123456',
    });

    expect(result.isLeft()).toBe(true);
    expect(result.value).toBeInstanceOf(StudentsAlreadyExistsError);
    expect(inMemoryStudentsRepository.items).toHaveLength(1);
  });
});
