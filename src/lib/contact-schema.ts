import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message")
    .max(2000, "Message is too long (2000 characters max)"),
});

export type ContactInput = z.infer<typeof contactSchema>;
