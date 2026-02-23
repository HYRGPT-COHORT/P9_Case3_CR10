import IssueColumn from "./IssueColumn";

export default function IssueBoard({ groupedIssues, role, users = [] }) {
  return (
    <div className="board-grid">
      <IssueColumn
        title="To Do"
        issues={groupedIssues?.TO_DO || []}
        role={role}
        users={users}
      />

      <IssueColumn
        title="Development"
        issues={groupedIssues?.DEVELOPMENT || []}
        role={role}
        users={users}
      />

      <IssueColumn
        title="Testing"
        issues={groupedIssues?.TESTING || []}
        role={role}
        users={users}
      />

      <IssueColumn
        title="Completed"
        issues={groupedIssues?.COMPLETED || []}
        role={role}
        users={users}
      />
    </div>
  );
}
