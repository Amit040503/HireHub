import z from "zod";

export const jobMatchSchema = z.object({
    matchPercentage:z.number().min(0).max(100),
    matchingSkills:z.array(z.string()),
    missingSkills:z.array(z.string()),
    strengths:z.array(z.string()),

    improvementSuggestions:z.array(z.string()),

    summary:z.string(),
});

export type jobMatch = z.infer<typeof jobMatchSchema>;