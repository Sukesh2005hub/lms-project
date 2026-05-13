import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../services/authService";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const navigate = useNavigate();

  const handleSignup = (event) => {
    event.preventDefault();

    const result = signupUser({
      name,
      email,
      password,
      role,
    });

    alert(result.message);

    if (result.ok) {
      navigate("/");
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={handleSignup} className="auth-card">
        <h1>Create LMS Account</h1>
        <p>Choose student or admin role</p>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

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

        <select
          value={role}
          onChange={(event) => setRole(event.target.value)}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Create Account</button>

        <button
          type="button"
          className="link-btn"
          onClick={() => navigate("/")}
        >
          Back to Login
        </button>
      </form>
    </div>
  );
}

export default Signup;
