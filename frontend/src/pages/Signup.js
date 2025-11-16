import React, { useState } from "react";
import { signup } from "../api/api";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await signup(form);
    alert(res.message || JSON.stringify(res));
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Signup</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} /><br />
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} /><br />
        <input placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} /><br />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
