import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();

    const user = loginUser({
      email,
      password,
      role,
    });

    if (!user) {
      alert("Invalid credentials or role mismatch.");
      return;
    }

    navigate(
      user.role === "admin"
        ? "/admin/dashboard"
        : "/student/dashboard"
    );
  };

  return (
    <div className="auth-shell">
      <form onSubmit={handleLogin} className="auth-card">
        <h1>LMS Project</h1>
        <p>Login as Student or Admin</p>

        <select
          value={role}
          onChange={(event) => setRole(event.target.value)}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">Login</button>

        <small>
          Student: student@lms.com / student123
          <br />
          Admin: admin@lms.com / admin123
        </small>

        <button
          type="button"
          className="link-btn"
          onClick={() => navigate("/signup")}
        >
          Create New Account
        </button>
      </form>
    </div>
  );
}

export default Login;
