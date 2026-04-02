import { z } from "zod";

const signInSchema = z.object({
  email: z.email("Enter a valid email address").min(1, "Email is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type signInFormData = z.infer<typeof signInSchema>;

const signUpSchema = z.object({
  name: z.string("Enter your name").min(5, "Minimum of 5 characters"),
  email: z.email("Enter a valid email address").min(1, "Email is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[0-9]/, "Must contain a number")
    .regex(/[^a-zA-Z0-9]/, "Must contain a special character"),
  privacy: z
    .boolean()
    .refine((val) => val === true, {
      message: "You must accept the Privacy Policy",
    }),
});

type signUpFormData = z.infer<typeof signUpSchema>;

export { signInFormData, signInSchema, signUpFormData, signUpSchema };
