import { useNavigate } from "react-router-dom";
import IssueCard from "./IssueCard";

export default function IssueColumn({ title, issues = [], role, users = [] }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col bg-bgSecondary border border-white/10 rounded-2xl p-5 min-h-[520px]">
      {/* header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-semibold tracking-wide uppercase text-textMuted">
          {title}
        </h2>

        <span className="px-3 py-1 text-xs rounded-full bg-white/10 text-textMuted">
          {issues.length}
        </span>
      </div>

      {/* CONTENT */}
      {issues.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-sm text-textMuted opacity-60">
          No issues in this stage
        </div>
      ) : (
        <div className="flex flex-col gap-6 overflow-y-auto pr-1">
          {issues.map((issue) => (
            <div key={issue.issueId} className="w-full">
              <IssueCard
                issue={issue}
                users={users}
                onClick={() => {
                  if (role === "ASSIGNEE") {
                    navigate(`/assignee/issue/${issue.issueId}`);
                  } else {
                    navigate(`/owner/issue/${issue.issueId}`);
                  }
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
