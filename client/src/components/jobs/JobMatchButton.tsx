
import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";

import { matchApplicationResume } from "../../services/jobMatch.service";
import type { JobMatchResult } from "../../services/jobMatch.service";
import JobMatchResults from "./JobMatchResults";

interface JobMatchButtonProps {
  applicationId: string;
}

const JobMatchButton = ({ applicationId }: JobMatchButtonProps) => {
  const [result, setResult] = useState<JobMatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleMatch = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await matchApplicationResume(applicationId);

      setResult(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Unable to analyze your job match. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <button
        onClick={handleMatch}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Analyze Job Match
          </>
        )}
      </button>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {result && <JobMatchResults result={result} />}
    </div>
  );
};

export default JobMatchButton;
