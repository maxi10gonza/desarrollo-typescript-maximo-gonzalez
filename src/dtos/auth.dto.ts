import { z } from 'zod';

export const RegisterDTO = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['admin','user']).optional()
});

export const LoginDTO = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});
