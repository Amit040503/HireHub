
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    BriefcaseBusiness,
    MapPin,
    Clock3,
    Plus,
    RefreshCw,
    Eye,
    Pencil,
    Trash2,
    Users,
} from "lucide-react";
import { toast } from "sonner";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import {
    getMyJobs,
    deleteJob,
    type Job,
} from "../../services/job.service";

function ManageJobs() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchJobs = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getMyJobs();
            setJobs(data);
        } catch (err) {
            console.error("Fetch recruiter jobs error:", err);
            setError("Unable to load your jobs. Please try again.");
            toast.error("Failed to load your jobs.");
        } finally {
            setLoading(false);
        }
    }, []);

    const handleDeleteJob = async (job: Job) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${job.title}"? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            await deleteJob(job._id);

            setJobs((prev) =>
                prev.filter((item) => item._id !== job._id)
            );

            toast.success("Job deleted successfully.");
        } catch (error) {
            console.error("Delete job error:", error);
            toast.error("Unable to delete job. Please try again.");
        }
    };

    useEffect(() => {
        void fetchJobs();
    }, [fetchJobs]);

    const formatSalary = (job: Job) => {
        if (job.salaryMin === undefined && job.salaryMax === undefined) {
            return "Salary not disclosed";
        }

        const format = (value: number) =>
            `₹${value.toLocaleString("en-IN")}`;

        if (job.salaryMin !== undefined && job.salaryMax !== undefined) {
            return `${format(job.salaryMin)} - ${format(job.salaryMax)}`;
        }

        if (job.salaryMin !== undefined) {
            return `From ${format(job.salaryMin)}`;
        }

        return `Up to ${format(job.salaryMax!)}`;
    };

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <Navbar />

            <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="mb-2 text-sm font-semibold text-blue-700">
                            Recruiter Workspace
                        </p>

                        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                            Manage Jobs
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            View and manage all jobs posted by you.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={fetchJobs}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>

                        <Link
                            to="/recruiter/post-job"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            <Plus size={18} />
                            Post a Job
                        </Link>
                    </div>
                </div>

                {/* Job Count */}
                <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">
                        Total Jobs Posted
                    </p>

                    <p className="mt-2 text-3xl font-bold text-slate-900">
                        {loading ? "—" : jobs.length}
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
                        <RefreshCw
                            size={28}
                            className="mx-auto animate-spin text-blue-700"
                        />
                        <p className="mt-4 text-sm text-slate-500">
                            Loading your jobs...
                        </p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="rounded-xl border border-red-200 bg-white px-6 py-12 text-center">
                        <p className="font-semibold text-red-600">{error}</p>

                        <button
                            type="button"
                            onClick={fetchJobs}
                            className="mt-5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && jobs.length === 0 && (
                    <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
                        <BriefcaseBusiness
                            size={42}
                            className="mx-auto text-slate-300"
                        />

                        <h2 className="mt-5 text-lg font-bold text-slate-900">
                            No jobs posted yet
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Create your first job listing to start receiving applications.
                        </p>

                        <Link
                            to="/recruiter/post-job"
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                        >
                            <Plus size={18} />
                            Post Your First Job
                        </Link>
                    </div>
                )}

                {/* Jobs List */}
                {!loading && !error && jobs.length > 0 && (
                    <div className="space-y-5">
                        {jobs.map((job) => (
                            <article
                                key={job._id}
                                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                            >
                                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h2 className="text-lg font-bold text-slate-900">
                                                {job.title}
                                            </h2>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${job.status === "open"
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-slate-100 text-slate-600"
                                                    }`}
                                            >
                                                {job.status}
                                            </span>
                                        </div>

                                        <p className="mt-2 text-sm font-medium text-slate-600">
                                            {job.company}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                                            <span className="flex items-center gap-1.5">
                                                <MapPin size={16} />
                                                {job.location}
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <BriefcaseBusiness size={16} />
                                                {job.employmentType}
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <Clock3 size={16} />
                                                {job.experience}
                                            </span>
                                        </div>

                                        <div className="mt-4 flex flex-wrap items-center gap-3">
                                            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                                {formatSalary(job)}
                                            </span>

                                            <span className="text-xs text-slate-400">
                                                Posted{" "}
                                                {new Date(job.createdAt).toLocaleDateString("en-IN")}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                                        <Link
                                            to={`/jobs/${job._id}`}
                                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                        >
                                            <Eye size={16} />
                                            View
                                        </Link>

                                        <Link
                                            to={`/recruiter/jobs/${job._id}/edit`}
                                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                                        >
                                            <Pencil size={16} />
                                            Edit
                                        </Link>
                                        <Link
                                            to={`/recruiter/jobs/${job._id}/applications`}
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                                        >
                                            <Users size={16} />
                                            Applications
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteJob(job)}
                                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default ManageJobs;
