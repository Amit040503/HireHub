
import {
  BriefcaseBusiness,
  MapPin,
  SlidersHorizontal,
  RotateCcw,
  Clock,
} from "lucide-react";

interface JobFiltersProps {
  employmentType: string;
  setEmploymentType: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  experience: string;
  setExperience: (value: string) => void;
}

function JobFilters({
  employmentType,
  setEmploymentType,
  location,
  setLocation,
  experience,
  setExperience,
}: JobFiltersProps) {
  const hasActiveFilters =
    employmentType !== "All" ||
    location !== "" ||
    experience !== "";

  const clearFilters = () => {
    setEmploymentType("All");
    setLocation("");
    setExperience("");
  };

  const selectClass =
    "mt-3 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <aside className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={19} className="text-blue-700" />
          <h3 className="text-lg font-bold text-slate-900">
            Filters
          </h3>
        </div>

        {hasActiveFilters && (
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
            Active
          </span>
        )}
      </div>

      {/* Employment Type */}
      <div className="mt-6">
        <label
          htmlFor="employment-type"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <BriefcaseBusiness size={16} className="text-slate-400" />
          Employment Type
        </label>

        <select
          id="employment-type"
          value={employmentType}
          onChange={(e) => setEmploymentType(e.target.value)}
          className={selectClass}
        >
          <option value="All">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      {/* Location */}
      <div className="mt-7">
        <label
          htmlFor="job-location"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <MapPin size={16} className="text-slate-400" />
          Location
        </label>

        <input
          id="job-location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter city or remote"
          className={selectClass}
        />
      </div>

      {/* Experience */}
      <div className="mt-7">
        <label
          htmlFor="job-experience"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <Clock size={16} className="text-slate-400" />
          Experience
        </label>

        <input
          id="job-experience"
          type="text"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="e.g. Fresher, 1-2 years"
          className={selectClass}
        />
      </div>

      {/* Clear Filters */}
      <button
        type="button"
        onClick={clearFilters}
        disabled={!hasActiveFilters}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <RotateCcw size={15} />
        Clear Filters
      </button>
    </aside>
  );
}

export default JobFilters;
