import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useAuth from "../../Context/useAuth";
import AppLayout from "../../Components/Layout/AppLayout";
import { projectSchema } from "../../Validation/projectSchema";
import api from "../../Services/api";

export default function CreateProject() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const nameRef = useRef(null);
  const startRef = useRef(null);
  const endRef = useRef(null);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      projectName: nameRef.current.value,
      projectOwnerId: user.userId,
      startDate: startRef.current.value,
      endDate: endRef.current.value,
    };

    const parsed = projectSchema.safeParse(data);

    if (!parsed.success) {
      parsed.error.errors.forEach((err) => toast.error(err.message));
      return;
    }

    if (data.endDate < data.startDate) {
      toast.error("End date cannot be before start date");
      return;
    }

    try {
      setLoading(true);
      await api.post("/projects", data);
      toast.success("Project created successfully");
      navigate("/owner/dashboard");
    } catch {
      toast.error("Project creation failed");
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
              Create New Project
            </h1>
            <p className="text-sm text-textMuted">
              Define project scope and timeline clearly.
            </p>
          </div>

          <div className="bg-surface border border-white/10 rounded-2xl p-8 shadow-depth1">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="label">Project Name</label>
                <input ref={nameRef} className="input" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="label">Start Date</label>
                  <input type="date" ref={startRef} className="input" />
                </div>

                <div className="space-y-2">
                  <label className="label">End Date</label>
                  <input type="date" ref={endRef} className="input" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full h-11 disabled:opacity-50"
              >
                {loading ? "Creating..." : "Create Project"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
