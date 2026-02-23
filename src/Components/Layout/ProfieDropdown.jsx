import { useState, useRef, useEffect } from "react";
import useAuth from "../../Context/useAuth";
import { useNavigate } from "react-router-dom";

export default function ProfileDropdown() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  if (!user) return null;

  const generateAvatar = (email) => {
    const seed = encodeURIComponent(email.trim().toLowerCase());
    return `https://api.dicebear.com/7.x/personas/svg?seed=${seed}&mouth=smile&eyes=happy&backgroundColor=5C8374`;
  };

  const avatar = user.profilePicture || generateAvatar(user.userEmail);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 px-4 py-2.5 rounded-xl
        bg-surface border border-white/10
        hover:border-accent/40 hover:shadow-depth1 transition-all"
      >
        <img
          src={avatar}
          alt="profile"
          className="w-9 h-9 rounded-full object-cover"
        />
        <span className="hidden md:block font-medium">{user.userName}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-4 w-72 surface-elevated p-6 shadow-depth3 z-50">
          <div className="flex items-center gap-4 mb-6">
            <img
              src={avatar}
              alt="profile"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">{user.userName}</p>
              <p className="text-sm text-textMuted">{user.userEmail}</p>
            </div>
          </div>

          <div className="divider mb-6" />

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="btn-danger w-full"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
