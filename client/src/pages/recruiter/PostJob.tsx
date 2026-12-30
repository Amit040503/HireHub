
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Plus,
  Trash2,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import {
  createJob,
  type CreateJobPayload,
} from "../../services/job.service";

type ListField =
  | "skills"
  | "qualifications"
  | "responsibilities"
  | "requirements"
  | "benefits";

interface FormData {
  title: string;
  company: string;
  description: string;
  location: string;
  employmentType: CreateJobPayload["employmentType"];
  workMode: CreateJobPayload["workMode"];
  category: string;
  salaryMin: string;
  salaryMax: string;
  experience: string;
  skills: string[];
  qualifications: string[];
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  vacancies: string;
  applicationDeadline: string;
}

const initialForm: FormData = {
  title: "",
  company: "",
  description: "",
  location: "",
  employmentType: "Full-time",
  workMode: "On-site",
  category: "",
  salaryMin: "",
  salaryMax: "",
  experience: "",
  skills: [""],
  qualifications: [""],
  responsibilities: [""],
  requirements: [""],
  benefits: [""],
  vacancies: "1",
  applicationDeadline: "",
};

function PostJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormData>(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    field: keyof FormData,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleListChange = (
    field: ListField,
    index: number,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) =>
        i === index ? value : item
      ),
    }));
  };

  const addListItem = (field: ListField) => {
    setForm((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }));
  };

  const removeListItem = (
    field: ListField,
    index: number
  ) => {
    setForm((prev) => {
      const updated = prev[field].filter(
        (_, i) => i !== index
      );

      return {
        ...prev,
        [field]: updated.length > 0 ? updated : [""],
      };
    });
  };

  const cleanList = (items: string[]) =>
    items.map((item) => item.trim()).filter(Boolean);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      form.salaryMin.trim() &&
      form.salaryMax.trim() &&
      Number(form.salaryMax) < Number(form.salaryMin)
    ) {
      toast.error(
        "Maximum salary must be greater than or equal to minimum salary."
      );
      return;
    }

    if (
      form.salaryMin.trim() &&
      (!Number.isFinite(Number(form.salaryMin)) ||
        Number(form.salaryMin) < 0)
    ) {
      toast.error("Enter a valid minimum salary.");
      return;
    }

    if (
      form.salaryMax.trim() &&
      (!Number.isFinite(Number(form.salaryMax)) ||
        Number(form.salaryMax) < 0)
    ) {
      toast.error("Enter a valid maximum salary.");
      return;
    }

    const vacancies = Number(form.vacancies);

    if (
      !Number.isInteger(vacancies) ||
      vacancies < 1
    ) {
      toast.error("Enter at least one vacancy.");
      return;
    }

    const payload: CreateJobPayload = {
      title: form.title.trim(),
      company: form.company.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      employmentType: form.employmentType,
      workMode: form.workMode,
      category: form.category.trim(),
      experience: form.experience.trim(),
      skills: cleanList(form.skills),
      qualifications: cleanList(form.qualifications),
      responsibilities: cleanList(form.responsibilities),
      requirements: cleanList(form.requirements),
      benefits: cleanList(form.benefits),
      vacancies,
      ...(form.salaryMin.trim()
        ? { salaryMin: Number(form.salaryMin) }
        : {}),
      ...(form.salaryMax.trim()
        ? { salaryMax: Number(form.salaryMax) }
        : {}),
      ...(form.applicationDeadline
        ? { applicationDeadline: form.applicationDeadline }
        : {}),
    };

    try {
      setSubmitting(true);

      await createJob(payload);

      toast.success("Job posted successfully!");

      navigate("/recruiter/jobs", { replace: true });
    } catch (error: any) {
      console.error("Create job error:", error);

      const message =
        error.response?.data?.message ||
        "Unable to post job. Please try again.";

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const renderListField = (
    title: string,
    field: ListField,
    placeholder: string
  ) => (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className={labelClass}>{title}</label>

        <button
          type="button"
          onClick={() => addListItem(field)}
          className="flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      <div className="space-y-3">
        {form[field].map((item, index) => (
          <div key={`${field}-${index}`} className="flex gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) =>
                handleListChange(field, index, e.target.value)
              }
              placeholder={placeholder}
              className={inputClass}
            />

            <button
              type="button"
              onClick={() => removeListItem(field, index)}
              aria-label={`Remove ${title} item ${index + 1}`}
              className="shrink-0 rounded-lg border border-red-200 px-3 text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8">
        <Link
          to="/recruiter/jobs"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={17} />
          Back to Manage Jobs
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <BriefcaseBusiness size={24} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Post a New Job
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Provide the job details to publish your listing on HireHub.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          {/* Basic Details */}
          <section>
            <h2 className="mb-5 border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">
              Basic Information
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Job Title *</label>
                <input
                  required
                  minLength={3}
                  maxLength={100}
                  value={form.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="e.g. React Developer"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Company Name *</label>
                <input
                  required
                  minLength={2}
                  maxLength={100}
                  value={form.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  placeholder="Company name"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Job Description *</label>
                <textarea
                  required
                  minLength={20}
                  rows={6}
                  value={form.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Describe the role, team and opportunity..."
                  className={`${inputClass} resize-y`}
                />
                <p className="mt-1 text-xs text-slate-400">
                  Minimum 20 characters.
                </p>
              </div>

              <div>
                <label className={labelClass}>Job Category *</label>
                <input
                  required
                  minLength={2}
                  maxLength={60}
                  value={form.category}
                  onChange={(e) => handleChange("category", e.target.value)}
                  placeholder="e.g. Software Development"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Location *</label>
                <input
                  required
                  minLength={2}
                  value={form.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                  placeholder="e.g. Noida, India"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Employment Details */}
          <section>
            <h2 className="mb-5 border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">
              Employment Details
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Employment Type *</label>
                <select
                  value={form.employmentType}
                  onChange={(e) =>
                    handleChange("employmentType", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Work Mode *</label>
                <select
                  value={form.workMode}
                  onChange={(e) =>
                    handleChange("workMode", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="On-site">On-site</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Experience *</label>
                <input
                  required
                  value={form.experience}
                  onChange={(e) => handleChange("experience", e.target.value)}
                  placeholder="e.g. 0-2 years / Fresher"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Number of Vacancies *</label>
                <input
                  required
                  type="number"
                  min="1"
                  step="1"
                  value={form.vacancies}
                  onChange={(e) => handleChange("vacancies", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Salary */}
          <section>
            <h2 className="mb-5 border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">
              Salary Range
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Minimum Salary (₹ / year)</label>
                <input
                  type="number"
                  min="0"
                  value={form.salaryMin}
                  onChange={(e) => handleChange("salaryMin", e.target.value)}
                  placeholder="e.g. 300000"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Maximum Salary (₹ / year)</label>
                <input
                  type="number"
                  min="0"
                  value={form.salaryMax}
                  onChange={(e) => handleChange("salaryMax", e.target.value)}
                  placeholder="e.g. 600000"
                  className={inputClass}
                />
              </div>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Leave both fields empty if the salary is not disclosed.
            </p>
          </section>

          {/* Dynamic Lists */}
          <section className="space-y-6">
            <h2 className="border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">
              Skills and Job Requirements
            </h2>

            {renderListField("Required Skills", "skills", "e.g. React.js")}

            {renderListField(
              "Qualifications",
              "qualifications",
              "e.g. Bachelor's degree or equivalent"
            )}

            {renderListField(
              "Responsibilities",
              "responsibilities",
              "e.g. Build responsive web applications"
            )}

            {renderListField(
              "Requirements",
              "requirements",
              "e.g. Knowledge of REST APIs"
            )}

            {renderListField(
              "Benefits",
              "benefits",
              "e.g. Flexible working hours"
            )}
          </section>

          {/* Deadline */}
          <section>
            <h2 className="mb-5 border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">
              Application Deadline
            </h2>

            <div className="max-w-md">
              <label className={labelClass}>
                Last Date to Apply
              </label>

              <input
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={form.applicationDeadline}
                onChange={(e) =>
                  handleChange("applicationDeadline", e.target.value)
                }
                className={inputClass}
              />
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <Link
              to="/recruiter/jobs"
              className="rounded-lg border border-slate-200 px-6 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Publish Job
                </>
              )}
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default PostJob;
