
import mongoose, { Schema, Document } from "mongoose";

export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Internship"
  | "Contract"
  | "Remote";

export type WorkMode = "Remote" | "Hybrid" | "On-site";

export interface IJob extends Document {
  title: string;
  company: string;
  description: string;
  location: string;

  employmentType: EmploymentType;
  workMode: WorkMode;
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

  recruiter: mongoose.Types.ObjectId;

  status: "open" | "closed";
  applicationDeadline?: Date;

  createdAt: Date;
  updatedAt: Date;
}

const jobSchema = new Schema<IJob>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    employmentType: {
      type: String,
      enum: [
        "Full-time",
        "Part-time",
        "Internship",
        "Contract",
        "Remote",
      ],
      required: true,
    },

    workMode: {
      type: String,
      enum: ["Remote", "Hybrid", "On-site"],
      default: "On-site",
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    salaryMin: {
      type: Number,
      min: 0,
    },

    salaryMax: {
      type: Number,
      min: 0,
    },

    experience: {
      type: String,
      required: true,
      trim: true,
    },

    skills: {
      type: [String],
      default: [],
    },

    qualifications: {
      type: [String],
      default: [],
    },

    responsibilities: {
      type: [String],
      default: [],
    },

    requirements: {
      type: [String],
      default: [],
    },

    benefits: {
      type: [String],
      default: [],
    },

    vacancies: {
      type: Number,
      min: 1,
      default: 1,
    },

    recruiter: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },

    applicationDeadline: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.model<IJob>("Job", jobSchema);

export default Job;
