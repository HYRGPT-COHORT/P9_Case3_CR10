import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AppLayout from "../../Components/Layout/AppLayout";
import Loader from "../../Components/ui/Loader";
import api from "../../Services/api";
import { formatRelativeDate } from "../../Utilities/helpers";

export default function IssueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/issues/${id}`);
        setIssue(res.data);
      } catch {
        toast.error("Failed to load issue");
      }
    };
    load();
  }, [id]);

  if (!issue) {
    return (
      <AppLayout>
        <Loader />
      </AppLayout>
    );
  }

  const priorityStyles = {
    LOW: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    MEDIUM: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    HIGH: "bg-red-500/10 text-red-400 border border-red-500/20",
  };

  const statusStyles = {
    TO_DO: "bg-gray-500/10 text-gray-400 border border-gray-500/20",
    DEVELOPMENT: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    TESTING: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
    COMPLETED: "bg-green-500/10 text-green-400 border border-green-500/20",
  };

  const tags =
    issue.issueTags
      ?.split(",")
      .map((t) => t.trim())
      .filter(Boolean) || [];

  return (
    <AppLayout>
      <div className="page-container pt-2">
        <div className="flex items-start justify-between mb-10 max-w-5xl mx-auto">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              {issue.issueSummary}
            </h1>
            <p className="text-sm text-textMuted">Issue ID: #{issue.issueId}</p>
          </div>

          <div className="flex gap-4">
            <button onClick={() => navigate(-1)} className="btn-outline h-10">
              Back
            </button>

            <button
              onClick={() => navigate(`/owner/edit-issue/${issue.issueId}`)}
              className="btn-primary h-10"
            >
              Edit
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl w-full">
            <div className="lg:col-span-2 bg-surface border border-white/10 rounded-2xl p-8 shadow-depth1 space-y-8">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold tracking-tight">
                  Description
                </h3>
                <p className="text-sm text-textMuted leading-relaxed">
                  {issue.issueDescription}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wide text-textMuted">
                    Type
                  </p>
                  <span className="inline-flex px-3 py-1 text-xs rounded-full font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {issue.issueType}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wide text-textMuted">
                    Priority
                  </p>
                  <span
                    className={`inline-flex px-3 py-1 text-xs rounded-full font-medium ${priorityStyles[issue.issuePriority]}`}
                  >
                    {issue.issuePriority}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wide text-textMuted">
                    Status
                  </p>
                  <span
                    className={`inline-flex px-3 py-1 text-xs rounded-full font-medium ${statusStyles[issue.issueStatus]}`}
                  >
                    {issue.issueStatus}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wide text-textMuted">
                    Sprint
                  </p>
                  <span className="inline-flex px-3 py-1 text-xs rounded-full font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {issue.issueSprint}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wide text-textMuted">
                    Story Points
                  </p>
                  <span className="inline-flex px-3 py-1 text-xs rounded-full font-medium bg-pink-500/10 text-pink-400 border border-pink-500/20">
                    {issue.issueStoryPoint}
                  </span>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <p className="text-xs uppercase tracking-wide text-textMuted">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.length > 0 ? (
                      tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20"
                        >
                          #{tag}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-textMuted">No tags</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-white/10 rounded-2xl p-8 shadow-depth1 space-y-6 h-fit">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-wide text-textMuted">
                  Created
                </p>
                <p className="text-sm text-textPrimary">
                  {issue.issueCreatedOn}
                </p>
                <p className="text-xs text-textMuted">
                  {formatRelativeDate(issue.issueCreatedOn)}
                </p>
              </div>

              <div className="border-t border-white/10 pt-6 space-y-2">
                <p className="text-xs uppercase tracking-wide text-textMuted">
                  Last Updated
                </p>
                <p className="text-sm text-textPrimary">
                  {issue.issueLastUpdated}
                </p>
                <p className="text-xs text-textMuted">
                  {formatRelativeDate(issue.issueLastUpdated)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
