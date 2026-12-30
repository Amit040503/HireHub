
import { z } from "zod";

const jobFieldsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(100),

  company: z
    .string()
    .trim()
    .min(2, "Company name is required")
    .max(100),

  description: z
    .string()
    .trim()
    .min(20, "Description must contain at least 20 characters"),

  location: z
    .string()
    .trim()
    .min(2, "Location is required"),

  employmentType: z.enum([
    "Full-time",
    "Part-time",
    "Internship",
    "Contract",
    "Remote",
  ]),

  workMode: z
    .enum(["Remote", "Hybrid", "On-site"])
    .default("On-site"),

  category: z
    .string()
    .trim()
    .min(2, "Job category is required")
    .max(60),

  salaryMin: z
    .number()
    .min(0, "Minimum salary cannot be negative")
    .optional(),

  salaryMax: z
    .number()
    .min(0, "Maximum salary cannot be negative")
    .optional(),

  experience: z
    .string()
    .trim()
    .min(1, "Experience is required"),

  skills: z
    .array(z.string().trim().min(1))
    .default([]),

  qualifications: z
    .array(z.string().trim().min(1))
    .default([]),

  responsibilities: z
    .array(z.string().trim().min(1))
    .default([]),

  requirements: z
    .array(z.string().trim().min(1))
    .default([]),

  benefits: z
    .array(z.string().trim().min(1))
    .default([]),

  vacancies: z
    .number()
    .int()
    .min(1, "At least one vacancy is required")
    .default(1),

  applicationDeadline: z.coerce.date().optional(),
});

// CREATE JOB VALIDATION
export const createJobSchema = jobFieldsSchema.refine(
  (data) =>
    data.salaryMin === undefined ||
    data.salaryMax === undefined ||
    data.salaryMax >= data.salaryMin,
  {
    message:
      "Maximum salary must be greater than or equal to minimum salary",
    path: ["salaryMax"],
  }
);

// UPDATE JOB VALIDATION
export const updateJobSchema = jobFieldsSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required to update a job",
    }
  )
  .refine(
    (data) =>
      data.salaryMin === undefined ||
      data.salaryMax === undefined ||
      data.salaryMax >= data.salaryMin,
    {
      message:
        "Maximum salary must be greater than or equal to minimum salary",
      path: ["salaryMax"],
    }
  );
