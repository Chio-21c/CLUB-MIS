// src/pages/Register.jsx
import { useState } from "react";
import "../styles/global.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://localhost:4000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form), // 👈 only name, email, password
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess("✅ Admin registered successfully!");
        setForm({ name: "", email: "", password: "" });
      } else {
        setError(data.message || "❌ Registration failed");
      }
    } catch {
      setError("⚠️ Error connecting to server");
    }
  };

  return (
    <div className="container">
      <h2>Register Admin</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <form onSubmit={handleRegister} className="form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Register Admin</button>
      </form>
    </div>
  );
}