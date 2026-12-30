
import { useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Sparkles,
  Upload,
  Brain,
  Lightbulb,
  Trash2,
  User,
  Mail,
  Phone,
  GraduationCap,
  BriefcaseBusiness,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Award,
  RefreshCw,
  type LucideIcon,
  Download,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import {
  analyzeStandaloneResume,
  type ResumeAnalysis,
} from "../../services/resumeAnalysis.service";
import { generateResumeReport } from "../../lib/generateResumeReport";

const getScoreLabel = (score: number) => {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 50) return "Needs Improvement";
  return "Needs Attention";
};

const ScoreCircle = ({ score }: { score: number }) => {
  const safeScore = Math.min(100, Math.max(0, score));

  return (
    <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r="49"
          stroke="currentColor"
          strokeWidth="10"
          fill="none"
          className="text-slate-100"
        />

        <circle
          cx="60"
          cy="60"
          r="49"
          stroke="currentColor"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${(safeScore / 100) * 307.88} 307.88`}
          className="text-blue-700 transition-all duration-1000"
        />
      </svg>

      <div className="absolute text-center">
        <p className="text-3xl font-extrabold text-slate-900">
          {safeScore}
        </p>
        <p className="text-xs font-semibold text-slate-500">
          OUT OF 100
        </p>
      </div>
    </div>
  );
};

interface ListSectionProps {
  title: string;
  description: string;
  items: string[];
  icon: LucideIcon;
  color: string;
  iconBackground: string;
  emptyMessage?: string;
}

const ListSection = ({
  title,
  description,
  items,
  icon: Icon,
  color,
  iconBackground,
  emptyMessage = "No information available.",
}: ListSectionProps) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-start gap-3">
      <div className={`rounded-xl p-2.5 ${iconBackground}`}>
        <Icon size={20} className={color} />
      </div>

      <div>
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">
          {description}
        </p>
      </div>
    </div>

    <ul className="mt-5 space-y-3">
      {items.length > 0 ? (
        items.map((item, index) => (
          <li
            key={`${item}-${index}`}
            className="flex gap-3 text-sm leading-6 text-slate-600"
          >
            <span
              className={`mt-2 h-2 w-2 shrink-0 rounded-full ${iconBackground}`}
            />
            {item}
          </li>
        ))
      ) : (
        <li className="text-sm text-slate-400">
          {emptyMessage}
        </li>
      )}
    </ul>
  </div>
);

export default function ResumeAnalyzer() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  let user: { role?: string } | null = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  const isLoggedIn = Boolean(token && user);
  const isJobSeeker = isLoggedIn && user?.role === "job-seeker";

  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!["pdf", "docx"].includes(extension || "")) {
      setError("Only PDF and DOCX files are supported.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setResumeFile(file);
    setResumeText("");
    setAnalysis(null);
  };

  const handleAnalyze = async () => {
    if (!resumeFile && !resumeText.trim()) {
      setError("Please upload your resume or paste its content.");
      return;
    }

    if (resumeText.trim() && resumeText.trim().length < 100) {
      setError(
        "Please enter at least 100 characters of resume content."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const result = await analyzeStandaloneResume(
        resumeFile ? undefined : resumeText,
        resumeFile || undefined
      );

      setAnalysis(result);
    } catch (err: unknown) {
      const apiError = err as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };

      setError(
        apiError.response?.data?.message ||
        (err instanceof Error
          ? err.message
          : "Unable to analyze your resume.")
      );
    } finally {
      setLoading(false);
    }
  };

  const clearResume = () => {
    setResumeFile(null);
    setResumeText("");
    setAnalysis(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-6xl">

          {/* Back to Home */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50"
            >
              <ArrowUpRight
                size={16}
                className="-rotate-135"
              />
              Back to Home
            </Link>
          </div>

          {/* Page Header */}
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={16} />
              AI-Powered Resume Analyzer
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Understand Your Resume Better
            </h1>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Get an AI-powered evaluation of your resume, discover your
              strengths, identify improvement areas and make your profile
              more job-ready.
            </p>
          </div>

          {!isLoggedIn ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <Brain
                className="mx-auto text-blue-700"
                size={48}
              />

              <h2 className="mt-4 text-2xl font-bold text-slate-900">
                Login to Analyze Your Resume
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-slate-600">
                Log in to upload your resume and receive personalized
                AI-powered feedback.
              </p>

              <Link
                to="/login"
                className="mt-6 inline-flex rounded-lg bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Login to Continue
              </Link>
            </div>
          ) : !isJobSeeker ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <FileText
                className="mx-auto text-blue-700"
                size={44}
              />

              <h2 className="mt-4 text-xl font-bold text-slate-900">
                Candidate Feature
              </h2>

              <p className="mt-2 text-slate-600">
                The Resume Analyzer is currently available for job-seeker
                accounts.
              </p>
            </div>
          ) : (
            <>
              {/* Upload Section */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3">
                    <FileText
                      className="text-blue-700"
                      size={24}
                    />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Analyze Your Resume
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Upload a file or paste your resume content.
                    </p>
                  </div>
                </div>

                {/* File Upload */}
                <div className="mt-7 rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-7 text-center">
                  <Upload
                    className="mx-auto text-blue-700"
                    size={36}
                  />

                  <h3 className="mt-3 font-semibold text-slate-800">
                    Upload your resume
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    PDF or DOCX · Maximum 5 MB
                  </p>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                  >
                    <FileText size={17} />
                    Choose Resume
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx"
                    className="hidden"
                    onChange={handleFileChange}
                  />

                  {resumeFile && (
                    <div className="mx-auto mt-5 flex max-w-md items-center justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
                      <div className="flex min-w-0 items-center gap-2 text-left">
                        <CheckCircle2
                          className="shrink-0 text-green-700"
                          size={19}
                        />

                        <span className="truncate text-sm font-medium text-green-800">
                          {resumeFile.name}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={clearResume}
                        aria-label="Remove resume"
                        className="shrink-0 text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>

                {/* OR Divider */}
                <div className="my-7 flex items-center gap-4">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="text-xs font-semibold text-slate-400">
                    OR
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                {/* Resume Text */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Paste Resume Text
                  </label>

                  <textarea
                    value={resumeText}
                    onChange={(event) => {
                      setResumeText(event.target.value);
                      setResumeFile(null);
                      setAnalysis(null);
                      setError("");

                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                    disabled={Boolean(resumeFile)}
                    rows={9}
                    placeholder="Paste your complete resume content here..."
                    className="w-full rounded-xl border border-slate-300 p-4 text-sm leading-6 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    Minimum 100 characters.
                  </p>
                </div>

                {/* Error */}
                {error && (
                  <div className="mt-5 flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle
                      size={18}
                      className="mt-0.5 shrink-0"
                    />
                    {error}
                  </div>
                )}

                {/* Buttons */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <RefreshCw
                        size={18}
                        className="animate-spin"
                      />
                    ) : (
                      <Sparkles size={18} />
                    )}

                    {loading
                      ? "Analyzing Resume..."
                      : "Analyze My Resume"}
                  </button>

                  <button
                    type="button"
                    onClick={clearResume}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                  >
                    Clear
                  </button>
                </div>
              </section>

              {/* Loading */}
              {loading && (
                <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                  <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />

                  <p className="mt-5 font-semibold text-slate-800">
                    AI is analyzing your resume...
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Extracting information and evaluating your profile.
                  </p>
                </div>
              )}

              {/* Results Dashboard */}
              {analysis && (
                <section className="mt-10 space-y-6">

                  {/* Dashboard Header */}
                  {/* Dashboard Header */}
                  <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="text-sm font-semibold text-blue-700">
                        ANALYSIS REPORT
                      </span>

                      <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                        Your Resume Insights
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        Here's what our AI found in your resume.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => generateResumeReport(analysis)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
                      >
                        <Download size={18} />
                        Download PDF
                      </button>

                      <button
                        type="button"
                        onClick={clearResume}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <RefreshCw size={16} />
                        Analyze Another
                      </button>
                    </div>
                  </div>

                  {/* Score Card */}
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="grid items-center gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
                      <ScoreCircle score={analysis.resumeScore} />

                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl font-bold text-slate-900">
                            {getScoreLabel(analysis.resumeScore)}
                          </h3>

                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            AI Resume Score
                          </span>
                        </div>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                          {analysis.summary ||
                            "Your resume has been analyzed. Review the insights below to identify opportunities for improvement."}
                        </p>

                        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-500">
                          <Award
                            size={17}
                            className="text-blue-700"
                          />
                          Overall resume evaluation
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Personal Information and Summary */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="flex items-center gap-2 font-bold text-slate-900">
                        <User
                          size={19}
                          className="text-blue-700"
                        />
                        Personal Information
                      </h3>

                      <div className="mt-5 space-y-4">
                        <div className="flex items-center gap-3">
                          <User
                            size={17}
                            className="text-slate-400"
                          />

                          <div>
                            <p className="text-xs text-slate-400">
                              Full Name
                            </p>

                            <p className="text-sm font-semibold text-slate-800">
                              {analysis.fullName || "Not found"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Mail
                            size={17}
                            className="text-slate-400"
                          />

                          <div>
                            <p className="text-xs text-slate-400">
                              Email
                            </p>

                            <p className="break-all text-sm font-semibold text-slate-800">
                              {analysis.email || "Not found"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Phone
                            size={17}
                            className="text-slate-400"
                          />

                          <div>
                            <p className="text-xs text-slate-400">
                              Phone
                            </p>

                            <p className="text-sm font-semibold text-slate-800">
                              {analysis.phone || "Not found"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="flex items-center gap-2 font-bold text-slate-900">
                        <Brain
                          size={19}
                          className="text-blue-700"
                        />
                        Professional Summary
                      </h3>

                      <p className="mt-5 text-sm leading-7 text-slate-600">
                        {analysis.summary ||
                          "No professional summary found."}
                      </p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-slate-900">
                          Extracted Skills
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Skills identified from your resume.
                        </p>
                      </div>

                      <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">
                        {analysis.skills.length} Skills
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {analysis.skills.length > 0 ? (
                        analysis.skills.map((skill, index) => (
                          <span
                            key={`${skill}-${index}`}
                            className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-sm text-slate-500">
                          No skills found.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Strengths and Weaknesses */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <ListSection
                      title="Your Strengths"
                      description="Positive aspects identified by AI"
                      items={analysis.strengths}
                      icon={CheckCircle2}
                      color="text-green-700"
                      iconBackground="bg-green-50"
                    />

                    <ListSection
                      title="Areas to Improve"
                      description="Opportunities to strengthen your resume"
                      items={analysis.weaknesses}
                      icon={AlertCircle}
                      color="text-orange-700"
                      iconBackground="bg-orange-50"
                    />

                    <ListSection
                      title="Improvement Suggestions"
                      description="Practical recommendations from AI"
                      items={analysis.suggestions}
                      icon={Lightbulb}
                      color="text-blue-700"
                      iconBackground="bg-blue-50"
                    />

                    <ListSection
                      title="Skills to Consider Learning"
                      description="Potential skills for your career direction"
                      items={analysis.missingSkills}
                      icon={Sparkles}
                      color="text-purple-700"
                      iconBackground="bg-purple-50"
                    />
                  </div>

                  {/* Education */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900">
                      <GraduationCap
                        size={20}
                        className="text-blue-700"
                      />
                      Education
                    </h3>

                    <div className="mt-6 space-y-5">
                      {analysis.education.length > 0 ? (
                        analysis.education.map((item, index) => (
                          <div
                            key={index}
                            className="relative border-l-2 border-blue-200 pb-2 pl-6 last:border-transparent"
                          >
                            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-blue-700 bg-white" />

                            <p className="font-semibold text-slate-900">
                              {item.degree || "Degree not specified"}
                            </p>

                            <p className="mt-1 text-sm text-slate-600">
                              {item.institution ||
                                "Institution not specified"}
                            </p>

                            <span className="mt-2 inline-block rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                              {item.year || "Year not specified"}
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-slate-500">
                          No education information found.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900">
                      <BriefcaseBusiness
                        size={20}
                        className="text-blue-700"
                      />
                      Experience
                    </h3>

                    <div className="mt-6 space-y-6">
                      {analysis.experience.length > 0 ? (
                        analysis.experience.map((item, index) => (
                          <div
                            key={index}
                            className="relative border-l-2 border-blue-200 pb-2 pl-6 last:border-transparent"
                          >
                            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-blue-700 bg-white" />

                            <p className="font-semibold text-slate-900">
                              {item.role || "Role not specified"}
                            </p>

                            <p className="mt-1 text-sm font-medium text-blue-700">
                              {item.company ||
                                "Company not specified"}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {item.duration ||
                                "Duration not specified"}
                            </p>

                            {item.description && (
                              <p className="mt-3 text-sm leading-7 text-slate-600">
                                {item.description}
                              </p>
                            )}
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-slate-500">
                          No experience information found.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Bottom Action */}
                  <div className="rounded-2xl bg-blue-700 p-6 text-white sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-5">
                      <div>
                        <h3 className="text-xl font-bold">
                          Ready to improve your resume?
                        </h3>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
                          Apply the suggestions above and keep improving
                          your professional profile.
                        </p>
                      </div>

                      <Link
                        to="/jobs"
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                      >
                        Explore Jobs
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
