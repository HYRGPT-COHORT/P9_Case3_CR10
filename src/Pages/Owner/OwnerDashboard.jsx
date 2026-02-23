import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import useAuth from "../../Context/useAuth";
import AppLayout from "../../Components/Layout/AppLayout";
import TopNavbar from "../../Components/Layout/TopNavbar";
import Loader from "../../Components/ui/Loader";
import EmptyState from "../../Components/ui/EmptyState";
import IssueBoard from "../../Components/board/IssueBoard";
import {
  getProjectsByOwnerId,
  deleteProject,
} from "../../Services/projectService";
import { getIssuesByOwnerId } from "../../Services/issueService";
import { getAllUsers } from "../../Services/userService";

export default function OwnerDashboard() {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [issues, setIssues] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [search, setSearch] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [p, i, u] = await Promise.all([
          getProjectsByOwnerId(user.userId),
          getIssuesByOwnerId(user.userId),
          getAllUsers(),
        ]);

        const projectsData = Array.isArray(p) ? p : p?.data || [];
        const issuesData = Array.isArray(i) ? i : i?.data || [];
        const usersData = Array.isArray(u) ? u : u?.data || [];

        setProjects(projectsData);
        setIssues(issuesData);
        setUsers(usersData);

        if (projectsData.length) {
          setSelectedProject(projectsData[0].projectId);
        }
      } catch {
        toast.error("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    if (user?.userId) load();
  }, [user?.userId]);

  const handleDeleteProject = () => {
    if (!selectedProject) return;

    toast(
      (t) => (
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium">
            Delete this project permanently?
          </p>
          <div className="flex gap-3 justify-end">
            <button
              className="px-4 py-2 text-xs rounded-lg border border-white/20 hover:bg-white/5 transition"
              onClick={() => toast.dismiss(t.id)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 text-xs rounded-lg bg-red-600 hover:bg-red-500 transition text-white"
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  await deleteProject(selectedProject);

                  const updatedProjects = projects.filter(
                    (p) => p.projectId !== Number(selectedProject),
                  );

                  setProjects(updatedProjects);
                  setIssues((prev) =>
                    prev.filter(
                      (i) => i.issueProjectId !== Number(selectedProject),
                    ),
                  );

                  if (updatedProjects.length) {
                    setSelectedProject(updatedProjects[0].projectId);
                  } else {
                    setSelectedProject("");
                  }

                  toast.success("Project deleted successfully");
                } catch {
                  toast.error("Failed to delete project");
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ),
      { duration: 8000 },
    );
  };

  const filteredIssues = useMemo(() => {
    let data = issues;

    if (selectedProject) {
      data = data.filter((i) => i.issueProjectId === Number(selectedProject));
    }

    if (search.trim()) {
      const regex = new RegExp(search, "i");
      data = data.filter(
        (i) =>
          regex.test(i.issueSummary || "") ||
          regex.test(i.issueDescription || ""),
      );
    }

    if (assigneeFilter) {
      data = data.filter((i) => i.issueAssigneeId === Number(assigneeFilter));
    }

    if (priorityFilter) {
      data = data.filter((i) => i.issuePriority === priorityFilter);
    }

    return data;
  }, [issues, selectedProject, search, assigneeFilter, priorityFilter]);

  const groupedIssues = {
    TO_DO: filteredIssues.filter((i) => i.issueStatus === "TO_DO"),
    DEVELOPMENT: filteredIssues.filter((i) => i.issueStatus === "DEVELOPMENT"),
    TESTING: filteredIssues.filter((i) => i.issueStatus === "TESTING"),
    COMPLETED: filteredIssues.filter((i) => i.issueStatus === "COMPLETED"),
  };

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
        title="Owner Dashboard"
        search={search}
        setSearch={setSearch}
      />

      <div className="dashboard-wrapper">
        {projects.length === 0 ? (
          <EmptyState message="No projects available. Create one to get started." />
        ) : (
          <>
            <div className="dashboard-panel">
              <div className="dashboard-panel-layout">
                <div className="dashboard-panel-group">
                  <div className="dashboard-field">
                    <label className="dashboard-label">Project</label>
                    <select
                      className="dashboard-select"
                      value={selectedProject}
                      onChange={(e) => setSelectedProject(e.target.value)}
                    >
                      {projects.map((p) => (
                        <option key={p.projectId} value={p.projectId}>
                          {p.projectName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="dashboard-field">
                    <label className="dashboard-label">Assignee</label>
                    <select
                      className="dashboard-select"
                      value={assigneeFilter}
                      onChange={(e) => setAssigneeFilter(e.target.value)}
                    >
                      <option value="">All</option>
                      {users
                        .filter((u) => u.userRole === "ASSIGNEE")
                        .map((u) => (
                          <option key={u.userId} value={u.userId}>
                            {u.userName}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div className="dashboard-field">
                    <label className="dashboard-label">Priority</label>
                    <select
                      className="dashboard-select"
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                    >
                      <option value="">All</option>
                      <option value="LOW">LOW</option>
                      <option value="MEDIUM">MEDIUM</option>
                      <option value="HIGH">HIGH</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleDeleteProject}
                  className="dashboard-danger-btn"
                >
                  Delete Project
                </button>
              </div>
            </div>

            <div className="dashboard-board">
              <IssueBoard
                groupedIssues={groupedIssues}
                role="PROJECT_OWNER"
                users={users}
              />
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
