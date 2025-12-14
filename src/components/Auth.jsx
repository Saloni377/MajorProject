export default function Auth({ type }) {
  return (
    <section className="page auth-page">
      <h1>{type === "login" ? "Login" : "Register"}</h1>

      <form className="auth-form">
        {type === "register" && (
          <input type="text" placeholder="Full Name" />
        )}
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>
          {type === "login" ? "Login" : "Create Account"}
        </button>
      </form>
    </section>
  );
}
