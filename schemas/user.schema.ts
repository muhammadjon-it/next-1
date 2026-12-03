import { z } from "zod";

export const userSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),

  age: z
    .number()
    .int()
    .positive("Enter a valid age"),

  status: z.boolean(),
});

export type UserFormValues = z.infer<typeof userSchema>;