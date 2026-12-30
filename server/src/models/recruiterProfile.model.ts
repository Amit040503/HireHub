
import mongoose, { Schema, Document } from "mongoose";

export interface IRecruiterProfile extends Document {
  userId: mongoose.Types.ObjectId;
  profileImage?: string;
  phone?: string;
  location?: string;
  designation?: string;
  companyName?: string;
  companyWebsite?: string;
  companyDescription?: string;
  companySize?: string;
  industry?: string;
  createdAt: Date;
  updatedAt: Date;
}

const recruiterProfileSchema = new Schema<IRecruiterProfile>(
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
    phone: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    designation: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    companyName: {
      type: String,
      trim: true,
      maxlength: 150,
    },
    companyWebsite: {
      type: String,
      trim: true,
    },
    companyDescription: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    companySize: {
      type: String,
      trim: true,
    },
    industry: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    collection: "recruiters",
  }
);

const RecruiterProfile = mongoose.model<IRecruiterProfile>(
  "RecruiterProfile",
  recruiterProfileSchema
);

export default RecruiterProfile;
