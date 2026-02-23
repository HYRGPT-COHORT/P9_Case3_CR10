import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import useAuth from "../../Context/useAuth";
import AppLayout from "../../Components/Layout/AppLayout";
import TopNavbar from "../../Components/Layout/TopNavbar";
import Loader from "../../Components/ui/Loader";
import IssueBoard from "../../Components/board/IssueBoard";
import api from "../../Services/api";
import { getAllUsers } from "../../Services/userService";

export default function AssigneeDashboard() {
  const { user } = useAuth();

  const [issues, setIssues] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [issuesRes, usersRes] = await Promise.all([
          api.get(`/issues/assignee/${user.userId}`),
          getAllUsers(),
        ]);

        setIssues(issuesRes.data || []);

        const usersData = Array.isArray(usersRes)
          ? usersRes
          : usersRes?.data || [];

        setUsers(usersData);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load issues");
      } finally {
        setLoading(false);
      }
    };

    if (user?.userId) {
      load();
    }
  }, [user?.userId]);

  const filtered = useMemo(() => {
    if (!search.trim()) return issues;

    const regex = new RegExp(search, "i");

    return issues.filter(
      (i) =>
        regex.test(i.issueSummary || "") ||
        regex.test(i.issueDescription || ""),
    );
  }, [issues, search]);

  const grouped = {
    TO_DO: filtered.filter((i) => i.issueStatus === "TO_DO"),
    DEVELOPMENT: filtered.filter((i) => i.issueStatus === "DEVELOPMENT"),
    TESTING: filtered.filter((i) => i.issueStatus === "TESTING"),
    COMPLETED: filtered.filter((i) => i.issueStatus === "COMPLETED"),
  };

  const completedCount = issues.filter(
    (i) => i.issueStatus === "COMPLETED",
  ).length;

  const inProgressCount = issues.filter(
    (i) => i.issueStatus === "DEVELOPMENT",
  ).length;

  if (loading) {
    return (
      <AppLayout>
        <Loader />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <TopNavbar
        title="Assignee Dashboard"
        search={search}
        setSearch={setSearch}
      />

      <div className="page-container pt-4">
        <div className="dashboard-header">
          <h1 className="dashboard-title">My Assigned Issues</h1>
          <p className="dashboard-subtext">
            Track your workload and move tasks efficiently across stages.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p className="stat-label">Total Assigned</p>
            <h2 className="stat-value">{issues.length}</h2>
          </div>

          <div className="stat-card">
            <p className="stat-label">In Progress</p>
            <h2 className="stat-value">{inProgressCount}</h2>
          </div>

          <div className="stat-card">
            <p className="stat-label">Completed</p>
            <h2 className="stat-value">{completedCount}</h2>
          </div>
        </div>

        <div className="board-container">
          <IssueBoard groupedIssues={grouped} role="ASSIGNEE" users={users} />
        </div>
      </div>
    </AppLayout>
  );
}
