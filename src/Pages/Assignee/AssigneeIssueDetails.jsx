import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AppLayout from "../../Components/Layout/AppLayout";
import Loader from "../../Components/ui/Loader";
import api from "../../Services/api";

export default function AssigneeIssueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [issue, setIssue] = useState(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/issues/${id}`);
        setIssue(res.data);
        setStatus(res.data.issueStatus);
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

  const statusChanged = status !== issue.issueStatus;

  const statusStyles = {
    TO_DO: "bg-gray-500/10 text-gray-400 border border-gray-500/20",
    DEVELOPMENT: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    TESTING: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
    COMPLETED: "bg-green-500/10 text-green-400 border border-green-500/20",
  };

  const priorityStyles = {
    LOW: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    MEDIUM: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    HIGH: "bg-red-500/10 text-red-400 border border-red-500/20",
  };

  const handleUpdate = async () => {
    try {
      setSaving(true);

      await api.patch(`/issues/${id}`, {
        ...issue,
        issueStatus: status,
      });

      toast.success("Status updated successfully");

      setTimeout(() => {
        navigate("/assignee/dashboard");
      }, 800);
    } catch {
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  const tags =
    issue.issueTags
      ?.split(",")
      .map((t) => t.trim())
      .filter(Boolean) || [];
  return (
    <AppLayout>
      <div className="page-container pt-2">
        <div className="issue-details-header">
          <div className="space-y-2">
            <h1 className="issue-details-title">{issue.issueSummary}</h1>
            <p className="issue-details-subtext">Issue ID: #{issue.issueId}</p>
          </div>

          <button onClick={() => navigate(-1)} className="btn-outline h-10">
            Back
          </button>
        </div>

        <div className="issue-details-wrapper">
          <div className="issue-details-grid">
            <div className="issue-main-card">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold tracking-tight">
                  Description
                </h3>
                <p className="text-sm text-textMuted leading-relaxed">
                  {issue.issueDescription}
                </p>
              </div>

              <div className="meta-grid">
                <div className="meta-block">
                  <p className="meta-label">Priority</p>
                  <span
                    className={`inline-flex px-3 py-1 text-xs rounded-full font-medium ${priorityStyles[issue.issuePriority]}`}
                  >
                    {issue.issuePriority}
                  </span>
                </div>

                <div className="meta-block">
                  <p className="meta-label">Type</p>
                  <span className="inline-flex px-3 py-1 text-xs rounded-full font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {issue.issueType}
                  </span>
                </div>

                <div className="meta-block">
                  <p className="meta-label">Sprint</p>
                  <span className="inline-flex px-3 py-1 text-xs rounded-full font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {issue.issueSprint}
                  </span>
                </div>

                <div className="meta-block">
                  <p className="meta-label">Story Points</p>
                  <span className="inline-flex px-3 py-1 text-xs rounded-full font-medium bg-pink-500/10 text-pink-400 border border-pink-500/20">
                    {issue.issueStoryPoint}
                  </span>
                </div>

                <div className="meta-block sm:col-span-2">
                  <p className="meta-label">Current Status</p>
                  <span
                    className={`inline-flex px-3 py-1 text-xs rounded-full font-medium ${statusStyles[issue.issueStatus]}`}
                  >
                    {issue.issueStatus}
                  </span>
                </div>
              </div>

              {tags.length > 0 && (
                <div className="space-y-3">
                  <p className="meta-label">Tags</p>
                  <div className="tag-list">
                    {tags.map((tag, index) => (
                      <span key={index} className="tag-pill">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="issue-side-card">
              <div className="space-y-2">
                <p className="meta-label">Update Status</p>

                <select
                  className="select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="TO_DO">TO_DO</option>
                  <option value="DEVELOPMENT">DEVELOPMENT</option>
                  <option value="TESTING">TESTING</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>

              <button
                disabled={!statusChanged || saving}
                onClick={handleUpdate}
                className="btn-primary w-full h-11 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Updates"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
