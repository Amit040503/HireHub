
import { useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { submitApplication } from "../../services/application.service";

interface ApplyJobModalProps {
  jobId: string;
  onClose: () => void;
  onSuccess: () => void;
}

function ApplyJobModal({
  jobId,
  onClose,
  onSuccess,
}: ApplyJobModalProps) {
  const [resume, setResume] = useState<File | null>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResumeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload a PDF or DOCX resume.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Resume size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setResume(file);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!resume) {
      toast.error("Please upload your resume.");
      return;
    }

    try {
      setLoading(true);

      const response = await submitApplication(
        jobId,
        resume,
        coverLetter
      );

      toast.success(
        response.message || "Application submitted successfully!"
      );

      onSuccess();
      onClose();
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "Unable to submit your application.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Apply for this Job
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Submit your resume and application details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Upload Resume <span className="text-red-500">*</span>
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-6 transition hover:border-blue-500 hover:bg-blue-50">
              {resume ? (
                <>
                  <FileText className="mb-2 text-blue-600" size={30} />
                  <span className="text-sm font-semibold text-gray-800">
                    {resume.name}
                  </span>
                  <span className="mt-1 text-xs text-gray-500">
                    {(resume.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </>
              ) : (
                <>
                  <Upload className="mb-2 text-blue-600" size={30} />
                  <span className="text-sm font-semibold text-gray-700">
                    Click to upload your resume
                  </span>
                  <span className="mt-1 text-xs text-gray-500">
                    PDF or DOCX (maximum 5 MB)
                  </span>
                </>
              )}

              <input
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleResumeChange}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label
              htmlFor="coverLetter"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Cover Letter
            </label>

            <textarea
              id="coverLetter"
              value={coverLetter}
              onChange={(event) => setCoverLetter(event.target.value)}
              rows={5}
              placeholder="Introduce yourself and explain why you're suitable for this role..."
              className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="w-1/2 rounded-lg border border-gray-300 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-1/2 rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplyJobModal;
