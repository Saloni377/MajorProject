import { useNavigate } from "react-router-dom";

export default function Auth({ type }) {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (type === "login") {
      navigate("/dashboard");
      return;
    }

    navigate("/login");
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>{type === "login" ? "Sign In" : "Create Account"}</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          {type === "register" && (
            <input type="text" placeholder="Full Name" />
          )}
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">
            {type === "login" ? "Continue" : "Create Account"}
          </button>
        </form>
      </div>
    </section>
  );
}
