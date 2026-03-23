import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import LandingPage from "./landingpage";
import App from "./App";
import ProjectDashboard from "./ProjectDashboard";

function Root() {
  // ─── App-wide phases ───────────────────────────────────────────
  // "landing"    → LandingPage (public marketing page)
  // "auth"       → App (login / register)
  // "newproject" → NewProject (create first project after login)
  // "dashboard"  → App dashboard / upload page (main product)
  // ───────────────────────────────────────────────────────────────
  const [phase,   setPhase]   = useState("landing");
  const [user,    setUser]    = useState(null);    // { name, email } set after login
  const [project, setProject] = useState(null);    // project data after creation

  // ── LandingPage "Get Started" → go to auth ──
  const handleGetStarted = () => setPhase("auth");

  // ── App calls this after successful login/register ──
  // Pass this as a prop to App: <App onAuthSuccess={handleAuthSuccess}/>
  const handleAuthSuccess = (userData) => {
    setUser(userData);      // e.g. { name: "Arjun", email: "arjun@..." }
    setPhase("newproject");
  };

  // ── NewProject calls this after project is created ──
  const handleProjectCreated = (projectData) => {
    setProject(projectData);
    setPhase("dashboard");
  };

  // ── Render the right phase ──
  switch (phase) {

    case "landing":
      return (
        <LandingPage
          onGetStarted={handleGetStarted}
        />
      );

    case "auth":
      return (
        <App
          onAuthSuccess={handleAuthSuccess}
        />
      );

    case "newproject":
      return (
        <ProjectDashboard
          user={user}
          onProjectCreated={handleProjectCreated}
        />
      );

    case "dashboard":
      return (
        <App
          user={user}
          project={project}
          startInDashboard={true}
        />
      );

    default:
      return (
        <LandingPage
          onGetStarted={handleGetStarted}
        />
      );
  }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Root />);