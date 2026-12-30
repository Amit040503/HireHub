
import api from "./api";

export interface ResumeAnalysis {
  fullName: string | null;
  email: string | null;
  phone: string | null;

  skills: string[];

  education: {
    degree: string | null;
    institution: string | null;
    year: string | null;
  }[];

  experience: {
    role: string | null;
    company: string | null;
    duration: string | null;
    description: string | null;
  }[];

  summary: string | null;

  resumeScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  missingSkills: string[];
}

interface ResumeAnalysisResponse {
  success: boolean;
  message: string;
  analysis: ResumeAnalysis;
}

export const analyzeApplicationResume = async (
  applicationId: string
): Promise<ResumeAnalysis> => {
  const response = await api.post<ResumeAnalysisResponse>(
    `/applications/${applicationId}/analyze-resume`
  );

  return response.data.analysis;
};


interface StandaloneResumeAnalysisResponse {
  success: boolean;
  message: string;
  analysis: ResumeAnalysis;
}

export const analyzeStandaloneResume = async (
  resumeText?: string,
  resumeFile?: File
): Promise<ResumeAnalysis> => {
  const formData = new FormData();

  if (resumeFile) {
    formData.append("resume", resumeFile);
  } else if (resumeText?.trim()) {
    formData.append("resumeText", resumeText.trim());
  } else {
    throw new Error("Please upload a resume or paste resume text.");
  }

  const response = await api.post<StandaloneResumeAnalysisResponse>(
    "/applications/analyze-resume",
    formData
  );

  return response.data.analysis;
};
