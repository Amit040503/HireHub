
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
  employmentType: "Full-time" | "Part-time" | "Internship" | "Contract" | "Remote";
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
// 100 MIXED SAMPLE JOBS
// Salary values are annual INR amounts.
// --------------------------------------

const jobs: SampleJob[] = [

  // 1. FRONTEND DEVELOPMENT (8)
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
    title: "Vue.js Developer",
    company: "VueTech Labs",
    location: "Remote",
    category: "Frontend Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["Vue.js", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Frontend Developer Intern",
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
    title: "Web Developer",
    company: "BrightCode",
    location: "Remote",
    category: "Frontend Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-1 years",
    salaryMin: 250000,
    salaryMax: 400000,
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },

  // 2. BACKEND DEVELOPMENT (8)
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
    title: "PHP Developer",
    company: "WebGrowth",
    location: "Remote",
    category: "Backend Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 250000,
    salaryMax: 450000,
    skills: ["PHP", "Laravel", "MySQL", "REST API"],
  },
  {
    title: "Backend Engineer",
    company: "CoreLogic Systems",
    location: "Delhi, India",
    category: "Backend Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 400000,
    salaryMax: 650000,
    skills: ["Node.js", "PostgreSQL", "Redis", "REST API"],
  },
  {
    title: "Junior Backend Developer",
    company: "CodeNest",
    location: "Greater Noida, India",
    category: "Backend Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "Fresher",
    salaryMin: 250000,
    salaryMax: 400000,
    skills: ["JavaScript", "Node.js", "SQL", "Git"],
  },

  // 3. FULL STACK DEVELOPMENT (7)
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
    title: "Java Full Stack Developer",
    company: "EnterpriseBridge",
    location: "Gurgaon, India",
    category: "Full Stack Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 450000,
    salaryMax: 750000,
    skills: ["Java", "Spring Boot", "React", "MySQL"],
  },
  {
    title: "Python Full Stack Developer",
    company: "PyWeb Solutions",
    location: "Remote",
    category: "Full Stack Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "1-3 years",
    salaryMin: 400000,
    salaryMax: 700000,
    skills: ["Python", "Django", "React", "PostgreSQL"],
  },
  {
    title: "Junior Software Engineer",
    company: "DevLaunch",
    location: "Delhi, India",
    category: "Full Stack Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "Fresher",
    salaryMin: 300000,
    salaryMax: 450000,
    skills: ["JavaScript", "DSA", "Git", "Problem Solving"],
  },
  {
    title: "Full Stack Web Developer",
    company: "DigitalEdge",
    location: "Remote",
    category: "Full Stack Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["React", "Node.js", "SQL", "JavaScript"],
  },

  // 4. JAVA DEVELOPMENT (7)
  {
    title: "Java Developer",
    company: "EnterpriseSoft",
    location: "Delhi, India",
    category: "Java Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 450000,
    salaryMax: 700000,
    skills: ["Java", "Spring Boot", "SQL", "REST API"],
  },
  {
    title: "Java Developer Intern",
    company: "CodeEnterprise",
    location: "Delhi, India",
    category: "Java Development",
    employmentType: "Internship",
    workMode: "On-site",
    experience: "Fresher",
    salaryMin: 100000,
    salaryMax: 180000,
    skills: ["Core Java", "OOP", "SQL"],
  },
  {
    title: "Spring Boot Developer",
    company: "SpringStack",
    location: "Gurgaon, India",
    category: "Java Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 450000,
    salaryMax: 700000,
    skills: ["Java", "Spring Boot", "Microservices"],
  },
  {
    title: "Junior Java Engineer",
    company: "JVM Technologies",
    location: "Remote",
    category: "Java Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 480000,
    skills: ["Java", "Hibernate", "MySQL"],
  },
  {
    title: "Java API Developer",
    company: "ApiEnterprise",
    location: "Noida, India",
    category: "Java Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 400000,
    salaryMax: 650000,
    skills: ["Java", "REST API", "Spring Boot"],
  },
  {
    title: "Java Software Engineer",
    company: "LogicSoft",
    location: "Noida, India",
    category: "Java Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Java", "OOP", "SQL", "Git"],
  },
  {
    title: "Java Microservices Developer",
    company: "MicroCore",
    location: "Gurgaon, India",
    category: "Java Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "2-4 years",
    salaryMin: 550000,
    salaryMax: 850000,
    skills: ["Java", "Spring Boot", "Microservices", "Docker"],
  },

  // 5. PYTHON DEVELOPMENT (7)
  {
    title: "Django Developer",
    company: "WebPython Labs",
    location: "Noida, India",
    category: "Python Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["Python", "Django", "REST API"],
  },
  {
    title: "Python Developer Intern",
    company: "PyStart",
    location: "Remote",
    category: "Python Development",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 90000,
    salaryMax: 160000,
    skills: ["Python", "Flask", "Git"],
  },
  {
    title: "FastAPI Developer",
    company: "FastAPIWorks",
    location: "Gurgaon, India",
    category: "Python Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 400000,
    salaryMax: 650000,
    skills: ["Python", "FastAPI", "MongoDB"],
  },
  {
    title: "Python Backend Engineer",
    company: "PyBackend",
    location: "Delhi, India",
    category: "Python Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["Python", "Flask", "PostgreSQL"],
  },
  {
    title: "Junior Python Developer",
    company: "CodePython",
    location: "Remote",
    category: "Python Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 250000,
    salaryMax: 400000,
    skills: ["Python", "OOP", "SQL"],
  },
  {
    title: "Python Automation Developer",
    company: "AutomateNow",
    location: "Noida, India",
    category: "Python Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Python", "Selenium", "Automation"],
  },
  {
    title: "Python Software Engineer",
    company: "PyTech Systems",
    location: "Gurgaon, India",
    category: "Python Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["Python", "Django", "MySQL"],
  },

  // 6. DATA ANALYTICS (8)
  {
    title: "Data Analyst",
    company: "InsightMetrics",
    location: "Gurgaon, India",
    category: "Data Analytics",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["SQL", "Excel", "Power BI"],
  },
  {
    title: "Business Analyst",
    company: "BusinessLens",
    location: "Noida, India",
    category: "Data Analytics",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["SQL", "Excel", "Business Analysis"],
  },
  {
    title: "Power BI Developer",
    company: "DashboardWorks",
    location: "Delhi, India",
    category: "Data Analytics",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 400000,
    salaryMax: 650000,
    skills: ["Power BI", "DAX", "SQL"],
  },
  {
    title: "Data Analyst Intern",
    company: "DataStart Labs",
    location: "Remote",
    category: "Data Analytics",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 100000,
    salaryMax: 180000,
    skills: ["Excel", "SQL", "Python"],
  },
  {
    title: "MIS Executive",
    company: "ReportEdge",
    location: "Noida, India",
    category: "Data Analytics",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 200000,
    salaryMax: 350000,
    skills: ["Advanced Excel", "MIS Reporting", "Data Management"],
  },
  {
    title: "Junior SQL Analyst",
    company: "QueryWorks",
    location: "Remote",
    category: "Data Analytics",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 260000,
    salaryMax: 420000,
    skills: ["SQL", "MySQL", "Data Analysis"],
  },
  {
    title: "Tableau Developer",
    company: "VisualData",
    location: "Gurgaon, India",
    category: "Data Analytics",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["Tableau", "SQL", "Data Visualization"],
  },
  {
    title: "Reporting Analyst",
    company: "DataTrack",
    location: "Delhi, India",
    category: "Data Analytics",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 250000,
    salaryMax: 400000,
    skills: ["Excel", "SQL", "Reporting"],
  },

  // 7. DATA SCIENCE AND AI/ML (7)
  {
    title: "Data Scientist",
    company: "PredictiveLabs",
    location: "Gurgaon, India",
    category: "Data Science and AI/ML",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 500000,
    salaryMax: 850000,
    skills: ["Python", "Machine Learning", "Statistics"],
  },
  {
    title: "Machine Learning Engineer",
    company: "ModelForge AI",
    location: "Noida, India",
    category: "Data Science and AI/ML",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 500000,
    salaryMax: 800000,
    skills: ["Python", "Scikit-learn", "Machine Learning"],
  },
  {
    title: "AI/ML Intern",
    company: "NeuralBridge",
    location: "Remote",
    category: "Data Science and AI/ML",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 120000,
    salaryMax: 200000,
    skills: ["Python", "Machine Learning", "NumPy"],
  },
  {
    title: "NLP Engineer",
    company: "LanguageTech",
    location: "Delhi, India",
    category: "Data Science and AI/ML",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 450000,
    salaryMax: 750000,
    skills: ["Python", "NLP", "LLMs"],
  },
  {
    title: "Junior Data Scientist",
    company: "DataNova",
    location: "Remote",
    category: "Data Science and AI/ML",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 350000,
    salaryMax: 550000,
    skills: ["Python", "Pandas", "Statistics"],
  },
  {
    title: "Generative AI Developer",
    company: "AIFusion Technologies",
    location: "Noida, India",
    category: "Data Science and AI/ML",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 400000,
    salaryMax: 650000,
    skills: ["JavaScript", "LLM APIs", "Prompt Engineering"],
  },
  {
    title: "Generative AI Intern",
    company: "FutureMind AI",
    location: "Gurgaon, India",
    category: "Data Science and AI/ML",
    employmentType: "Internship",
    workMode: "On-site",
    experience: "Fresher",
    salaryMin: 120000,
    salaryMax: 200000,
    skills: ["Generative AI", "Prompt Engineering", "APIs"],
  },

  // 8. SOFTWARE TESTING AND QA (7)
  {
    title: "QA Tester",
    company: "QualityFirst",
    location: "Noida, India",
    category: "Software Testing and QA",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 280000,
    salaryMax: 450000,
    skills: ["Manual Testing", "Postman", "Test Cases", "JIRA"],
  },
  {
    title: "Manual QA Tester",
    company: "TestRight Solutions",
    location: "Delhi, India",
    category: "Software Testing and QA",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "Fresher",
    salaryMin: 220000,
    salaryMax: 360000,
    skills: ["Manual Testing", "Test Cases", "JIRA"],
  },
  {
    title: "Automation Test Engineer",
    company: "AutoQuality",
    location: "Noida, India",
    category: "Software Testing and QA",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["Selenium", "Java", "Automation Testing"],
  },
  {
    title: "QA Intern",
    company: "BugTrack Labs",
    location: "Remote",
    category: "Software Testing and QA",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 90000,
    salaryMax: 150000,
    skills: ["Manual Testing", "Postman", "Bug Reporting"],
  },
  {
    title: "API Tester",
    company: "ApiQuality",
    location: "Gurgaon, India",
    category: "Software Testing and QA",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 280000,
    salaryMax: 450000,
    skills: ["Postman", "REST API", "API Testing"],
  },
  {
    title: "Software Test Engineer",
    company: "QualityBridge",
    location: "Delhi, India",
    category: "Software Testing and QA",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Test Automation", "JIRA", "Manual Testing"],
  },
  {
    title: "Performance Testing Engineer",
    company: "LoadTest Labs",
    location: "Remote",
    category: "Software Testing and QA",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["JMeter", "Performance Testing", "API Testing"],
  },

  // 9. DEVOPS AND CLOUD (7)
  {
    title: "Cloud Support Engineer",
    company: "CloudPilot",
    location: "Remote",
    category: "DevOps and Cloud",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["AWS", "Linux", "Networking", "Cloud Computing"],
  },
  {
    title: "DevOps Engineer",
    company: "CloudRoute",
    location: "Noida, India",
    category: "DevOps and Cloud",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 450000,
    salaryMax: 750000,
    skills: ["AWS", "Docker", "CI/CD"],
  },
  {
    title: "AWS Cloud Engineer",
    company: "CloudSphere",
    location: "Gurgaon, India",
    category: "DevOps and Cloud",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 450000,
    salaryMax: 700000,
    skills: ["AWS", "Linux", "Networking"],
  },
  {
    title: "Cloud Support Intern",
    company: "SkyOps Technologies",
    location: "Remote",
    category: "DevOps and Cloud",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 100000,
    salaryMax: 180000,
    skills: ["AWS", "Linux", "Cloud Computing"],
  },
  {
    title: "Junior DevOps Engineer",
    company: "DeployWorks",
    location: "Delhi, India",
    category: "DevOps and Cloud",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 350000,
    salaryMax: 550000,
    skills: ["Docker", "Git", "Linux"],
  },
  {
    title: "Azure Cloud Engineer",
    company: "AzureBridge",
    location: "Noida, India",
    category: "DevOps and Cloud",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 400000,
    salaryMax: 650000,
    skills: ["Microsoft Azure", "Cloud", "Networking"],
  },
  {
    title: "Site Reliability Engineer",
    company: "ReliableStack",
    location: "Gurgaon, India",
    category: "DevOps and Cloud",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "2-4 years",
    salaryMin: 550000,
    salaryMax: 850000,
    skills: ["Linux", "Kubernetes", "Monitoring", "AWS"],
  },

  // 10. MOBILE DEVELOPMENT (7)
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
    title: "React Native Developer",
    company: "AppOrbit",
    location: "Remote",
    category: "Mobile Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "1-2 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["React Native", "React", "JavaScript", "REST API"],
  },
  {
    title: "Android Developer",
    company: "DroidWorks",
    location: "Noida, India",
    category: "Mobile Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Kotlin", "Android Studio", "Firebase"],
  },
  {
    title: "Flutter Developer",
    company: "FlutterCraft",
    location: "Gurgaon, India",
    category: "Mobile Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["Flutter", "Dart", "Firebase"],
  },
  {
    title: "Android Developer Intern",
    company: "MobileLaunch",
    location: "Remote",
    category: "Mobile Development",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 100000,
    salaryMax: 180000,
    skills: ["Kotlin", "Android", "SQLite"],
  },
  {
    title: "iOS Developer",
    company: "ApplePath Technologies",
    location: "Delhi, India",
    category: "Mobile Development",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 400000,
    salaryMax: 700000,
    skills: ["Swift", "iOS", "Xcode"],
  },
  {
    title: "Mobile Application Tester",
    company: "AppQuality",
    location: "Noida, India",
    category: "Mobile Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 250000,
    salaryMax: 420000,
    skills: ["Android Testing", "Mobile Testing", "Appium"],
  },

  // 11. GRAPHIC DESIGN (8)
  {
    title: "Graphic Designer",
    company: "PixelWave Studio",
    location: "Delhi, India",
    category: "Graphic Design",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 240000,
    salaryMax: 420000,
    skills: ["Photoshop", "Illustrator", "Canva"],
  },
  {
    title: "Junior Graphic Designer",
    company: "CreativeNest",
    location: "Noida, India",
    category: "Graphic Design",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "Fresher",
    salaryMin: 180000,
    salaryMax: 300000,
    skills: ["Photoshop", "Illustrator", "Typography"],
  },
  {
    title: "Graphic Design Intern",
    company: "DesignOrbit",
    location: "Remote",
    category: "Graphic Design",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 90000,
    salaryMax: 150000,
    skills: ["Canva", "Photoshop", "Social Media Design"],
  },
  {
    title: "Brand Identity Designer",
    company: "BrandCraft Media",
    location: "Gurgaon, India",
    category: "Graphic Design",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Illustrator", "Branding", "Typography"],
  },
  {
    title: "Visual Designer",
    company: "VisualMint",
    location: "Delhi, India",
    category: "Graphic Design",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 250000,
    salaryMax: 450000,
    skills: ["Photoshop", "Figma", "Visual Design"],
  },
  {
    title: "Social Media Graphic Designer",
    company: "SocialSpark",
    location: "Remote",
    category: "Graphic Design",
    employmentType: "Contract",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 200000,
    salaryMax: 360000,
    skills: ["Canva", "Photoshop", "Instagram Design"],
  },
  {
    title: "Packaging Designer",
    company: "PackPro Creations",
    location: "Noida, India",
    category: "Graphic Design",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 300000,
    salaryMax: 480000,
    skills: ["Illustrator", "Packaging Design", "Photoshop"],
  },
  {
    title: "Creative Designer",
    company: "CreativePoint",
    location: "Gurgaon, India",
    category: "Graphic Design",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 280000,
    salaryMax: 480000,
    skills: ["Photoshop", "Illustrator", "Creative Design"],
  },

  // 12. UI/UX DESIGN (5)
  {
    title: "UI/UX Designer",
    company: "DesignFlow Labs",
    location: "Gurgaon, India",
    category: "UI/UX Design",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Figma", "Wireframing", "Prototyping"],
  },
  {
    title: "UI Designer",
    company: "InterfaceWorks",
    location: "Delhi, India",
    category: "UI/UX Design",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 550000,
    skills: ["Figma", "UI Design", "Design Systems"],
  },
  {
    title: "UX Research Intern",
    company: "UserFirst Technologies",
    location: "Remote",
    category: "UI/UX Design",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 100000,
    salaryMax: 180000,
    skills: ["UX Research", "User Interviews", "Figma"],
  },
  {
    title: "Product Designer",
    company: "ProductCanvas",
    location: "Noida, India",
    category: "UI/UX Design",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "2-4 years",
    salaryMin: 450000,
    salaryMax: 700000,
    skills: ["Figma", "Product Design", "Prototyping"],
  },
  {
    title: "Junior UX Designer",
    company: "ExperienceLabs",
    location: "Remote",
    category: "UI/UX Design",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "0-1 years",
    salaryMin: 240000,
    salaryMax: 400000,
    skills: ["Wireframing", "Figma", "User Research"],
  },

  // 13. VIDEO EDITING (4)
  {
    title: "Video Editor",
    company: "FrameFactory",
    location: "Delhi, India",
    category: "Video Editing",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 240000,
    salaryMax: 420000,
    skills: ["Premiere Pro", "After Effects", "Video Editing"],
  },
  {
    title: "Video Editor Intern",
    company: "ReelWorks Media",
    location: "Remote",
    category: "Video Editing",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 90000,
    salaryMax: 160000,
    skills: ["CapCut", "Premiere Pro", "Storytelling"],
  },
  {
    title: "Motion Graphics Designer",
    company: "MotionPixel",
    location: "Gurgaon, India",
    category: "Video Editing",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 350000,
    salaryMax: 600000,
    skills: ["After Effects", "Illustrator", "Motion Graphics"],
  },
  {
    title: "YouTube Video Editor",
    company: "CreatorStudio",
    location: "Noida, India",
    category: "Video Editing",
    employmentType: "Contract",
    workMode: "Remote",
    experience: "0-2 years",
    salaryMin: 200000,
    salaryMax: 400000,
    skills: ["Premiere Pro", "DaVinci Resolve", "YouTube Editing"],
  },

  // 14. DIGITAL MARKETING AND SEO (5)
  {
    title: "Digital Marketing Executive",
    company: "GrowthBridge",
    location: "Delhi, India",
    category: "Digital Marketing",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 220000,
    salaryMax: 400000,
    skills: ["SEO", "Google Ads", "Social Media"],
  },
  {
    title: "SEO Executive",
    company: "RankRise Digital",
    location: "Noida, India",
    category: "Digital Marketing",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "0-2 years",
    salaryMin: 200000,
    salaryMax: 360000,
    skills: ["SEO", "Keyword Research", "Google Analytics"],
  },
  {
    title: "Social Media Manager",
    company: "BuzzPoint Media",
    location: "Gurgaon, India",
    category: "Digital Marketing",
    employmentType: "Full-time",
    workMode: "Hybrid",
    experience: "1-3 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Instagram", "Content Strategy", "Social Media"],
  },
  {
    title: "Content Marketing Intern",
    company: "ContentHive",
    location: "Remote",
    category: "Digital Marketing",
    employmentType: "Internship",
    workMode: "Remote",
    experience: "Fresher",
    salaryMin: 90000,
    salaryMax: 150000,
    skills: ["Content Writing", "SEO", "Research"],
  },
  {
    title: "Performance Marketing Executive",
    company: "AdPilot",
    location: "Delhi, India",
    category: "Digital Marketing",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 300000,
    salaryMax: 550000,
    skills: ["Google Ads", "Meta Ads", "Analytics"],
  },

  // 15. SALES AND BUSINESS DEVELOPMENT (4)
  {
    title: "Business Development Executive",
    company: "ExpandEdge",
    location: "Noida, India",
    category: "Sales and Business Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "Fresher",
    salaryMin: 220000,
    salaryMax: 360000,
    skills: ["Communication", "Lead Generation", "Sales"],
  },
  {
    title: "Inside Sales Executive",
    company: "SalesSphere",
    location: "Gurgaon, India",
    category: "Sales and Business Development",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 240000,
    salaryMax: 420000,
    skills: ["Inside Sales", "CRM", "Negotiation"],
  },
  {
    title: "Business Development Intern",
    company: "MarketBridge",
    location: "Delhi, India",
    category: "Sales and Business Development",
    employmentType: "Internship",
    workMode: "Hybrid",
    experience: "Fresher",
    salaryMin: 90000,
    salaryMax: 150000,
    skills: ["Communication", "Research", "Lead Generation"],
  },
  {
    title: "Account Executive",
    company: "ClientFirst Solutions",
    location: "Remote",
    category: "Sales and Business Development",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "1-3 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Client Management", "Sales", "CRM"],
  },

  // 16. HR AND RECRUITMENT (4)
  {
    title: "HR Recruiter",
    company: "TalentTrack",
    location: "Noida, India",
    category: "Human Resources",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "0-2 years",
    salaryMin: 220000,
    salaryMax: 380000,
    skills: ["Recruitment", "Screening", "Communication"],
  },
  {
    title: "Talent Acquisition Intern",
    company: "PeopleFirst HR",
    location: "Gurgaon, India",
    category: "Human Resources",
    employmentType: "Internship",
    workMode: "Hybrid",
    experience: "Fresher",
    salaryMin: 90000,
    salaryMax: 150000,
    skills: ["Sourcing", "Interview Scheduling", "Excel"],
  },
  {
    title: "HR Executive",
    company: "WorkCulture India",
    location: "Delhi, India",
    category: "Human Resources",
    employmentType: "Full-time",
    workMode: "On-site",
    experience: "1-3 years",
    salaryMin: 280000,
    salaryMax: 450000,
    skills: ["HR Operations", "Payroll", "Employee Relations"],
  },
  {
    title: "Technical Recruiter",
    company: "TechTalent Partners",
    location: "Remote",
    category: "Human Resources",
    employmentType: "Full-time",
    workMode: "Remote",
    experience: "1-3 years",
    salaryMin: 300000,
    salaryMax: 500000,
    skills: ["Technical Hiring", "LinkedIn Recruiter", "Sourcing"],
  },
];

// --------------------------------------
// CREATE OR FIND DEMO RECRUITER
// --------------------------------------

const createOrFindRecruiter = async (
  recruiterData: DemoRecruiter
) => {
  const email = recruiterData.email.trim().toLowerCase();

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

    existingUser.password = hashedPassword;
    existingUser.isVerified = true;
    existingUser.fullName = recruiterData.fullName;

    await existingUser.save();

    return existingUser;
  }

  return User.create({
    fullName: recruiterData.fullName,
    email,
    password: hashedPassword,
    role: "recruiter",
    isVerified: true,
  });
};

// --------------------------------------
// SEED JOBS
// --------------------------------------

const seedJobs = async (): Promise<void> => {
  try {
    // Validate sample job count.
    if (jobs.length !== 100) {
      throw new Error(
        `Expected exactly 100 sample jobs, found ${jobs.length}.`
      );
    }

    // Validate demo recruiter credentials.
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

      if (!recruiterData) {
        throw new Error(`Missing recruiter at index ${i}.`);
      }

      const recruiter = await createOrFindRecruiter(
        recruiterData
      );

      let inserted = 0;
      let existing = 0;

      // Distribute jobs as 34, 33 and 33.
      const start = i === 0 ? 0 : i === 1 ? 34 : 67;
      const end = i === 0 ? 34 : i === 1 ? 67 : 100;

      const recruiterJobs = jobs.slice(start, end);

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

              description:
                `We are looking for a ${job.title} to join ${job.company}. ` +
                `The successful candidate will contribute to projects in ${job.category}. ` +
                `This role involves working with ${job.skills.join(", ")}. ` +
                `Candidates should have relevant knowledge, problem-solving abilities, ` +
                `and the ability to collaborate with team members. ` +
                `This is a demonstration listing created for HireHub testing.`,

              qualifications: [
                "Relevant educational qualification or equivalent practical experience",
                `Knowledge of ${job.skills.join(", ")}`,
                "Good communication and problem-solving skills",
              ],

              responsibilities: [
                `Perform responsibilities related to ${job.title}`,
                "Complete assigned tasks and project deliverables",
                "Collaborate with team members",
                "Maintain quality and meet project deadlines",
              ],

              requirements: [
                `Understanding of ${job.skills.join(", ")}`,
                "Willingness to learn and improve",
                "Problem-solving and communication skills",
              ],

              benefits: [
                "Learning and development opportunities",
                "Collaborative work environment",
                "Professional growth opportunities",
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

    console.log("----------------------------------");
    console.log("HIREHUB SAMPLE JOB SEED COMPLETED");
    console.log(`Total sample jobs configured: ${jobs.length}`);
    console.log(`New jobs inserted: ${totalInserted}`);
    console.log(`Existing jobs skipped: ${totalExisting}`);
    console.log("----------------------------------");

  } catch (error) {
    console.error("Demo seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

void seedJobs();
