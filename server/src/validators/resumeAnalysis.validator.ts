
import z from "zod";

export const resumeAnalysisSchema = z.object({
  fullName: z.string().nullable(),

  email: z.string().email().nullable(),

  phone: z.string().nullable(),

  skills: z.array(z.string()),

  education: z.array(
    z.object({
      degree: z.string().nullable(),
      institution: z.string().nullable(),
      year: z.string().nullable(),
    })
  ),

  experience: z.array(
    z.object({
      role: z.string().nullable(),
      company: z.string().nullable(),
      duration: z.string().nullable(),
      description: z.string().nullable(),
    })
  ),

  summary: z.string().nullable(),

  // New AI analysis fields
  resumeScore: z.number().int().min(0).max(100),

  strengths: z.array(z.string()),

  weaknesses: z.array(z.string()),

  suggestions: z.array(z.string()),

  missingSkills: z.array(z.string()),
});

export type ResumeAnalysis = z.infer<typeof resumeAnalysisSchema>;
