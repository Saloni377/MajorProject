import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUser, registerUser, saveAuthSession } from "../services/authService";

export default function Auth({ type }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isLogin = type === "login";
  const destinationType = isLogin ? "register" : "login";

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
    <section className="page auth-page">
      <h1>{isLogin ? "Login" : "Register"}</h1>

      <form className="auth-form" onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : isLogin ? "Login" : "Create Account"}
        </button>

        <p className="text-sm text-slate-600">
          {isLogin ? "No account yet?" : "Already have an account?"} {" "}
          <Link
            to={`/${destinationType}`}
            state={{ backgroundLocation: location.state?.backgroundLocation || location }}
            className="text-indigo-600"
          >
            {isLogin ? "Register" : "Login"}
          </Link>
        </p>
      </form>
    </section>
  );
}
