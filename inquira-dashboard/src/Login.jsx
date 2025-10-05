import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css"; // You can create a shared CSS for auth forms

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add authentication logic here
    console.log("Logging in:", { email, password });
    alert("Login successful (demo)");
    navigate("/"); // Redirect to Workspace after login
  };

  return (
    <div className="auth-container">
      <h2>Login to Inquira</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
