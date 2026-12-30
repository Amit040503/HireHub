
import api from "./api";

// ==================================
// APPLICATION STATUS
// ==================================

export type ApplicationStatus =
  | "Applied"
  | "Under Review"
  | "Shortlisted"
  | "Rejected"
  | "Accepted";

// ==================================
// JOB TYPES
// ==================================

export interface AppliedJob {
  _id: string;
  title: string;
  company: string;
  location?: string;
  employmentType?: string;
  salaryMin?: number;
  salaryMax?: number;
  status?: string;
}

export interface RecruiterJob {
  _id: string;
  title: string;
  company: string;
  location?: string;
  employmentType?: string;
  salaryMin?: number;
  salaryMax?: number;
  status?: string;
}

// ==================================
// APPLICANT TYPES
// ==================================

export interface Applicant {
  _id: string;
  fullName: string;
  email: string;
}

// ==================================
// APPLICATION TYPE
// ==================================

export interface Application {
  _id: string;
  job: AppliedJob | RecruiterJob | null;
  applicant?: Applicant;
  status: string;
  resume?: string;
  coverLetter?: string;
  createdAt: string;
  updatedAt: string;
}

// ==================================
// API RESPONSE TYPES
// ==================================

interface MyApplicationsResponse {
  success: boolean;
  count: number;
  applications: Application[];
}

interface SubmitApplicationResponse {
  success: boolean;
  message: string;
  application: Application;
}

interface JobApplicationsResponse {
  success: boolean;
  job: {
    id: string;
    title: string;
    company: string;
  };
  count: number;
  applications: Application[];
}

interface UpdateApplicationResponse {
  success: boolean;
  message: string;
  application: Application;
}

// ==================================
// JOB SEEKER: GET MY APPLICATIONS
// ==================================

export const getMyApplications = async (): Promise<Application[]> => {
  const response = await api.get<MyApplicationsResponse>(
    "/applications/my-applications"
  );

  return response.data.applications;
};

// ==================================
// JOB SEEKER: SUBMIT APPLICATION
// ==================================


export const submitApplication = async (
  jobId: string,
  resume: File,
  coverLetter: string
): Promise<SubmitApplicationResponse> => {
  const formData = new FormData();

  formData.append("resume", resume);
  formData.append("coverLetter", coverLetter);

  const response = await api.post<SubmitApplicationResponse>(
    `/applications/${jobId}`,
    formData
  );

  return response.data;
};


// ==================================
// RECRUITER: GET JOB APPLICATIONS
// ==================================

export const getJobApplications = async (
  jobId: string
): Promise<JobApplicationsResponse> => {
  const response = await api.get<JobApplicationsResponse>(
    `/applications/job/${jobId}`
  );

  return response.data;
};

// ==================================
// RECRUITER: UPDATE APPLICATION STATUS
// ==================================

export const updateApplicationStatus = async (
  applicationId: string,
  status: ApplicationStatus
): Promise<Application> => {
  const response = await api.patch<UpdateApplicationResponse>(
    `/applications/${applicationId}/status`,
    { status }
  );

  return response.data.application;
};

// ==================================
// RECRUITER: DOWNLOAD APPLICANT RESUME
// ==================================


export const downloadApplicationResume = async (
  applicationId: string
): Promise<void> => {
  const response = await api.get(
    `/applications/${applicationId}/resume`,
    { responseType: "blob" }
  );

  const blob = new Blob([response.data]);
  const downloadUrl = window.URL.createObjectURL(blob);

  // Read the original filename sent by the backend
  const disposition = response.headers["content-disposition"];

  let fileName = `candidate-resume-${applicationId}.pdf`;

  if (disposition) {
    const encodedMatch = disposition.match(/filename\*=UTF-8''([^;]+)/i);
    const normalMatch = disposition.match(/filename="?([^";]+)"?/i);

    if (encodedMatch?.[1]) {
      fileName = decodeURIComponent(encodedMatch[1]);
    } else if (normalMatch?.[1]) {
      fileName = normalMatch[1];
    }
  }

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(downloadUrl);
};
