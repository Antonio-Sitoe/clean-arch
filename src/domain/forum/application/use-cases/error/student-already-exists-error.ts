import { UseCaseError } from '@/core/errors/use-case-error';

export class StudentsAlreadyExistsError extends Error implements UseCaseError {
  constructor(identifier: string) {
    super(`Student with this ${identifier} already exists`);
  }
}
