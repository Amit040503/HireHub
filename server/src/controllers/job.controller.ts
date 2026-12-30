
import type { Request, Response } from "express";
import mongoose from "mongoose";

import Job from "../models/job.model.js";
import type { AuthRequest } from "../middleware/auth.middleware.js";

import {
  createJobSchema,
  updateJobSchema,
} from "../validators/job.validator.js";

// CREATE JOB - Recruiters only
export const createJob = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const validation = createJobSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Job validation failed",
        errors: validation.error.issues,
      });
      return;
    }

    const {
      salaryMin,
      salaryMax,
      applicationDeadline,
      ...jobFields
    } = validation.data;

    const job = await Job.create({
      ...jobFields,
      ...(salaryMin !== undefined ? { salaryMin } : {}),
      ...(salaryMax !== undefined ? { salaryMax } : {}),
      ...(applicationDeadline !== undefined ? { applicationDeadline } : {}),
      recruiter: req.user!.userId,
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    console.error("Create job error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create job",
    });
  }
};

// GET ALL JOBS - Public
// Supports search, filters, sorting and pagination
export const getAllJobs = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      search,
      location,
      employmentType,
      experience,
      sort = "newest",
    } = req.query;

    const page = Math.max(
      1,
      Math.floor(Number(req.query.page) || 1)
    );

    const limit = Math.min(
      50,
      Math.max(1, Math.floor(Number(req.query.limit) || 10))
    );

    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = {
      status: "open",
    };

    // Search by title, company or description
    if (typeof search === "string" && search.trim()) {
      const safeSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { company: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } },
      ];
    }

    // Filter by location
    if (typeof location === "string" && location.trim()) {
      const safeLocation = location.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.location = {
        $regex: safeLocation,
        $options: "i",
      };
    }

    // Filter by employment type
    if (typeof employmentType === "string" && employmentType.trim()) {
      filter.employmentType = employmentType.trim();
    }

    // Filter by experience
    if (typeof experience === "string" && experience.trim()) {
      const safeExperience = experience.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.experience = {
        $regex: safeExperience,
        $options: "i",
      };
    }

    // Sorting
    const sortOption =
      sort === "oldest"
        ? { createdAt: 1 as const }
        : { createdAt: -1 as const };

    // Fetch jobs and count simultaneously
    const [jobs, totalJobs] = await Promise.all([
      Job.find(filter)
        .populate("recruiter", "fullName email")
        .sort(sortOption)
        .skip(skip)
        .limit(limit),

      Job.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: jobs.length,
      totalJobs,
      currentPage: page,
      totalPages: Math.ceil(totalJobs / limit),
      hasNextPage: page * limit < totalJobs,
      hasPreviousPage: page > 1,
      jobs,
    });
  } catch (error) {
    console.error("Get jobs error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch jobs",
    });
  }
};


// GET MY JOBS - Logged-in recruiter only
export const getMyJobs = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const recruiterId = req.user!.userId;

    const jobs = await Job.find({
      recruiter: recruiterId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Get recruiter jobs error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch your jobs",
    });
  }
};


// GET SINGLE JOB - Public
export const getJobById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const jobId = req.params.id;

    if (!jobId || !mongoose.isValidObjectId(jobId)) {
      res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
      return;
    }

    const job = await Job.findById(jobId).populate(
      "recruiter",
      "fullName email"
    );

    if (!job) {
      res.status(404).json({
        success: false,
        message: "Job not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    console.error("Get job error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch job",
    });
  }
};

// UPDATE JOB - Owner recruiter only
export const updateJob = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const jobId = req.params.id;

    if (!jobId || !mongoose.isValidObjectId(jobId)) {
      res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
      return;
    }

    const validation = updateJobSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Job validation failed",
        errors: validation.error.issues,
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
        message: "Job not found or you are not authorized to update it",
      });
      return;
    }

    // Validate updated salary against existing salary values
    const updatedSalaryMin =
      validation.data.salaryMin ?? job.salaryMin;

    const updatedSalaryMax =
      validation.data.salaryMax ?? job.salaryMax;

    if (
      updatedSalaryMin !== undefined &&
      updatedSalaryMax !== undefined &&
      updatedSalaryMax < updatedSalaryMin
    ) {
      res.status(400).json({
        success: false,
        message:
          "Maximum salary must be greater than or equal to minimum salary",
      });
      return;
    }

    Object.assign(job, validation.data);

    await job.save();

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job,
    });
  } catch (error) {
    console.error("Update job error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update job",
    });
  }
};

// DELETE JOB - Owner recruiter only
export const deleteJob = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const jobId = req.params.id;

    if (!jobId || !mongoose.isValidObjectId(jobId)) {
      res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
      return;
    }

    const job = await Job.findOneAndDelete({
      _id: jobId,
      recruiter: req.user!.userId,
    });

    if (!job) {
      res.status(404).json({
        success: false,
        message: "Job not found or you are not authorized to delete it",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("Delete job error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete job",
    });
  }
};
