import type { JobMatchResult } from "../../services/jobMatch.service";

interface JobMatchResultsProps {
    result: JobMatchResult;
}

const JobMatchResults = ({ result }: JobMatchResultsProps) => {
    const getMatchColor = (percentage: number) => {
        if (percentage >= 75) return "text-green-600";
        if (percentage >= 50) return "text-yellow-600";
        return "text-red-600";
    };

    return (
        <div className="space-y-6 rounded-xl border bg-white p-6 shadow-sm">
            {/* Header */}

            <div>
                <h2 className="text-2xl font-bold text-gray-900">
                    AI Job Match Results
                </h2>

                <p className=" mt-1 text-sm text-gray-500">
                    {result.jobTitle} at {result.company}
                </p>
            </div>
            {/* Match Percentage */}

            <div className="  rounded-lg bg-gray-50 p-5 text-center">
                <p className=" text-sm font-medium text-gray-50">
                    Your Resume Match
                </p>
                <p
                    className={`mt-2 text-5xl font-bold ${getMatchColor(
                        result.matchPercentage
                    )}`}
                >
                    {result.matchPercentage}%
                </p>
            </div>

            {/*  Summary */}
            <div>
                <h3 className="mb-2 font-semibold  text-gray-900">
                    AI Summary
                </h3>

                <p className=" text-sm leading-6 text-gray-600">
                    {result.summary}
                </p>
            </div>

            {/* Skills */}
            <div className="grid gap-5 md:grid-cols-2">
                <div>
                    <h3 className="mb-3 font-semibold text-green-700">
                        Matching Skills
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {result.matchingSkills.length > 0 ? (
                            result.matchingSkills.map((skill, index) => (
                                <span key={index}
                                    className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-gray-500">
                                No matching skills found
                            </p>
                        )
                        }
                    </div>
                </div>

                <div>
                    <h3 className="mb-3 font-semibold text-red-700">
                        Missing Skills
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {result.missingSkills.length > 0 ? (
                            result.missingSkills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                                    {skill}
                                </span>
                            )
                            )
                        )
                            : (
                                <p className="text-sm text-gray-500">
                                    No Missing Skills identified
                                </p>
                            )}
                    </div>
                </div>
            </div>

            {/* Strengths */}
            <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                    Your Strengths
                </h3>
                <ul className="list-inside list-disc space-y-2 text-sm text-gray-600">
                    {result.strengths.map((strength, index) => (
                        <li key={index}>{strength}</li>
                    ))}
                </ul>
            </div>

            {/* Suggestions */}
            <div>
                <h3 className="mb-3 font-semibold text-gray-900">
                    Improvement Suggestions
                </h3>

                <ul className="list-inside list-disc space-y-2 text-sm text-gray-600">
                    {result.improvementSuggestions.map((suggestion, index) => (
                        <li key={index}>{suggestion}</li>
                    ))}
                </ul>
            </div>

        </div>
    )
};

export default JobMatchResults;