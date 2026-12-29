import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string({ error: "Name must be text, 1-255 characters" })
    .trim()
    .min(1, { error: "Name must be text, 1-255 characters" })
    .max(255, { error: "Name must be text, 1-255 characters" }),
  age: z
    .int({ error: "age must be whole number, 0 or more" })
    .min(0, { error: "age must be whole number, 0 or more" }),
  email: z
    .email({ error: "email is not valid" })
    .max(255, { error: "email is not valid" })
    .toLowerCase(),
});
