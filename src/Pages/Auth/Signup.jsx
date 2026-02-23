import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, Image, UserCheck, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import { signupSchema } from "../../Validation/signupSchema";
import { signupUser } from "../../Services/userService";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
    profilePicture: "",
    userRole: "",
  });

  const [loading, setLoading] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);

  const roles = [
    { label: "Project Owner", value: "PROJECT_OWNER" },
    { label: "Assignee", value: "ASSIGNEE" },
  ];

  const generateAvatar = (email) => {
    const seed = encodeURIComponent(email.trim().toLowerCase());
    return `https://api.dicebear.com/7.x/personas/svg?seed=${seed}&mouth=smile&eyes=happy&backgroundColor=5C8374`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let payload = { ...form };

    if (!payload.profilePicture) {
      payload.profilePicture = generateAvatar(payload.userEmail);
    }

    const parsed = signupSchema.safeParse(payload);

    if (!parsed.success) {
      parsed.error.issues.forEach((err) => toast.error(err.message));
      return;
    }

    try {
      setLoading(true);
      await signupUser(parsed.data);
      toast.success("Account created successfully");
      navigate("/login");
    } catch {
      toast.error("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bgPrimary flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Create Account
          </h1>
          <p className="text-textMuted mt-1 text-sm">Start managing issues</p>
        </div>

        <div className="bg-surface border border-white/10 rounded-2xl p-6 shadow-depth2">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Field
              label="Name"
              icon={<User size={16} />}
              value={form.userName}
              onChange={(v) => setForm({ ...form, userName: v })}
            />

            <Field
              label="Email"
              type="email"
              icon={<Mail size={16} />}
              value={form.userEmail}
              onChange={(v) => setForm({ ...form, userEmail: v })}
            />

            <Field
              label="Password"
              type="password"
              icon={<Lock size={16} />}
              value={form.userPassword}
              onChange={(v) => setForm({ ...form, userPassword: v })}
            />

            <Field
              label="Profile Image URL (Optional)"
              icon={<Image size={16} />}
              value={form.profilePicture}
              onChange={(v) => setForm({ ...form, profilePicture: v })}
            />

            <div>
              <label className="text-xs text-textMuted mb-2 block uppercase tracking-wide">
                Role
              </label>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setRoleOpen(!roleOpen)}
                  className="w-full flex items-center justify-between px-4 h-10 rounded-xl bg-bgSecondary border border-white/10 hover:border-accent transition text-sm"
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
                        className="w-full text-left px-4 py-2.5 text-sm hover:bg-bgSecondary transition"
                      >
                        {role.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full h-10 rounded-xl bg-accent text-black font-semibold text-sm hover:opacity-90 transition"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-textMuted">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-accent font-medium hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, icon, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="text-xs text-textMuted mb-2 block uppercase tracking-wide">
        {label}
      </label>
      <div className="flex items-center gap-3 px-4 h-10 rounded-xl bg-bgSecondary border border-white/10 focus-within:border-accent transition">
        <span className="text-textMuted shrink-0">{icon}</span>
        <input
          type={type}
          className="flex-1 bg-transparent outline-none text-sm"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
