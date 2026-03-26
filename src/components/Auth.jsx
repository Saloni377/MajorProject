import { useNavigate } from "react-router-dom";

export default function Auth({ type }) {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="page auth-page">
      <h1>{type === "login" ? "Login" : "Register"}</h1>

      <form className="auth-form" onSubmit={handleSubmit}>
        {type === "register" && (
          <input type="text" placeholder="Full Name" required />
        )}
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">
          {type === "login" ? "Login" : "Create Account"}
        </button>
      </form>
    </section>
  );
}
