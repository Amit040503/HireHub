
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  Users,
  CheckCircle2,
  Clock3,
  Plus,
  ArrowRight,
  FileText,
  Building2,
  RefreshCw,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import {
  getMyJobs,
  type Job,
} from "../../services/job.service";

import {
  getJobApplications,
} from "../../services/application.service";

interface DashboardStats {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  pendingReviews: number;
}

const initialStats: DashboardStats = {
  totalJobs: 0,
  activeJobs: 0,
  totalApplications: 0,
  pendingReviews: 0,
};

function RecruiterDashboard() {
  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [recruiterName, setRecruiterName] = useState("Recruiter");

  // Get recruiter name from stored user
  useEffect(() => {
    try {
      const storedUser =
        localStorage.getItem("user") ||
        sessionStorage.getItem("user");

      if (storedUser) {
        const user = JSON.parse(storedUser);
        setRecruiterName(user.fullName || "Recruiter");
      }
    } catch {
      setRecruiterName("Recruiter");
    }
  }, []);

  // Fetch dashboard statistics
  useEffect(() => {
    let isMounted = true;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        // Get all jobs posted by this recruiter
        const jobs: Job[] = await getMyJobs();

        const totalJobs = jobs.length;

        const activeJobs = jobs.filter(
          (job) => job.status === "open"
        ).length;

        // Fetch applications for every recruiter job
        const applicationResponses = await Promise.all(
          jobs.map((job) => getJobApplications(job._id))
        );

        const allApplications = applicationResponses.flatMap(
          (response) => response.applications
        );

        const totalApplications = allApplications.length;

        const pendingReviews = allApplications.filter(
          (application) =>
            application.status === "Applied" ||
            application.status === "Under Review"
        ).length;

        if (isMounted) {
          setStats({
            totalJobs,
            activeJobs,
            totalApplications,
            pendingReviews,
          });
        }
      } catch (err) {
        console.error("Recruiter dashboard error:", err);

        if (isMounted) {
          setError(
            "Unable to load dashboard statistics. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      isMounted = false;
    };
  }, []);

  const statCards = [
    {
      title: "Total Jobs",
      value: stats.totalJobs,
      description: "All jobs posted by you",
      icon: BriefcaseBusiness,
      iconStyle: "bg-blue-50 text-blue-700",
    },
    {
      title: "Active Jobs",
      value: stats.activeJobs,
      description: "Currently accepting applications",
      icon: CheckCircle2,
      iconStyle: "bg-green-50 text-green-700",
    },
    {
      title: "Total Applications",
      value: stats.totalApplications,
      description: "Applications received",
      icon: Users,
      iconStyle: "bg-purple-50 text-purple-700",
    },
    {
      title: "Pending Reviews",
      value: stats.pendingReviews,
      description: "Applications to review",
      icon: Clock3,
      iconStyle: "bg-orange-50 text-orange-700",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 lg:px-10">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-700">
              Recruiter Workspace
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back, {recruiterName}
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage your job postings and track applications
              from one place.
            </p>
          </div>

          <Link
            to="/recruiter/post-job"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            <Plus size={18} />
            Post a Job
          </Link>
        </div>

        {/* Statistics */}
        <section className="mb-10">
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Dashboard Overview
          </h2>

          {error && (
            <div className="mb-5 flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
              <p>{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 font-semibold"
              >
                <RefreshCw size={15} />
                Retry
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <p className="mt-3 text-3xl font-bold text-slate-900">
                        {loading ? "..." : stat.value}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.iconStyle}`}>
                      <Icon size={22} />
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-500">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-10">
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {/* Post Job */}
            <Link
              to="/recruiter/post-job"
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Plus size={22} />
              </div>

              <h3 className="font-bold text-slate-900">
                Post a New Job
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Create a job listing and reach potential candidates.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-700">
                Create Job
                <ArrowRight size={16} />
              </div>
            </Link>

            {/* Manage Jobs */}
            <Link
              to="/recruiter/jobs"
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                <BriefcaseBusiness size={22} />
              </div>

              <h3 className="font-bold text-slate-900">
                Manage Your Jobs
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                View your job listings and manage their status.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-purple-700">
                View Jobs
                <ArrowRight size={16} />
              </div>
            </Link>

            {/* Review Applications */}
            <Link
              to="/recruiter/jobs"
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <FileText size={22} />
              </div>

              <h3 className="font-bold text-slate-900">
                Review Applications
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Open your job listings to review candidate applications.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-700">
                View Applicants
                <ArrowRight size={16} />
              </div>
            </Link>

          </div>
        </section>

        {/* Getting Started */}
        <section className="rounded-xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
              <Building2 size={25} />
            </div>

            <div className="flex-1">
              <h2 className="font-bold text-slate-900">
                Build your hiring pipeline
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Create job listings, receive applications, and
                review candidates directly from your recruiter workspace.
              </p>
            </div>

            <Link
              to="/recruiter/jobs"
              className="flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Manage Jobs
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default RecruiterDashboard;
