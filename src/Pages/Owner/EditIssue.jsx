import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AppLayout from "../../Components/Layout/AppLayout";
import Loader from "../../Components/ui/Loader";
import { updateIssueSchema } from "../../Validation/issueSchema";
import api from "../../Services/api";

export default function EditIssue() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/issues/${id}`);
        setForm(res.data);
      } catch {
        toast.error("Failed to load issue");
      }
    };
    load();
  }, [id]);

  if (!form) {
    return (
      <AppLayout>
        <Loader />
      </AppLayout>
    );
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      issueSummary: form.issueSummary,
      issueDescription: form.issueDescription,
      issueStatus: form.issueStatus,
    };

    const parsed = updateIssueSchema.safeParse(payload);

    if (!parsed.success) {
      parsed.error.issues.forEach((err) => toast.error(err.message));
      return;
    }

    try {
      setLoading(true);
      await api.patch(`/issues/${id}`, parsed.data);
      toast.success("Issue updated successfully");
      navigate(`/owner/issue/${id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="page-container pt-4 flex justify-center">
        <div className="max-w-3xl w-full">
          <div className="mb-8 space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              Edit Issue
            </h1>
            <p className="text-sm text-textMuted">
              Update issue details and status.
            </p>
          </div>

          <div className="bg-surface border border-white/10 rounded-2xl p-8 shadow-depth1">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="label">Summary</label>
                <input
                  className="input"
                  value={form.issueSummary || ""}
                  onChange={(e) => handleChange("issueSummary", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="label">Description</label>
                <textarea
                  rows={4}
                  className="textarea"
                  value={form.issueDescription || ""}
                  onChange={(e) =>
                    handleChange("issueDescription", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="label">Status</label>
                <select
                  className="select"
                  value={form.issueStatus}
                  onChange={(e) => handleChange("issueStatus", e.target.value)}
                >
                  <option value="TO_DO">TO_DO</option>
                  <option value="DEVELOPMENT">DEVELOPMENT</option>
                  <option value="TESTING">TESTING</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>

              <button
                disabled={loading}
                className="btn-primary w-full h-11 disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Issue"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
