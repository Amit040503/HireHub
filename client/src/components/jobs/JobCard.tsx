
import { Link } from "react-router-dom";
import {
  MapPin,
  BriefcaseBusiness,
  ArrowUpRight,
  Building2,
  Wallet,
} from "lucide-react";

import type { Job } from "../../services/job.service";

interface JobCardProps {
  job: Job;
}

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

export default function JobCard({ job }: JobCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 text-xl font-bold text-blue-700">
          {job.company.charAt(0).toUpperCase()}
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          {job.employmentType}
        </span>
      </div>

      <div className="mt-6">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-blue-950 transition group-hover:text-blue-700">
          {job.title}
        </h3>

        <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
          <Building2 size={15} className="shrink-0" />
          <span className="truncate">{job.company}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
          <MapPin size={14} className="text-blue-600" />
          {job.location}
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
          <BriefcaseBusiness size={14} className="text-blue-600" />
          {job.experience}
        </span>
      </div>

      {job.skills.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {job.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
            >
              {skill}
            </span>
          ))}

          {job.skills.length > 3 && (
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-500">
              +{job.skills.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div className="min-w-0">
            <p className="mb-1 flex items-center gap-1 text-xs text-slate-400">
              <Wallet size={13} />
              Salary
            </p>

            <p className="truncate text-sm font-bold text-slate-900">
              {formatSalary(job)}
            </p>
          </div>

          <Link
            to={`/jobs/${job._id}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            View Details
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
