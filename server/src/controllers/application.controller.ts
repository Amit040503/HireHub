
import type { Response } from "express";
import mongoose from "mongoose";
import { access } from "node:fs/promises";
import path from "node:path";

import Application from "../models/application.model.js";
import Job from "../models/job.model.js";
import type { AuthRequest } from "../middleware/auth.middleware.js";

import {
  createApplicationSchema,
  updateApplicationStatusSchema,
} from "../validators/application.validator.js";

// 1. APPLY FOR A JOB - Job seekers only
export const applyForJob = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const jobId = req.params.jobId;

    if (
      typeof jobId !== "string" ||
      !mongoose.isValidObjectId(jobId)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
      return;
    }

    const validation = createApplicationSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Application validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const job = await Job.findById(jobId);

    if (!job || job.status !== "open") {
      res.status(404).json({
        success: false,
        message: "Job not found or no longer accepting applications",
      });
      return;
    }

    if (
      job.applicationDeadline &&
      job.applicationDeadline < new Date()
    ) {
      res.status(400).json({
        success: false,
        message: "Application deadline has passed",
      });
      return;
    }

    // Debug: verify the uploaded file details
    console.log("Uploaded file details:", {
      originalname: req.file?.originalname,
      filename: req.file?.filename,
    });

    const application = await Application.create({
      job: new mongoose.Types.ObjectId(jobId),
      applicant: new mongoose.Types.ObjectId(req.user!.userId),

      ...(req.file
        ? {
          resume: req.file.filename,
          resumeOriginalName: path.basename(req.file.originalname),
        }
        : {}),

      ...(validation.data.coverLetter !== undefined
        ? { coverLetter: validation.data.coverLetter }
        : {}),
    });

    console.log("Saved application resume details:", {
      resume: application.resume,
      resumeOriginalName: application.resumeOriginalName,
    });

    res.status(201).json({
      success: true,
      message: "Job application submitted successfully",
      application,
    });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: "You have already applied for this job",
      });
      return;
    }

    console.error("Apply for job error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to submit application",
    });
  }
};

// 2. GET MY APPLICATIONS - Job seekers only
export const getMyApplications = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const applications = await Application.find({
      applicant: req.user!.userId,
    })
      .populate(
        "job",
        "title company location employmentType salaryMin salaryMax status"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get my applications error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch your applications",
    });
  }
};

// 3. GET APPLICATIONS FOR A RECRUITER'S JOB
export const getJobApplications = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const jobId = req.params.jobId;

    if (
      typeof jobId !== "string" ||
      !mongoose.isValidObjectId(jobId)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
      return;
    }

    const job = await Job.findOne({
      _id: jobId,
      recruiter: req.user!.userId,
    });

    if (!job) {
      res.status(404).json({
        success: false,
        message:
          "Job not found or you are not authorized to view its applications",
      });
      return;
    }

    const applications = await Application.find({
      job: new mongoose.Types.ObjectId(jobId),
    })
      .populate("applicant", "fullName email")
      .populate("job", "title company")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      job: {
        id: job._id,
        title: job.title,
        company: job.company,
      },
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get job applications error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch job applications",
    });
  }
};

// 4. UPDATE APPLICATION STATUS - Recruiters only
export const updateApplicationStatus = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const applicationId = req.params.applicationId;

    if (
      typeof applicationId !== "string" ||
      !mongoose.isValidObjectId(applicationId)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
      return;
    }

    const validation = updateApplicationStatusSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Invalid application status",
        errors: validation.error.issues,
      });
      return;
    }

    const application = await Application.findById(applicationId);

    if (!application) {
      res.status(404).json({
        success: false,
        message: "Application not found",
      });
      return;
    }

    const job = await Job.findOne({
      _id: application.job,
      recruiter: req.user!.userId,
    });

    if (!job) {
      res.status(403).json({
        success: false,
        message: "You are not authorized to update this application",
      });
      return;
    }

    application.status = validation.data.status;
    await application.save();

    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    console.error("Update application status error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update application status",
    });
  }
};

// 5. DOWNLOAD APPLICANT RESUME - Recruiters only
export const downloadApplicationResume = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const applicationId = req.params.applicationId;

    if (
      typeof applicationId !== "string" ||
      !mongoose.isValidObjectId(applicationId)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
      return;
    }

    const application = await Application.findById(applicationId);

    if (!application) {
      res.status(404).json({
        success: false,
        message: "Application not found",
      });
      return;
    }

    const job = await Job.findOne({
      _id: application.job,
      recruiter: req.user!.userId,
    });

    if (!job) {
      res.status(403).json({
        success: false,
        message: "You are not authorized to access this resume",
      });
      return;
    }

    if (!application.resume) {
      res.status(404).json({
        success: false,
        message: "No resume uploaded for this application",
      });
      return;
    }

    const filename = path.basename(application.resume);

    if (filename !== application.resume) {
      res.status(400).json({
        success: false,
        message: "Invalid resume filename",
      });
      return;
    }

    const uploadDirectory = path.resolve(
      process.cwd(),
      "uploads",
      "resumes"
    );

    const filePath = path.resolve(uploadDirectory, filename);

    try {
      await access(filePath);
    } catch {
      res.status(404).json({
        success: false,
        message: "Resume file not found on server",
      });
      return;
    }

    // Original filename stored in MongoDB
    const originalFilename = application.resumeOriginalName
      ? path.basename(application.resumeOriginalName)
      : filename;

    // Debug: check the exact filename used by the backend
    console.log("Resume data before saving:", {
      resume: req.file?.filename,
      resumeOriginalName: req.file?.originalname,
    });
    res.download(filePath, originalFilename, (error) => {
      if (error && !res.headersSent) {
        console.error("Resume download error:", error);

        res.status(500).json({
          success: false,
          message: "Unable to download resume",
        });
      }
    });
  } catch (error) {
    console.error("Download resume error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Unable to download resume",
      });
    }
  }
};
