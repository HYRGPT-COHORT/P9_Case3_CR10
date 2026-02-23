import { formatDate } from "../../Utilities/helpers";
import { PRIORITY_COLORS } from "../../Utilities/constants";

export default function IssueCard({ issue, users = [], onClick }) {
  const assignee = users.find((u) => u.userId === issue.issueAssigneeId);

  const firstLetter = assignee?.userName?.charAt(0)?.toUpperCase();

  return (
    <div onClick={onClick} className="issue-card">
      <div className="issue-header">
        <h3 className="issue-summary">{issue.issueSummary}</h3>

        <span
          className={`px-3 py-1 text-[10px] rounded-full font-semibold tracking-wide ${
            PRIORITY_COLORS[issue.issuePriority]
          }`}
        >
          {issue.issuePriority}
        </span>
      </div>

      <p className="issue-desc">{issue.issueDescription}</p>

      <div className="issue-footer">
        <div className="issue-user">
          {assignee?.profilePicture ? (
            <img
              src={assignee.profilePicture}
              alt="assignee"
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-xs font-semibold border border-white/10">
              {firstLetter || "U"}
            </div>
          )}

          <span className="text-xs text-textMuted font-medium">
            {assignee?.userName || "Unassigned"}
          </span>
        </div>

        <span className="issue-date">{formatDate(issue.issueCreatedOn)}</span>
      </div>
    </div>
  );
}
