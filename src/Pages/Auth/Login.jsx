import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, UserCheck } from "lucide-react";
import toast from "react-hot-toast";
import { z } from "zod";
import { loginUser } from "../../Services/userService";
import useAuth from "../../Context/useAuth";
import { ChevronDown } from "lucide-react";

const loginSchema = z.object({
  userEmail: z.string().email("Invalid email"),
  userPassword: z.string().min(6, "Minimum 6 characters"),
  userRole: z.enum(["PROJECT_OWNER", "ASSIGNEE"]),
});

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    userEmail: "",
    userPassword: "",
    userRole: "",
  });

  const [loading, setLoading] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);

  const roles = [
    { label: "Project Owner", value: "PROJECT_OWNER" },
    { label: "Assignee", value: "ASSIGNEE" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const parsed = loginSchema.safeParse(form);

    if (!parsed.success) {
      parsed.error?.errors?.forEach((err) => {
        toast.error(err.message);
      });
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser(parsed.data);

      const userData = res.data;

      // Saving user in context
      login(userData);

      toast.success("Welcome back!");

      // Use backend role
      const role = userData.userRole;

      switch (role) {
        case "PROJECT_OWNER":
          navigate("/owner/dashboard");
          break;

        case "ASSIGNEE":
          navigate("/assignee/dashboard");
          break;

        default:
          toast.error("Invalid role returned from server");
      }
    } catch (error) {
      const message = error?.response?.data?.message || "Invalid credentials";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bgPrimary flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        {/* header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold tracking-tightPlus">
            Welcome Back
          </h1>
          <p className="text-textMuted mt-2 text-sm">Sign in to continue</p>
        </div>

        <div className="bg-surface border border-white/10 rounded-2xl p-8 shadow-depth2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* email */}
            <div>
              <label className="text-xs text-textMuted mb-2 block uppercase tracking-wide">
                Email
              </label>
              <div className="flex items-center gap-3 px-4 h-11 rounded-xl bg-bgSecondary border border-white/10 focus-within:border-accent transition">
                <Mail size={16} className="text-textMuted shrink-0" />
                <input
                  type="email"
                  className="flex-1 bg-transparent outline-none text-sm"
                  value={form.userEmail}
                  onChange={(e) =>
                    setForm({ ...form, userEmail: e.target.value })
                  }
                />
              </div>
            </div>

            {/* password */}
            <div>
              <label className="text-xs text-textMuted mb-2 block uppercase tracking-wide">
                Password
              </label>
              <div className="flex items-center gap-3 px-4 h-11 rounded-xl bg-bgSecondary border border-white/10 focus-within:border-accent transition">
                <Lock size={16} className="text-textMuted shrink-0" />
                <input
                  type="password"
                  className="flex-1 bg-transparent outline-none text-sm"
                  value={form.userPassword}
                  onChange={(e) =>
                    setForm({ ...form, userPassword: e.target.value })
                  }
                />
              </div>
            </div>

            {/* role */}
            <div>
              <label className="text-xs text-textMuted mb-2 block uppercase tracking-wide">
                Role
              </label>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setRoleOpen(!roleOpen)}
                  className="w-full flex items-center justify-between px-4 h-11 rounded-xl bg-bgSecondary border border-white/10 hover:border-accent transition text-sm"
                >
                  <div className="flex items-center gap-3">
                    <UserCheck size={16} className="text-textMuted" />
                    <span>
                      {roles.find((r) => r.value === form.userRole)?.label ||
                        "Select Role"}
                    </span>
                  </div>
                  <ChevronDown size={16} className="text-textMuted" />
                </button>

                {roleOpen && (
                  <div className="absolute z-50 mt-2 w-full rounded-xl bg-surface border border-white/10 shadow-lg overflow-hidden">
                    {roles.map((role) => (
                      <button
                        key={role.value}
                        type="button"
                        onClick={() => {
                          setForm({ ...form, userRole: role.value });
                          setRoleOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm hover:bg-bgSecondary transition"
                      >
                        {role.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-accent text-black font-semibold text-sm hover:opacity-90 transition"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-textMuted">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-accent font-medium hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
