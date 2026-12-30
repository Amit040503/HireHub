
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, BriefcaseBusiness, RefreshCw } from "lucide-react";

import Hero from "../components/common/Hero";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import { getAllJobs, type Job } from "../services/job.service";

function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFeaturedJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getAllJobs({
        page: 1,
        limit: 8,
        sort: "newest",
      });

      setJobs(result.jobs);
    } catch (err) {
      console.error("Featured jobs fetch error:", err);
      setError("Unable to load jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeaturedJobs();
  }, [fetchFeaturedJobs]);

  return (
    <>
      <Navbar />
      <Hero />

      <section className="w-full px-5 py-16 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-blue-950">
              Featured opportunities
            </h2>

            <p className="mt-2 text-slate-500">
              Explore the latest opportunities from growing companies.
            </p>
          </div>

          <Link
            to="/jobs"
            className="w-fit text-sm font-semibold text-blue-700 transition hover:text-blue-900"
          >
            View all jobs →
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="h-12 w-12 rounded-lg bg-slate-200" />
                <div className="mt-5 h-5 w-3/4 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
                <div className="mt-6 flex gap-2">
                  <div className="h-6 w-20 rounded bg-slate-200" />
                  <div className="h-6 w-24 rounded bg-slate-200" />
                </div>
                <div className="mt-6 h-10 rounded-lg bg-slate-200" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-10 rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center">
            <p className="font-medium text-red-700">{error}</p>

            <button
              type="button"
              onClick={fetchFeaturedJobs}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && jobs.length === 0 && (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
            <BriefcaseBusiness
              size={40}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              No featured jobs available
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              New opportunities will appear here when recruiters post jobs.
            </p>

            <Link
              to="/jobs"
              className="mt-5 inline-block rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Browse Jobs
            </Link>
          </div>
        )}

        {/* Featured Jobs */}
        {!loading && !error && jobs.length > 0 && (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-lg font-bold text-blue-700">
                    {job.company?.charAt(0).toUpperCase() || "C"}
                  </div>

                  <h3 className="line-clamp-2 text-lg font-semibold text-blue-950">
                    {job.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {job.company}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="flex items-center gap-1 rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-600">
                      <MapPin size={13} />
                      {job.location}
                    </span>

                    <span className="rounded-md bg-blue-50 px-3 py-1 text-xs text-blue-700">
                      {job.employmentType}
                    </span>
                  </div>

                  <Link
                    to={`/jobs/${job._id}`}
                    className="mt-6 block w-full rounded-lg border border-blue-700 py-2.5 text-center text-sm font-semibold text-blue-700 transition hover:bg-blue-700 hover:text-white"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/jobs"
                className="inline-block rounded-lg bg-blue-700 px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Explore All Jobs
              </Link>
            </div>
          </>
        )}
      </section>

      <Footer />
    </>
  );
}

export default Home;
