
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Target,
  Sparkles,
} from "lucide-react";

import type { ResumeAnalysis } from "../../services/resumeAnalysis.service";

interface ResumeAnalysisResultsProps {
  analysis: ResumeAnalysis;
}

const ResumeAnalysisResults = ({
  analysis,
}: ResumeAnalysisResultsProps) => {
  const scoreColor =
    analysis.resumeScore >= 80
      ? "text-green-600"
      : analysis.resumeScore >= 60
      ? "text-yellow-600"
      : "text-red-600";

  const sections = [
    {
      title: "Strengths",
      items: analysis.strengths,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Areas to Improve",
      items: analysis.weaknesses,
      icon: AlertTriangle,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Improvement Suggestions",
      items: analysis.suggestions,
      icon: Lightbulb,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Skills to Consider Learning",
      items: analysis.missingSkills,
      icon: Target,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="mt-8 space-y-6">

      {/* Score */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">
                AI Resume Analysis
              </h2>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Your resume evaluation based on the information provided.
            </p>
          </div>

          <div className="text-center">
            <p className={`text-5xl font-bold ${scoreColor}`}>
              {analysis.resumeScore}
              <span className="text-xl text-gray-400">/100</span>
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Resume Score
            </p>
          </div>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              analysis.resumeScore >= 80
                ? "bg-green-500"
                : analysis.resumeScore >= 60
                ? "bg-yellow-500"
                : "bg-red-500"
            }`}
            style={{
              width: `${analysis.resumeScore}%`,
            }}
          />
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Personal Information
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <span className="text-gray-700">
              {analysis.fullName || "Name not found"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-gray-400" />
            <span className="break-all text-gray-700">
              {analysis.email || "Email not found"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-gray-400" />
            <span className="text-gray-700">
              {analysis.phone || "Phone not found"}
            </span>
          </div>
        </div>

        {analysis.summary && (
          <div className="mt-5 border-t pt-4">
            <h4 className="mb-2 font-medium text-gray-800">
              Professional Summary
            </h4>
            <p className="text-sm leading-7 text-gray-600">
              {analysis.summary}
            </p>
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Extracted Skills
        </h3>

        <div className="flex flex-wrap gap-2">
          {analysis.skills.length > 0 ? (
            analysis.skills.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              No skills identified.
            </p>
          )}
        </div>
      </div>

      {/* Education */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
          <GraduationCap className="h-5 w-5 text-blue-600" />
          Education
        </h3>

        {analysis.education.length > 0 ? (
          analysis.education.map((item, index) => (
            <div key={index} className="mb-4 last:mb-0">
              <p className="font-medium text-gray-800">
                {item.degree || "Degree not specified"}
              </p>
              <p className="text-sm text-gray-500">
                {item.institution || "Institution not specified"}
              </p>
              <p className="text-xs text-gray-400">
                {item.year || "Year not specified"}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">
            No education information identified.
          </p>
        )}
      </div>

      {/* Experience */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
          <Briefcase className="h-5 w-5 text-blue-600" />
          Experience
        </h3>

        {analysis.experience.length > 0 ? (
          analysis.experience.map((item, index) => (
            <div key={index} className="mb-5 last:mb-0">
              <p className="font-semibold text-gray-800">
                {item.role || "Role not specified"}
              </p>
              <p className="text-sm text-gray-500">
                {item.company || "Company not specified"}
              </p>
              <p className="text-xs text-gray-400">
                {item.duration || "Duration not specified"}
              </p>
              {item.description && (
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              )}
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">
            No experience information identified.
          </p>
        )}
      </div>

      {/* AI Feedback Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.title}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                <Icon className={`h-5 w-5 ${section.color}`} />
                {section.title}
              </h3>

              {section.items.length > 0 ? (
                <ul className="space-y-3">
                  {section.items.map((item, index) => (
                    <li
                      key={index}
                      className={`rounded-lg p-3 text-sm leading-6 text-gray-700 ${section.bg}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">
                  No information available.
                </p>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs leading-5 text-gray-400">
        AI-generated feedback is an estimate, not a guarantee of ATS
        compatibility or hiring success. Review all extracted information
        for accuracy.
      </p>
    </div>
  );
};

export default ResumeAnalysisResults;
