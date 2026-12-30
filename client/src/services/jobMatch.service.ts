
import api from "./api";

export interface JobMatchResult {
  applicationId: string;
  jobTitle: string;
  company: string;
  matchPercentage: number;
  matchingSkills: string[];
  missingSkills: string[];
  strengths: string[];
  improvementSuggestions: string[];
  summary: string;
}

interface JobMatchResponse {
  success: boolean;
  message: string;
  result: JobMatchResult;
}

export const matchApplicationResume = async (
  applicationId: string
): Promise<JobMatchResult> => {
  const response = await api.post<JobMatchResponse>(
    `/applications/${applicationId}/match-job`
  );

  return response.data.result;
};
