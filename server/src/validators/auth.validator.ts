import { email, z } from "zod";

export const registerSchema = z.object({
    fullName : z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(80, "Name cannot exceed 80 characters"),

    email:z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .transform((value) => value.toLowerCase()),

    password:z
    .string()
    .min(8, "Password must contain at least 8 characters"),

    role:z
    .enum(["job-seeker", "recruiter"])
    .default("job-seeker"),

})


export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .transform((value) => value.toLowerCase()),

  password: z
    .string()
    .min(1, "Password is required"),
});
