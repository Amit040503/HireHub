import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { success } from "zod";
import Application from "../models/application.model.js";
import Job from "../models/job.model.js";
import path from "node:path";
import extractResumeText from "../services/resume/resumeParser.js";
import matchResumeWithJob from "../services/ai/jobMatch.service.js";

export const matchApplicationResume= async(
    req:AuthRequest,
    res:Response
): Promise<void> =>{
    try {
        const applicationId = req.params.applicationId;

        if(typeof applicationId !=="string"){
            res.status(400).json({
                success:false,
                message:"Invalid application ID",

            });

            return;

        }

        // find candidate's own application 

        const application = await Application.findOne({
            _id:applicationId,
            applicant:req.user!.userId,
        });

        if(!application){
            res.status(404).json({
                success:false,
                message: "Application not found",
            });
            return;
        }

        if(!application.resume){
            res.status(404).json({
                success:false,
                message:"No resume uploaded for this application",
            });
            return;

        }

        // Find job associated with this application 
        const job = await Job.findById(application.job);

        if(!job){
            res.status(404).json({
                success:false,
                message:"Associated job not found",
            });
            return;
        }

        // Extract resume text 

        const filePath = await import("node:path").then(({default:path}) => 
        path.resolve(
            process.cwd(),
            "uploads",
            "resumes",
            path.basename(application.resume!)

        ));

        const resumeText = await extractResumeText(filePath);

        // Match resume with job

        const matchResult = await matchResumeWithJob(
            resumeText,
            job.description,
            job.skills,
        );

        res.status(200).json({
            success:true,
            message:"AI job matching completed successfully",
            result:{
                applicationId:application._id,
                jobTitle:job.title,
                company:job.company,
                ...matchResult
            },
        });
        
    } catch (error) {
        console.error("AI job matching failed:", error);

    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to match resume with job",

    });
        
    }
};