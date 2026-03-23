/**
 * NewProject.jsx — IcebergTech iCAD
 * ─────────────────────────────────────────────────────────────────────────
 * Default export : NewProject  — dashboard shown after login
 * Named export   : ProjectHeader — banner for the top of Upload page
 *
 * Props (NewProject):
 *   user               — { name, email } from auth
 *   onProjectCreated   — called with projectData → parent navigates to upload
 *
 * Usage of ProjectHeader in your Upload/App page:
 *   import { ProjectHeader } from "./NewProject";
 *   <ProjectHeader project={project} user={user} />
 * ─────────────────────────────────────────────────────────────────────────
 */

import React, { useState, useEffect } from "react";
import {
  FolderOpen, Plus, Building2, Calendar, Hash,
  ChevronRight, CheckCircle, AlertCircle, X,
  User, Mail, Clock, LogOut, Cpu, Layers,
  BarChart3, ArrowRight, FolderPlus, Sparkles,
} from "lucide-react";
import logoSrc from "./assets/Finaltechlogo.jpg";

/* ── helpers ── */
const genCode = () => {
  const y = new Date().getFullYear().toString().slice(-2);
  const r = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `ICAD-${y}-${r}`;
};
const fmtDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

/* ── data ── */
const BUILDING_TYPES = [
  { id: "office", icon: "🏢", label: "Office" },
  { id: "residential", icon: "🏠", label: "Residential" },
  { id: "hospital", icon: "🏥", label: "Hospital" },
  { id: "mall", icon: "🛍️", label: "Retail/Mall" },
  { id: "industrial", icon: "🏭", label: "Industrial" },
  { id: "datacenter", icon: "🖥️", label: "Data Centre" },
  { id: "hotel", icon: "🏨", label: "Hotel" },
  { id: "education", icon: "🎓", label: "Education" },
  { id: "other", icon: "🏗️", label: "Other" },
];
const CITIES = ["Chennai", "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Kolkata", "Pune", "Ahmedabad", "Coimbatore", "Kochi", "Other"];

/* ═══════════════════════════════════════════════════════════
   CSS
═══════════════════════════════════════════════════════════ */
const NP_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');

.np-root,
.np-root *,
.np-root *::before,
.np-root *::after { box-sizing: border-box; margin: 0; padding: 0; }

.np-root {
  font-family: 'Poppins', sans-serif;
  min-height: 100vh;
  display: flex; flex-direction: column;
  background: linear-gradient(145deg, #0c1220, #111827 50%, #0f172a);
}

/* ── TOP NAV ── */
.np-nav {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2.5rem; height: 64px;
  background: rgba(13,20,38,.95);
  border-bottom: 1px solid rgba(99,102,241,.15);
  backdrop-filter: blur(18px);
  position: sticky; top: 0; z-index: 100; flex-shrink: 0;
}
.np-nav-logo { display: flex; align-items: center; gap: 10px; }
.np-nav-logo img { height: 34px; width: auto; object-fit: contain; border-radius: 6px; }
.np-nav-logo-name { font-size: .95rem; font-weight: 800; color: #f1f5f9; }
.np-nav-logo-sub  { font-size: .55rem; font-weight: 700; color: #06b6d4; letter-spacing: 1.6px; text-transform: uppercase; }
.np-nav-tag {
  padding: 5px 14px; border-radius: 99px;
  background: rgba(6,182,212,.1); border: 1px solid rgba(6,182,212,.25);
  font-size: .7rem; font-weight: 700; color: #22d3ee; letter-spacing: .8px;
}

/* ── BODY LAYOUT ── */
.np-body {
  display: grid;
  grid-template-columns: 260px 1fr;
  flex: 1; min-height: 0;
}

/* ── LEFT SIDEBAR ── */
.np-side {
  background: rgba(10,16,30,.98);
  border-right: 1px solid rgba(99,102,241,.12);
  display: flex; flex-direction: column;
  padding: 2rem 1.4rem; gap: 0;
  min-height: calc(100vh - 64px);
}

/* User card */
.np-user-card {
  background: linear-gradient(135deg, rgba(99,102,241,.14), rgba(6,182,212,.08));
  border: 1.5px solid rgba(99,102,241,.22);
  border-radius: 16px; padding: 1.4rem;
  margin-bottom: 1.8rem;
}
.np-user-ava {
  width: 52px; height: 52px; border-radius: 50%;
  background: linear-gradient(135deg, #06b6d4, #6366f1);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.3rem; font-weight: 800; color: #fff;
  margin-bottom: .9rem;
  box-shadow: 0 4px 16px rgba(99,102,241,.38);
}
.np-user-name { font-size: .95rem; font-weight: 700; color: #f1f5f9; margin-bottom: 2px; }
.np-user-role { font-size: .68rem; font-weight: 700; color: #06b6d4; letter-spacing: .8px; text-transform: uppercase; margin-bottom: .9rem; }
.np-user-detail { display: flex; align-items: center; gap: 7px; font-size: .73rem; color: #64748b; margin-bottom: .4rem; }
.np-user-detail svg { flex-shrink: 0; color: #475569; }

/* Stats */
.np-side-stats {
  display: grid; grid-template-columns: 1fr 1fr; gap: .7rem;
  margin-bottom: 1.8rem;
}
.np-stat-box {
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.07);
  border-radius: 12px; padding: .85rem .7rem; text-align: center;
}
.np-stat-num { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 700; color: #e2e8f0; line-height: 1; }
.np-stat-lbl { font-size: .6rem; font-weight: 600; color: #475569; margin-top: 3px; text-transform: uppercase; letter-spacing: .6px; }

/* Nav links */
.np-side-nav { display: flex; flex-direction: column; gap: .3rem; flex: 1; }
.np-side-link {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px; border-radius: 10px;
  font-size: .84rem; font-weight: 600; color: #475569;
  cursor: pointer; transition: all .2s; border: none; background: none; text-align: left;
}
.np-side-link:hover { background: rgba(99,102,241,.08); color: #a5b4fc; }
.np-side-link.active { background: rgba(99,102,241,.15); color: #a5b4fc; border: 1px solid rgba(99,102,241,.22); }
.np-side-badge {
  margin-left: auto; background: linear-gradient(135deg,#06b6d4,#6366f1);
  color: #fff; font-size: .62rem; font-weight: 700;
  padding: 2px 8px; border-radius: 99px; min-width: 20px; text-align: center;
}

.np-logout {
  display: flex; align-items: center; gap: 9px;
  padding: 10px 14px; border-radius: 10px;
  font-size: .84rem; font-weight: 600; color: #475569;
  cursor: pointer; transition: all .2s; border: none; background: none;
  margin-top: auto; padding-top: 1rem;
}
.np-logout:hover { background: rgba(244,63,94,.08); color: #f87171; }

/* ── MAIN AREA ── */
.np-main { padding: 2.5rem 3rem; overflow-y: auto; }

.np-main-hdr {
  display: flex; align-items: flex-start; justify-content: space-between;
  margin-bottom: 2.5rem; flex-wrap: wrap; gap: 1rem;
}
.np-main-title { font-family: 'Playfair Display', serif; font-size: 1.9rem; color: #f1f5f9; margin-bottom: .3rem; }
.np-main-sub { font-size: .88rem; color: #475569; line-height: 1.6; }

.np-create-btn {
  display: inline-flex; align-items: center; gap: 9px;
  padding: 13px 26px; border-radius: 13px;
  background: linear-gradient(135deg, #06b6d4, #6366f1);
  color: #fff; font-family: 'Poppins', sans-serif;
  font-size: .9rem; font-weight: 700; border: none; cursor: pointer;
  box-shadow: 0 6px 24px rgba(99,102,241,.4); transition: all .25s; flex-shrink: 0;
}
.np-create-btn:hover { filter: brightness(1.09); transform: translateY(-2px); box-shadow: 0 10px 32px rgba(99,102,241,.52); }

/* Empty state */
.np-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 5rem 2rem; text-align: center;
  border: 2px dashed rgba(99,102,241,.2); border-radius: 24px;
  background: rgba(255,255,255,.015);
  animation: npFadeUp .6s ease both;
}
@keyframes npFadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
.np-empty-ico {
  width: 80px; height: 80px; border-radius: 22px;
  background: linear-gradient(135deg, rgba(99,102,241,.2), rgba(6,182,212,.15));
  border: 2px solid rgba(99,102,241,.2);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 1.5rem;
}
.np-empty h3 { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: #e2e8f0; margin-bottom: .6rem; }
.np-empty p  { font-size: .88rem; color: #475569; max-width: 340px; line-height: 1.7; margin-bottom: 1.8rem; }

/* Projects grid */
.np-projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.5rem;
}

/* Project card */
.np-proj-card {
  background: rgba(19,28,46,.92);
  border: 1.5px solid rgba(99,102,241,.14);
  border-radius: 18px; padding: 1.6rem;
  cursor: pointer; transition: all .28s;
  animation: npFadeUp .5s ease both;
  position: relative; overflow: hidden;
}
.np-proj-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, #06b6d4, #6366f1, #8b5cf6);
  opacity: 0; transition: opacity .3s;
}
.np-proj-card:hover { transform: translateY(-5px); border-color: rgba(99,102,241,.35); box-shadow: 0 16px 48px rgba(0,0,0,.35); }
.np-proj-card:hover::before { opacity: 1; }
.np-proj-card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 1rem; }
.np-proj-icon {
  width: 46px; height: 46px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center; font-size: 1.35rem;
  background: rgba(99,102,241,.12); border: 1px solid rgba(99,102,241,.2);
}
.np-proj-status {
  padding: 4px 11px; border-radius: 99px; font-size: .6rem; font-weight: 700;
  letter-spacing: .8px; text-transform: uppercase;
}
.np-proj-status.active { background: rgba(16,185,129,.12); color: #34d399; border: 1px solid rgba(16,185,129,.25); }
.np-proj-name { font-size: .98rem; font-weight: 700; color: #e2e8f0; margin-bottom: .3rem; line-height: 1.35; }
.np-proj-code { font-size: .66rem; font-weight: 700; color: #475569; letter-spacing: 1px; font-family: 'Courier New', monospace; margin-bottom: .9rem; }
.np-proj-meta { display: flex; flex-direction: column; gap: .35rem; margin-bottom: 1.2rem; }
.np-proj-meta-row { display: flex; align-items: center; gap: 7px; font-size: .77rem; color: #64748b; }
.np-proj-meta-row svg { flex-shrink: 0; color: #334155; }
.np-proj-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 1rem; border-top: 1px solid rgba(255,255,255,.05);
}
.np-proj-date { font-size: .67rem; color: #334155; font-weight: 500; }
.np-open-btn {
  display: flex; align-items: center; gap: 5px;
  font-size: .74rem; font-weight: 700; color: #6366f1;
  background: rgba(99,102,241,.1); border: 1px solid rgba(99,102,241,.2);
  padding: 5px 12px; border-radius: 99px; cursor: pointer; transition: all .2s;
}
.np-open-btn:hover { background: rgba(99,102,241,.22); color: #a5b4fc; }

/* ── MODAL ── */
.np-overlay {
  position: fixed; inset: 0; z-index: 999;
  background: rgba(0,0,0,.72); backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center; padding: 1.5rem;
  animation: npFadeIn .25s ease both;
}
@keyframes npFadeIn { from{opacity:0} to{opacity:1} }
.np-modal {
  background: linear-gradient(145deg, #131c2e, #1a2540);
  border: 1.5px solid rgba(99,102,241,.22); border-radius: 24px; padding: 2.5rem;
  width: 100%; max-width: 560px;
  box-shadow: 0 40px 100px rgba(0,0,0,.55);
  animation: npModalPop .35s cubic-bezier(.16,.84,.44,1) both;
  max-height: 90vh; overflow-y: auto;
}
@keyframes npModalPop { from{opacity:0;transform:scale(.9) translateY(20px)} to{opacity:1;transform:none} }
.np-modal-hdr { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem; }
.np-modal-title { font-family: 'Playfair Display', serif; font-size: 1.5rem; color: #f1f5f9; }
.np-modal-close {
  width: 36px; height: 36px; border-radius: 50%;
  background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; color: #64748b; transition: all .2s;
}
.np-modal-close:hover { background: rgba(244,63,94,.1); color: #f87171; border-color: rgba(244,63,94,.3); }

/* Modal fields */
.np-mfield { margin-bottom: 1.2rem; }
.np-mfield label {
  display: block; font-size: .68rem; font-weight: 700;
  color: #94a3b8; letter-spacing: 1.2px; text-transform: uppercase; margin-bottom: 7px;
}
.np-mfield label .req { color: #f43f5e; margin-left: 3px; }
.np-minput, .np-mselect, .np-mtextarea {
  width: 100%; background: rgba(255,255,255,.05);
  border: 1.5px solid rgba(99,102,241,.2); color: #e2e8f0;
  padding: 11px 15px; border-radius: 11px;
  font-family: 'Poppins', sans-serif; font-size: .9rem;
  outline: none; transition: all .2s; appearance: none;
}
.np-minput::placeholder, .np-mtextarea::placeholder { color: #334155; }
.np-minput:focus, .np-mselect:focus, .np-mtextarea:focus {
  border-color: #6366f1; background: rgba(99,102,241,.08);
  box-shadow: 0 0 0 3px rgba(99,102,241,.15);
}
.np-minput.err { border-color: #f43f5e; box-shadow: 0 0 0 3px rgba(244,63,94,.12); }
.np-mselect { cursor: pointer; }
.np-mselect option { background: #1a2540; color: #e2e8f0; }
.np-mtextarea { resize: vertical; min-height: 80px; line-height: 1.6; }
.np-mfield-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.np-merr { display: flex; align-items: center; gap: 5px; font-size: .72rem; color: #f87171; margin-top: 5px; }
.np-mhint { font-size: .68rem; color: #334155; margin-top: 4px; }

/* Building type grid in modal */
.np-bt-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: .6rem; }
.np-bt-btn {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  padding: .85rem .5rem; border-radius: 11px;
  border: 1.5px solid rgba(255,255,255,.07);
  background: rgba(255,255,255,.03);
  cursor: pointer; transition: all .2s;
  color: #475569; font-size: .72rem; font-weight: 700; text-align: center;
  font-family: 'Poppins', sans-serif;
}
.np-bt-btn:hover { border-color: rgba(99,102,241,.3); background: rgba(99,102,241,.07); color: #a5b4fc; }
.np-bt-btn.sel { border-color: #6366f1; background: rgba(99,102,241,.15); color: #a5b4fc; box-shadow: 0 3px 14px rgba(99,102,241,.22); }
.np-bt-btn span { font-size: 1.3rem; }

/* Modal actions */
.np-mactions {
  display: flex; align-items: center; justify-content: flex-end;
  gap: .85rem; margin-top: 2rem; padding-top: 1.5rem;
  border-top: 1px solid rgba(255,255,255,.06);
}
.np-mbtn-ghost {
  padding: 11px 22px; border-radius: 10px;
  background: transparent; border: 1.5px solid rgba(255,255,255,.1);
  color: #64748b; font-family: 'Poppins', sans-serif;
  font-size: .88rem; font-weight: 600; cursor: pointer; transition: all .2s;
}
.np-mbtn-ghost:hover { border-color: rgba(255,255,255,.2); color: #94a3b8; }
.np-mbtn-primary {
  display: flex; align-items: center; gap: 8px;
  padding: 12px 28px; border-radius: 10px;
  background: linear-gradient(135deg, #06b6d4, #6366f1);
  color: #fff; font-family: 'Poppins', sans-serif;
  font-size: .92rem; font-weight: 700; border: none; cursor: pointer;
  box-shadow: 0 5px 20px rgba(99,102,241,.38); transition: all .25s;
}
.np-mbtn-primary:hover { filter: brightness(1.08); transform: translateY(-1px); }
.np-mbtn-primary:disabled { opacity: .5; cursor: not-allowed; transform: none; }

/* ── SUCCESS TOAST ── */
.np-toast-overlay {
  position: fixed; inset: 0; z-index: 1999;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,.75); backdrop-filter: blur(10px);
  animation: npFadeIn .3s ease both;
}
.np-toast {
  background: linear-gradient(145deg, #131c2e, #1a2540);
  border: 2px solid rgba(16,185,129,.4);
  border-radius: 24px; padding: 3rem; text-align: center;
  max-width: 420px; width: 90%;
  box-shadow: 0 40px 100px rgba(0,0,0,.55);
  animation: npModalPop .4s cubic-bezier(.16,.84,.44,1) both;
}
.np-toast-ico {
  width: 76px; height: 76px; border-radius: 50%; margin: 0 auto 1.4rem;
  background: linear-gradient(135deg, #10b981, #059669);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 8px 28px rgba(16,185,129,.5), 0 0 0 10px rgba(16,185,129,.1);
  animation: npBounce .55s cubic-bezier(.36,.07,.19,.97) .1s both;
}
@keyframes npBounce { 0%{transform:scale(0)} 60%{transform:scale(1.15)} 80%{transform:scale(.95)} 100%{transform:scale(1)} }
.np-toast h3 { font-family: 'Playfair Display', serif; font-size: 1.6rem; color: #f1f5f9; margin-bottom: .5rem; }
.np-toast p  { font-size: .88rem; color: #64748b; line-height: 1.65; margin-bottom: 1.8rem; }
.np-toast-code {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 5px 16px; border-radius: 99px; margin-bottom: 1.2rem;
  background: rgba(6,182,212,.1); border: 1.5px solid rgba(6,182,212,.3);
  font-size: .7rem; font-weight: 700; color: #22d3ee;
  font-family: 'Courier New', monospace; letter-spacing: 1.5px;
}
.np-toast-bar { height: 4px; border-radius: 99px; background: rgba(255,255,255,.07); overflow: hidden; margin-bottom: 1.5rem; }
.np-toast-bar-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg,#10b981,#06b6d4); animation: npBar 3s linear forwards; }
@keyframes npBar { from{width:100%} to{width:0%} }
.np-toast-goto {
  display: flex; align-items: center; justify-content: center; gap: 9px;
  width: 100%; padding: 13px; border-radius: 11px;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #fff; font-family: 'Poppins', sans-serif;
  font-size: .95rem; font-weight: 700; border: none; cursor: pointer;
  box-shadow: 0 5px 18px rgba(16,185,129,.38); transition: all .25s;
}
.np-toast-goto:hover { filter: brightness(1.08); transform: translateY(-1px); }

/* ── RESPONSIVE ── */
@media (max-width: 780px) {
  .np-body { grid-template-columns: 1fr; }
  .np-side { display: none; }
  .np-main { padding: 1.5rem; }
  .np-mfield-row { grid-template-columns: 1fr; }
}
`;

/* ═══════════════════════════════════════════════════════════
   DEFAULT EXPORT — Dashboard
═══════════════════════════════════════════════════════════ */
export default function NewProject({ user = { name: "Engineer", email: "user@icad.in" }, onProjectCreated }) {

  const [projects, setProjects] = useState([]);

  const [loggedUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : user;
  });

  const handleSignOut = () => {
    localStorage.removeItem("user");   // remove logged-in user
    window.location.href = "/login.html"; // redirect to login page
  };

  const storageKey = `icad_projects_${user?.email}`;
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [newProj, setNewProj] = useState(null);
  const [submitting, setSub] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [confirmDelete, setConfirmDelete] = useState(null); // holds project to delete

  const [form, setForm] = useState({
    name: "",
    description: ""
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      setProjects(saved);
    } catch {
      setProjects([]);
    }
  }, [storageKey]);

  /* CSS */
  useEffect(() => {
    let el = document.getElementById("np-css");
    if (!el) { el = document.createElement("style"); el.id = "np-css"; document.head.appendChild(el); }
    el.textContent = NP_CSS;
    return () => el?.parentNode?.removeChild(el);
  }, []);

  /* Persist */
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(projects));
  }, [projects, storageKey]);

  /* Auto-navigate */
  useEffect(() => {
    if (!showSuccess || !newProj) return;
    const t = setTimeout(() => navigate(newProj), 3100);
    return () => clearTimeout(t);
  }, [showSuccess, newProj]);

  const setF = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Project name is required";
    return e;
  };

  const handleCreate = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSub(true);
    setTimeout(() => {
      const proj = {
        id: Date.now(),
        name: form.name,
        description: form.description,
        code: genCode(),
        createdAt: new Date().toISOString(),
        status: "active",
        owner: user.email,
        progress: "Upload",
        lastStep: "0",
      };
      setProjects(p => [proj, ...p]);
      setNewProj(proj);
      setSub(false);
      setShowModal(false);
      setShowSuccess(true);
    }, 1000);
  };

  const navigate = (proj) => { setShowSuccess(false); onProjectCreated?.(proj); };

  const openModal = () => {
    setForm({ name: "", code: genCode(), buildingType: "", city: "", area: "", floors: "1", description: "" });
    setErrors({});
    setShowModal(true);
  };

  const filteredProjects = projects
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  return (
    <div className="np-root">

      {/* NAV */}
      <nav className="np-nav">
        <div className="np-nav-logo">
          <img src={logoSrc} alt="IcebergTech" />
          <div>
            <div className="np-nav-logo-name">IcebergTech</div>
            <div className="np-nav-logo-sub">iCAD · HVAC</div>
          </div>
        </div>
        <span className="np-nav-tag">Projects Dashboard</span>
      </nav>

      <div className="np-body">

        {/* SIDEBAR */}
        <aside className="np-side">
          <div className="np-user-card">
            <div className="np-user-ava">
              {(user?.firstName || user?.name || "U").trim().charAt(0).toUpperCase()}
            </div>
            <div className="np-user-name">{user?.name}</div>
            <div className="np-user-role">{user?.role}</div>
            <div className="np-user-detail"><Mail size={12} />{user?.email}</div>
            <div className="np-user-detail"><Clock size={12} />Logged in user</div>
          </div>

          <div className="np-side-stats">
            <div className="np-stat-box">
              <div className="np-stat-num">{projects.length}</div>
              <div className="np-stat-lbl">Projects</div>
            </div>
            <div className="np-stat-box">
              <div className="np-stat-num">{projects.filter(p => p.status === "active").length}</div>
              <div className="np-stat-lbl">Active</div>
            </div>
            <div className="np-stat-box">
              <div className="np-stat-num">{projects.reduce((a, p) => a + (Number(p.area) || 0), 0).toLocaleString()}</div>
              <div className="np-stat-lbl">Total m²</div>
            </div>
            <div className="np-stat-box">
              <div className="np-stat-num">{[...new Set(projects.map(p => p.city).filter(Boolean))].length || 0}</div>
              <div className="np-stat-lbl">Cities</div>
            </div>
          </div>

          <div className="np-side-nav">
            <button className="np-side-link active">
              <FolderOpen size={16} /> My Projects
            </button>
            <button
              className="np-side-link"
              onClick={() => setShowProfile(true)}
            >
              <User size={16} /> Profile
            </button>
          </div>

          <button
            className="np-logout"
            onClick={() => {
              localStorage.removeItem("icad_user");
              window.location.href = "";
            }}
          >
            <LogOut size={15} /> Sign Out
          </button>
        </aside>

        {/* MAIN */}
        <main className="np-main">
          <div className="np-main-hdr">
            <div>
              <div className="np-main-title">
                {projects.length === 0
                  ? `Welcome, ${user?.firstName || user?.name?.split(" ")[0] || "User"}! 👋`
                  : "My Projects"}
              </div>
              <div className="np-main-sub">
                {projects.length === 0
                  ? "Get started by creating your first ICAD project."
                  : `${projects.length} project${projects.length !== 1 ? "s" : ""} · Click any card to open`}
              </div>

              {projects.length > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: ".75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>

                  {/* Search */}
                  <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
                    <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: ".9rem", pointerEvents: "none" }}>🔍</span>
                    <input
                      placeholder="Search projects..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      style={{ width: "100%", background: "rgba(255,255,255,.05)", border: "1px solid rgba(99,102,241,.2)", color: "#e2e8f0", padding: "9px 13px 9px 36px", borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: ".85rem", outline: "none" }}
                    />
                  </div>

                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(99,102,241,.2)", color: "#e2e8f0", padding: "9px 13px", borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: ".85rem", outline: "none", cursor: "pointer" }}
                  >
                    <option value="newest" style={{ background: "#1a2540" }}>Newest First</option>
                    <option value="oldest" style={{ background: "#1a2540" }}>Oldest First</option>
                    <option value="name" style={{ background: "#1a2540" }}>Name A–Z</option>
                  </select>

                </div>
              )}
            </div>
            <button className="np-create-btn" onClick={openModal}>
              <Plus size={18} /> Create New Project
            </button>
          </div>
          {/* EMPTY STATE */}
          {projects.length === 0 && (
            <div className="np-empty">
              <div className="np-empty-ico"><FolderPlus size={36} color="#6366f1" /></div>
              <h3>Create your first project</h3>
              <p>Each project holds your CAD file, room detection results and HVAC heat load analysis.</p>
              <button className="np-create-btn" onClick={openModal}>
                <Sparkles size={17} /> Create Your First Project
              </button>
            </div>
          )}

          {/* PROJECTS GRID */}
          {filteredProjects.length > 0 && (
            <div className="np-projects-grid">
              {filteredProjects.map((p, i) => (
                <div key={p.id} className="np-proj-card"
                  style={{ animationDelay: `${i * 0.07}s` }}
                  onClick={() => navigate(p)}>
                  <div className="np-proj-card-top">
                    <div className="np-proj-icon">{BUILDING_TYPES.find(b => b.id === p.buildingType)?.icon || "🏗️"}</div>
                    <span className={`np-proj-status ${p.status}`}>{p.status}</span>
                  </div>
                  <div className="np-proj-name">{p.name}</div>
                  <div className="np-proj-code">{p.code}</div>
                  <div className="np-proj-meta">
                    {p.buildingType && <div className="np-proj-meta-row"><Building2 size={13} />{BUILDING_TYPES.find(b => b.id === p.buildingType)?.label} · {p.city}</div>}
                    {p.area && <div className="np-proj-meta-row"><BarChart3 size={13} />{Number(p.area).toLocaleString()} m² · {p.floors} floor{p.floors !== "1" ? "s" : ""}</div>}
                  </div>
                  <div className="np-proj-foot">
                    <span className="np-proj-date">{fmtDate(p.createdAt)}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <button
                        className="np-open-btn"
                        onClick={e => { e.stopPropagation(); navigate(p); }}
                      >
                        Open <ChevronRight size={13} />
                      </button>
                      <button
                        onClick={e => { e.stopPropagation(); setConfirmDelete(p); }}
                        style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 99, fontSize: ".74rem", fontWeight: 700, background: "rgba(244,63,94,.08)", border: "1px solid rgba(244,63,94,.2)", color: "#f87171", cursor: "pointer", transition: "all .2s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(244,63,94,.2)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(244,63,94,.08)"}
                      >
                        <X size={12} /> Delete
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* No search results */}
          {projects.length > 0 && filteredProjects.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem", color: "#475569", fontSize: ".9rem" }}>
              No projects match "<strong style={{ color: "" }}>{search}</strong>"
            </div>
          )}
        </main>
        {/* ── PROFILE PAGE ── */}
        {showProfile && (
          <div className="np-overlay" onClick={e => { if (e.target === e.currentTarget) setShowProfile(false); }}>
            <div className="np-modal" style={{ maxWidth: 500 }}>

              <div className="np-modal-hdr">
                <div className="np-modal-title">My Profile</div>
                <button className="np-modal-close" onClick={() => setShowProfile(false)}><X size={16} /></button>
              </div>

              {/* Avatar hero */}
              <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", padding: "1.2rem", background: "linear-gradient(135deg,rgba(99,102,241,.12),rgba(6,182,212,.07))", border: "1px solid rgba(99,102,241,.18)", borderRadius: 14, marginBottom: "1.5rem" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#06b6d4,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 800, color: "#fff", flexShrink: 0, boxShadow: "0 4px 18px rgba(99,102,241,.4)" }}>
                  {(user?.firstName || user?.name || "U").trim().charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: "1rem", fontWeight: 700, color: "#f1f5f9", marginBottom: 3 }}>
                    {user?.firstName ? `${user.firstName} ${user.lastName || ""}`.trim() : user?.name || "User"}
                  </div>
                  <div style={{ fontSize: ".68rem", fontWeight: 700, color: "#06b6d4", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 4 }}>
                    {user?.roleLabel || user?.role || "Member"}
                  </div>
                  <div style={{ fontSize: ".72rem", color: "#475569" }}>
                    Joined {user?.joinedAt || "—"}
                  </div>
                </div>
              </div>

              {/* Details list */}
              <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, overflow: "hidden", marginBottom: "1rem" }}>
                {[
                  ["✉️", "Email", user?.email || "—"],
                  ["👤", "Username", user?.username ? `@${user.username}` : "—"],
                  ["📱", "Phone", user?.phone || "—"],
                  ["🏢", "Role", user?.roleLabel || user?.role || "—"],
                  ["📅", "Joined", user?.joinedAt || "—"],
                  ["📊", "Projects", `${projects.length} project${projects.length !== 1 ? "s" : ""}`],
                ].map(([icon, label, value], i, arr) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: ".9rem 1.2rem", borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,.05)" : "none" }}>
                    <span style={{ fontSize: "1rem", width: 26, textAlign: "center", flexShrink: 0 }}>{icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: ".62rem", fontWeight: 700, color: "#475569", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: ".85rem", color: "#e2e8f0", fontWeight: 500 }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>


              {/* Newsletter badge */}
              {user?.newsletter && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "1rem 1.5rem", background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 12, fontSize: ".82rem", color: "#34d399" }}>
                  ✅Registered User
                </div>
              )}
              <div className="np-mactions" style={{ marginTop: 0, paddingTop: "1rem" }}>
                <button className="np-mbtn-ghost" onClick={() => setShowProfile(false)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
      );

      {/* ── CREATE MODAL ── */}
      {showModal && (
        <div className="np-overlay" onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="np-modal">
            <div className="np-modal-hdr">
              <div className="np-modal-title">New Project</div>
              <button className="np-modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>

            <div className="np-mfield">
              <label>Project Name <span className="req">*</span></label>

              <input
                className={`np-minput${errors.name ? " err" : ""}`}
                placeholder="Enter project name"
                value={form.name}
                onChange={(e) => {
                  setF("name", e.target.value);
                  setErrors(p => ({ ...p, name: "" }));
                }}
              />
              {errors.name && <div className="np-merr"><AlertCircle size={12} />{errors.name}</div>}
            </div>

            <div className="np-mfield">
              <label>Project Description <span className="req">*</span></label>
              <textarea className="np-mtextarea"
                placeholder="Brief project scope or notes..."
                value={form.description}
                onChange={e => setF("description", e.target.value)} />
            </div>

            <div className="np-mactions">
              <button className="np-mbtn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="np-mbtn-primary" onClick={handleCreate} disabled={submitting}>
                {submitting
                  ? <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ animation: "spin 1s linear infinite" }}><style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>Creating…</>
                  : <><CheckCircle size={16} /> Create Project</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── SUCCESS TOAST ── */}
      {showSuccess && newProj && (
        <div className="np-toast-overlay">
          <div className="np-toast">
            <div className="np-toast-ico"><CheckCircle size={38} color="#fff" strokeWidth={2.5} /></div>
            <div className="np-toast-code"><Hash size={11} />{newProj.code}</div>
            <h3>Project Created!</h3>
            <p><strong style={{ color: "#e2e8f0" }}>{newProj.name}</strong> has been created successfully.<br />Redirecting to upload page…</p>
            <div className="np-toast-bar"><div className="np-toast-bar-fill" /></div>
            <button className="np-toast-goto" onClick={() => navigate(newProj)}>
              Go to Upload Page <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="np-overlay" onClick={e => { if (e.target === e.currentTarget) setConfirmDelete(null); }}>
          <div className="np-modal" style={{ maxWidth: 420, textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🗑️</div>
            <div className="np-modal-title" style={{ marginBottom: ".5rem" }}>Delete Project?</div>
            <p style={{ color: "#64748b", fontSize: ".88rem", lineHeight: 1.65, marginBottom: "1.8rem" }}>
              Are you sure you want to delete <strong style={{ color: "#e2e8f0" }}>{confirmDelete.name}</strong>? This cannot be undone.
            </p>
            <div className="np-mactions" style={{ justifyContent: "center" }}>
              <button className="np-mbtn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button
                className="np-mbtn-primary"
                style={{ background: "linear-gradient(135deg,#f43f5e,#e11d48)" }}
                onClick={() => {
                  setProjects(p => p.filter(x => x.id !== confirmDelete.id));
                  setConfirmDelete(null);
                }}
              >Delete Project</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NAMED EXPORT — ProjectHeader
   Drop this at the top of your Upload / App dashboard page.

   Usage:
     import { ProjectHeader } from "./NewProject";
     <ProjectHeader project={project} user={user} />
═══════════════════════════════════════════════════════════ */
const PH_CSS = `
.ph-bar {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;
  padding: .85rem 2.5rem;
  background: linear-gradient(135deg, rgba(6,182,212,.1), rgba(99,102,241,.08));
  border-bottom: 1px solid rgba(99,102,241,.18);
  font-family: 'Poppins', sans-serif;
  position: sticky; top: 0; z-index: 80;
  backdrop-filter: blur(14px);
}
.ph-left  { display: flex; align-items: center; gap: 1.4rem; flex-wrap: wrap; }
.ph-right { display: flex; align-items: center; gap: .75rem; }

.ph-proj-icon {
  width: 40px; height: 40px; border-radius: 11px;
  background: linear-gradient(135deg, #06b6d4, #6366f1);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; box-shadow: 0 4px 14px rgba(99,102,241,.35); flex-shrink: 0;
}
.ph-proj-name { font-size: .92rem; font-weight: 700; color: #e2e8f0; }
.ph-proj-code { font-size: .63rem; font-weight: 700; color: #06b6d4; letter-spacing: 1.2px; font-family: 'Courier New', monospace; margin-top: 1px; }

.ph-divider { width: 1px; height: 30px; background: rgba(255,255,255,.1); flex-shrink: 0; }

.ph-meta { display: flex; align-items: center; gap: 1.2rem; flex-wrap: wrap; }
.ph-meta-item { display: flex; align-items: center; gap: 5px; font-size: .76rem; color: #64748b; }
.ph-meta-item svg { color: #475569; flex-shrink: 0; }

.ph-status {
  padding: 4px 12px; border-radius: 99px; font-size: .6rem; font-weight: 700;
  letter-spacing: .8px; text-transform: uppercase;
  background: rgba(16,185,129,.12); color: #34d399; border: 1px solid rgba(16,185,129,.25);
}
.ph-user-pill {
  display: flex; align-items: center; gap: 8px;
  padding: 6px 14px; border-radius: 99px;
  background: rgba(99,102,241,.12); border: 1px solid rgba(99,102,241,.2);
}
.ph-user-ava {
  width: 26px; height: 26px; border-radius: 50%;
  background: linear-gradient(135deg, #06b6d4, #6366f1);
  display: flex; align-items: center; justify-content: center;
  font-size: .72rem; font-weight: 800; color: #fff;
}
.ph-user-name { font-size: .78rem; font-weight: 600; color: #e2e8f0; }
`;

export function ProjectHeader({ project, user }) {
  useEffect(() => {
    let el = document.getElementById("ph-css");
    if (!el) { el = document.createElement("style"); el.id = "ph-css"; document.head.appendChild(el); }
    el.textContent = PH_CSS;
  }, []);

  if (!project) return null;
  const bt = BUILDING_TYPES.find(b => b.id === project.buildingType);

  return (
    <div className="ph-bar">
      <div className="ph-left">
        <div className="ph-proj-icon">{bt?.icon || "🏗️"}</div>
        <div>
          <div className="ph-proj-name">{project.name}</div>
          <div className="ph-proj-code">{project.code}</div>
        </div>
        <div className="ph-divider" />
        <div className="ph-meta">
          {bt && <span className="ph-meta-item"><Building2 size={13} />{bt.label}</span>}
          {project.city && <span className="ph-meta-item">📍 {project.city}</span>}
          {project.area && <span className="ph-meta-item"><BarChart3 size={13} />{Number(project.area).toLocaleString()} m²</span>}
          {project.floors && <span className="ph-meta-item"><Layers size={13} />{project.floors} floor{project.floors !== "1" ? "s" : ""}</span>}
          <span className="ph-meta-item"><Calendar size={13} />{fmtDate(project.createdAt)}</span>
        </div>
      </div>
      <div className="ph-right">
        <span className="ph-status">● Active</span>
        <div className="ph-user-pill">
          <div className="ph-user-ava">{(user?.name || "U")[0].toUpperCase()}</div>
          <span className="ph-user-name">{user?.name || "Engineer"}</span>
        </div>
      </div>
    </div>
  );
}