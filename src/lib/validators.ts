import { z } from "zod";

export const CreateReflectionSchema = z.object({
  content: z.string().max(10000).default(""),
  entry_date: z.string().optional(),
});

export const UpdateReflectionSchema = z.object({
  content: z.string().min(10).max(10000).optional(),
  interpretation: z.string().min(1).max(5000).optional(),
});

export const GenerateInsightSchema = z.object({
  reflectionId: z.string().uuid(),
});

export const RegisterSchema = z.object({
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_一-鿿]+$/),
  password: z.string().min(6).max(100),
});

export const LoginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export type CreateReflectionInput = z.infer<typeof CreateReflectionSchema>;
export type UpdateReflectionInput = z.infer<typeof UpdateReflectionSchema>;
export type GenerateInsightInput = z.infer<typeof GenerateInsightSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
