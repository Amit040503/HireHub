
import api from "./api";


// ================================
// GET ALL JOB CATEGORIES
// ================================

export const getJobCategories = async (): Promise<string[]> => {
  const response = await api.get<{
    success: boolean;
    categories: string[];
  }>("/jobs/categories");

  return response.data.categories;
};

// ================================
// JOB TYPES
// ================================

export interface Job {
  _id: string;
  title: string;
  company: string;
  description: string;
  location: string;

  employmentType:
    | "Full-time"
    | "Part-time"
    | "Internship"
    | "Contract"
    | "Remote";

  workMode: "Remote" | "Hybrid" | "On-site";
  category: string;

  salaryMin?: number;
  salaryMax?: number;

  experience: string;

  skills: string[];
  qualifications: string[];
  responsibilities: string[];
  requirements: string[];
  benefits: string[];

  vacancies: number;

  status: "open" | "closed";
  applicationDeadline?: string;

  createdAt: string;
  updatedAt: string;

  recruiter?: {
    fullName: string;
    email: string;
  };
}

// ================================
// JOB FILTERS
// ================================

export interface JobFilters {
  search?: string;
  location?: string;
  employmentType?: string;
  experience?: string;

  category?: string;
  workMode?: string;

  salaryMin?: number;
  salaryMax?: number;

  postedWithin?: "1" | "7" | "30";

  sort?: "newest" | "oldest";
  page?: number;
  limit?: number;
}

// ================================
// API RESPONSE TYPES
// ================================

interface JobsResponse {
  success: boolean;
  count: number;
  totalJobs: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  jobs: Job[];
}

interface SingleJobResponse {
  success: boolean;
  job: Job;
}

interface MyJobsResponse {
  success: boolean;
  count: number;
  jobs: Job[];
}

interface CreateJobResponse {
  success: boolean;
  message: string;
  job: Job;
}

export interface JobListResult {
  jobs: Job[];
  totalJobs: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ================================
// CREATE JOB PAYLOAD
// ================================

export interface CreateJobPayload {
  title: string;
  company: string;
  description: string;
  location: string;

  employmentType:
    | "Full-time"
    | "Part-time"
    | "Internship"
    | "Contract"
    | "Remote";

  workMode: "Remote" | "Hybrid" | "On-site";
  category: string;

  salaryMin?: number;
  salaryMax?: number;

  experience: string;

  skills: string[];
  qualifications: string[];
  responsibilities: string[];
  requirements: string[];
  benefits: string[];

  vacancies: number;
  applicationDeadline?: string;
}

// ================================
// GET ALL JOBS
// ================================

export const getAllJobs = async (
  filters: JobFilters = {}
): Promise<JobListResult> => {
  const response = await api.get<JobsResponse>("/jobs", {
    params: filters,
  });

  return {
    jobs: response.data.jobs,
    totalJobs: response.data.totalJobs,
    currentPage: response.data.currentPage,
    totalPages: response.data.totalPages,
    hasNextPage: response.data.hasNextPage,
    hasPreviousPage: response.data.hasPreviousPage,
  };
};

// ================================
// GET SINGLE JOB
// ================================

export const getJobById = async (
  id: string
): Promise<Job> => {
  const response = await api.get<SingleJobResponse>(
    `/jobs/${id}`
  );

  return response.data.job;
};

// ================================
// GET RECRUITER'S JOBS
// ================================

export const getMyJobs = async (): Promise<Job[]> => {
  const response = await api.get<MyJobsResponse>(
    "/jobs/my-jobs"
  );

  return response.data.jobs;
};

// ================================
// CREATE JOB
// ================================

export const createJob = async (
  jobData: CreateJobPayload
): Promise<Job> => {
  const response = await api.post<CreateJobResponse>(
    "/jobs",
    jobData
  );

  return response.data.job;
};

// ================================
// UPDATE JOB
// ================================

export const updateJob = async (
  id: string,
  jobData: Partial<CreateJobPayload>
): Promise<Job> => {
  const response = await api.put<CreateJobResponse>(
    `/jobs/${id}`,
    jobData
  );

  return response.data.job;
};

// ================================
// DELETE JOB
// ================================

export const deleteJob = async (
  id: string
): Promise<void> => {
  await api.delete(`/jobs/${id}`);
};
