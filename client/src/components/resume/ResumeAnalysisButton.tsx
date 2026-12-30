
import { useState } from "react";
import { toast } from "sonner";
import { FileSearch, Loader2 } from "lucide-react";

import { Button } from "../ui/button";
import {
  analyzeApplicationResume,
  type ResumeAnalysis,
} from "../../services/resumeAnalysis.service";

interface ResumeAnalysisButtonProps {
  applicationId: string;
  onAnalysisComplete: (analysis: ResumeAnalysis) => void;
}

const ResumeAnalysisButton = ({
  applicationId,
  onAnalysisComplete,
}: ResumeAnalysisButtonProps) => {
  const [loading, setLoading] = useState(false);

  const handleAnalysis = async () => {
    try {
      setLoading(true);

      const analysis = await analyzeApplicationResume(applicationId);

      onAnalysisComplete(analysis);

      toast.success("AI resume analysis completed!");
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "Unable to analyze your resume. Please try again.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      onClick={handleAnalysis}
      disabled={loading}
      className="gap-2"
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Analyzing Resume...
        </>
      ) : (
        <>
          <FileSearch className="h-4 w-4" />
          Analyze Resume with AI
        </>
      )}
    </Button>
  );
};

export default ResumeAnalysisButton;
