import { Search, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../Context/useAuth";
import ProfileDropdown from "../Layout/ProfieDropdown";

export default function TopNavbar({ title, search, setSearch }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const isOwner = user?.userRole === "PROJECT_OWNER";

  return (
    <div className="page-container pt-4 pb-2">
      <div className="flex items-center justify-between gap-6">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

        <div className="flex items-center gap-4">
          {isOwner && (
            <>
              <button
                onClick={() => navigate("/owner/create-project")}
                className="btn-primary flex items-center gap-2 px-5 h-10"
              >
                <Plus size={16} strokeWidth={2.2} />
                Create Project
              </button>

              <button
                onClick={() => navigate("/owner/create-issue")}
                className="btn-outline flex items-center gap-2 px-5 h-10"
              >
                <Plus size={15} strokeWidth={2} />
                Create Issue
              </button>
            </>
          )}

          <ProfileDropdown />
        </div>
      </div>

      {typeof search !== "undefined" && (
        <div className="mt-4 max-w-md">
          <div className="relative">
            <Search
              size={18}
              strokeWidth={2}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none"
            />

            <input
              type="text"
              placeholder="Search issues..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-11 pl-12 pr-4 rounded-xl bg-bgSecondary border border-white/10 text-sm focus:outline-none focus:border-accent transition-all duration-200"
            />
          </div>
        </div>
      )}

      <div className="mt-4 h-px bg-white/10" />
    </div>
  );
}
