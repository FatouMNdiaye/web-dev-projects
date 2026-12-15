import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest, saveAuth } from "../utils/api";
import "../styles/auth.css";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        // Login request
        const data = await apiRequest("/api/auth/login", "POST", {
          email: email,
          password: password,
        });

        // Save token and user in localStorage
        saveAuth(data.token, data.user);

        // Go to admin dashboard or home page
        if (data.user.role === "Admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        // Register request
        const data = await apiRequest("/api/auth/register", "POST", {
          name: name,
          email: email,
          password: password,
        });

        // Save token and user, then go to home
        saveAuth(data.token, data.user);
        setMessage("Account created successfully. You are now logged in.");
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <section className="auth-card">
        <p className="eyebrow">SUNUFLOOD ACCOUNT</p>

        <h1>{isLogin ? "Login" : "Create an Account"}</h1>

        <p>
          {isLogin
            ? "Sign in to your SunuFlood account."
            : "Create an account to report flood situations."}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </>
          )}

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}

        <p className="auth-link">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
              setError("");
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>

        {/* {isLogin && (
          <p className="field-help" style={{ marginTop: "12px" }}>
            Demo admin: admin@sunuflood.sn / admin123
          </p>
        )} */}
      </section>
    </main>
  );
}

export default Auth;
