
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import {
  getJobById,
  updateJob,
  type Job,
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
  vacancies: string;
  applicationDeadline: string;
  skills: string;
  qualifications: string;
  responsibilities: string;
  requirements: string;
  benefits: string;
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
  vacancies: "1",
  applicationDeadline: "",
  skills: "",
  qualifications: "",
  responsibilities: "",
  requirements: "",
  benefits: "",
};

const EditJob = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      if (!id) {
        setLoadError("Invalid job ID.");
        setLoading(false);
        return;
      }

      try {
        const job: Job = await getJobById(id);

        const toDateInput = (value?: string) => {
          if (!value) return "";
          return new Date(value).toISOString().split("T")[0];
        };

        setForm({
          title: job.title,
          company: job.company,
          description: job.description,
          location: job.location,
          employmentType: job.employmentType,
          workMode: job.workMode,
          category: job.category,
          salaryMin: job.salaryMin?.toString() ?? "",
          salaryMax: job.salaryMax?.toString() ?? "",
          experience: job.experience,
          vacancies: String(job.vacancies),
          applicationDeadline: toDateInput(job.applicationDeadline),
          skills: job.skills.join("\n"),
          qualifications: job.qualifications.join("\n"),
          responsibilities: job.responsibilities.join("\n"),
          requirements: job.requirements.join("\n"),
          benefits: job.benefits.join("\n"),
        });
      } catch (error) {
        console.error("Fetch job error:", error);
        setLoadError("Unable to load this job. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    void fetchJob();
  }, [id]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const parseList = (value: string) =>
    value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!id) return;

    const salaryMin = form.salaryMin.trim()
      ? Number(form.salaryMin)
      : undefined;

    const salaryMax = form.salaryMax.trim()
      ? Number(form.salaryMax)
      : undefined;

    const vacancies = Number(form.vacancies);

    if (
      (salaryMin !== undefined && salaryMin < 0) ||
      (salaryMax !== undefined && salaryMax < 0)
    ) {
      toast.error("Salary cannot be negative.");
      return;
    }

    if (
      salaryMin !== undefined &&
      salaryMax !== undefined &&
      salaryMax < salaryMin
    ) {
      toast.error("Maximum salary must be greater than minimum salary.");
      return;
    }

    if (!Number.isInteger(vacancies) || vacancies < 1) {
      toast.error("Vacancies must be at least 1.");
      return;
    }

    const payload: Partial<CreateJobPayload> = {
      title: form.title.trim(),
      company: form.company.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      employmentType: form.employmentType,
      workMode: form.workMode,
      category: form.category.trim(),
      experience: form.experience.trim(),
      vacancies,
      skills: parseList(form.skills),
      qualifications: parseList(form.qualifications),
      responsibilities: parseList(form.responsibilities),
      requirements: parseList(form.requirements),
      benefits: parseList(form.benefits),
      ...(salaryMin !== undefined ? { salaryMin } : {}),
      ...(salaryMax !== undefined ? { salaryMax } : {}),
      ...(form.applicationDeadline
        ? { applicationDeadline: form.applicationDeadline }
        : {}),
    };

    try {
      setSaving(true);
      await updateJob(id, payload);
      toast.success("Job updated successfully.");
      navigate("/recruiter/jobs");
    } catch (error) {
      console.error("Update job error:", error);
      toast.error("Unable to update job. Please check your details.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  const listFields: { name: ListField; label: string }[] = [
    { name: "skills", label: "Required Skills" },
    { name: "qualifications", label: "Qualifications" },
    { name: "responsibilities", label: "Responsibilities" },
    { name: "requirements", label: "Requirements" },
    { name: "benefits", label: "Benefits" },
  ];

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[60vh] items-center justify-center">
          <p className="text-gray-600">Loading job details...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (loadError) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
          <p className="text-center text-red-600">{loadError}</p>
          <Link
            to="/recruiter/jobs"
            className="font-semibold text-blue-700 hover:underline"
          >
            Back to Manage Jobs
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/recruiter/jobs"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Manage Jobs
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Edit Job
            </h1>
            <p className="mt-2 text-gray-600">
              Update the details of your job posting.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <section className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Job Title *</label>
                <input
                  required
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Company *</label>
                <input
                  required
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Category *</label>
                <input
                  required
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Location *</label>
                <input
                  required
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Employment Type *</label>
                <select
                  name="employmentType"
                  value={form.employmentType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {["Full-time", "Part-time", "Internship", "Contract", "Remote"].map(
                    (item) => (
                      <option key={item} value={item}>{item}</option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className={labelClass}>Work Mode *</label>
                <select
                  name="workMode"
                  value={form.workMode}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {["On-site", "Hybrid", "Remote"].map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Experience *</label>
                <input
                  required
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  placeholder="e.g. Fresher, 1-2 years"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Number of Vacancies *</label>
                <input
                  required
                  type="number"
                  min="1"
                  name="vacancies"
                  value={form.vacancies}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Minimum Salary</label>
                <input
                  type="number"
                  min="0"
                  name="salaryMin"
                  value={form.salaryMin}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Maximum Salary</label>
                <input
                  type="number"
                  min="0"
                  name="salaryMax"
                  value={form.salaryMax}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Application Deadline</label>
                <input
                  type="date"
                  name="applicationDeadline"
                  value={form.applicationDeadline}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </section>

            <section>
              <label className={labelClass}>Job Description *</label>
              <textarea
                required
                minLength={20}
                rows={6}
                name="description"
                value={form.description}
                onChange={handleChange}
                className={inputClass}
              />
            </section>

            <section className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900">
                Additional Details
              </h2>

              {listFields.map((field) => (
                <div key={field.name}>
                  <label className={labelClass}>
                    {field.label}
                    <span className="ml-2 font-normal text-gray-400">
                      (one item per line)
                    </span>
                  </label>
                  <textarea
                    rows={3}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder={`Enter ${field.label.toLowerCase()}, one per line`}
                  />
                </div>
              ))}
            </section>

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
              <Link
                to="/recruiter/jobs"
                className="rounded-lg border border-gray-300 px-6 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving Changes..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default EditJob;
