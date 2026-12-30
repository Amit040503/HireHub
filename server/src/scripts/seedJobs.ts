
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "../config/db.js";
import User from "../models/user.model.js";
import Job from "../models/job.model.js";

interface DemoRecruiter {
  fullName: string;
  email: string;
  password: string;
}

interface SampleJob {
  title: string;
  company: string;
  location: string;
  category: string;
  employmentType:
    | "Full-time"
    | "Part-time"
    | "Internship"
    | "Contract"
    | "Remote";
  workMode: "Remote" | "Hybrid" | "On-site";
  experience: string;
  salaryMin: number;
  salaryMax: number;
  skills: string[];
}

// --------------------------------------
// DEMO RECRUITERS
// --------------------------------------

const recruiters: DemoRecruiter[] = [
  {
    fullName: "Amit",
    email: process.env.DEMO_RECRUITER_1_EMAIL ?? "",
    password: process.env.DEMO_RECRUITER_1_PASSWORD ?? "",
  },
  {
    fullName: "Sumit",
    email: process.env.DEMO_RECRUITER_2_EMAIL ?? "",
    password: process.env.DEMO_RECRUITER_2_PASSWORD ?? "",
  },
  {
    fullName: "Happy",
    email: process.env.DEMO_RECRUITER_3_EMAIL ?? "",
    password: process.env.DEMO_RECRUITER_3_PASSWORD ?? "",
  },
];

// --------------------------------------
// JOBS FOR EACH RECRUITER
// --------------------------------------

const jobsByRecruiter: SampleJob[][] = [
  // RECRUITER ONE
  [
    {
      title: "Frontend Developer",
      company: "TechNova Solutions",
      location: "Noida, India",
      category: "Frontend Development",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "0-2 years",
      salaryMin: 300000,
      salaryMax: 500000,
      skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "React Developer",
      company: "WebCraft Technologies",
      location: "Gurgaon, India",
      category: "Frontend Development",
      employmentType: "Full-time",
      workMode: "On-site",
      experience: "0-2 years",
      salaryMin: 350000,
      salaryMax: 600000,
      skills: ["React", "Redux", "JavaScript", "REST API"],
    },
    {
      title: "MERN Stack Developer",
      company: "CodeBridge Labs",
      location: "Delhi, India",
      category: "Full Stack Development",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "0-2 years",
      salaryMin: 350000,
      salaryMax: 550000,
      skills: ["MongoDB", "Express", "React", "Node.js"],
    },
    {
      title: "UI Developer Intern",
      company: "PixelWorks",
      location: "Noida, India",
      category: "Frontend Development",
      employmentType: "Internship",
      workMode: "On-site",
      experience: "Fresher",
      salaryMin: 100000,
      salaryMax: 180000,
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Node.js Developer",
      company: "BackendHub",
      location: "Gurgaon, India",
      category: "Backend Development",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "1-3 years",
      salaryMin: 400000,
      salaryMax: 650000,
      skills: ["Node.js", "Express", "MongoDB", "REST API"],
    },
    {
      title: "JavaScript Developer",
      company: "DigitalEdge",
      location: "Remote",
      category: "Software Development",
      employmentType: "Remote",
      workMode: "Remote",
      experience: "0-2 years",
      salaryMin: 300000,
      salaryMax: 500000,
      skills: ["JavaScript", "HTML", "CSS", "React"],
    },
    {
      title: "Next.js Developer",
      company: "ModernStack",
      location: "Delhi, India",
      category: "Frontend Development",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "1-2 years",
      salaryMin: 400000,
      salaryMax: 700000,
      skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Software Developer Intern",
      company: "InnovateTech",
      location: "Greater Noida, India",
      category: "Software Development",
      employmentType: "Internship",
      workMode: "On-site",
      experience: "Fresher",
      salaryMin: 90000,
      salaryMax: 150000,
      skills: ["JavaScript", "Programming", "Git", "Problem Solving"],
    },
    {
      title: "Full Stack Developer",
      company: "AppSphere",
      location: "Noida, India",
      category: "Full Stack Development",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "1-3 years",
      salaryMin: 450000,
      salaryMax: 750000,
      skills: ["React", "Node.js", "MongoDB", "Express"],
    },
    {
      title: "Web Developer",
      company: "BrightCode",
      location: "Remote",
      category: "Web Development",
      employmentType: "Remote",
      workMode: "Remote",
      experience: "0-1 years",
      salaryMin: 250000,
      salaryMax: 400000,
      skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    },
  ],

  // RECRUITER TWO
  [
    {
      title: "Python Developer",
      company: "DataCore Systems",
      location: "Gurgaon, India",
      category: "Backend Development",
      employmentType: "Full-time",
      workMode: "On-site",
      experience: "1-3 years",
      salaryMin: 400000,
      salaryMax: 650000,
      skills: ["Python", "Django", "REST API", "PostgreSQL"],
    },
    {
      title: "UI/UX Designer",
      company: "CreativePixel",
      location: "Delhi, India",
      category: "Design",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "0-2 years",
      salaryMin: 300000,
      salaryMax: 500000,
      skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
    },
    {
      title: "Backend Developer Intern",
      company: "ServerStack",
      location: "Noida, India",
      category: "Backend Development",
      employmentType: "Internship",
      workMode: "On-site",
      experience: "Fresher",
      salaryMin: 100000,
      salaryMax: 180000,
      skills: ["Node.js", "Express", "MongoDB", "JavaScript"],
    },
    {
      title: "Angular Developer",
      company: "CloudMatrix",
      location: "Gurgaon, India",
      category: "Frontend Development",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "1-3 years",
      salaryMin: 400000,
      salaryMax: 650000,
      skills: ["Angular", "TypeScript", "HTML", "CSS"],
    },
    {
      title: "Java Developer",
      company: "EnterpriseSoft",
      location: "Delhi, India",
      category: "Software Development",
      employmentType: "Full-time",
      workMode: "On-site",
      experience: "1-3 years",
      salaryMin: 450000,
      salaryMax: 700000,
      skills: ["Java", "Spring Boot", "SQL", "REST API"],
    },
    {
      title: "WordPress Developer",
      company: "WebGrowth",
      location: "Remote",
      category: "Web Development",
      employmentType: "Remote",
      workMode: "Remote",
      experience: "0-2 years",
      salaryMin: 250000,
      salaryMax: 450000,
      skills: ["WordPress", "PHP", "HTML", "CSS"],
    },
    {
      title: "QA Tester",
      company: "QualityFirst",
      location: "Noida, India",
      category: "Quality Assurance",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "0-2 years",
      salaryMin: 280000,
      salaryMax: 450000,
      skills: ["Manual Testing", "Postman", "Test Cases", "JIRA"],
    },
    {
      title: "Database Developer",
      company: "DataWorks",
      location: "Gurgaon, India",
      category: "Database",
      employmentType: "Full-time",
      workMode: "On-site",
      experience: "1-3 years",
      salaryMin: 400000,
      salaryMax: 600000,
      skills: ["SQL", "MySQL", "PostgreSQL", "Database Design"],
    },
    {
      title: "Mobile App Developer",
      company: "MobileFirst",
      location: "Delhi, India",
      category: "Mobile Development",
      employmentType: "Contract",
      workMode: "Hybrid",
      experience: "1-3 years",
      salaryMin: 350000,
      salaryMax: 600000,
      skills: ["React Native", "JavaScript", "Android", "REST API"],
    },
    {
      title: "Cloud Support Engineer",
      company: "CloudPilot",
      location: "Remote",
      category: "Cloud Computing",
      employmentType: "Full-time",
      workMode: "Remote",
      experience: "0-2 years",
      salaryMin: 300000,
      salaryMax: 500000,
      skills: ["AWS", "Linux", "Networking", "Cloud Computing"],
    },
  ],

  // RECRUITER THREE
  [
    {
      title: "AI Application Developer",
      company: "AIFusion Technologies",
      location: "Noida, India",
      category: "Artificial Intelligence",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "0-2 years",
      salaryMin: 400000,
      salaryMax: 650000,
      skills: ["JavaScript", "LLM APIs", "React", "Prompt Engineering"],
    },
    {
      title: "Generative AI Intern",
      company: "FutureMind AI",
      location: "Gurgaon, India",
      category: "Artificial Intelligence",
      employmentType: "Internship",
      workMode: "On-site",
      experience: "Fresher",
      salaryMin: 120000,
      salaryMax: 200000,
      skills: ["Generative AI", "Prompt Engineering", "APIs", "JavaScript"],
    },
    {
      title: "React Frontend Intern",
      company: "FrontendWorks",
      location: "Delhi, India",
      category: "Frontend Development",
      employmentType: "Internship",
      workMode: "Hybrid",
      experience: "Fresher",
      salaryMin: 100000,
      salaryMax: 180000,
      skills: ["React", "JavaScript", "CSS", "Git"],
    },
    {
      title: "Express.js Developer",
      company: "APIForge",
      location: "Noida, India",
      category: "Backend Development",
      employmentType: "Full-time",
      workMode: "On-site",
      experience: "1-2 years",
      salaryMin: 350000,
      salaryMax: 550000,
      skills: ["Node.js", "Express", "MongoDB", "JWT"],
    },
    {
      title: "TypeScript Developer",
      company: "TypeSafe Labs",
      location: "Remote",
      category: "Software Development",
      employmentType: "Remote",
      workMode: "Remote",
      experience: "0-2 years",
      salaryMin: 350000,
      salaryMax: 550000,
      skills: ["TypeScript", "JavaScript", "React", "Node.js"],
    },
    {
      title: "Full Stack Intern",
      company: "BuildStack",
      location: "Greater Noida, India",
      category: "Full Stack Development",
      employmentType: "Internship",
      workMode: "On-site",
      experience: "Fresher",
      salaryMin: 90000,
      salaryMax: 160000,
      skills: ["React", "Node.js", "MongoDB", "Express"],
    },
    {
      title: "API Developer",
      company: "Connectify",
      location: "Gurgaon, India",
      category: "Backend Development",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experience: "1-3 years",
      salaryMin: 400000,
      salaryMax: 650000,
      skills: ["REST API", "Node.js", "Express", "Postman"],
    },
    {
      title: "Junior Software Engineer",
      company: "DevLaunch",
      location: "Delhi, India",
      category: "Software Development",
      employmentType: "Full-time",
      workMode: "On-site",
      experience: "Fresher",
      salaryMin: 300000,
      salaryMax: 450000,
      skills: ["JavaScript", "DSA", "Git", "Problem Solving"],
    },
    {
      title: "React Native Developer",
      company: "AppOrbit",
      location: "Remote",
      category: "Mobile Development",
      employmentType: "Remote",
      workMode: "Remote",
      experience: "1-2 years",
      salaryMin: 350000,
      salaryMax: 600000,
      skills: ["React Native", "React", "JavaScript", "REST API"],
    },
    {
      title: "Technical Support Engineer",
      company: "TechAssist",
      location: "Noida, India",
      category: "IT Support",
      employmentType: "Full-time",
      workMode: "On-site",
      experience: "0-1 years",
      salaryMin: 240000,
      salaryMax: 360000,
      skills: ["Troubleshooting", "Networking", "Linux", "Communication"],
    },
  ],
];

// --------------------------------------
// CREATE OR UPDATE DEMO RECRUITER
// --------------------------------------

const createOrFindRecruiter = async (
  recruiterData: DemoRecruiter
) => {
  const email = recruiterData.email.trim().toLowerCase();

  // Hash the configured password
  const hashedPassword = await bcrypt.hash(
    recruiterData.password,
    12
  );

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    if (existingUser.role !== "recruiter") {
      throw new Error(
        `${email} already exists but does not have the recruiter role.`
      );
    }

    // Update password and verification for demo account
    existingUser.password = hashedPassword;
    existingUser.isVerified = true;
    existingUser.fullName = recruiterData.fullName;

    await existingUser.save();


    return existingUser;
  }

  const recruiter = await User.create({
    fullName: recruiterData.fullName,
    email,
    password: hashedPassword,
    role: "recruiter",
    isVerified: true,
  });


  return recruiter;
};

// --------------------------------------
// SEED JOBS
// --------------------------------------

const seedJobs = async (): Promise<void> => {
  try {
    // Validate demo credentials
    for (const recruiterData of recruiters) {
      if (
        !recruiterData.email.trim() ||
        !recruiterData.password ||
        recruiterData.password.length < 8
      ) {
        throw new Error(
          "Configure all three demo recruiter emails and passwords in .env. Passwords must contain at least 8 characters."
        );
      }
    }

    await connectDB();

    let totalInserted = 0;
    let totalExisting = 0;

    for (let i = 0; i < recruiters.length; i++) {
      const recruiterData = recruiters[i];
      const recruiterJobs = jobsByRecruiter[i];

      if (!recruiterData || !recruiterJobs) {
        throw new Error(
          `Missing recruiter or job data at index ${i}.`
        );
      }

      if (recruiterJobs.length !== 10) {
        throw new Error(
          `Recruiter ${i + 1} must have exactly 10 sample jobs.`
        );
      }

      const recruiter = await createOrFindRecruiter(
        recruiterData
      );

      let inserted = 0;
      let existing = 0;

      for (let j = 0; j < recruiterJobs.length; j++) {
        const job = recruiterJobs[j];

        if (!job) {
          throw new Error(
            `Missing job at recruiter ${i + 1}, index ${j}.`
          );
        }

        const result = await Job.updateOne(
          {
            title: job.title,
            company: job.company,
            recruiter: recruiter._id,
          },
          {
            $setOnInsert: {
              ...job,

              description: `We are looking for a ${job.title} to join ${job.company}. You will work with our team to build, maintain and improve software products. This is a demonstration listing created for HireHub testing.`,

              qualifications: [
                "Bachelor's degree or equivalent practical knowledge",
                "Understanding of relevant technologies",
              ],

              responsibilities: [
                "Develop and maintain assigned features",
                "Write clean and maintainable code",
                "Collaborate with team members",
                "Test and troubleshoot applications",
              ],

              requirements: [
                "Understanding of the listed skills",
                "Problem-solving and communication skills",
                "Willingness to learn",
              ],

              benefits: [
                "Learning and development opportunities",
                "Collaborative work environment",
              ],

              vacancies: 1,
              status: "open",

              applicationDeadline: new Date(
                Date.now() +
                  (30 + i * 10 + j) *
                    24 *
                    60 *
                    60 *
                    1000
              ),

              recruiter: recruiter._id,
            },
          },
          { upsert: true }
        );

        if (result.upsertedCount > 0) {
          inserted++;
          totalInserted++;
        } else {
          existing++;
          totalExisting++;
        }
      }

      console.log(
        `${recruiter.fullName}: ${inserted} inserted, ${existing} already existed.`
      );
    }

  } catch (error) {
    console.error("Demo seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

void seedJobs();
