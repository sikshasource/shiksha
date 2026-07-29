import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./pages/Homepage";
import AboutUs from "./pages/AboutUs";
import ByDomain from "./pages/ByDomain";
import ByDegree from "./pages/ByDegree";
import ByTechnology from "./pages/ByTechnology";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ChatWidget from "./components/ChatWidget"; // ADD THIS
import CheatSheet from "./pages/CheatSheet";
import AtsResume from "./pages/AtsResume"; // ADDED
import Profile from "./pages/Profile"; // ADDED

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/LogIn" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/by-domain" element={<ByDomain />} />
        <Route path="/by-degree" element={<ByDegree />} />
        <Route path="/by-technology" element={<ByTechnology />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/cheatsheet" element={<CheatSheet />} />
        <Route path="/ats-resume" element={<AtsResume />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

      {/* Floating AI Widget (Global) */}
      <ChatWidget />
    </BrowserRouter>
  );
}

export default App;
