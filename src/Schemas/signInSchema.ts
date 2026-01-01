import { z } from "zod";



const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const signInSchema = z.object({
  identifier: z.string().refine(
    (val) => emailRegex.test(val) || val.length >= 3,
    {
      message: "Enter a valid email or username",
    }
  ),
  password: z.string().min(6),
  redirect: z.boolean().optional(),
});
