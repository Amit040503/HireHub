
import api from "./api";

// JOB SEEKER PROFILE
export interface JobSeekerProfile {
  _id?: string;
  userId?: string;
  profileImage?: string;
  headline?: string;
  phone?: string;
  location?: string;
  bio?: string;
  skills: string[];
  education: {
    degree: string;
    institution: string;
    year?: string;
  }[];
  experience: {
    company: string;
    role: string;
    duration?: string;
    description?: string;
  }[];
  resume?: string;
  resumeOriginalName?: string;
}

// RECRUITER PROFILE
export interface RecruiterProfile {
  _id?: string;
  userId?: string;
  profileImage?: string;
  phone?: string;
  location?: string;
  designation?: string;
  companyName?: string;
  companyWebsite?: string;
  companyDescription?: string;
  companySize?: string;
  industry?: string;
}

// COMMON PROFILE TYPE
export type Profile = JobSeekerProfile | RecruiterProfile;

interface ProfileResponse {
  success: boolean;
  profile: Profile | null;
  message?: string;
}

// FETCH LOGGED-IN USER PROFILE
export const getMyProfile = async (): Promise<Profile | null> => {
  const response = await api.get<ProfileResponse>("/profile/me");

  return response.data.profile;
};

// CREATE OR UPDATE PROFILE
export const updateMyProfile = async (
  profileData: Partial<JobSeekerProfile | RecruiterProfile>
): Promise<Profile> => {
  const response = await api.put<ProfileResponse>(
    "/profile/me",
    profileData
  );

  if (!response.data.profile) {
    throw new Error("Profile update failed.");
  }

  return response.data.profile;
};

// UPLOAD PROFILE PHOTO
export const uploadProfilePhoto = async (
  image: File
): Promise<Profile> => {
  const formData = new FormData();

  formData.append("profileImage", image);

  const response = await api.post<ProfileResponse>(
    "/profile/photo",
    formData
  );

  if (!response.data.profile) {
    throw new Error(
      response.data.message || "Profile photo upload failed."
    );
  }

  return response.data.profile;
};

export const uploadMyResume = async (
  resume: File
): Promise<Profile> => {
  const formData = new FormData();
  formData.append("resume", resume);

  const response = await api.post<ProfileResponse>(
    "/profile/resume",
    formData
  );

  if (!response.data.profile) {
    throw new Error(
      response.data.message || "Resume upload failed."
    );
  }

  return response.data.profile;
};
