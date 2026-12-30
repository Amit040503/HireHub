
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  MapPin,
  ArrowLeft,
  BriefcaseBusiness,
  Wallet,
  Building2,
  Clock,
  CalendarDays,
  GraduationCap,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import ApplyJobModal from "../../components/jobs/ApplyJobModal";
import { getJobById, type Job } from "../../services/job.service";
import { getMyApplications } from "../../services/application.service";

function formatSalary(job: Job) {
  if (job.salaryMin == null && job.salaryMax == null) {
    return "Not disclosed";
  }

  const format = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  if (job.salaryMin != null && job.salaryMax != null) {
    return `${format(job.salaryMin)} - ${format(job.salaryMax)}`;
  }

  if (job.salaryMin != null) {
    return `From ${format(job.salaryMin)}`;
  }

  return `Up to ${format(job.salaryMax!)}`;
}

function JobDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showApplyModal, setShowApplyModal] = useState(false);

  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(false);

  // Fetch job details
  useEffect(() => {
    let isMounted = true;

    const fetchJob = async () => {
      if (!id) {
        setError("Invalid job ID.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        setJob(null);

        const result = await getJobById(id);

        if (isMounted) {
          setJob(result);
        }
      } catch (err) {
        console.error("Fetch job details error:", err);

        if (isMounted) {
          setError("Unable to find this job. It may have been removed.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchJob();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Check whether the current job seeker has already applied
  useEffect(() => {
    let isMounted = true;

    const checkApplication = async () => {
      setAlreadyApplied(false);

      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      const userData =
        localStorage.getItem("user") ||
        sessionStorage.getItem("user");

      if (!token || !userData || !id) return;

      try {
        const user = JSON.parse(userData);

        if (user.role !== "job-seeker") return;

        setCheckingApplication(true);

        const applications = await getMyApplications();

        if (isMounted) {
          setAlreadyApplied(
            applications.some(
              (application) => application.job?._id === id
            )
          );
        }
      } catch (err) {
        console.error("Application check failed:", err);
      } finally {
        if (isMounted) {
          setCheckingApplication(false);
        }
      }
    };

    checkApplication();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Handle Apply Now
  const handleApplyClick = () => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    const userData =
      localStorage.getItem("user") ||
      sessionStorage.getItem("user");

    if (!token || !userData) {
      toast.error("Please log in to apply for this job.");
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(userData);

      if (user.role !== "job-seeker") {
        toast.error("Only job seekers can apply for jobs.");
        return;
      }

      if (alreadyApplied) {
        toast.info("You have already applied for this job.");
        return;
      }

      if (job?.status !== "open") {
        toast.error("This job is no longer accepting applications.");
        return;
      }

      setShowApplyModal(true);
    } catch {
      toast.error("Invalid login session. Please log in again.");
      navigate("/login");
    }
  };

  // Loading state
  if (loading) {
    return (
      <>
        <Navbar />

        <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl animate-pulse">
            <div className="h-5 w-32 rounded bg-slate-200" />

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8">
              <div className="h-8 w-2/3 rounded bg-slate-200" />
              <div className="mt-4 h-5 w-1/3 rounded bg-slate-200" />
              <div className="mt-8 h-5 w-1/2 rounded bg-slate-200" />
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
              <div className="h-96 rounded-2xl bg-white" />
              <div className="h-96 rounded-2xl bg-white" />
            </div>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // Error state
  if (error || !job) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[70vh] w-full flex-col items-center justify-center px-5 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Job not found
          </h1>

          <p className="mt-3 max-w-md text-slate-500">
            {error || "The job you're looking for may have been removed."}
          </p>

          <Link
            to="/jobs"
            className="mt-6 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Browse Jobs
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen w-full bg-slate-50 px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to jobs
          </Link>

          {/* Job Header */}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-bold text-blue-700">
                  {job.company.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    {job.title}
                  </h1>

                  <p className="mt-2 font-medium text-slate-500">
                    {job.company}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={16} />
                      {job.location}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <BriefcaseBusiness size={16} />
                      {job.employmentType}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Wallet size={16} />
                      {formatSalary(job)}
                    </span>
                  </div>
                </div>
              </div>

              <span
                className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
                  job.status === "open"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {job.status === "open" ? "Actively hiring" : "Closed"}
              </span>
            </div>
          </section>

          {/* Main Content */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
            <div className="space-y-8">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Job Description
                </h2>

                <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600">
                  {job.description}
                </p>
              </section>

              {job.skills.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="text-xl font-bold text-slate-900">
                    Required Skills
                  </h2>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Job Overview */}
            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-slate-900">
                Job Overview
              </h2>

              <div className="mt-6 space-y-6">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-1 text-blue-600" size={20} />
                  <div>
                    <p className="text-xs text-slate-400">Company</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {job.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 text-blue-600" size={20} />
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {job.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BriefcaseBusiness className="mt-1 text-blue-600" size={20} />
                  <div>
                    <p className="text-xs text-slate-400">Employment Type</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {job.employmentType}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Wallet className="mt-1 text-blue-600" size={20} />
                  <div>
                    <p className="text-xs text-slate-400">Salary</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {formatSalary(job)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-1 text-blue-600" size={20} />
                  <div>
                    <p className="text-xs text-slate-400">Experience</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {job.experience}
                    </p>
                  </div>
                </div>

                {job.applicationDeadline && (
                  <div className="flex items-start gap-3">
                    <CalendarDays className="mt-1 text-blue-600" size={20} />
                    <div>
                      <p className="text-xs text-slate-400">
                        Application Deadline
                      </p>
                      <p className="mt-1 font-semibold text-slate-800">
                        {new Date(job.applicationDeadline).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 text-blue-600" size={20} />
                  <div>
                    <p className="text-xs text-slate-400">Posted On</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {new Date(job.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyClick}
                disabled={
                  job.status !== "open" ||
                  alreadyApplied ||
                  checkingApplication
                }
                className={`mt-8 w-full rounded-xl px-6 py-3.5 font-semibold text-white transition disabled:cursor-not-allowed ${
                  alreadyApplied
                    ? "bg-emerald-600"
                    : "bg-blue-700 hover:bg-blue-800 disabled:opacity-50"
                }`}
              >
                {job.status !== "open"
                  ? "Applications Closed"
                  : checkingApplication
                    ? "Checking Application..."
                    : alreadyApplied
                      ? "Already Applied"
                      : "Apply Now"}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                {alreadyApplied
                  ? "You have already submitted an application."
                  : "Upload your resume and submit your application."}
              </p>
            </aside>
          </div>
        </div>
      </main>

      <Footer />

      {showApplyModal && (
        <ApplyJobModal
          jobId={job._id}
          onClose={() => setShowApplyModal(false)}
          onSuccess={() => navigate("/my-applications")}
        />
      )}
    </>
  );
}

export default JobDetails;
