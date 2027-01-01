
import { useCallback, useEffect, useState } from "react";
import { Search, BriefcaseBusiness, RefreshCw } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import JobCard from "../../components/jobs/JobCard";
import JobFilters from "../../components/jobs/JobFilters";

import {
  getAllJobs,
  getJobCategories,
  type Job,
} from "../../services/job.service";

function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );
  const [location, setLocation] = useState(
    searchParams.get("location") || ""
  );

  const [employmentType, setEmploymentType] = useState("All");
  const [experience, setExperience] = useState("");
  const [category, setCategory] = useState("All");
  const [workMode, setWorkMode] = useState("All");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [postedWithin, setPostedWithin] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalJobs, setTotalJobs] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch all available job categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await getJobCategories();
        setCategories(result);
      } catch (error) {
        console.error("Fetch job categories error:", error);
        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  // Fetch jobs
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getAllJobs({
        search: search.trim() || undefined,
        location: location.trim() || undefined,

        employmentType:
          employmentType !== "All"
            ? employmentType
            : undefined,

        experience: experience.trim() || undefined,

        category:
          category !== "All" ? category : undefined,

        workMode:
          workMode !== "All" ? workMode : undefined,

        salaryMin:
          salaryMin.trim() !== ""
            ? Number(salaryMin)
            : undefined,

        salaryMax:
          salaryMax.trim() !== ""
            ? Number(salaryMax)
            : undefined,

        postedWithin:
          postedWithin !== "All"
            ? (postedWithin as "1" | "7" | "30")
            : undefined,

        page,
        limit: 9,
        sort: "newest",
      });

      setJobs(result.jobs);
      setTotalJobs(result.totalJobs);
      setTotalPages(result.totalPages);
    } catch (err) {
      console.error("Fetch jobs error:", err);
      setError("Unable to load jobs. Please try again.");
      setJobs([]);
      setTotalJobs(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [
    search,
    location,
    employmentType,
    experience,
    category,
    workMode,
    salaryMin,
    salaryMax,
    postedWithin,
    page,
  ]);

  // Debounced job fetching
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs();
    }, 350);

    return () => clearTimeout(timer);
  }, [fetchJobs]);

  // Keep search and location in the URL
  useEffect(() => {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("search", search.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    setSearchParams(params, { replace: true });
  }, [search, location, setSearchParams]);

  // Clear all filters
  const handleClearFilters = () => {
    setSearch("");
    setLocation("");
    setEmploymentType("All");
    setExperience("");
    setCategory("All");
    setWorkMode("All");
    setSalaryMin("");
    setSalaryMax("");
    setPostedWithin("All");
    setPage(1);
  };

  // Handle filter changes
  const handleFilterChange = (
    setter: (value: string) => void,
    value: string
  ) => {
    setter(value);
    setPage(1);
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    location.trim() !== "" ||
    employmentType !== "All" ||
    experience.trim() !== "" ||
    category !== "All" ||
    workMode !== "All" ||
    salaryMin !== "" ||
    salaryMax !== "" ||
    postedWithin !== "All";

  return (
    <>
      <Navbar />

      <main className="min-h-screen w-full bg-slate-50 px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <section>
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <BriefcaseBusiness size={15} />
            Explore opportunities
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            Find your next opportunity
          </h1>

          <p className="mt-3 text-slate-500">
            Discover jobs that match your skills and career goals.
          </p>
        </section>

        {/* Search */}
        <section className="mt-8 flex w-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row">
          <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
            <Search size={20} className="shrink-0 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                handleFilterChange(setSearch, e.target.value)
              }
              placeholder="Search job title, company or keyword..."
              className="w-full bg-transparent py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setPage(1);
              fetchJobs();
            }}
            className="rounded-xl bg-blue-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Search Jobs
          </button>
        </section>

        {/* Jobs Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside>
            <JobFilters
              employmentType={employmentType}
              setEmploymentType={(value) =>
                handleFilterChange(setEmploymentType, value)
              }
              location={location}
              setLocation={(value) =>
                handleFilterChange(setLocation, value)
              }
              experience={experience}
              setExperience={(value) =>
                handleFilterChange(setExperience, value)
              }
              category={category}
              setCategory={(value) =>
                handleFilterChange(setCategory, value)
              }
              categories={categories}
              workMode={workMode}
              setWorkMode={(value) =>
                handleFilterChange(setWorkMode, value)
              }
              salaryMin={salaryMin}
              setSalaryMin={(value) =>
                handleFilterChange(setSalaryMin, value)
              }
              salaryMax={salaryMax}
              setSalaryMax={(value) =>
                handleFilterChange(setSalaryMax, value)
              }
              postedWithin={postedWithin}
              setPostedWithin={(value) =>
                handleFilterChange(setPostedWithin, value)
              }
              onClear={handleClearFilters}
            />
          </aside>

          <section className="min-w-0">
            {/* Results Header */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Available Jobs
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {loading
                    ? "Finding opportunities..."
                    : `${totalJobs} jobs found`}
                </p>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-sm font-semibold text-blue-700 hover:text-blue-900"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Loading */}
            {loading && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
                  />
                ))}
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="rounded-2xl border border-red-200 bg-white px-6 py-14 text-center">
                <h3 className="text-lg font-bold text-slate-900">
                  Something went wrong
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchJobs}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <RefreshCw size={15} />
                  Try Again
                </button>
              </div>
            )}

            {/* Job Cards */}
            {!loading && !error && jobs.length > 0 && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {jobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && jobs.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                  <Search size={24} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  No jobs found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {!loading && !error && totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm font-medium text-slate-600">
                  Page {page} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Jobs;
