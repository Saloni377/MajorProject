import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Modal from "./Modal";
import { loginUser, registerUser, saveAuthSession } from "../services/authService";

export default function AuthModal({ type }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isLogin = type === "login";
  const title = isLogin ? "Log In" : "Register";
  const destinationType = isLogin ? "register" : "login";

  const close = () => {
    navigate(-1);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const payload = isLogin
        ? { email, password }
        : { name, email, password };

      const response = isLogin
        ? await loginUser(payload)
        : await registerUser(payload);

      saveAuthSession(response);
      navigate("/dashboard", { replace: true });
    } catch (submitError) {
      setError(submitError.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal title={title} onClose={close}>
      <form onSubmit={handleSubmit} className="space-y-3">
        {!isLogin && (
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Full Name</span>
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200/70 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500"
            />
          </label>
        )}

        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Email</span>
          <input
            type="email"
            required
            placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200/70 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Password</span>
          <input
            type="password"
            required
              minLength={8}
            placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200/70 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-indigo-600"
        >
          {submitting ? "Please wait..." : isLogin ? "Log In" : "Create Account"}
        </button>

        <p className="text-center text-sm text-slate-600">
          {isLogin ? "No account yet?" : "Already have an account?"} {" "}
          <Link
            to={`/${destinationType}`}
            state={{ backgroundLocation: location.state?.backgroundLocation || location }}
            className="font-semibold text-indigo-600"
          >
            {isLogin ? "Register" : "Log In"}
          </Link>
        </p>
      </form>
    </Modal>
  );
}
