
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  MapPin,
  Briefcase,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import JobMatchButton from "../../components/jobs/JobMatchButton";
import ResumeAnalysisButton from "../../components/resume/ResumeAnalysisButton";
import ResumeAnalysisResults from "../../components/resume/ResumeAnalysisResults";

import {
  getMyApplications,
  type Application,
} from "../../services/application.service";

import type { ResumeAnalysis } from "../../services/resumeAnalysis.service";
import Navbar from "../../components/layout/Navbar";

const MyApplications = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [resumeAnalyses, setResumeAnalyses] = useState<
    Record<string, ResumeAnalysis>
  >({});

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyApplications();
      setApplications(data);
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        "Unable to load your applications.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleAnalysisComplete = (
    applicationId: string,
    analysis: ResumeAnalysis
  ) => {
    setResumeAnalyses((previous) => ({
      ...previous,
      [applicationId]: analysis,
    }));
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "shortlisted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "accepted":
        return "bg-emerald-100 text-emerald-700";
      case "under review":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="px-4 py-8 sm:py-10">
        <div className="mx-auto max-w-6xl">

          {/* Back Navigation */}
          <div className="mb-6">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-800"
            >
              ← Back to Jobs
            </Link>
          </div>

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                My Applications
              </h1>
              <p className="mt-2 text-gray-500">
                Track your applications and improve your resume with AI.
              </p>
            </div>

            <button
              onClick={fetchApplications}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="rounded-xl border bg-white p-10 text-center">
              <RefreshCw className="mx-auto h-8 w-8 animate-spin text-blue-600" />
              <p className="mt-4 text-gray-500">
                Loading your applications...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
              <p className="font-medium text-red-600">{error}</p>

              <button
                onClick={fetchApplications}
                className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && applications.length === 0 && (
            <div className="rounded-xl border bg-white px-6 py-16 text-center">
              <Briefcase className="mx-auto h-12 w-12 text-gray-300" />

              <h2 className="mt-4 text-xl font-semibold text-gray-800">
                No applications yet
              </h2>

              <p className="mt-2 text-gray-500">
                You haven't applied for any jobs yet.
              </p>

              <Link
                to="/jobs"
                className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Explore Jobs
              </Link>
            </div>
          )}

          {/* Application Cards */}
          {!loading && !error && applications.length > 0 && (
            <div className="space-y-6">
              {applications.map((application) => (
                <div
                  key={application._id}
                  className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  {/* Application Information */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {application.job?.title ||
                          "Job no longer available"}
                      </h2>

                      <p className="mt-1 text-gray-500">
                        {application.job?.company ||
                          "Company unavailable"}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-400">
                        {application.job?.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {application.job.location}
                          </span>
                        )}

                        {application.job?.employmentType && (
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {application.job.employmentType}
                          </span>
                        )}

                        <span>
                          Applied on: {formatDate(application.createdAt)}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`h-fit rounded-full px-4 py-2 text-sm font-medium ${getStatusStyle(
                        application.status
                      )}`}
                    >
                      {application.status}
                    </span>
                  </div>

                  <div className="my-5 border-t" />

                  {/* AI Features */}
                  <div className="space-y-6">
                    {/* AI Resume Analysis */}
                    <section>
                      <div className="mb-3 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <h3 className="font-semibold text-gray-800">
                          AI Resume Analysis
                        </h3>
                      </div>

                      <p className="mb-4 text-sm text-gray-500">
                        Analyze your resume, identify strengths and
                        weaknesses, and get improvement suggestions.
                      </p>

                      <ResumeAnalysisButton
                        applicationId={application._id}
                        onAnalysisComplete={(analysis) =>
                          handleAnalysisComplete(
                            application._id,
                            analysis
                          )
                        }
                      />

                      {resumeAnalyses[application._id] && (
                        <ResumeAnalysisResults
                          analysis={resumeAnalyses[application._id]}
                        />
                      )}
                    </section>

                    <div className="border-t" />

                    {/* AI Job Match */}
                    <section>
                      <div className="mb-3 flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-purple-600" />
                        <h3 className="font-semibold text-gray-800">
                          AI Job Match
                        </h3>
                      </div>

                      <p className="mb-4 text-sm text-gray-500">
                        Find out how well your resume matches this
                        particular job.
                      </p>

                      <JobMatchButton
                        applicationId={application._id}
                      />
                    </section>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyApplications;
