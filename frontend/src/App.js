import React from "react";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadPage from "./pages/UploadPage";
import MyTracks from "./pages/MyTracks";
import Navbar from "./components/Navbar";
import "./styles.css";

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/mytracks" element={<MyTracks />} />
        {/* (optional) keep /upload route if you want separate page */}
      </Routes>
    </div>
  );
}
