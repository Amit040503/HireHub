
import type { Response } from "express";
import path from "node:path";

import type { AuthRequest } from "../middleware/auth.middleware.js";
import Application from "../models/application.model.js";

import extractResumeText from "../services/resume/resumeParser.js";
import testGroqConnection from "../services/ai/groqTest.js";
import analyzeResume from "../services/ai/resumeAnalyzer.js";
import { unlink } from "node:fs/promises";

// ==========================================
// TEST RESUME TEXT EXTRACTION
// ==========================================

export const testResumeExtraction = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const applicationId = req.params.applicationId;

    if (typeof applicationId !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
      return;
    }

    const application = await Application.findOne({
      _id: applicationId,
      applicant: req.user!.userId,
    });

    if (!application) {
      res.status(404).json({
        success: false,
        message: "Application not found",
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

    const filePath = path.resolve(
      process.cwd(),
      "uploads",
      "resumes",
      path.basename(application.resume)
    );

    const extractedText = await extractResumeText(filePath);

    res.status(200).json({
      success: true,
      message: "Resume text extracted successfully",
      extractedText,
    });
  } catch (error) {
    console.error("Resume extraction test error:", error);

    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to extract resume text",
    });
  }
};

// ==========================================
// TEST GROQ API CONNECTION
// ==========================================

export const testGroqAPI = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const response = await testGroqConnection();

    res.status(200).json({
      success: true,
      message: "Groq API connected successfully",
      response,
    });
  } catch (error) {
    console.error("Groq API test failed:", error);

    res.status(500).json({
      success: false,
      message: "Groq API connection failed",
      error:
        error instanceof Error
          ? error.message
          : "Unknown error",
    });
  }
};

// ==========================================
// AI RESUME ANALYSIS
// ==========================================

export const analyzeApplicationResume = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const applicationId = req.params.applicationId;

    if (typeof applicationId !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
      return;
    }


    // Find candidate's own application
    const application = await Application.findOne({
      _id: applicationId,
      applicant: req.user!.userId,
    });

    if (!application) {
      res.status(404).json({
        success: false,
        message: "Application not found",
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

    // Locate uploaded resume
    const filePath = path.resolve(
      process.cwd(),
      "uploads",
      "resumes",
      path.basename(application.resume)
    );

    // Extract resume text
    const resumeText = await extractResumeText(filePath);

    // Analyze resume using Groq AI
    const analysis = await analyzeResume(resumeText);


    res.status(200).json({
      success: true,
      message: "AI resume analysis completed",
      analysis,
    });
  } catch (error) {
    console.error("Resume analysis failed:", error);

    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to analyze resume",
    });
  }
};


// ==========================================
// STANDALONE AI RESUME ANALYSIS
// ==========================================

export const analyzeStandaloneResume = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  let uploadedFilePath: string | undefined;

  try {
    let resumeText = "";

    // Option 1: Uploaded PDF or DOCX
    if (req.file) {
      uploadedFilePath = req.file.path;

      resumeText = await extractResumeText(req.file.path);
    }

    // Option 2: Pasted resume text
    else if (typeof req.body.resumeText === "string") {
      resumeText = req.body.resumeText.trim();
    }

    if (!resumeText.trim()) {
      res.status(400).json({
        success: false,
        message: "Please upload a resume or paste your resume text",
      });
      return;
    }

    if (resumeText.trim().length < 100) {
      res.status(400).json({
        success: false,
        message: "Resume content is too short. Please provide more details.",
      });
      return;
    }


    const analysis = await analyzeResume(resumeText);


    res.status(200).json({
      success: true,
      message: "Resume analysis completed successfully",
      analysis,
    });
  } catch (error) {
    console.error("Standalone resume analysis error:", error);

    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to analyze resume",
    });
  } finally {
    // Remove temporary uploaded file after analysis
    if (uploadedFilePath) {
      try {
        await unlink(uploadedFilePath);
      } catch (error) {
        console.error("Temporary resume cleanup error:", error);
      }
    }
  }
};

