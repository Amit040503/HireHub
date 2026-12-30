
import type { Response } from "express";

import type { AuthRequest } from "../middleware/auth.middleware.js";

import JobSeekerProfile from "../models/jobSeekerProfile.model.js";
import RecruiterProfile from "../models/recruiterProfile.model.js";

// GET MY PROFILE
export const getMyProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { userId, role } = req.user!;

    if (role === "job-seeker") {
      const profile = await JobSeekerProfile.findOne({ userId });

      res.status(200).json({
        success: true,
        profile,
      });
      return;
    }

    if (role === "recruiter") {
      const profile = await RecruiterProfile.findOne({ userId });

      res.status(200).json({
        success: true,
        profile,
      });
      return;
    }

    res.status(403).json({
      success: false,
      message: "Admins do not have a profile here.",
    });
  } catch (error) {
    console.error("Get profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch profile.",
    });
  }
};

// UPDATE MY PROFILE
export const updateMyProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { userId, role } = req.user!;

    if (
      !req.body ||
      typeof req.body !== "object" ||
      Array.isArray(req.body)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid profile data.",
      });
      return;
    }

    let profile;

    if (role === "job-seeker") {
      const allowedFields = [
        "profileImage",
        "headline",
        "phone",
        "location",
        "bio",
        "skills",
        "education",
        "experience",
        "resume",
        "resumeOriginalName",
      ];

      const updateData: Record<string, unknown> = {};

      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      profile = await JobSeekerProfile.findOneAndUpdate(
        { userId },
        { $set: updateData },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );
    } else if (role === "recruiter") {
      const allowedFields = [
        "profileImage",
        "phone",
        "location",
        "designation",
        "companyName",
        "companyWebsite",
        "companyDescription",
        "companySize",
        "industry",
      ];

      const updateData: Record<string, unknown> = {};

      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      profile = await RecruiterProfile.findOneAndUpdate(
        { userId },
        { $set: updateData },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );
    } else {
      res.status(403).json({
        success: false,
        message: "Admins cannot update profiles here.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      profile,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update profile.",
    });
  }
};

// UPLOAD PROFILE PHOTO
export const uploadMyProfilePhoto = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { userId, role } = req.user!;

    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "Please select a profile image.",
      });
      return;
    }

    const imageUrl = `/uploads/profile-images/${req.file.filename}`;

    let profile;

    if (role === "job-seeker") {
      profile = await JobSeekerProfile.findOneAndUpdate(
        { userId },
        {
          $set: { profileImage: imageUrl },
          $setOnInsert: { userId },
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
        }
      );
    } else if (role === "recruiter") {
      profile = await RecruiterProfile.findOneAndUpdate(
        { userId },
        {
          $set: { profileImage: imageUrl },
          $setOnInsert: { userId },
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
        }
      );
    } else {
      res.status(403).json({
        success: false,
        message: "Admins cannot upload profile images.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully.",
      profile,
    });
  } catch (error) {
    console.error("Profile photo upload error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to upload profile photo.",
    });
  }
};

export const uploadMyResume = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (req.user?.role !== "job-seeker") {
      res.status(403).json({
        success: false,
        message: "Only job seekers can upload resumes.",
      });
      return;
    }

    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "Please select a resume to upload.",
      });
      return;
    }

    const profile = await JobSeekerProfile.findOneAndUpdate(
      { userId: req.user.userId },
      {
        $set: {
          resume: `/uploads/resumes/${req.file.filename}`,
          resumeOriginalName: req.file.originalname,
        },
        $setOnInsert: {
          userId: req.user.userId,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Resume uploaded successfully.",
      profile,
    });
  } catch (error) {
    console.error("Upload resume error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to upload resume.",
    });
  }
};
