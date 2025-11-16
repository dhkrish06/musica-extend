// frontend/src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <header className="navbar">
      <div className="brand">MusicaExtend</div>
      <nav>
        <Link to="/">Home</Link>
        {" "}
        <Link to="/mytracks">My Tracks</Link>
        {!token ? (
          <>
            {" "}<Link to="/signup">Signup</Link>
            {" "}<Link to="/login">Login</Link>
          </>
        ) : (
          <button className="btn small" onClick={logout}>Logout</button>
        )}
      </nav>
    </header>
  );
}
