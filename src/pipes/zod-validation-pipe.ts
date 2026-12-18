import { BadRequestException } from '@nestjs/common';
import { PipeTransform, Injectable } from '@nestjs/common';
import z from 'zod';
import { fromZodError } from 'zod-validation-error';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: z.ZodSchema) {}

  transform(value: any) {
    try {
      return this.schema.parse(value);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new BadRequestException({
          error: fromZodError(error),
          statusCode: 400,
          message: 'Validation failed',
        });
      }

      const result = this.schema.safeParse(value);
      if (!result.success) {
        throw new BadRequestException(result.error.format());
      }
      return result.data;
    }
  }
}
