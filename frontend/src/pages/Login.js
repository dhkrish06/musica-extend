import React, { useState } from "react";
import { login } from "../api/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await login(form);
    if (res.token) {
      localStorage.setItem("token", res.token);
      window.location.href = "/";
    } else {
      alert(res.message || "Login failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} /><br />
        <input placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
