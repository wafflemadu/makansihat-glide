import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Toaster } from "./components/Toast";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import AddMeal from "./pages/AddMeal";
import Portion from "./pages/Portion";
import Result from "./pages/Result";
import Progress from "./pages/Progress";
import ProfileForm from "./pages/ProfileForm";
import Welcome from "./pages/Welcome";
import Disclaimer from "./pages/Disclaimer";
import Reminders from "./pages/Reminders";
import Better from "./pages/Better";
import Scan from "./pages/Scan";
import Report from "./pages/Report";
import ReportSummary from "./pages/ReportSummary";
import SignUp from "./pages/SignUp";
import { readLocal, ONBOARDED_KEY } from "./components/local";

/** First visit on this device: start at 01 Welcome. Every screen opens at the top. */
function RouteEffects() {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (location.pathname === "/" && !readLocal(ONBOARDED_KEY, false)) navigate("/welcome", { replace: true });
  }, [location.pathname, navigate]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

// Screens follow the Figma file "MakanSihat UI" (01–16). Each page draws its own frame, top bar and bottom nav.
export default function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile/new" element={<ProfileForm />} />
        <Route path="/add" element={<AddMeal />} />
        <Route path="/portion" element={<Portion />} />
        <Route path="/result" element={<Result />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/better" element={<Better />} />
        <Route path="/report" element={<Report />} />
        <Route path="/report-summary" element={<ReportSummary />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
