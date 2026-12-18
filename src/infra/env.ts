import { z } from 'zod';

export const envSchema = z.object({
  DATABASE_URL: z.string(),
  JWT_PUBLIC_KEY: z.string(),
  JWT_PRIVATE_KEY: z.string(),
  JWT_SECRET: z.string().optional().default('YOUR_JWT_SECRET'),
  PORT: z.string().optional().default('3333').transform(Number),
});

export type Env = z.infer<typeof envSchema>;
