
import {
  BriefcaseBusiness,
  MapPin,
  SlidersHorizontal,
  RotateCcw,
  Layers,
  Monitor,
  IndianRupee,
  CalendarDays,
  GraduationCap,
} from "lucide-react";

interface JobFiltersProps {
  employmentType: string;
  setEmploymentType: (value: string) => void;

  location: string;
  setLocation: (value: string) => void;

  experience: string;
  setExperience: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;
  categories: string[];

  workMode: string;
  setWorkMode: (value: string) => void;

  salaryMin: string;
  setSalaryMin: (value: string) => void;

  salaryMax: string;
  setSalaryMax: (value: string) => void;

  postedWithin: string;
  setPostedWithin: (value: string) => void;

  onClear: () => void;
}

function JobFilters({
  employmentType,
  setEmploymentType,
  location,
  setLocation,
  experience,
  setExperience,
  category,
  setCategory,
  workMode,
  setWorkMode,
  salaryMin,
  setSalaryMin,
  salaryMax,
  setSalaryMax,
  postedWithin,
  setPostedWithin,
  onClear,
}: JobFiltersProps) {
  const hasActiveFilters =
    employmentType !== "All" ||
    location !== "" ||
    experience !== "" ||
    category !== "All" ||
    workMode !== "All" ||
    salaryMin !== "" ||
    salaryMax !== "" ||
    postedWithin !== "All";

  const selectClass =
    "mt-3 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const inputClass =
    "mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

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

      {/* Category */}
      <div className="mt-6">
        <label
          htmlFor="job-category"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <Layers size={16} className="text-slate-400" />
          Job Category
        </label>

        <select
          id="job-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectClass}
        >
          <option value="All">All Categories</option>
          <option value="Frontend Development">Frontend Development</option>
          <option value="Backend Development">Backend Development</option>
          <option value="Full Stack Development">Full Stack Development</option>
          <option value="Java Development">Java Development</option>
          <option value="Python Development">Python Development</option>
          <option value="Data Analytics">Data Analytics</option>
          <option value="Data Science and AI/ML">Data Science and AI/ML</option>
          <option value="Software Testing and QA">Software Testing and QA</option>
          <option value="DevOps and Cloud">DevOps and Cloud</option>
          <option value="Mobile Development">Mobile Development</option>
          <option value="Graphic Design">Graphic Design</option>
          <option value="UI/UX Design">UI/UX Design</option>
          <option value="Video Editing">Video Editing</option>
          <option value="Digital Marketing">Digital Marketing</option>
          <option value="Sales and Business Development">Sales and Business Development</option>
          <option value="Human Resources">Human Resources</option>
        </select>
      </div>

      {/* Employment Type */}
      <div className="mt-7">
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
        </select>
      </div>

      {/* Work Mode */}
      <div className="mt-7">
        <label
          htmlFor="work-mode"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <Monitor size={16} className="text-slate-400" />
          Work Mode
        </label>

        <select
          id="work-mode"
          value={workMode}
          onChange={(e) => setWorkMode(e.target.value)}
          className={selectClass}
        >
          <option value="All">All Work Modes</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="On-site">On-site</option>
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
          placeholder="Enter city or location"
          className={inputClass}
        />
      </div>

      {/* Experience */}
      <div className="mt-7">
        <label
          htmlFor="job-experience"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <GraduationCap size={16} className="text-slate-400" />
          Experience
        </label>

        <select
          id="job-experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className={selectClass}
        >
          <option value="">All Experience Levels</option>
          <option value="Fresher">Fresher</option>
          <option value="0-1">0-1 years</option>
          <option value="1-2">1-2 years</option>
          <option value="2-3">2-3 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5+">5+ years</option>
        </select>
      </div>

      {/* Salary Range */}
      <div className="mt-7">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <IndianRupee size={16} className="text-slate-400" />
          Minimum Salary (₹)
        </label>

        <input
          type="number"
          min="0"
          value={salaryMin}
          onChange={(e) => setSalaryMin(e.target.value)}
          placeholder="e.g. 15000"
          className={inputClass}
        />

        <label
          htmlFor="salary-max"
          className="mt-4 block text-sm font-semibold text-slate-700"
        >
          Maximum Salary (₹)
        </label>

        <input
          id="salary-max"
          type="number"
          min="0"
          value={salaryMax}
          onChange={(e) => setSalaryMax(e.target.value)}
          placeholder="e.g. 50000"
          className={inputClass}
        />
      </div>

      {/* Date Posted */}
      <div className="mt-7">
        <label
          htmlFor="posted-within"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <CalendarDays size={16} className="text-slate-400" />
          Date Posted
        </label>

        <select
          id="posted-within"
          value={postedWithin}
          onChange={(e) => setPostedWithin(e.target.value)}
          className={selectClass}
        >
          <option value="All">Any Time</option>
          <option value="1">Last 24 Hours</option>
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
        </select>
      </div>

      {/* Clear Filters */}
      <button
        type="button"
        onClick={onClear}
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
