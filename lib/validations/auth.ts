import * as z from "zod";

export const registerSchema = z
  .object({
    email: z
      .string()
      .trim()
      .pipe(z.email({ error: "Please provide a valid email" })),

    name: z
      .string()
      .trim()
      .max(50, { error: "Name must be less than 50 characters long" })
      .min(3, { error: "Name must be at least 3 characters long" }),

    password: z
      .string()
      .min(8, { error: "Password must be at least 8 characters long" })
      .max(72, { error: "Password must be less than 72 characters long" }),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });
