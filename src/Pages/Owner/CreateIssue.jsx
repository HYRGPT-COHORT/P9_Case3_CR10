import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../Components/Layout/AppLayout";
import useAuth from "../../Context/useAuth";
import { createIssueSchema } from "../../Validation/issueSchema";
import api from "../../Services/api";
import { getProjectsByOwnerId } from "../../Services/projectService";
import { getAllUsers } from "../../Services/userService";

export default function CreateIssue() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    issueSummary: "",
    issueType: "",
    issueProjectId: "",
    issueDescription: "",
    issuePriority: "",
    issueAssigneeId: "",
    issueStoryPoint: "",
    issueSprint: "",
    issueStatus: "TO_DO",
  });

  useEffect(() => {
    const load = async () => {
      try {
        const p = await getProjectsByOwnerId(user.userId);
        const u = await getAllUsers();

        const projectsData = Array.isArray(p) ? p : p?.data || [];
        const usersData = Array.isArray(u) ? u : u?.data || [];

        setProjects(projectsData);
        setUsers(usersData.filter((u) => u.userRole === "ASSIGNEE"));
      } catch {
        toast.error("Failed to load form data");
      }
    };

    if (user?.userId) load();
  }, [user?.userId]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      issueSummary: form.issueSummary,
      issueDescription: form.issueDescription,
      issueType: form.issueType,
      issueProjectId: Number(form.issueProjectId),
      issueProjectOwnerId: user.userId,
      issuePriority: form.issuePriority,
      issueAssigneeId: Number(form.issueAssigneeId),
      issueStoryPoint: Number(form.issueStoryPoint),
      issueSprint: form.issueSprint,
      issueStatus: form.issueStatus,
      issueTags: "",
    };

    const parsed = createIssueSchema.safeParse(payload);

    if (!parsed.success) {
      parsed.error.issues.forEach((err) => toast.error(err.message));
      return;
    }

    try {
      setLoading(true);
      await api.post("/issues", parsed.data);
      toast.success("Issue created successfully");
      navigate("/owner/dashboard");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Issue creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="page-container section">
        <div className="mb-16 space-y-4">
          <h1 className="page-title">Create New Issue</h1>
          <p className="subtle-text max-w-2xl">
            Define issue scope, assign responsibility, and set priority.
          </p>
        </div>

        <div className="card">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
          >
            <div className="md:col-span-2 space-y-3">
              <label className="label">Summary</label>
              <input
                className="input"
                value={form.issueSummary}
                onChange={(e) => handleChange("issueSummary", e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <label className="label">Type</label>
              <select
                className="select"
                value={form.issueType}
                onChange={(e) => handleChange("issueType", e.target.value)}
              >
                <option value="">Select Type</option>
                <option value="FUNCTIONAL_BUG">FUNCTIONAL BUG</option>
                <option value="LOGICAL_BUG">LOGICAL BUG</option>
                <option value="UNIT_LEVEL_BUG">UNIT LEVEL BUG</option>
                <option value="PERFORMANCE_BUG">PERFORMANCE BUG</option>
                <option value="OTHER">OTHER</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="label">Project</label>
              <select
                className="select"
                value={form.issueProjectId}
                onChange={(e) => handleChange("issueProjectId", e.target.value)}
              >
                <option value="">Select Project</option>
                {projects.map((p) => (
                  <option key={p.projectId} value={p.projectId}>
                    {p.projectName}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 space-y-3">
              <label className="label">Description</label>
              <textarea
                rows={4}
                className="textarea"
                value={form.issueDescription}
                onChange={(e) =>
                  handleChange("issueDescription", e.target.value)
                }
              />
            </div>

            <div className="space-y-3">
              <label className="label">Priority</label>
              <select
                className="select"
                value={form.issuePriority}
                onChange={(e) => handleChange("issuePriority", e.target.value)}
              >
                <option value="">Select Priority</option>
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="label">Assignee</label>
              <select
                className="select"
                value={form.issueAssigneeId}
                onChange={(e) =>
                  handleChange("issueAssigneeId", e.target.value)
                }
              >
                <option value="">Select Assignee</option>
                {users.map((u) => (
                  <option key={u.userId} value={u.userId}>
                    {u.userName}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="label">Story Point</label>
              <input
                type="number"
                className="input"
                value={form.issueStoryPoint}
                onChange={(e) =>
                  handleChange("issueStoryPoint", e.target.value)
                }
              />
            </div>

            <div className="space-y-3">
              <label className="label">Sprint</label>
              <input
                className="input"
                value={form.issueSprint}
                onChange={(e) => handleChange("issueSprint", e.target.value)}
              />
            </div>

            <div className="md:col-span-2 pt-10">
              <button disabled={loading} className="btn-primary w-full">
                {loading ? "Creating..." : "Create Issue"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
