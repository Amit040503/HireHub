
import { z } from "zod";

export const createApplicationSchema = z.object({
  coverLetter: z
    .string()
    .trim()
    .max(2000, "Cover letter cannot exceed 2000 characters")
    .optional(),
});

export const updateApplicationStatusSchema = z.object({
  status: z.enum([
    "Under Review",
    "Shortlisted",
    "Rejected",
    "Accepted",
  ]),
});
