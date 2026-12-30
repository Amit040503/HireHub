
import mongoose, { Schema, Document } from "mongoose";

export interface IJobSeekerProfile extends Document {
  userId: mongoose.Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
}

const jobSeekerProfileSchema = new Schema<IJobSeekerProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    profileImage: {
      type: String,
      trim: true,
    },

    headline: {
      type: String,
      trim: true,
      maxlength: 150,
    },

    phone: {
      type: String,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },

    bio: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    skills: {
      type: [String],
      default: [],
    },

    education: {
      type: [
        {
          degree: { type: String, trim: true },
          institution: { type: String, trim: true },
          year: { type: String, trim: true },
        },
      ],
      default: [],
    },

    experience: {
      type: [
        {
          company: { type: String, trim: true },
          role: { type: String, trim: true },
          duration: { type: String, trim: true },
          description: { type: String, trim: true },
        },
      ],
      default: [],
    },

    resume: {
      type: String,
      trim: true,
    },

    resumeOriginalName: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true, collection: "jobseekers" }
);

const JobSeekerProfile = mongoose.model<IJobSeekerProfile>(
  "JobSeekerProfile",
  jobSeekerProfileSchema
);

export default JobSeekerProfile;
