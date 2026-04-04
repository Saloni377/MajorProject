import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { clearAuthSession, getAuthSession } from "../services/authService";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getAuthSession();
  const isLoggedIn = Boolean(session?.token);
  const baseLink =
    "relative px-1 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900";
  const underline =
    "after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-indigo-500";

  const handleLogout = () => {
    clearAuthSession();
    navigate("/", { replace: true });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-6">
        <div className="absolute inset-x-0 top-0 -z-10 h-[76px] bg-white/70 backdrop-blur border-b border-slate-200/60 shadow-sm" />

        <Link to="/" className="flex items-center gap-3 text-slate-900">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500 text-sm font-extrabold text-white shadow-sm">
            AI
          </span>
          <span className="text-lg font-extrabold tracking-tight">AI Wellness</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${baseLink} ${isActive ? underline : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/how-it-works"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? underline : ""}`
            }
          >
            How It Works
          </NavLink>
          <NavLink
            to="/features"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? underline : ""}`
            }
          >
            Features
          </NavLink>
          <NavLink
            to="/success-stories"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? underline : ""}`
            }
          >
            Success Stories
          </NavLink>
          <NavLink
            to="/podcasts"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? underline : ""}`
            }
          >
            Blog
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link
                to="/dashboard"
                className="hidden rounded-xl border border-slate-300/80 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-white md:inline-flex"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                state={{ backgroundLocation: location }}
                className="hidden rounded-xl border border-slate-300/80 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-white md:inline-flex"
              >
                Log In
              </Link>
              <Link
                to="/register"
                state={{ backgroundLocation: location }}
                className="inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
