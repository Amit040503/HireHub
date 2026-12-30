
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Users,
  RefreshCw,
  BriefcaseBusiness,
} from "lucide-react";
import { toast } from "sonner";


import {
  getJobApplications,
  updateApplicationStatus,
  downloadApplicationResume,
  type Application,
  type ApplicationStatus,
} from "../services/application.service";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
const statuses: ApplicationStatus[] = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Rejected",
  "Accepted",
];
const RecruiterApplications = () => {
  const { jobId } = useParams<{ jobId: string }>();

  const [applications, setApplications] = useState<Application[]>([]);
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    if (!jobId) {
      setError("Invalid job ID.");
      setLoading(false);
      return;
    }

    try {
      setError("");

      const response = await getJobApplications(jobId);

      setApplications(response.applications);
      setJobTitle(response.job.title);
      setCompany(response.job.company);
    } catch (error) {
      console.error("Fetch applications error:", error);
      setError("Unable to load applications. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    void fetchApplications();
  }, [fetchApplications]);

  const handleStatusChange = async (
    applicationId: string,
    newStatus: ApplicationStatus
  ) => {
    try {
      setUpdatingId(applicationId);

      const updatedApplication = await updateApplicationStatus(
        applicationId,
        newStatus
      );

      setApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? { ...application, status: updatedApplication.status }
            : application
        )
      );

      toast.success("Application status updated.");
    } catch (error) {
      console.error("Update status error:", error);
      toast.error("Unable to update application status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDownloadResume = async (applicationId: string) => {
    try {
      setDownloadingId(applicationId);

      await downloadApplicationResume(applicationId);

      toast.success("Resume download started.");
    } catch (error) {
      console.error("Resume download error:", error);
      toast.error("Unable to download resume.");
    } finally {
      setDownloadingId(null);
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "Shortlisted":
      case "Accepted":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Under Review":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">

          <Link
            to="/recruiter/jobs"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Manage Jobs
          </Link>

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold text-blue-700">
                Recruiter Dashboard / Applications
              </p>

              <h1 className="text-3xl font-bold text-gray-900">
                Applications
              </h1>

              <p className="mt-2 text-gray-600">
                Review candidates who applied for your job.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setLoading(true);
                void fetchApplications();
              }}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <p className="text-gray-600">
                Loading applications...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  void fetchApplications();
                }}
                className="mt-4 font-semibold text-blue-700 hover:underline"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <BriefcaseBusiness size={24} />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      {jobTitle}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {company}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4">
                  <Users size={19} className="text-blue-700" />
                  <span className="font-semibold text-gray-900">
                    {applications.length} Applicants
                  </span>
                </div>
              </div>

              {applications.length === 0 ? (
                <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
                  <Users
                    size={42}
                    className="mx-auto mb-4 text-gray-300"
                  />

                  <h2 className="text-lg font-bold text-gray-900">
                    No applications yet
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Applications for this job will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {applications.map((application) => (
                    <div
                      key={application._id}
                      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {application.applicant?.fullName ||
                              "Unknown Candidate"}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {application.applicant?.email ||
                              "Email unavailable"}
                          </p>

                          <p className="mt-2 text-xs text-gray-400">
                            Applied on {formatDate(application.createdAt)}
                          </p>
                        </div>

                        <span
                          className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusClass(application.status)}`}
                        >
                          {application.status}
                        </span>
                      </div>

                      {application.coverLetter && (
                        <div className="mt-5 rounded-xl bg-gray-50 p-4">
                          <h4 className="mb-2 text-sm font-semibold text-gray-800">
                            Cover Letter
                          </h4>

                          <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                            {application.coverLetter}
                          </p>
                        </div>
                      )}

                      <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="w-full sm:max-w-xs">
                          <label
                            htmlFor={`status-${application._id}`}
                            className="mb-2 block text-xs font-semibold text-gray-600"
                          >
                            Update Application Status
                          </label>

                          <select
                            id={`status-${application._id}`}
                            value={application.status}
                            disabled={updatingId === application._id}
                            onChange={(event) =>
                              void handleStatusChange(
                                application._id,
                                event.target.value as ApplicationStatus
                              )
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:opacity-50"
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>

                          {updatingId === application._id && (
                            <p className="mt-1 text-xs text-blue-600">
                              Updating status...
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          disabled={
                            !application.resume ||
                            downloadingId === application._id
                          }
                          onClick={() =>
                            void handleDownloadResume(application._id)
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Download size={17} />

                          {downloadingId === application._id
                            ? "Downloading..."
                            : application.resume
                              ? "Download Resume"
                              : "No Resume"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default RecruiterApplications;
