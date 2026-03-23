
/*
 ╔══════════════════════════════════════════════════════════════╗
 ║  IcebergTech iCAD — Full Platform                           ║
 ║  auth.html (Vanta Login/Register) → App.js (iCAD Dashboard) ║
 ║  Single file • src/App.js • src/index.js                    ║
 ╚══════════════════════════════════════════════════════════════╝
*/
import { useState, useEffect, useRef, useCallback } from "react";
import logo from "./assets/Finaltechlogo.jpg";
import bgImage from "./assets/ftl.avif";
import { ProjectHeader } from "./ProjectDashboard";
import LandingPage from "./landingpage";
import ProjectDashboard from "./ProjectDashboard";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";


/* ─────────────────────────────────────────────────────────────
   PALETTE
───────────────────────────────────────────────────────────── */
const C = {
  teal: "#459897", tealLt: "#5eb8b7", tealDk: "#2d6b6a",
  tealGlow: "rgba(69,152,151,.35)",
  primary: "#3B7395", p50: "#EDF4F8", p100: "#D6E6F0", p200: "#ADCDE1",
  p300: "#84B3D2", p400: "#5B9AC3", p600: "#315F7A", p700: "#264B5F", p800: "#1C3744",
  s500: "#0d2438",
  tertiary: "#AFC7D6", t200: "#D8E6EF", t400: "#BCD4E3", t600: "#8FAFBE", t700: "#6F97A6",
};

/* ─────────────────────────────────────────────────────────────
   GLOBAL CSS  (auth theme + iCAD theme, injected once)
───────────────────────────────────────────────────────────── */
const GLOBAL_CSS = (dark) => `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Poppins:wght@300;400;500;600;700;800&family=DM+Mono:wght@300;400;500&family=DM+Serif+Display:ital@0;1&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body, #root { height: 100%; }
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: ${C.t400}; border-radius: 99px; }

/* ══ AUTH PAGE — icad.html design system ══════════════════════ */
.auth-page {
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  flex-direction:column;
  padding:80px 16px 48px;
  position:relative;
  overflow:hidden;
  background:#080f1e;
  font-family:'Syne',sans-serif;
}

/* animated particle canvas sits behind everything */
#auth-canvas {
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
}

/* grid overlay */
.auth-grid-bg {
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(69,201,199,.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(69,201,199,.04) 1px, transparent 1px);
  background-size:56px 56px;
  mask-image:radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%);
  -webkit-mask-image:radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%);
}

/* radial glow */
.auth-radial {
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background:radial-gradient(ellipse 55% 60% at 50% 50%, rgba(69,201,199,.05), transparent 70%),
             radial-gradient(ellipse 30% 40% at 20% 80%, rgba(59,115,149,.08), transparent 60%),
             radial-gradient(ellipse 30% 40% at 80% 20%, rgba(69,201,199,.06), transparent 60%);
}

/* ── brand header ── */
.auth-brand-wrap {
  position:relative;
  z-index:2;
  display:flex;
  align-items:center;
  gap:14px;
  margin-bottom:28px;
  animation:authFadeUp .6s cubic-bezier(.25,.46,.45,.94) both;
}
.auth-brand-logo img {
  width:40px;
  height:40px;
  object-fit:contain;
  border-radius:8px;
  background:#fff;
  padding:2px;
  filter:drop-shadow(0 0 10px rgba(69,201,199,.45));
  animation:authLogoFloat 4s ease-in-out infinite;
}
@keyframes authLogoFloat {
  0%,100%{transform:translateY(0)}
  50%{transform:translateY(-3px)}
}
.auth-brand-text {}
.auth-brand-name {
  display:block;
  font-family:'Poppins',sans-serif;
  font-size:1rem;
  font-weight:800;
  text-transform:uppercase;
  letter-spacing:.06em;
  color:#fff;
  font-style:bold;
}
.auth-brand-name em {
  font-style:normal;
  color:#45c9c7;
}
.auth-brand-sub {
  display:block;
  font-family:'Poppins',monospace;
  font-size:.62rem;
  color:white;
  letter-spacing:.06em;
  text-transform:uppercase;
  margin-top:2px;
}

/* ── card ── */
.auth-card {
  position:relative;
  z-index:2;
  width:100%;
  max-width:448px;
  background:rgba(12,24,44,.82);
  border:1px solid rgba(69,201,199,.15);
  border-radius:20px;
  padding:30px 28px;
  backdrop-filter:blur(24px);
  -webkit-backdrop-filter:blur(24px);
  box-shadow:
    0 0 60px rgba(69,201,199,.06),
    0 24px 64px rgba(0,0,0,.55),
    inset 0 1px 0 rgba(255,255,255,.04);
  animation:authFadeUp .65s cubic-bezier(.25,.46,.45,.94) .05s both;
}

@keyframes authFadeUp {
  from{opacity:0;transform:translateY(20px)}
  to{opacity:1;transform:none}
}

/* ── tab bar ── */
.auth-tabs-wrap {
  display:flex;
  position:relative;
  margin-bottom:24px;
  background:rgba(255,255,255,.03);
  border:1px solid rgba(255,255,255,.06);
  border-radius:10px;
  padding:4px;
  gap:0;
}
.auth-tab-btn {
  flex:1;
  padding:8px 0;
  font-family:'Syne',sans-serif;
  font-size:.86rem;
  font-weight:700;
  color:rgba(106,138,170,.8);
  background:none;
  border:none;
  cursor:pointer;
  border-radius:8px;
  transition:color .25s;
  position:relative;
  z-index:1;
  letter-spacing:.03em;
}
.auth-tab-btn.on { color:#080f1e; }
.auth-tab-indicator {
  position:absolute;
  top:4px;
  left:4px;
  width:calc(50% - 4px);
  height:calc(100% - 8px);
  background:#45c9c7;
  border-radius:7px;
  transition:transform .3s cubic-bezier(.25,.46,.45,.94);
  box-shadow:0 2px 12px rgba(69,201,199,.3);
}
.auth-tab-indicator.right { transform:translateX(100%); }

/* ── form title ── */
.auth-form-title {
  font-family:'Syne',sans-serif;
  font-size:1.4rem;
  font-weight:800;
  color:#fff;
  margin-bottom:3px;
  letter-spacing:-.01em;
}
.auth-form-sub {
  font-size:.83rem;
  color:#6a8aaa;
  margin-bottom:22px;
  font-family:'DM Mono',monospace;
}

/* ── global message ── */
.auth-gmsg {
  padding:10px 14px;
  border-radius:9px;
  font-size:.78rem;
  margin-bottom:14px;
  display:flex;
  align-items:center;
  gap:8px;
  animation:authFadeUp .28s ease;
  font-family:'DM Mono',monospace;
  letter-spacing:.02em;
}
.auth-gmsg.err {
  background:rgba(255,95,86,.1);
  border:1px solid rgba(255,95,86,.3);
  color:#ff9691;
}
.auth-gmsg.ok {
  background:rgba(69,201,199,.1);
  border:1px solid rgba(69,201,199,.3);
  color:#45c9c7;
}

/* ── field ── */
.af {
  margin-bottom:13px;
}
.af label {
  display:flex;
  align-items:center;
  justify-content:space-between;
  font-size:.75rem;
  font-weight:600;
  color:#6a8aaa;
  letter-spacing:.04em;
  margin-bottom:5px;
  font-family:'DM Mono',monospace;
  text-transform:uppercase;
}
.af label .req { color:#45c9c7; }
.af label a {
  font-size:.73rem;
  color:#45c9c7;
  text-decoration:none;
  transition:opacity .2s;
}
.af label a:hover { opacity:.7; }
.af-wrap {
  position:relative;
  display:flex;
  align-items:center;
}
.af-ico {
  position:absolute;
  left:11px;
  font-size:.9rem;
  pointer-events:none;
  z-index:1;
  opacity:.55;
}
.af input, .af select {
  width:100%;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.07);
  color:#e0eef8;
  padding:10px 38px 10px 36px;
  border-radius:9px;
  font-family:'Syne',sans-serif;
  font-size:.86rem;
  outline:none;
  appearance:none;
  -webkit-appearance:none;
  transition:border-color .22s, box-shadow .22s, background .22s;
  color-scheme:dark;
}
.af select option {
  background:#0d1e30;
  color:#e0eef8;
  font-family:'Syne',sans-serif;
  font-size:.86rem;
}
.af select option:hover,
.af select option:checked {
  background:#1a3a55;
  color:#45c9c7;
}
.af input::placeholder { color:#3a5570; }
.af input:focus, .af select:focus {
  border-color:rgba(69,201,199,.45);
  background:rgba(69,201,199,.04);
  box-shadow:0 0 0 3px rgba(69,201,199,.08);
}
.af.inv input, .af.inv select {
  border-color:rgba(255,95,86,.5);
  box-shadow:0 0 0 3px rgba(255,95,86,.08);
}
.af.ok input, .af.ok select {
  border-color:rgba(69,201,199,.4);
}
.af-err {
  font-size:.68rem;
  color:#ff9691;
  margin-top:4px;
  font-family:'DM Mono',monospace;
}
.af-row { display:grid; grid-template-columns:1fr 1fr; gap:11px; }
@media(max-width:480px){ .af-row { grid-template-columns:1fr; } }

/* pw eye */
.pw-eye {
  position:absolute;
  right:11px;
  background:none;
  border:none;
  color:#3a5570;
  cursor:pointer;
  font-size:.88rem;
  padding:2px;
  transition:color .2s;
  display:flex;
  align-items:center;
}
.pw-eye:hover { color:#45c9c7; }

/* strength */
.str-bar {
  height:3px;
  background:rgba(255,255,255,.06);
  border-radius:2px;
  overflow:hidden;
  margin-top:6px;
}
.str-fill {
  height:100%;
  border-radius:2px;
  transition:all .4s cubic-bezier(.25,.46,.45,.94);
}
.str-lbl {
  font-family:'DM Mono',monospace;
  font-size:.68rem;
  margin-top:3px;
  letter-spacing:.04em;
  transition:color .3s;
}

/* pw req list */
.pw-reqs {
  background:rgba(0,0,0,.2);
  border:1px solid rgba(69,201,199,.14);
  border-radius:8px;
  padding:9px 12px;
  margin-top:7px;
}
.pw-req {
  display:flex;
  align-items:center;
  gap:7px;
  font-size:.7rem;
  color:#3a5570;
  padding:2px 0;
  font-family:'DM Mono',monospace;
  transition:color .2s;
}
.pw-req.met { color:#45c9c7; }
.pw-req .dot {
  width:5px; height:5px;
  border-radius:50%;
  background:currentColor;
  flex-shrink:0;
}

/* divider */
.auth-divider {
  display:flex;
  align-items:center;
  gap:11px;
  margin:16px 0;
  color:#3a5570;
  font-size:.72rem;
  font-family:'DM Mono',monospace;
  letter-spacing:.06em;
}
.auth-divider::before, .auth-divider::after {
  content:'';
  flex:1;
  height:1px;
  background:rgba(255,255,255,.06);
}

/* social */
.social-row {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:9px;
  margin-bottom:4px;
}
.soc-btn {
  display:flex;
  align-items:center;
  justify-content:center;
  gap:7px;
  padding:9px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.07);
  border-radius:9px;
  color:#6a8aaa;
  font-size:.82rem;
  font-family:'Syne',sans-serif;
  font-weight:600;
  cursor:pointer;
  transition:all .22s;
}
.soc-btn:hover {
  background:rgba(255,255,255,.08);
  color:#fff;
  border-color:rgba(69,201,199,.2);
}

/* checkbox */
.chk-row {
  display:flex;
  align-items:flex-start;
  gap:9px;
  margin-bottom:12px;
}
.chk-row input[type=checkbox] {
  display:none;
}
.chk-box {
  width:16px;
  height:16px;
  border:1.5px solid rgba(69,201,199,.3);
  border-radius:4px;
  background:rgba(255,255,255,.03);
  flex-shrink:0;
  margin-top:2px;
  position:relative;
  cursor:pointer;
  transition:all .2s;
}
.chk-row input:checked + .chk-box {
  background:#45c9c7;
  border-color:#45c9c7;
}
.chk-row input:checked + .chk-box::after {
  content:'';
  position:absolute;
  top:2px; left:4px;
  width:5px; height:8px;
  border-right:2px solid #080f1e;
  border-bottom:2px solid #080f1e;
  transform:rotate(45deg);
}
.chk-row label {
  font-size:.8rem;
  color:#6a8aaa;
  cursor:pointer;
  line-height:1.5;
  font-family:'Syne',sans-serif;
}
.chk-row label a { color:#45c9c7; text-decoration:none; }
.chk-row label a:hover { text-decoration:underline; }

/* forgot */
.forgot-row {
  display:flex;
  justify-content:flex-end;
  margin-bottom:12px;
  margin-top:-6px;
}
.forgot-row a {
  font-size:.73rem;
  color:#45c9c7;
  text-decoration:none;
  font-family:'DM Mono',monospace;
  transition:opacity .2s;
}
.forgot-row a:hover { opacity:.7; }

/* step dots */
.step-dots {
  display:flex;
  align-items:center;
  margin-bottom:20px;
}
.step-item {
  flex:1;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:5px;
  position:relative;
}
.step-item:not(:last-child)::after {
  content:'';
  position:absolute;
  left:50%;
  top:14px;
  width:100%;
  height:1px;
  background:rgba(255,255,255,.06);
  z-index:0;
}
.step-item.done:not(:last-child)::after { background:#45c9c7; opacity:.5; }
.step-dot {
  width:28px; height:28px;
  border-radius:50%;
  border:2px solid rgba(255,255,255,.1);
  background:#080f1e;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:.7rem;
  font-weight:700;
  color:#3a5570;
  z-index:1;
  transition:all .3s;
  font-family:'DM Mono',monospace;
}
.step-item.active .step-dot {
  border-color:#45c9c7;
  color:#45c9c7;
  box-shadow:0 0 12px rgba(69,201,199,.2);
}
.step-item.done .step-dot {
  border-color:#45c9c7;
  background:#45c9c7;
  color:#080f1e;
}
.step-lbl {
  font-size:.6rem;
  color:#3a5570;
  letter-spacing:.05em;
  text-transform:uppercase;
  font-family:'DM Mono',monospace;
}
.step-item.active .step-lbl, .step-item.done .step-lbl { color:#45c9c7; }

/* avatar strip */
.av-strip {
  display:flex;
  align-items:center;
  gap:14px;
  padding:12px 14px;
  background:rgba(255,255,255,.03);
  border:1px solid rgba(255,255,255,.07);
  border-radius:9px;
  margin-bottom:16px;
}
.av-circle {
  width:48px; height:48px;
  border-radius:50%;
  background:linear-gradient(135deg,rgba(69,201,199,.3),#080f1e);
  border:2px solid rgba(69,201,199,.2);
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:1.2rem;
  flex-shrink:0;
  overflow:hidden;
  color:#45c9c7;
  font-weight:700;
  font-family:'Syne',sans-serif;
}
.av-circle img { width:100%; height:100%; object-fit:cover; }
.av-info { flex:1; }
.av-name { font-size:.86rem; font-weight:700; color:#fff; }
.av-hint { font-size:.68rem; color:#3a5570; font-family:'DM Mono',monospace; }
.btn-upload {
  padding:6px 13px;
  background:rgba(69,201,199,.1);
  border:1px solid rgba(69,201,199,.22);
  border-radius:7px;
  color:#45c9c7;
  font-family:'Syne',sans-serif;
  font-size:.72rem;
  font-weight:700;
  cursor:pointer;
  transition:all .2s;
  letter-spacing:.02em;
}
.btn-upload:hover { background:rgba(69,201,199,.2); }

/* review box */
.review-box {
  background:rgba(69,201,199,.05);
  border:1px solid rgba(69,201,199,.14);
  border-radius:9px;
  padding:13px 16px;
  margin-bottom:14px;
}
.review-title {
  font-size:.68rem;
  color:#6a8aaa;
  font-family:'DM Mono',monospace;
  letter-spacing:.08em;
  text-transform:uppercase;
  margin-bottom:10px;
}
.review-grid {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:.4rem .75rem;
}
.rk {
  font-size:.65rem;
  color:#3a5570;
  font-family:'DM Mono',monospace;
  letter-spacing:.04em;
  text-transform:uppercase;
}
.rv {
  font-size:.79rem;
  color:#e0eef8;
  font-weight:600;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}

/* submit buttons */
.btn-auth-primary {
  width:100%;
  padding:12px;
  border:none;
  border-radius:9px;
  background:#45c9c7;
  color:#080f1e;
  font-family:'Syne',sans-serif;
  font-size:.92rem;
  font-weight:800;
  cursor:pointer;
  letter-spacing:.02em;
  transition:all .25s;
  box-shadow:0 0 26px rgba(69,201,199,.22);
  display:flex;
  align-items:center;
  justify-content:center;
  gap:9px;
}
.btn-auth-primary:hover:not(:disabled) {
  background:#5ae0de;
  transform:translateY(-1px);
  box-shadow:0 6px 28px rgba(69,201,199,.42);
}
.btn-auth-primary:disabled { opacity:.65; cursor:not-allowed; transform:none; }

.step-nav { display:flex; gap:10px; margin-top:12px; }
.btn-back {
  flex:1;
  padding:11px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.08);
  border-radius:9px;
  color:#6a8aaa;
  font-family:'Syne',sans-serif;
  font-size:.86rem;
  font-weight:600;
  cursor:pointer;
  transition:all .2s;
}
.btn-back:hover {
  background:rgba(255,255,255,.08);
  color:#fff;
  border-color:rgba(69,201,199,.2);
}
.btn-next {
  flex:2;
  padding:11px;
  background:#45c9c7;
  border:none;
  border-radius:9px;
  color:#080f1e;
  font-family:'Syne',sans-serif;
  font-size:.86rem;
  font-weight:800;
  cursor:pointer;
  transition:all .25s;
  box-shadow:0 0 20px rgba(69,201,199,.2);
  display:flex;
  align-items:center;
  justify-content:center;
  gap:7px;
}
.btn-next:hover:not(:disabled) {
  background:#5ae0de;
  transform:translateY(-1px);
  box-shadow:0 4px 20px rgba(69,201,199,.38);
}
.btn-next:disabled { opacity:.65; cursor:not-allowed; transform:none; }

/* spinner */
.spin {
  display:inline-block;
  width:16px; height:16px;
  border:2.5px solid rgba(8,15,30,.3);
  border-top-color:#080f1e;
  border-radius:50%;
  animation:rot .7s linear infinite;
}
@keyframes rot { to { transform:rotate(360deg); } }

/* auth switch line */
.auth-switch {
  position:relative;
  z-index:2;
  margin-top:16px;
  font-size:.82rem;
  color:#3a5570;
  text-align:center;
  font-family:'Syne',sans-serif;
  animation:authFadeUp .65s .2s both;
}
.auth-switch span {
  color:#45c9c7;
  cursor:pointer;
  margin-left:5px;
  transition:opacity .2s;
}
.auth-switch span:hover { opacity:.75; }


/* ══ iCAD APP ═══════════════════════════════════════════════ */
.icad-app { display:flex; flex-direction:column; min-height:100vh; background:var(--bg); color:var(--text); font-family:'Poppins',sans-serif; }
.icad-app {
  --bg:${dark ? "#0F1C24" : "#F7FAFC"}; --paper:${dark ? "#162A36" : "#FFFFFF"};
  --paper2:${dark ? "#1a3040" : "#EDF4F8"}; --paper3:${dark ? "#112030" : "#f0f6fa"};
  --text:${dark ? "#E6F1F7" : "#1C1C1C"}; --text2:${dark ? "#9FB4C3" : "#5A6B75"}; --text3:${dark ? "#607d8b" : "#8fa8b8"};
  --divider:${dark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.07)"};
  --shadow:${dark ? "0 4px 24px rgba(0,0,0,.5)" : "0 4px 20px rgba(59,115,149,.10)"};
  --shadow-sm:${dark ? "0 2px 10px rgba(0,0,0,.4)" : "0 2px 8px rgba(59,115,149,.08)"};
  --hover-bg:${dark ? "rgba(255,255,255,.05)" : "rgba(59,115,149,.05)"};
  --radius:12px; --radius-sm:8px; --radius-lg:20px;
  --ok-bg:${dark ? "#0a2a1e" : "#e8f5f0"}; --ok-bd:#4caf90; --ok-c:${dark ? "#6ecfb2" : "#2e8a6a"};
  --wn-bg:${dark ? "#2a1e05" : "#fdf3e0"}; --wn-bd:#e6a817; --wn-c:${dark ? "#f0c860" : "#b07d10"};
  --primary:${C.primary}; --p50:${C.p50}; --p100:${C.p100}; --p200:${C.p200};
  --p300:${C.p300}; --p400:${C.p400}; --p600:${C.p600}; --p700:${C.p700};
  --tertiary:${C.tertiary}; --t200:${C.t200}; --t400:${C.t400}; --t600:${C.t600}; --t700:${C.t700};
}
.icad-main { flex:1; padding:2rem; max-width:1480px; margin:0 auto; width:100%; }

/* navbar */
.i-nav { height:66px; display:flex; align-items:center; justify-content:space-between; padding:0 2rem; position:sticky; top:0; z-index:200; backdrop-filter:blur(18px); background:${dark ? "rgba(22,42,54,.92)" : "rgba(255,255,255,.92)"}; border-bottom:1px solid var(--divider); box-shadow:var(--shadow-sm); }
.i-nav-brand { display:flex; align-items:center; gap:12px; }
.i-nav-div   { width:1px; height:28px; background:var(--divider); }
.i-nav-proj  { font-size:0.75rem; font-weight:700; color:var(--primary); letter-spacing:2px; text-transform:uppercase; }
.i-nav-sub   { font-size:.65rem; color:var(--text3); letter-spacing:1px; }
.i-nav-steps { display:flex; align-items:center; gap:2px; background:var(--paper3); border-radius:99px; padding:4px; }
.i-step      { padding:6px 16px; border-radius:99px; cursor:pointer; font-size:.72rem; font-weight:500; color:var(--text2); border:none; background:transparent; transition:all .2s; font-family:'Poppins',sans-serif; }
.i-step:hover{ color:var(--primary); background:var(--hover-bg); }
.i-step.on   { background:var(--primary); color:#fff; box-shadow:0 2px 10px rgba(91,154,195,.34); }
.i-step.done { color:var(--primary); }
.i-nav-right { display:flex; align-items:center; gap:10px; }
.i-dtgl      { width:40px; height:22px; border-radius:99px; border:none; cursor:pointer; position:relative; background:${dark ? C.primary : "#d0e3ef"}; transition:background .3s; }
.i-dtgl::after { content:''; position:absolute; top:3px; left:${dark ? "21px" : "3px"}; width:16px; height:16px; border-radius:50%; background:#fff; transition:left .25s cubic-bezier(.4,0,.2,1); box-shadow:0 1px 4px rgba(0,0,0,.2); }
.i-user-pill { display:flex; align-items:center; gap:8px; padding:5px 13px 5px 5px; background:rgba(69,152,151,.1); border:1px solid rgba(69,152,151,.25); border-radius:99px; }
.i-user-ava  { width:26px; height:26px; border-radius:50%; background:linear-gradient(135deg,${C.teal},${C.tealDk}); display:flex; align-items:center; justify-content:center; font-size:.78rem; font-weight:700; color:#fff; flex-shrink:0; }
.i-user-name { font-size:.75rem; font-weight:600; color:var(--text); }
.i-btn-logout { padding:6px 13px; background:transparent; border:1px solid var(--divider); border-radius:8px; color:var(--text2); font-family:'Poppins',sans-serif; font-size:.72rem; font-weight:600; cursor:pointer; transition:all .2s; }
.i-btn-logout:hover { border-color:#f06b6b; color:#f06b6b; }

/* cards */
.i-card { background:var(--paper); border-radius:var(--radius); border:1px solid var(--divider); box-shadow:var(--shadow-sm); padding:1.5rem; transition:box-shadow .2s; }
.i-card:hover { box-shadow:var(--shadow); }
.i-card-sm { padding:1rem; }
.i-card-title { font-size:.82rem; font-weight:700; color:var(--primary); letter-spacing:.5px; text-transform:uppercase; margin-bottom:1rem; display:flex; align-items:center; gap:8px; }
.i-ctbar { width:4px; height:16px; background:var(--primary); border-radius:3px; flex-shrink:0; }

/* metric */
.i-metric { background:var(--paper); border-radius:var(--radius); border:1px solid var(--divider); padding:1.25rem; position:relative; overflow:hidden; transition:all .2s; }
.i-metric::after { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,var(--p400),var(--primary),var(--tertiary)); border-radius:var(--radius) var(--radius) 0 0; }
.i-metric:hover { box-shadow:var(--shadow); transform:translateY(-2px); }
.i-mval { font-family:'DM Serif Display',serif; font-size:1.8rem; color:var(--primary); line-height:1; }
.i-mlbl { font-size:.7rem; font-weight:600; color:var(--text2); letter-spacing:1px; text-transform:uppercase; margin-top:.4rem; }
.i-msub { font-size:.72rem; color:var(--text3); margin-top:.2rem; }

/* buttons */
.i-btn  { display:inline-flex; align-items:center; gap:7px; padding:9px 20px; border-radius:var(--radius-sm); font-family:'Poppins',sans-serif; font-size:.78rem; font-weight:600; cursor:pointer; border:none; transition:all .2s; }
.i-btn:disabled { opacity:.45; cursor:not-allowed; }
.i-bsm  { padding:6px 14px; font-size:.72rem; } .i-blg { padding:12px 28px; font-size:.85rem; }
.i-bp   { background:var(--primary); color:#fff; box-shadow:0 2px 10px rgba(91,154,195,.34); }
.i-bp:hover:not(:disabled) { background:var(--p600); transform:translateY(-1px); box-shadow:0 4px 16px rgba(91,154,195,.5); }
.i-bo   { background:transparent; color:var(--primary); border:1.5px solid var(--primary); }
.i-bo:hover:not(:disabled) { background:var(--p50); }
.i-bg   { background:var(--hover-bg); color:var(--text2); border:1px solid var(--divider); }
.i-bg:hover:not(:disabled) { color:var(--text); border-color:var(--t400); }
.i-wf   { width:100%; }

/* chip */
.i-chip { display:inline-flex; align-items:center; gap:5px; padding:4px 12px; border-radius:99px; font-size:.7rem; font-weight:500; border:1px solid; white-space:nowrap; }
.i-chp  { border-color:var(--p300); color:var(--primary); background:var(--p50); }
.i-chs  { border-color:var(--ok-bd); color:var(--ok-c); background:var(--ok-bg); }

/* alerts */
.i-alert { padding:12px 16px; border-radius:var(--radius-sm); border:1px solid; font-size:.82rem; display:flex; gap:9px; align-items:flex-start; line-height:1.5; }
.i-ai   { border-color:var(--p300); color:var(--p600); background:var(--p50); }
.i-as   { border-color:var(--ok-bd); color:var(--ok-c); background:var(--ok-bg); }
.i-aw   { border-color:var(--wn-bd); color:var(--wn-c); background:var(--wn-bg); }

/* toggle group */
.i-tglg { display:flex; background:var(--paper3); border-radius:99px; padding:3px; gap:2px; }
.i-tgl  { padding:6px 16px; border-radius:99px; cursor:pointer; font-size:.72rem; font-weight:500; color:var(--text2); border:none; background:transparent; transition:all .2s; font-family:'Poppins',sans-serif; }
.i-tgl:hover { color:var(--text); }
.i-tgl.on { background:var(--primary); color:#fff; box-shadow:0 2px 8px rgba(91,154,195,.4); }

/* inputs */
.i-field { margin-bottom:.9rem; }
.i-flbl  { font-size:.7rem; font-weight:600; color:var(--text2); letter-spacing:.5px; text-transform:uppercase; display:block; margin-bottom:4px; }
.i-finp  { width:100%; background:var(--paper); border:1.5px solid var(--divider); color:var(--text); padding:9px 13px; border-radius:var(--radius-sm); font-family:'Poppins',sans-serif; font-size:.85rem; outline:none; transition:border-color .2s,box-shadow .2s; }
.i-finp:focus { border-color:var(--primary); box-shadow:0 0 0 3px rgba(132,179,210,.25); }

/* modal overlay */
.i-overlay { position:fixed; inset:0; background:rgba(0,0,0,.48); backdrop-filter:blur(6px); z-index:500; display:flex; align-items:center; justify-content:center; animation:fadein .2s; }
@keyframes fadein { from{opacity:0} to{opacity:1} }
.i-modal { background:var(--paper); border-radius:var(--radius-lg); border:1px solid var(--divider); padding:2rem; max-width:540px; width:90%; box-shadow:0 24px 64px rgba(0,0,0,.3); animation:slideup .22s; }
@keyframes slideup { from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }
.i-mtitle { font-family:'DM Serif Display',serif; font-size:1.2rem; color:var(--text); margin-bottom:1.5rem; }
.i-mfoot  { display:flex; justify-content:flex-end; gap:10px; margin-top:1.5rem; }

/* progress */
.i-pbar  { height:6px; background:var(--paper3); border-radius:99px; overflow:hidden; }
.i-pfill { height:100%; background:linear-gradient(90deg,var(--p400),var(--primary)); border-radius:99px; transition:width .5s ease; }
.i-pfill.anim { animation:shimmer 1.8s linear infinite; background:linear-gradient(90deg,var(--p300),var(--primary),var(--p300)); background-size:200%; }
@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

/* upload zone */
.i-uzone { border:2px dashed var(--t400); border-radius:var(--radius-lg); padding:4rem 2rem; text-align:center; cursor:pointer; transition:all .3s; position:relative; overflow:hidden; background:${dark ? "linear-gradient(135deg,#162a36,#0f1c24)" : "linear-gradient(135deg,#f7fafc,#edf4f8)"}; }
.i-uzone:hover,.i-uzone.drag { border-color:var(--primary); border-style:solid; box-shadow:0 0 0 4px rgba(132,179,210,.2); }
.i-uiconw { width:72px; height:72px; border-radius:50%; background:var(--p100); display:flex; align-items:center; justify-content:center; margin:0 auto 1.25rem; font-size:2rem; border:2px solid var(--p200); box-shadow:0 4px 16px rgba(132,179,210,.3); transition:all .3s; }
.i-uzone:hover .i-uiconw { transform:scale(1.08); }
.i-utitle { font-family:'DM Serif Display',serif; font-size:1.3rem; color:var(--text); margin-bottom:.4rem; }
.i-usub   { color:var(--text2); font-size:.85rem; }
.i-utypes { display:flex; gap:6px; justify-content:center; margin-top:1rem; flex-wrap:wrap; }
.i-tpill  { padding:3px 12px; border:1px solid var(--t400); border-radius:99px; font-size:.68rem; font-weight:500; color:var(--primary); background:var(--p50); }

/* pipeline */
.i-pipeline { display:flex; align-items:center; padding:1rem 0; }
.i-pstep    { flex:1; display:flex; flex-direction:column; align-items:center; position:relative; gap:8px; }
.i-pstep:not(:last-child)::after { content:''; position:absolute; left:50%; top:20px; width:100%; height:2px; background:var(--divider); z-index:0; }
.i-pstep.done:not(:last-child)::after   { background:var(--p300); }
.i-pstep.active:not(:last-child)::after { background:linear-gradient(90deg,var(--p300),var(--divider)); }
.i-pdot  { width:40px; height:40px; border-radius:50%; border:2px solid var(--divider); background:var(--paper); display:flex; align-items:center; justify-content:center; font-size:1rem; z-index:1; transition:all .3s; }
.i-pstep.done   .i-pdot { border-color:var(--p300); background:var(--p100); }
.i-pstep.active .i-pdot { border-color:var(--primary); background:var(--primary); color:#fff; box-shadow:0 0 0 4px rgba(132,179,210,.3); animation:ppulse 2s infinite; }
@keyframes ppulse { 0%,100%{box-shadow:0 0 0 4px rgba(132,179,210,.3)} 50%{box-shadow:0 0 0 8px rgba(132,179,210,.12)} }
.i-plbl { font-size:.68rem; font-weight:500; color:var(--text3); letter-spacing:.5px; text-align:center; }
.i-pstep.done .i-plbl, .i-pstep.active .i-plbl { color:var(--primary); }

/* layer tags */
.i-ltag { display:inline-flex; align-items:center; gap:5px; padding:5px 12px; border-radius:99px; font-size:.72rem; font-weight:500; border:1.5px solid; cursor:pointer; transition:all .2s; margin:3px; }
.i-ltag:not(.sel) { opacity:.4; }
.i-ltag:hover { opacity:1; transform:translateY(-1px); }
.i-ltag.wall  { border-color:var(--primary); color:var(--p600); background:var(--p50); }
.i-ltag.glass { border-color:var(--tertiary); color:var(--t700); background:rgba(216,230,239,.4); }
.i-ltag.furn  { border-color:var(--wn-bd); color:var(--wn-c); background:var(--wn-bg); }
.i-ltag.other { border-color:var(--divider); color:var(--text3); background:var(--paper3); }

/* floor plan */
.i-fpwrap  { background:var(--paper3); border-radius:var(--radius); border:1px solid var(--divider); overflow:hidden; position:relative; min-height:480px; }
.i-fpleg   { position:absolute; top:14px; left:14px; background:${dark ? "rgba(22,42,54,.88)" : "rgba(255,255,255,.88)"}; backdrop-filter:blur(8px); border:1px solid var(--divider); border-radius:var(--radius-sm); padding:10px 14px; font-size:.68rem; z-index:10; }
.i-fplegr  { display:flex; align-items:center; gap:7px; margin:3px 0; color:var(--text2); }
.i-fpsw    { width:11px; height:11px; border-radius:3px; flex-shrink:0; }
.i-fpmode  { position:absolute; top:14px; right:14px; background:${dark ? "rgba(22,42,54,.88)" : "rgba(255,255,255,.88)"}; backdrop-filter:blur(8px); border:1px solid var(--divider); border-radius:99px; padding:5px 12px; font-size:.68rem; color:var(--primary); font-weight:600; z-index:10; }
.i-fpctls  { position:absolute; bottom:14px; right:14px; display:flex; flex-direction:column; gap:4px; z-index:10; }
.i-fpcbtn  { width:34px; height:34px; border-radius:var(--radius-sm); background:${dark ? "rgba(22,42,54,.92)" : "rgba(255,255,255,.92)"}; border:1px solid var(--divider); color:var(--primary); cursor:pointer; font-size:1rem; display:flex; align-items:center; justify-content:center; transition:all .2s; }
.i-fpcbtn:hover { background:var(--primary); color:#fff; }

/* room cards */
.i-rcard { background:var(--paper); border-radius:var(--radius); border:1.5px solid var(--divider); padding:1rem; transition:all .22s; cursor:pointer; }
.i-rcard:hover,.i-rcard.sel { border-color:var(--p300); box-shadow:var(--shadow); transform:translateY(-2px); }
.i-rcard.sel { border-color:var(--primary); box-shadow:0 0 0 3px rgba(132,179,210,.2),var(--shadow); }
.i-rid   { font-size:.7rem; font-weight:700; color:var(--primary); letter-spacing:1px; text-transform:uppercase; }
.i-rname { font-weight:600; font-size:.92rem; color:var(--text); margin:3px 0 8px; }
.i-rstatrow { display:flex; flex-wrap:wrap; gap:8px; }
.i-rstat    { font-size:.7rem; color:var(--text3); font-weight:500; }
.i-rstat b  { color:var(--primary); }

/* table */
.i-twrap { overflow-x:auto; border-radius:var(--radius); border:1px solid var(--divider); }
table    { width:100%; border-collapse:collapse; font-size:.8rem; }
thead tr { background:var(--paper2); }
thead th { padding:11px 14px; text-align:left; font-size:.7rem; font-weight:700; color:var(--text2); letter-spacing:.5px; text-transform:uppercase; border-bottom:1px solid var(--divider); white-space:nowrap; cursor:pointer; font-family:'Poppins',sans-serif; }
thead th:hover { color:var(--primary); }
tbody tr { border-bottom:1px solid var(--divider); transition:background .15s; }
tbody tr:hover { background:var(--hover-bg); }
tbody td { padding:10px 14px; color:var(--text); }
tfoot tr { background:var(--p50); }
tfoot td { padding:10px 14px; font-weight:600; border-top:2px solid var(--p200); }

/* bar chart */
.i-barrow { display:flex; align-items:center; gap:10px; margin:.35rem 0; }
.i-barlbl { font-size:.7rem; font-weight:600; color:var(--text2); width:50px; text-align:right; flex-shrink:0; }
.i-bartrk { flex:1; height:20px; background:var(--paper3); border-radius:99px; overflow:hidden; }
.i-barfil { height:100%; border-radius:99px; display:flex; align-items:center; padding-left:8px; transition:width .6s; }
.i-barval { font-size:.65rem; font-weight:700; color:#fff; }
.i-hcell  { padding:3px 9px; border-radius:99px; font-size:.72rem; font-weight:600; display:inline-block; color:#fff; }

/* section header */
.i-shdr   { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.5rem; }
.i-stitle { font-family:'DM Serif Display',serif; font-size:1.5rem; color:var(--text); }
.i-stitle span { color:var(--primary); }

/* footer */
.i-foot      { border-top:1px solid var(--divider); padding:1rem 2rem; display:flex; justify-content:space-between; align-items:center; background:var(--paper); font-size:.72rem; color:var(--text3); }
.i-footbrand { display:flex; align-items:center; gap:8px; }

/* icad spinner */
.i-spin { border:3px solid var(--t400); border-top-color:var(--primary); border-radius:50%; animation:rot .7s linear infinite; }

/* grids */
.g2 { display:grid; grid-template-columns:1fr 1fr; gap:1.5rem; }
.g3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:1.5rem; }
.g4 { display:grid; grid-template-columns:repeat(4,1fr); gap:1rem; }
@media(max-width:960px){ .g2,.g3,.g4 { grid-template-columns:1fr; } }

/* utilities */
.flex{display:flex;} .col{flex-direction:column;} .wrap{flex-wrap:wrap;}
.aic{align-items:center;} .jb{justify-content:space-between;}
.g1g{gap:.5rem;} .g2g{gap:1rem;} .g3g{gap:1.5rem;}
.mt1{margin-top:.5rem;} .mt2{margin-top:1rem;} .mt3{margin-top:1.5rem;}
.mb2{margin-bottom:1rem;} .mb3{margin-bottom:1.5rem;}
.tsm{font-size:.82rem;} .txs{font-size:.72rem;}
.tp{color:var(--primary);} .tm{color:var(--text3);}
.fw6{font-weight:600;}
.hdiv{border:none;border-top:1px solid var(--divider);margin:1.5rem 0;}

/* toast */
.i-toast { position:fixed; bottom:2rem; right:2rem; padding:13px 20px; background:rgba(8,15,30,.96); border:1px solid rgba(69,201,199,.25); border-radius:9px; color:#e0eef8; font-size:.82rem; font-family:'DM Mono',monospace; box-shadow:0 16px 48px rgba(0,0,0,.4); backdrop-filter:blur(14px); z-index:1000; display:flex; align-items:center; gap:10px; transform:translateY(-120%); transition:transform .35s cubic-bezier(.22,.68,0,1.2); }
.i-toast.show { transform:translateY(0); }
`;

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */
const NAV_STEPS = ["Upload", "Layers", "Detection", "Floor Plan", "Heat Load", "Export"];
const PIPE_STAGES = [{ icon: "📂", label: "UPLOAD" }, { icon: "🔄", label: "CONVERT" }, { icon: "🗂️", label: "LAYERS" }, { icon: "🔲", label: "DETECT" }, { icon: "📊", label: "ANALYZE" }];
const DETECT_STGS = ["Uploading file…", "Converting DWG → DXF…", "Extracting geometry…", "Clustering furniture…", "Detecting rooms…"];
const ROOM_COLS = [C.p400, C.t600, C.p300, C.t400, C.primary, C.tertiary, C.p200, C.t700];

const LAYERS_DATA = [
  { name: "MAIN", entities: 1842, type: "wall" }, { name: "MAIN-4", entities: 632, type: "wall" },
  { name: "A-WALL", entities: 411, type: "wall" }, { name: "BASE", entities: 298, type: "wall" },
  { name: "GLASS", entities: 187, type: "glass" }, { name: "FURNITURE", entities: 543, type: "furn" },
  { name: "DOORS", entities: 124, type: "furn" }, { name: "TEXT", entities: 309, type: "other" },
  { name: "DIM", entities: 214, type: "other" }, { name: "HATCH", entities: 88, type: "other" },
];

const ROOMS_DATA = [
  { id: "R1", name: "Conference Room A", type: "glass", area: 42.3, perim: 26.4, w: 7.2, h: 5.88, gf: 65, q_wall: 855, q_glass: 1507, q_people: 150, q_total: 2512, tr: 0.714, objects: "Chair Set, Table" },
  { id: "R2", name: "Office Suite 1", type: "wall", area: 28.7, perim: 21.8, w: 5.4, h: 5.31, gf: 0, q_wall: 1177, q_glass: 0, q_people: 225, q_total: 1402, tr: 0.399, objects: "Desk×3, Chair×3" },
  { id: "R3", name: "Reception", type: "glass", area: 18.4, perim: 17.6, w: 4.6, h: 4.0, gf: 48, q_wall: 495, q_glass: 1478, q_people: 75, q_total: 2048, tr: 0.582, objects: "Sofa, Desk" },
  { id: "R4", name: "Server Room", type: "wall", area: 12.1, perim: 14.4, w: 3.8, h: 3.18, gf: 0, q_wall: 778, q_glass: 0, q_people: 75, q_total: 853, tr: 0.243, objects: "Rack×2" },
  { id: "R5", name: "Office Suite 2", type: "wall", area: 31.2, perim: 23.1, w: 6.0, h: 5.2, gf: 0, q_wall: 1247, q_glass: 0, q_people: 225, q_total: 1472, tr: 0.419, objects: "Desk×4, Chair×4" },
  { id: "R6", name: "Meeting Pod B", type: "glass", area: 9.8, perim: 12.8, w: 3.5, h: 2.8, gf: 72, q_wall: 194, q_glass: 1606, q_people: 75, q_total: 1875, tr: 0.533, objects: "Table, Chair×4" },
  { id: "R7", name: "Pantry", type: "wall", area: 8.2, perim: 11.6, w: 2.8, h: 2.93, gf: 0, q_wall: 626, q_glass: 0, q_people: 75, q_total: 701, tr: 0.199, objects: "Cabinet×2" },
  { id: "R8", name: "Lobby", type: "glass", area: 55.6, perim: 33.2, w: 9.2, h: 6.04, gf: 55, q_wall: 805, q_glass: 3183, q_people: 150, q_total: 4138, tr: 1.177, objects: "Sofa×2, Plant×3" },
];

const FP_POLYS = [
  { id: "R1", pts: "120,80 320,80 320,230 120,230", cx: 220, cy: 155 },
  { id: "R2", pts: "330,80 500,80 500,215 330,215", cx: 415, cy: 148 },
  { id: "R3", pts: "510,80 650,80 650,190 510,190", cx: 580, cy: 135 },
  { id: "R4", pts: "120,240 280,240 280,340 120,340", cx: 200, cy: 290 },
  { id: "R5", pts: "290,240 500,240 500,360 290,360", cx: 395, cy: 300 },
  { id: "R6", pts: "510,200 660,200 660,295 510,295", cx: 585, cy: 248 },
  { id: "R7", pts: "120,350 280,350 280,430 120,430", cx: 200, cy: 390 },
  { id: "R8", pts: "290,370 660,370 660,460 290,460", cx: 475, cy: 415 },
];
const WALLS = [
  [[100, 60], [680, 60]], [[100, 60], [100, 470]], [[680, 60], [680, 470]], [[100, 470], [680, 470]],
  [[100, 230], [280, 230]], [[320, 230], [510, 230]], [[510, 195], [510, 300]],
  [[100, 345], [290, 345]], [[290, 360], [290, 470]], [[500, 235], [500, 470]],
];

/* helpers */
const heatCol = (v, m) => { const t = Math.min(v / m, 1); return `rgb(${Math.round(132 - t * 94)},${Math.round(179 - t * 104)},${Math.round(210 - t * 115)})`; };
const chipStyle = (t) => t === "glass" ? { borderColor: C.tertiary, color: C.t700, background: C.t200 + "66" } : { borderColor: C.primary, color: C.p600, background: C.p50 };
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const strongPw = v => v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v) && /[^A-Za-z0-9]/.test(v);
const getUsers = () => JSON.parse(localStorage.getItem("icad_users") || "[]");
const saveUsers = u => localStorage.setItem("icad_users", JSON.stringify(u));
// Add this helper near your other helpers
const calcCFM  = (q_total) => Math.round(q_total / (1.1 * 18));
const calcACH  = (cfm, area, height=3) => ((cfm * 0.0283168 * 60) / (area * height)).toFixed(1);
const calcEff  = (tr, area) => {
  const density = tr / area;
  if (density < 0.01) return {grade:"A", color:"#10b981"};
  if (density < 0.015) return {grade:"B", color:"#06b6d4"};
  if (density < 0.02) return {grade:"C", color:"#f59e0b"};
  return {grade:"D", color:"#f43f5e"};
};



/* ─────────────────────────────────────────────────────────────
   SMALL SHARED COMPONENTS
───────────────────────────────────────────────────────────── */
function IcadLogoMark({ size = 38 }) {
  return (
    <img
      src={logo}
      alt="IcebergTech"
      style={{ width: size, height: size, objectFit: 'contain', borderRadius: 6, display: 'block', background: '#fff', padding: '2px' }}
    />
  );
}

function RoomChip({ type }) {
  return <span className="i-chip" style={{ ...chipStyle(type), padding: "2px 8px", fontSize: ".66rem" }}>{type === "glass" ? "🔵 Glass" : "🟩 Wall"}</span>;
}

function Toast({ msg, show }) {
  return <div className={`i-toast${show ? " show" : ""}`}>{msg}</div>;
}

/* ─────────────────────────────────────────────────────────────
   AUTH PARTICLE CANVAS (matching icad.html style)
───────────────────────────────────────────────────────────── */
function AuthParticleCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener("resize", resize);

    const T = { r: 69, g: 201, b: 199 };
    const B = { r: 59, g: 115, b: 149 };
    const N = 65;

    class P {
      constructor(init) {
        this.x = Math.random() * W;
        this.y = init ? Math.random() * H : H + 10;
        this.vx = (Math.random() - .5) * .38;
        this.vy = -(Math.random() * .26 + .08);
        this.r = Math.random() * 2 + .4;
        this.a = Math.random() * .4 + .07;
        this.c = Math.random() > .5 ? T : B;
        this.life = Math.random();
      }
      tick() {
        this.x += this.vx;
        this.y += this.vy;
        this.life += .003;
        if (this.y < -10 || this.life > 1) {
          this.x = Math.random() * W;
          this.y = H + 10;
          this.life = 0;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.c.r},${this.c.g},${this.c.b},${this.a})`;
        ctx.fill();
      }
    }

    const D = 130;
    let pts = Array.from({ length: N }, () => new P(true));

    function frame() {
      ctx.clearRect(0, 0, W, H);

      // Ambient gradient
      const g = ctx.createRadialGradient(W * .7, H * .3, 0, W * .7, H * .3, H * .8);
      g.addColorStop(0, "rgba(59,115,149,.03)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < D) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(69,201,199,${(1 - d / D) * .1})`;
            ctx.lineWidth = .5;
            ctx.stroke();
          }
        }
        pts[i].tick();
        pts[i].draw();
      }

      animRef.current = requestAnimationFrame(frame);
    }

    frame();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="auth-canvas"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
function FloorPlan({rooms, selRoom, onSel, dark}){
  const mountRef   = useRef(null);
  const sceneRef   = useRef(null);
  const camRef     = useRef(null);
  const rendRef    = useRef(null);
  const animRef    = useRef(null);
  const meshesRef  = useRef([]);
  const arrowsRef  = useRef([]);
  const tickRef    = useRef(0);
  const mouseRef   = useRef({x:0, y:0});
  const isDragRef  = useRef(false);
  const lastMouse  = useRef({x:0, y:0});
  const rotRef     = useRef({x:0.55, y:0.4});
  const zoomRef    = useRef(selRoom);
  const selRoomRef = useRef(selRoom); 

  useEffect(() => {
  selRoomRef.current = selRoom;
}, [selRoom]);

  const [hovered,  setHovered]  = useState(null);
  const [tooltip,  setTooltip]  = useState({x:0, y:0});
  const [selected, setSelected] = useState(null);

  const [threeReady, setThreeReady] = useState(!!window.THREE);

  useEffect(() => {
    if (window.THREE) { setThreeReady(true); return; }
    const check = setInterval(() => {
      if (window.THREE) { setThreeReady(true); clearInterval(check); }
    }, 100);
    return () => clearInterval(check);
  }, []);


  /* ── Architectural room layout (realistic floor plan) ── */
 const ROOM_LAYOUT = [
  {id:"R1", name:"Conference A",   x:-8,   z:-6,   w:5.5,  d:4.2, type:"glass"},
  {id:"R2", name:"Office Suite 1", x:-1.5, z:-6,   w:4.5,  d:4.2, type:"wall" },
  {id:"R3", name:"Reception",      x:4,    z:-6,   w:4,    d:4.2, type:"glass"},
  {id:"R4", name:"Server Room",    x:-8,   z:-0.5, w:3.5,  d:3.5, type:"wall" },
  {id:"R5", name:"Office Suite 2", x:-3.5, z:-0.5, w:5.5,  d:3.5, type:"wall" },
  {id:"R6", name:"Meeting Pod B",  x:3,    z:-0.5, w:5,    d:3.5, type:"glass"},
  {id:"R7", name:"Pantry",         x:-8,   z:4,    w:3.5,  d:2.8, type:"wall" },
  {id:"R8", name:"Lobby",          x:-3.5, z:4,    w:11.5, d:2.8, type:"glass"},
];

  /* furniture per room type */
  const FURNITURE = {
    "Conference A":  [{type:"table", x:0,    z:0,   w:2.4, d:1.2}],
    "Office Suite 1":[{type:"desk",  x:-1.2, z:0.5, w:1.2, d:0.6},{type:"desk", x:0.5, z:0.5, w:1.2, d:0.6}],
    "Reception":     [{type:"sofa",  x:0,    z:0.5, w:2,   d:0.8}],
    "Server Room":   [{type:"rack",  x:-0.8, z:0,   w:0.6, d:1.4},{type:"rack", x:0.2, z:0, w:0.6, d:1.4}],
    "Office Suite 2":[{type:"desk",  x:-1.5, z:0,   w:1.2, d:0.6},{type:"desk", x:0.3, z:0, w:1.2, d:0.6}],
    "Meeting Pod B": [{type:"table", x:0,    z:0,   w:2,   d:1}],
    "Pantry":        [{type:"cabinet",x:0,   z:0.5, w:2.4, d:0.5}],
    "Lobby":         [{type:"sofa",  x:-2,   z:0.3, w:2.2, d:0.9},{type:"sofa", x:2.5, z:0.3, w:2.2, d:0.9}],
  };

  useEffect(() => {
    const THREE = window.THREE;
    if (!THREE || !mountRef.current) return;

    const W = mountRef.current.clientWidth  || 780;
    const H = mountRef.current.clientHeight || 520;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type    = THREE.PCFSoftShadowMap;
    renderer.setClearColor(dark ? 0x0a1628 : 0xf0f6fa, 1);
    mountRef.current.appendChild(renderer.domElement);
    rendRef.current = renderer;


    /* ── CSS2D Renderer for labels ── */
/* ── CSS2D Renderer for labels ── */
    let labelRenderer = null;
    if (THREE.CSS2DRenderer) {
      labelRenderer = new THREE.CSS2DRenderer();
      labelRenderer.setSize(W, H);
      labelRenderer.domElement.style.position     = "absolute";
      labelRenderer.domElement.style.top          = "0";
      labelRenderer.domElement.style.left         = "0";
      labelRenderer.domElement.style.pointerEvents = "none";
      mountRef.current.appendChild(labelRenderer.domElement);
    }

    /* ── Scene ── */
    const scene = new THREE.Scene();
   // scene.fog   = new THREE.FogExp2(dark ? 0x0a1628 : 0xf0f6fa, 0.018);
    sceneRef.current = scene;

    /* ── Camera ── */
    const camera = new THREE.PerspectiveCamera(45, W/H, 0.1, 200);
    camera.position.set(0, zoomRef.current, 14);
    camera.lookAt(0, 0, 0);
    camRef.current = camera;

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(dark ? 0x223344 : 0xaabbcc, 0.7));

    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(10, 20, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.width  = 512;
    sun.shadow.mapSize.height = 512;
    sun.shadow.camera.near    = 0.5;
    sun.shadow.camera.far     = 80;
    sun.shadow.camera.left    = -20;
    sun.shadow.camera.right   =  20;
    sun.shadow.camera.top     =  20;
    sun.shadow.camera.bottom  = -20;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0x4499cc, 0.4);
    fill.position.set(-10, 8, -10);
    scene.add(fill);

    const tealPoint = new THREE.PointLight(0x45c9c7, 0.6, 30);
    tealPoint.position.set(0, 8, 0);
    scene.add(tealPoint);

    /* ── Floor ── */
    const floorGeo = new THREE.PlaneGeometry(28, 22, 28, 22);
    const floorMat = new THREE.MeshStandardMaterial({
      color:     dark ? 0x0d1e30 : 0xe8f2f8,
      roughness: 0.9,
      metalness: 0.0,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    /* floor grid */
    const grid = new THREE.GridHelper(28, 28,
      dark ? 0x1a3a5c : 0xc8dff0,
      dark ? 0x112030 : 0xd8eaf4
    );
    grid.position.y = 0.01;
    scene.add(grid);

    /* ── Helper: heat color ── */
    const maxQ = Math.max(...rooms.map(r => r.q_total));
    const heatRGB = (q) => {
      const t = q / maxQ;
      return new THREE.Color(
        0.23 + t * 0.77,
        0.51 - t * 0.27,
        0.96 - t * 0.78
      );
    };

    /* ── Build rooms ── */
    const meshes = [];
    const arrows = [];
    const WALL_H = 2.8;
    const WALL_T = 0.12;
    const GLASS_T= 0.06;

    ROOM_LAYOUT.forEach(rm => {
      const roomData = rooms.find(r => r.id === rm.id);
      if (!roomData) return;

      const baseCol  = heatRGB(roomData.q_total);
      const isGlass  = rm.type === "glass";
      const isSel    = false;

      const group = new THREE.Group();
      group.position.set(rm.x + rm.w/2, 0, rm.z + rm.d/2);
      group.userData = { roomId: rm.id, roomData };

      /* ── Floor slab ── */
      const slabGeo = new THREE.BoxGeometry(rm.w - 0.12, 0.08, rm.d - 0.12);
      const slabMat = new THREE.MeshStandardMaterial({
        color:     isGlass ? new THREE.Color(0.7, 0.85, 0.95) : baseCol.clone().multiplyScalar(0.5),
        roughness: 0.7,
        metalness: 0.1,
        transparent: true,
        opacity:   0.85,
      });
      const slab = new THREE.Mesh(slabGeo, slabMat);
      slab.position.y = 0.04;
      slab.receiveShadow = true;
      group.add(slab);

      /* ── Walls ── */
      const wallMat = new THREE.MeshStandardMaterial({
        color:       isGlass ? new THREE.Color(0.75, 0.88, 0.96) : baseCol.clone().multiplyScalar(0.75),
        roughness:   isGlass ? 0.05 : 0.65,
        metalness:   isGlass ? 0.15 : 0.05,
        transparent: isGlass,
        opacity:     isGlass ? 0.38 : 0.92,
        side:        THREE.DoubleSide,
      });

      const wallT = isGlass ? GLASS_T : WALL_T;
      /* North wall */
      const wN = new THREE.Mesh(new THREE.BoxGeometry(rm.w, WALL_H, wallT), wallMat.clone());
      wN.position.set(0, WALL_H/2, -rm.d/2);
      wN.castShadow = true; group.add(wN);
      /* South wall */
      const wS = wN.clone();
      wS.position.z = rm.d/2; group.add(wS);
      /* West wall */
      const wW = new THREE.Mesh(new THREE.BoxGeometry(wallT, WALL_H, rm.d), wallMat.clone());
      wW.position.set(-rm.w/2, WALL_H/2, 0);
      wW.castShadow = true; group.add(wW);
      /* East wall */
      const wE = wW.clone();
      wE.position.x = rm.w/2; group.add(wE);

      /* ── Ceiling (glass rooms only — translucent) ── */
      if (isGlass) {
        const ceilGeo = new THREE.PlaneGeometry(rm.w - 0.12, rm.d - 0.12);
        const ceilMat = new THREE.MeshStandardMaterial({
          color: 0x88ccee, transparent:true, opacity:0.15,
          side: THREE.DoubleSide,
        });
        const ceil = new THREE.Mesh(ceilGeo, ceilMat);
        ceil.rotation.x = Math.PI/2;
        ceil.position.y = WALL_H;
        group.add(ceil);
      }

      /* ── Top edge glow strip ── */
      const glowGeo = new THREE.BoxGeometry(rm.w + 0.1, 0.08, rm.d + 0.1);
      const glowMat = new THREE.MeshStandardMaterial({
        color:       baseCol,
        emissive:    baseCol,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity:     0.55,
      });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.y = WALL_H + 0.04;
      group.userData.glowMesh = glow;
      group.add(glow);

      /* ── Selection highlight ── */
      const hlGeo = new THREE.BoxGeometry(rm.w + 0.18, 0.04, rm.d + 0.18);
      const hlMat = new THREE.MeshStandardMaterial({
        color: 0x45c9c7, emissive: 0x45c9c7,
        emissiveIntensity: isSel ? 1.2 : 0,
        transparent: true, opacity: isSel ? 0.7 : 0,
      });
      const hl = new THREE.Mesh(hlGeo, hlMat);
      hl.position.y = 0.02;
      group.userData.hlMesh  = hl;
      group.userData.hlMat   = hlMat;
      group.add(hl);

      /* ── Furniture ── */
      const furnitureDefs = FURNITURE[rm.name] || [];
      const furMat = new THREE.MeshStandardMaterial({
        color:     dark ? 0x1a3a5c : 0xc8dff0,
        roughness: 0.8, metalness: 0.1,
      });

      furnitureDefs.forEach(f => {
        let fGeo;
        let fH = 0.5;
        if      (f.type === "table")   { fGeo = new THREE.BoxGeometry(f.w, 0.06, f.d); fH = 0.75; }
        else if (f.type === "desk")    { fGeo = new THREE.BoxGeometry(f.w, 0.05, f.d); fH = 0.72; }
        else if (f.type === "sofa")    { fGeo = new THREE.BoxGeometry(f.w, 0.35, f.d); fH = 0.40; }
        else if (f.type === "rack")    { fGeo = new THREE.BoxGeometry(f.w, 1.8,  f.d); fH = 0.90; }
        else if (f.type === "cabinet") { fGeo = new THREE.BoxGeometry(f.w, 0.8,  f.d); fH = 0.40; }
        else                           { fGeo = new THREE.BoxGeometry(f.w, 0.4,  f.d); }

        const fur = new THREE.Mesh(fGeo, furMat.clone());
        fur.position.set(f.x, fH, f.z);
        fur.castShadow = true;
        fur.receiveShadow = true;
        group.add(fur);

        /* table legs */
        if (f.type === "table" || f.type === "desk") {
          const legMat = new THREE.MeshStandardMaterial({color: dark ? 0x112030 : 0xb0ccd8, roughness:0.9});
          [[f.w/2-0.06, -f.d/2+0.06],[f.w/2-0.06, f.d/2-0.06],[-f.w/2+0.06,-f.d/2+0.06],[-f.w/2+0.06, f.d/2-0.06]].forEach(([lx,lz])=>{
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,fH-0.05,6), legMat);
            leg.position.set(f.x + lx, (fH-0.05)/2, f.z + lz);
            group.add(leg);
          });
        }
      });

      /* ── Airflow arrows (torus rings) ── */
      const arrowGroup = new THREE.Group();
      arrowGroup.position.y = 2.2;

      for (let i = 0; i < 3; i++) {
        const angle  = (i / 3) * Math.PI * 2;
        const radius = Math.min(rm.w, rm.d) * 0.28;
        const arrowR = 0.12;

        const torusGeo = new THREE.TorusGeometry(arrowR, 0.025, 6, 12, Math.PI * 1.2);
        const torusMat = new THREE.MeshStandardMaterial({
          color:    baseCol,
          emissive: baseCol,
          emissiveIntensity: 0.8,
          transparent: true,
          opacity:  0.7,
        });
        const torus = new THREE.Mesh(torusGeo, torusMat);
        torus.position.set(
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius
        );
        torus.rotation.x = Math.PI / 2;
        torus.userData.baseAngle  = angle;
        torus.userData.radius     = radius;
        torus.userData.speed      = 0.018 + i * 0.004;
        arrowGroup.add(torus);
        arrows.push(torus);
      }
      group.add(arrowGroup);

      /* ── 3D Label ── */
      const labelDiv = document.createElement("div");
      labelDiv.style.cssText = `
        background: ${dark ? "rgba(8,22,40,.92)" : "rgba(255,255,255,.92)"};
        border: 1.5px solid ${baseCol.getStyle()};
        border-radius: 8px;
        padding: 5px 9px;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 4px 14px rgba(0,0,0,.3);
        font-family: 'Poppins', sans-serif;
      `;
      labelDiv.innerHTML = `
        <div style="font-size:9px;font-weight:800;color:${dark?"#e0eef8":"#1e293b"};margin-bottom:2px;">
          ${rm.id} · ${rm.name}
        </div>
        <div style="font-size:8px;font-family:'DM Mono',monospace;color:${baseCol.getStyle()};">
          ${roomData.tr} TR · ${calcCFM(roomData.q_total)} CFM
        </div>
        <div style="font-size:7.5px;font-family:'DM Mono',monospace;color:${dark?"#6a8aaa":"#8fa8b8"};">
          ${roomData.q_total}W · Grade ${calcEff(roomData.tr,roomData.area).grade}
        </div>
      `;

      if (THREE.CSS2DObject) {
        const label = new THREE.CSS2DObject(labelDiv);
        label.position.set(0, WALL_H + 0.8, 0);
        group.add(label);
      }
      
      scene.add(group);
      meshes.push(group);
    });

    meshesRef.current = meshes;
    arrowsRef.current = arrows;   // ← set once after all rooms built

    /* ── Raycaster for click/hover ── */
    const raycaster = new THREE.Raycaster();
    const mouse2d   = new THREE.Vector2();

    const getRoom = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse2d.x =  ((event.clientX - rect.left)  / rect.width)  * 2 - 1;
      mouse2d.y = -((event.clientY - rect.top)   / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse2d, camera);
      const hits = raycaster.intersectObjects(scene.children, true);
      for (const hit of hits) {
        let obj = hit.object;
        while (obj.parent && !obj.userData.roomId) obj = obj.parent;
        if (obj.userData.roomId) return obj;
      }
      return null;
    };

    const onMouseMove = (e) => {
      mouseRef.current = {x: e.clientX, y: e.clientY};
      if (isDragRef.current) {
        const dx = e.clientX - lastMouse.current.x;
        const dy = e.clientY - lastMouse.current.y;
        rotRef.current.y += dx * 0.005;
        rotRef.current.x += dy * 0.005;
        rotRef.current.x  = Math.max(0.15, Math.min(1.2, rotRef.current.x));
        lastMouse.current = {x: e.clientX, y: e.clientY};
      } else {
        const rm = getRoom(e);
        if (rm) {
          setHovered(rm.userData.roomData);
          const rect = renderer.domElement.getBoundingClientRect();
          setTooltip({x: e.clientX - rect.left, y: e.clientY - rect.top});
        } else {
          setHovered(null);
        }
      }
    };

    const onMouseDown = (e) => {
      isDragRef.current = true;
      lastMouse.current = {x: e.clientX, y: e.clientY};
    };

    const onMouseUp = (e) => {
      const dx = Math.abs(e.clientX - lastMouse.current.x);
      const dy = Math.abs(e.clientY - lastMouse.current.y);
      if (dx < 6 && dy < 6) {
        const rm = getRoom(e);
        if (rm) { onSel(rm.userData.roomData); setSelected(rm.userData.roomId); }
      }
      isDragRef.current = false;
    };

    const onWheel = (e) => {
       zoomRef.current = Math.max(8, Math.min(32, zoomRef.current + e.deltaY * 0.015));
    };

renderer.domElement.addEventListener("mousemove",  onMouseMove);
renderer.domElement.addEventListener("mousedown",  onMouseDown);
renderer.domElement.addEventListener("mouseup",    onMouseUp);
renderer.domElement.addEventListener("mouseleave", () => { isDragRef.current = false; });

    /* ── Animation loop ── */
    const animate = () => {
      animRef.current = requestAnimationFrame(animate);
      tickRef.current++;
      const t = tickRef.current;

      /* camera orbit */
      const targetR  = zoomRef.current;
const targetRx = rotRef.current.x;
const targetRy = rotRef.current.y;

// Smooth lerp toward target position
const tx = Math.sin(targetRy) * Math.cos(targetRx) * targetR;
const ty = Math.sin(targetRx) * targetR;
const tz = Math.cos(targetRy) * Math.cos(targetRx) * targetR;

camera.position.x += (tx - camera.position.x) * 0.08;
camera.position.y += (ty - camera.position.y) * 0.08;
camera.position.z += (tz - camera.position.z) * 0.08;
camera.lookAt(0, 1.4, 0);

      /* animate airflow arrows + glow pulse */
      meshesRef.current.forEach(group => {
        const rd   = group.userData.roomData;
        const isSl = selRoomRef.current?.id === group.userData.roomId;
        const isHv = hovered?.id=== group.userData.roomId;

        /* glow pulse */
        if (group.userData.glowMesh) {
          const pulse = 0.4 + Math.sin(t * 0.05 + group.position.x) * 0.3;
          group.userData.glowMesh.material.emissiveIntensity = pulse * (isSl ? 1.5 : isHv ? 1 : 0.5);
          group.userData.glowMesh.material.opacity = (isSl ? 0.8 : isHv ? 0.65 : 0.45) * pulse;
        }

        /* selection highlight */
        if (group.userData.hlMat) {
          group.userData.hlMat.emissiveIntensity = isSl ? 1.2 : isHv ? 0.5 : 0;
          group.userData.hlMat.opacity           = isSl ? 0.7 : isHv ? 0.3 : 0;
        }
      });

      /* animate arrows */
      arrowsRef.current.forEach(arrow => {
        const spd = arrow.userData.speed || 0.018;
        arrow.rotation.z += spd;
        arrow.userData.baseAngle += spd * 0.5;
        const newAngle = arrow.userData.baseAngle;
        const r2       = arrow.userData.radius || 0.5;
        arrow.position.x = Math.cos(newAngle) * r2;
        arrow.position.z = Math.sin(newAngle) * r2;
      });

      /* teal point light gentle orbit */
      tealPoint.position.x = Math.sin(t * 0.01) * 6;
      tealPoint.position.z = Math.cos(t * 0.01) * 6;

 renderer.render(scene, camera);
      if (labelRenderer) labelRenderer.render(scene, camera);
    };
    animate();

    /* ── Resize ── */
    const onResize = () => {
      if (!mountRef.current) return;
      const W2 = mountRef.current.clientWidth;
      const H2 = mountRef.current.clientHeight;
      camera.aspect = W2 / H2;
      camera.updateProjectionMatrix();
      renderer.setSize(W2, H2);
if (labelRenderer) labelRenderer.setSize(W2, H2);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      renderer.domElement.removeEventListener("mousemove", onMouseMove);
      renderer.domElement.removeEventListener("mousedown", onMouseDown);
      renderer.domElement.removeEventListener("mouseup",   onMouseUp);
      renderer.domElement.removeEventListener("wheel",     onWheel);
      window.removeEventListener("resize", onResize);
      if (mountRef.current && labelRenderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(labelRenderer.domElement); 
      }
      renderer.dispose();
    };
 }, [rooms,dark,threeReady]); // eslint-disable-line

  return (
    <div style={{position:"relative", width:"100%", minHeight:520, borderRadius:"var(--radius)", overflow:"hidden", background: dark?"#0a1628":"#f0f6fa", border:"1px solid var(--divider)"}}>

      {/* Three.js mount */}
      <div ref={mountRef} style={{width:"100%", height:520}}/>

      {/* Legend */}
      <div className="i-fpleg" style={{zIndex:20}}>
        <div style={{fontSize:".68rem", fontWeight:700, color:"var(--primary)", marginBottom:6, letterSpacing:".5px", textTransform:"uppercase"}}>Heat Zone</div>
        <div style={{width:80, height:7, borderRadius:99, background:"linear-gradient(90deg,#3b82f6,#06b6d4,#f59e0b,#f43f5e)", marginBottom:4}}/>
        <div style={{display:"flex", justifyContent:"space-between", fontSize:".58rem", color:"var(--text3)", marginBottom:8}}>
          <span>Low</span><span>High</span>
        </div>
        {[
          {col:"rgba(59,130,246,.5)",  stroke:"#3b82f6", label:"Low Load"},
          {col:"rgba(245,158,11,.5)",  stroke:"#f59e0b", label:"Medium Load"},
          {col:"rgba(244,63,94,.5)",   stroke:"#f43f5e", label:"High Load"},
          {col:"rgba(175,199,214,.5)", stroke:"#7ab8d4", label:"Glass Room"},
        ].map(({col,stroke,label})=>(
          <div key={label} className="i-fplegr">
            <div className="i-fpsw" style={{background:col, border:`1.5px solid ${stroke}`}}/>
            <span>{label}</span>
          </div>
        ))}
        <div style={{marginTop:8, borderTop:"1px solid var(--divider)", paddingTop:6, fontSize:".62rem", color:"var(--text3)"}}>
          <div>🖱 Drag to rotate</div>
          <div>⚲ Scroll to zoom</div>
          <div>Click room to select</div>
        </div>
      </div>

      {/* Mode badge */}
      <div className="i-fpmode" style={{zIndex:20}}>
        ◈ Floor Plan Visualisation 3D · Architectural · CFM + ACH
      </div>

      {/* Hover tooltip */}
      {hovered && (
        <div style={{
          position:"absolute",
          left: Math.min(tooltip.x + 14, 530),
          top:  Math.max(tooltip.y - 10, 8),
          zIndex:50,
          background: dark?"rgba(8,22,40,.97)":"rgba(255,255,255,.97)",
          border:"1.5px solid var(--p300)",
          borderRadius:12,
          padding:"12px 16px",
          pointerEvents:"none",
          boxShadow:"0 12px 36px rgba(0,0,0,.3)",
          minWidth:230,
          animation:"fadein .15s ease",
        }}>
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8}}>
            <div style={{fontSize:".78rem", fontWeight:800, color:"var(--primary)"}}>{hovered.id} — {hovered.name}</div>
            <span style={{
              padding:"2px 8px", borderRadius:99, fontSize:".62rem", fontWeight:800,
              background: calcEff(hovered.tr,hovered.area).color+"22",
              color:      calcEff(hovered.tr,hovered.area).color,
              border:`1px solid ${calcEff(hovered.tr,hovered.area).color}55`,
            }}>Grade {calcEff(hovered.tr,hovered.area).grade}</span>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4px 14px"}}>
            {[
              ["🔥 Heat Load",  `${hovered.q_total} W`],
              ["❄️ TR",         `${hovered.tr} TR`],
              ["💨 CFM",        `${calcCFM(hovered.q_total)} CFM`],
              ["🌀 ACH",        `${calcACH(calcCFM(hovered.q_total), hovered.area)} ACH`],
              ["📐 Area",       `${hovered.area} m²`],
              ["🪟 Glass",      `${hovered.gf}%`],
              ["🧱 Wall W",     `${hovered.q_wall} W`],
              ["👥 People W",   `${hovered.q_people} W`],
            ].map(([k,v])=>(
              <div key={k} style={{fontSize:".7rem", padding:"3px 0", borderBottom:"1px solid var(--divider)"}}>
                <div style={{color:"var(--text3)", fontSize:".62rem"}}>{k}</div>
                <div style={{fontWeight:700, color:"var(--text)", fontFamily:"'DM Mono',monospace"}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Zoom controls */}
      <div className="i-fpctls" style={{zIndex:20}}>
        {[
 
           ["＋", () => { zoomRef.current = Math.max(8,  zoomRef.current - 3); }],
           ["⊡",  () => { zoomRef.current = 18; rotRef.current = {x:0.55, y:0.4}; }],
           ["－", () => { zoomRef.current = Math.min(32, zoomRef.current + 3); }],
        ].map(([l,fn])=>(
          <button key={l} className="i-fpcbtn" onClick={fn}>{l}</button>
        ))}
      </div>

    </div>
  );
}
/* ─────────────────────────────────────────────────────────────
   EDIT ROOM MODAL
───────────────────────────────────────────────────────────── */
function EditModal({ room, onSave, onClose }) {
  const [f, setF] = useState({ ...room });
  const s = (k, v) => setF(x => ({ ...x, [k]: v }));
  return (
    <div className="i-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="i-modal">
        <div className="i-mtitle">Edit Room — <span className="tp">{room.id}</span></div>
        <div className="g2" style={{ gap: "1rem" }}>
          {[["Room Name", "name", "text"], ["Area (m²)", "area", "number"], ["Glass Edge %", "gf", "number"]].map(([l, k, t]) => (
            <div className="i-field" key={k} style={{ marginBottom: 0 }}>
              <label className="i-flbl">{l}</label>
              <input className="i-finp" type={t} value={f[k]} onChange={e => s(k, t === "number" ? parseFloat(e.target.value) : e.target.value)} />
            </div>
          ))}
          <div className="i-field" style={{ marginBottom: 0 }}>
            <label className="i-flbl">Room Type</label>
            <select className="i-finp" value={f.type} onChange={e => s("type", e.target.value)} style={{ appearance: "none", cursor: "pointer" }}>
              <option value="wall">Wall-bounded</option><option value="glass">Glass-partition</option>
            </select>
          </div>
          <div className="i-field" style={{ marginBottom: 0, gridColumn: "1/-1" }}>
            <label className="i-flbl">Objects / Notes</label>
            <input className="i-finp" value={f.objects} onChange={e => s("objects", e.target.value)} />
          </div>
        </div>
        <div className="i-mfoot">
          <button className="i-btn i-bg i-bsm" onClick={onClose}>Cancel</button>
          <button className="i-btn i-bp i-bsm" onClick={() => { onSave(f); onClose(); }}>💾 Save</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   AUTH HELPER COMPONENTS  (must be TOP-LEVEL — never inside another component)
   Defining these inside AuthPage caused remount on every keystroke, stealing focus.
───────────────────────────────────────────────────────────── */
function GoogleSVG() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function GithubSVG() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.4-4.04-1.4-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013.01-.4c1.02 0 2.05.14 3.01.4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function AuthField({ id, label, type = "text", placeholder, value, onChange, err: fErr, ok: fOk, icon, right, extra, req }) {
  return (
    <div className={`af${fErr ? " inv" : fOk ? " ok" : ""}`}>
      <label>
        {label}{req && <span className="req"> *</span>}
      </label>
      <div className="af-wrap">
        {icon && <span className="af-ico">{icon}</span>}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={id}
          style={icon ? {} : { paddingLeft: 13 }}
        />
        {right}
      </div>
      {fErr && <div className="af-err">⚠ {fErr}</div>}
      {extra}
    </div>
  );
}

function AuthChk({ id, checked, onChange, children }) {
  return (
    <div className="chk-row">
      <label htmlFor={id} style={{ display: "flex", alignItems: "flex-start", gap: 9, cursor: "pointer" }}>
        <input type="checkbox" id={id} checked={checked} onChange={onChange} />
        <span className="chk-box" />
        <span style={{ fontSize: ".8rem", color: "#6a8aaa", fontFamily: "'Poppins',sans-serif", lineHeight: 1.5 }}>
          {children}
        </span>
      </label>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   AUTH PAGE  — redesigned to match icad.html design system
═══════════════════════════════════════════════════════════ */
function AuthPage({ onLogin }) {
  const avatarFileRef = useRef(null);

  /* UI state */
  const [tab, setTab] = useState("login");
  const [regStep, setRegStep] = useState(1);
  const [gmsg, setGmsg] = useState({ t: "", m: "" });
  const [busy, setBusy] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  /* Login fields */
  const [lEmail, setLEmail] = useState("");
  const [lPw, setLPw] = useState("");
  const [lShowPw, setLShowPw] = useState(false);
  const [lRemem, setLRemem] = useState(false);
  const [lErr, setLErr] = useState({});

  /* Register fields */
  const [rFname, setRFname] = useState("");
  const [rLname, setRLname] = useState("");
  const [rRole, setRRole] = useState("");
  const [rPhone, setRPhone] = useState("");
  const [rEmail, setREmail] = useState("");
  const [rUname, setRUname] = useState("");
  const [rPw, setRPw] = useState("");
  const [rCpw, setRCpw] = useState("");
  const [rShowPw, setRShowPw] = useState(false);
  const [rShowCpw, setRShowCpw] = useState(false);
  const [rTerms, setRTerms] = useState(false);
  const [rNews, setRNews] = useState(true);
  const [rAvaSrc, setRAvaSrc] = useState(null);
  const [rErr, setRErr] = useState({});

  /* Password strength (0–4) */
  const sc = !rPw ? 0 : [
    rPw.length >= 8,
    /[A-Z]/.test(rPw),
    /[0-9]/.test(rPw),
    /[^A-Za-z0-9]/.test(rPw),
  ].filter(Boolean).length;

  const strMeta = [
    { w: "0%", bg: "transparent", lbl: "" },
    { w: "25%", bg: "#ff5f56", lbl: "Weak — needs uppercase & symbols" },
    { w: "50%", bg: "#ffbd2e", lbl: "Fair — add more variety" },
    { w: "75%", bg: "#3B7395", lbl: "Good — almost there!" },
    { w: "100%", bg: "#45c9c7", lbl: "Strong password ✓" },
  ][sc];

  /* helpers */
  const ok = (m) => setGmsg({ t: "ok", m });
  const err = (m) => setGmsg({ t: "err", m });
  const clr = () => setGmsg({ t: "", m: "" });
  const setRE = (k, v) => setRErr(p => ({ ...p, [k]: v }));
  const setLE = (k, v) => setLErr(p => ({ ...p, [k]: v }));

  /* ── LOGIN ── */
  function handleLogin(e) {
    e.preventDefault();
    const errs = {};
    if (!validEmail(lEmail)) errs.email = "Valid email required";
    if (!lPw.trim()) errs.pw = "Password required";
    setLErr(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    setTimeout(() => {
      const users = getUsers();
      const user = users.find(u => u.email === lEmail.trim().toLowerCase() && atob(u.password) === lPw);
      setBusy(false);
      if (!user) { err("❌ Incorrect email or password"); setLE("pw", "Credentials don't match"); return; }
      if (lRemem) localStorage.setItem("icad_session", JSON.stringify(user));
      sessionStorage.setItem("icad_session", JSON.stringify(user));
      ok(`✅ Welcome back, ${user.firstName}! Redirecting…`);
      setTimeout(() => onLogin(user), 800);
    }, 1100);
  }

  /* ── REGISTER STEP VALIDATION ── */
  function validateStep(step) {
    const errs = {};
    if (step === 1) {
      if (!rFname.trim()) errs.fname = "First name required";
      if (!rLname.trim()) errs.lname = "Last name required";
      if (!rRole) errs.role = "Select a role";
      if (rPhone && !/^[\+]?[\d\s\-\(\)]{7,15}$/.test(rPhone)) errs.phone = "Invalid phone";
    }
    if (step === 2) {
      if (!validEmail(rEmail)) errs.email = "Valid email required";
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(rUname)) errs.uname = "3–20 chars, letters/numbers/_";
      if (!strongPw(rPw)) errs.pw = "Password doesn't meet requirements";
      if (rPw !== rCpw || !rCpw) errs.cpw = "Passwords do not match";
      if (!errs.email) {
        const users = getUsers();
        if (users.find(u => u.email === rEmail.trim().toLowerCase())) errs.email = "Email already registered";
      }
      if (!errs.uname) {
        const users = getUsers();
        if (users.find(u => u.username === rUname.trim().toLowerCase())) errs.uname = "Username already taken";
      }
    }
    setRErr(errs);
    if (Object.keys(errs).length) { err("⚠ Please fix the highlighted fields."); return false; }
    return true;
  }

  function goStep(n) {
    if (n > regStep && !validateStep(regStep)) return;
    clr();
    setRegStep(n);
  }

  /* ── REGISTER SUBMIT ── */
  function handleRegister(e) {
    e.preventDefault();
    if (!rTerms) { err("⚠ You must accept the Terms of Service."); return; }
    setBusy(true);
    setTimeout(() => {
      const roleLabels = {
        "engineer": "HVAC Engineer", "designer": "CAD Designer", "pm": "Project Manager",
        "analyst": "Data Analyst", "admin": "Administrator", "other": "Other",
        "HVAC Engineer": "HVAC Engineer", "MEP Consultant": "MEP Consultant", "Architect": "Architect",
        "Project Manager": "Project Manager", "CAD Draughtsman": "CAD Draughtsman",
        "Energy Analyst": "Energy Analyst", "Other": "Other",
      };
      const user = {
        id: Date.now(),
        firstName: rFname.trim(),
        lastName: rLname.trim(),
        email: rEmail.trim().toLowerCase(),
        username: rUname.trim().toLowerCase(),
        password: btoa(rPw),
        role: rRole,
        roleLabel: roleLabels[rRole] || rRole,
        phone: rPhone.trim(),
        avatar: rAvaSrc || null,
        joinedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        newsletter: rNews,
      };
      const users = getUsers();
      users.push(user);
      saveUsers(users);
      setBusy(false);
      ok("✅ Account created! Switching to Sign In…");
      setTimeout(() => { setTab("login"); setLEmail(user.email); setRegStep(1); clr(); }, 1800);
    }, 1300);
  }

  function handleAvatarFile(e) {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = ev => setRAvaSrc(ev.target.result);
    r.readAsDataURL(f);
  }

  const ROLES = [
    { v: "", l: "— Select your role —" },
    { v: "HVAC Engineer", l: "HVAC Engineer" },
    { v: "MEP Consultant", l: "MEP Consultant" },
    { v: "Architect", l: "Architect" },
    { v: "Project Manager", l: "Project Manager" },
    { v: "CAD Draughtsman", l: "CAD Draughtsman" },
    { v: "Energy Analyst", l: "Energy Analyst" },
    { v: "Other", l: "Other" },
  ];

  return (
    <div
      className="auth-page"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Canvas particles */}
      <AuthParticleCanvas />
      {/* Grid overlay */}
      <div className="auth-grid-bg" />
      {/* Radial glow */}
      <div className="auth-radial" />

      {/* Brand header */}
      <div className="auth-brand-wrap">
        <div className="auth-brand-logo">
          <img src={logo} alt="IcebergTech" />
        </div>
        <div className="auth-brand-text">
          <span className="auth-brand-name">ICEBERGS <em>iCAD</em></span>
          <span className="auth-brand-sub">HVAC Intelligence Automation Platform</span>
        </div>
      </div>

      {/* Card */}
      <div className="auth-card">

        {/* Tab bar */}
        <div className="auth-tabs-wrap">
          <button
            className={`auth-tab-btn${tab === "login" ? " on" : ""}`}
            onClick={() => { setTab("login"); clr(); }}
          >Sign In</button>
          <button
            className={`auth-tab-btn${tab === "register" ? " on" : ""}`}
            onClick={() => { setTab("register"); clr(); setRegStep(1); }}
          >Register</button>
          <div className={`auth-tab-indicator${tab === "register" ? " right" : ""}`} />
        </div>

        {/* Global message */}
        {gmsg.m && <div className={`auth-gmsg ${gmsg.t}`}>{gmsg.m}</div>}

        {/* ══ LOGIN PANEL ══ */}
        {tab === "login" && (
          <div>
            <div className="auth-form-title">Welcome back</div>
            <div className="auth-form-sub">Sign in to your iCAD workspace</div>

            {/* Social */}
            <div className="social-row">
              <button className="soc-btn" onClick={() => err("ℹ Google OAuth not connected in demo.")}>
                <GoogleSVG /> Google
              </button>
              <button className="soc-btn" onClick={() => err("ℹ GitHub OAuth not connected in demo.")}>
                <GithubSVG /> GitHub
              </button>
            </div>
            <div className="auth-divider">or continue with email</div>

            <form onSubmit={handleLogin} noValidate>
              <AuthField
                id="email"
                label="Work Email" req
                type="email"
                placeholder="you@company.com"
                value={lEmail}
                onChange={e => { setLEmail(e.target.value); setLE("email", ""); }}
                err={lErr.email}
                ok={lEmail && validEmail(lEmail)}
                icon="✉️"
              />

              <AuthField
                id="current-password"
                label="Password" req
                type={lShowPw ? "text" : "password"}
                placeholder="••••••••"
                value={lPw}
                onChange={e => { setLPw(e.target.value); setLE("pw", ""); }}
                err={lErr.pw}
                icon="🔒"
                right={
                  <button type="button" className="pw-eye" onClick={() => setLShowPw(v => !v)}>
                    {lShowPw ? "🙈" : "👁"}
                  </button>
                }
              />

              <div className="forgot-row">
                <a href="#!" onClick={e => { e.preventDefault(); setShowForgot(v => !v); }}>
                  {showForgot ? "Hide" : "Forgot password?"}
                </a>
              </div>

              <AuthChk id="l-rem" checked={lRemem} onChange={e => setLRemem(e.target.checked)}>
                Remember me
              </AuthChk>

              <button type="submit" className="btn-auth-primary" disabled={busy}>
                {busy
                  ? <><span className="spin" />Signing in…</>
                  : <>Sign In <span style={{ fontSize: ".9rem" }}>→</span></>
                }
              </button>
            </form>

            {showForgot && (
              <div style={{ marginTop: "1rem", padding: "14px 16px", background: "rgba(69,201,199,.06)", border: "1px solid rgba(69,201,199,.18)", borderRadius: 9 }}>
                <div style={{ fontSize: ".78rem", color: "#45c9c7", fontWeight: 700, fontFamily: "'DM Mono',monospace", marginBottom: 8 }}>RESET PASSWORD</div>
                <div style={{ fontSize: ".82rem", color: "#6a8aaa", marginBottom: 12 }}>Enter your email and we'll send a reset link.</div>
                <div className="af-wrap" style={{ marginBottom: 10 }}>
                  <span className="af-ico">✉️</span>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={lEmail}
                    onChange={e => setLEmail(e.target.value)}
                    style={{ width: "100%", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", color: "#e0eef8", padding: "10px 13px 10px 36px", borderRadius: 9, fontFamily: "'Syne',sans-serif", fontSize: ".86rem", outline: "none" }}
                  />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-back" onClick={() => setShowForgot(false)} style={{ flex: 1 }}>← Cancel</button>
                  <button className="btn-next" style={{ flex: 2 }} onClick={() => {
                    if (!validEmail(lEmail)) { err("⚠ Enter a valid email address."); return; }
                    ok(`📧 Reset link sent to ${lEmail} (demo).`);
                    setShowForgot(false);
                  }}>Send Reset Link</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══ REGISTER PANEL ══ */}
        {tab === "register" && (
          <div>
            <div className="auth-form-title">Create an Account</div>
            <div className="auth-form-sub">Join the iCAD platform</div>

            {/* Step indicator */}
            <div className="step-dots">
              {[{ n: 1, l: "Profile" }, { n: 2, l: "Account" }, { n: 3, l: "Confirm" }].map(({ n, l }) => (
                <div
                  key={n}
                  className={`step-item${regStep === n ? " active" : ""}${regStep > n ? " done" : ""}`}
                >
                  <div className="step-dot">{regStep > n ? "✓" : n}</div>
                  <div className="step-lbl">{l}</div>
                </div>
              ))}
            </div>

            {/* ── Step 1: Profile ── */}
            {regStep === 1 && (
              <div>
                {/* Avatar */}
                <div className="av-strip">
                  <div className="av-circle">
                    {rAvaSrc
                      ? <img src={rAvaSrc} alt="avatar" />
                      : (rFname ? rFname[0].toUpperCase() : "⬡")
                    }
                  </div>
                  <div className="av-info">
                    <div className="av-name">{(rFname + " " + rLname).trim() || "Your Name"}</div>
                    <div className="av-hint">Upload profile photo (optional)</div>
                  </div>
                  <input ref={avatarFileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleAvatarFile} />
                  <button type="button" className="btn-upload" onClick={() => avatarFileRef.current.click()}>
                    Upload
                  </button>
                </div>

                <div className="af-row">
                  <AuthField
                    id="given-name" label="First Name" req
                    placeholder="John"
                    value={rFname}
                    onChange={e => { setRFname(e.target.value); setRE("fname", ""); }}
                    err={rErr.fname}
                    ok={rFname.trim().length > 0}
                    icon="👤"
                  />
                  <AuthField
                    id="family-name" label="Last Name" req
                    placeholder="Smith"
                    value={rLname}
                    onChange={e => { setRLname(e.target.value); setRE("lname", ""); }}
                    err={rErr.lname}
                    ok={rLname.trim().length > 0}
                    icon="👤"
                  />
                </div>

                <div className={`af${rErr.role ? " inv" : rRole ? " ok" : ""}`}>
                  <label>Role / Department <span className="req">*</span></label>
                  <div className="af-wrap">
                    <span className="af-ico">🏢</span>
                    <select
                      value={rRole}
                      onChange={e => { setRRole(e.target.value); setRE("role", ""); }}
                      style={{ paddingLeft: 36 }}
                    >
                      {ROLES.map(r => <option key={r.v} value={r.v}>{r.l}</option>)}
                    </select>
                  </div>
                  {rErr.role && <div className="af-err">⚠ {rErr.role}</div>}
                </div>

                <AuthField
                  id="tel" label="Phone Number"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={rPhone}
                  onChange={e => { setRPhone(e.target.value); setRE("phone", ""); }}
                  err={rErr.phone}
                  icon="📱"
                />

                <button className="btn-auth-primary" onClick={() => goStep(2)}>
                  Continue → Account Details
                </button>
              </div>
            )}

            {/* ── Step 2: Account ── */}
            {regStep === 2 && (
              <div>
                <AuthField
                  id="new-email" label="Work Email" req
                  type="email"
                  placeholder="you@company.com"
                  value={rEmail}
                  onChange={e => { setREmail(e.target.value); setRE("email", ""); }}
                  err={rErr.email}
                  ok={rEmail && validEmail(rEmail)}
                  icon="✉️"
                />

                <div className={`af${rErr.uname ? " inv" : rUname && /^[a-zA-Z0-9_]{3,20}$/.test(rUname) ? " ok" : ""}`}>
                  <label>Username <span className="req">*</span></label>
                  <div className="af-wrap">
                    <span className="af-ico" style={{ fontFamily: "monospace", fontWeight: 700, fontSize: "1rem", color: rUname ? "#45c9c7" : "#3a5570" }}>@</span>
                    <input
                      type="text"
                      placeholder="john_engineer"
                      value={rUname}
                      onChange={e => { setRUname(e.target.value); setRE("uname", ""); }}
                      maxLength={20}
                      style={{ paddingLeft: 36 }}
                    />
                  </div>
                  {rErr.uname && <div className="af-err">⚠ {rErr.uname}</div>}
                </div>

                <div className={`af${rErr.pw ? " inv" : rPw && strongPw(rPw) ? " ok" : ""}`}>
                  <label>Password <span className="req">*</span></label>
                  <div className="af-wrap">
                    <span className="af-ico">🔒</span>
                    <input
                      type={rShowPw ? "text" : "password"}
                      placeholder="Create a strong password"
                      value={rPw}
                      onChange={e => { setRPw(e.target.value); setRE("pw", ""); }}
                      autoComplete="new-password"
                    />
                    <button type="button" className="pw-eye" onClick={() => setRShowPw(v => !v)}>
                      {rShowPw ? "🙈" : "👁"}
                    </button>
                  </div>
                  {/* Strength bar */}
                  <div className="str-bar">
                    <div className="str-fill" style={{ width: strMeta.w, background: strMeta.bg }} />
                  </div>
                  <div className="str-lbl" style={{ color: strMeta.bg }}>{strMeta.lbl}</div>
                  {/* Requirements */}
                  <div className="pw-reqs">
                    {[
                      [rPw.length >= 8, "At least 8 characters"],
                      [/[A-Z]/.test(rPw), "One uppercase letter"],
                      [/[0-9]/.test(rPw), "One number"],
                      [/[^A-Za-z0-9]/.test(rPw), "One special character"],
                    ].map(([met, txt]) => (
                      <div key={txt} className={`pw-req${met ? " met" : ""}`}>
                        <div className="dot" />{txt}
                      </div>
                    ))}
                  </div>
                  {rErr.pw && <div className="af-err">⚠ {rErr.pw}</div>}
                </div>

                <div className={`af${rErr.cpw ? " inv" : rCpw && rPw === rCpw ? " ok" : ""}`}>
                  <label>Confirm Password <span className="req">*</span></label>
                  <div className="af-wrap">
                    <span className="af-ico">🔑</span>
                    <input
                      type={rShowCpw ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={rCpw}
                      onChange={e => { setRCpw(e.target.value); setRE("cpw", ""); }}
                      autoComplete="new-password"
                    />
                    <button type="button" className="pw-eye" onClick={() => setRShowCpw(v => !v)}>
                      {rShowCpw ? "🙈" : "👁"}
                    </button>
                  </div>
                  {rErr.cpw && <div className="af-err">⚠ {rErr.cpw}</div>}
                </div>

                <div className="step-nav">
                  <button className="btn-back" onClick={() => goStep(1)}>← Back</button>
                  <button className="btn-next" onClick={() => goStep(3)}>
                    Continue → Confirm
                    <span style={{ fontSize: ".85rem" }}>→</span>
                  </button>
                </div>
              </div>
            )}

            {/* ── Step 3: Confirm ── */}
            {regStep === 3 && (
              <form onSubmit={handleRegister} noValidate>
                <div className="review-box">
                  <div className="review-title">Review your details</div>
                  <div className="review-grid">
                    {[
                      ["Full Name", `${rFname} ${rLname}`],
                      ["Role", rRole || "—"],
                      ["Phone", rPhone || "—"],
                      ["Email", rEmail],
                      ["Username", `@${rUname}`],
                      ["Password", "••••••••"],
                    ].map(([k, v]) => (
                      <>
                        <div key={"k" + k} className="rk">{k}</div>
                        <div key={"v" + k} className="rv">{v}</div>
                      </>
                    ))}
                  </div>
                </div>

                <AuthChk id="r-terms" checked={rTerms} onChange={e => setRTerms(e.target.checked)}>
                  I agree to the <a href="#!">Terms of Service</a> and <a href="#!">Privacy Policy</a>
                </AuthChk>
                <AuthChk id="r-news" checked={rNews} onChange={e => setRNews(e.target.checked)}>
                  Send me platform updates and HVAC industry news
                </AuthChk>

                <div className="step-nav">
                  <button type="button" className="btn-back" onClick={() => goStep(2)}>← Back</button>
                  <button type="submit" className="btn-next" disabled={busy}>
                    {busy
                      ? <><span className="spin" />Creating…</>
                      : <>Create Account 🚀</>
                    }
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Switch link */}
      <div className="auth-switch">
        {tab === "login" ? "Don't have an account?" : "Already have an account?"}
        <span onClick={() => {
          setTab(tab === "login" ? "register" : "login");
          clr();
          setRegStep(1);
        }}>
          {tab === "login" ? "Create one free →" : "Sign in →"}
        </span>
      </div>
    </div>
  );
}

function RoomCalculator({ room, onEdit }) {
  const [results, setResults] = useState({});
  const [lastCalc, setLastCalc] = useState(null);

  useEffect(() => { setResults({}); setLastCalc(null); }, [room?.id]);

  if (!room) {
    return (
      <div className="i-card" style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", minHeight: 400, textAlign: "center", gap: "1rem"
      }}>
        <div style={{
          width: 68, height: 68, borderRadius: "50%",
          background: "var(--p50)", border: "2px solid var(--p200)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem"
        }}>🏠</div>
        <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: "1.1rem", color: "var(--text)" }}>
          Select a Room
        </div>
        <div style={{ fontSize: ".8rem", color: "var(--text3)", maxWidth: 230, lineHeight: 1.65 }}>
          Click any room on the floor plan or from the list below to view details and calculate measurements
        </div>
        <div style={{ fontSize: ".68rem", color: "var(--text3)", fontFamily: "'DM Mono',monospace" }}>
          ↙ click floor plan or list below
        </div>
      </div>
    );
  }

  const calcDefs = [
    {
      key: "area", icon: "📐", label: "Floor Area",
      fn: (r) => ({
        value: `${r.area} m²`,
        detail: `${r.w} m × ${r.h} m  (Width × Depth)`,
        sub: `≈ ${(r.area * 10.764).toFixed(1)} sq ft`
      })
    },
    {
      key: "perimeter", icon: "📏", label: "Perimeter",
      fn: (r) => ({
        value: `${r.perim} m`,
        detail: `2 × (${r.w} + ${r.h}) = ${r.perim} m`,
        sub: `≈ ${(r.perim * 3.281).toFixed(1)} ft`
      })
    },
    {
      key: "heatTotal", icon: "🔥", label: "Total Heat Load",
      fn: (r) => ({
        value: `${r.q_total} W`,
        detail: `${(r.q_total / 1000).toFixed(3)} kW`,
        sub: `${(r.q_total / r.area).toFixed(1)} W/m² load density`
      })
    },
    {
      key: "cooling", icon: "❄️", label: "Cooling Capacity (TR)",
      fn: (r) => ({
        value: `${r.tr} TR`,
        detail: `${(r.tr * 3.517).toFixed(3)} kW  ·  ${(r.tr * 12000).toFixed(0)} BTU/hr`,
        sub: `1 TR = 3.517 kW = 12,000 BTU/hr`
      })
    },
    {
      key: "wallLoad", icon: "🧱", label: "Wall Heat Gain",
      fn: (r) => ({
        value: `${r.q_wall} W`,
        detail: `${((r.q_wall / r.q_total) * 100).toFixed(1)}% of total load`,
        sub: `Conduction through opaque walls`
      })
    },
    {
      key: "glassLoad", icon: "🪟", label: "Glass Heat Gain",
      fn: (r) => ({
        value: r.gf > 0 ? `${r.q_glass} W` : `0 W`,
        detail: r.gf > 0
          ? `${((r.q_glass / r.q_total) * 100).toFixed(1)}% of total  ·  ${r.gf}% glass edge`
          : `No glazing — wall-bounded room`,
        sub: r.gf > 0 ? `Solar + conductive gain through glass` : `Glass edge factor: 0%`
      })
    },
    {
      key: "peopleLoad", icon: "👥", label: "Occupancy Load",
      fn: (r) => ({
        value: `${r.q_people} W`,
        detail: `${((r.q_people / r.q_total) * 100).toFixed(1)}% of total load`,
        sub: `Sensible heat from occupants`
      })
    },
    {
      key: "loadBreakdown", icon: "📊", label: "Full Breakdown",
      fn: (r) => ({
        value: `${r.q_total} W`,
        detail: `Wall ${r.q_wall}W  ·  Glass ${r.q_glass}W  ·  People ${r.q_people}W`,
        sub: `TR: ${r.tr}  ·  ${(r.q_total / 1000).toFixed(2)} kW  ·  ${(r.q_total / r.area).toFixed(1)} W/m²`
      })
    },

    {
  key:"cfm", icon:"💨", label:"Airflow (CFM)",
  fn:(r) => ({
    value:`${calcCFM(r.q_total)} CFM`,
    detail:`Q_total ÷ (1.1 × ΔT18) = ${calcCFM(r.q_total)} CFM`,
    sub:`Air Changes per Hour: ${calcACH(calcCFM(r.q_total), r.area)} ACH`
  })
},
{
  key:"efficiency", icon:"🏆", label:"Efficiency Grade",
  fn:(r) => ({
    value:`Grade ${calcEff(r.tr,r.area).grade}`,
    detail:`TR/m² density: ${(r.tr/r.area).toFixed(4)}`,
    sub:`A=Excellent · B=Good · C=Fair · D=Review needed`
  })
},
  ];

  function calculate(def) {
    setResults(prev => ({ ...prev, [def.key]: def.fn(room) }));
    setLastCalc(def.key);
  }

  function calculateAll() {
    const all = {};
    calcDefs.forEach(d => { all[d.key] = d.fn(room); });
    setResults(all);
    setLastCalc("all");
  }

  const hasResults = Object.keys(results).length > 0;
  const doneCnt = Object.keys(results).length;

  return (
    <div className="flex col g2g" style={{ minWidth: 0 }}>
      <div className="i-card i-card-sm" style={{
        borderLeft: "4px solid var(--primary)", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: 0, right: 0, width: 110, height: "100%",
          background: "linear-gradient(90deg,transparent,var(--p50))",
          pointerEvents: "none", opacity: .55
        }} />
        <div className="flex jb aic" style={{ position: "relative" }}>
          <div>
            <div style={{
              fontSize: ".6rem", fontWeight: 700, color: "var(--primary)",
              letterSpacing: "1.5px", textTransform: "uppercase",
              fontFamily: "'DM Mono',monospace", marginBottom: 4
            }}>{room.id}</div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text)", lineHeight: 1.2 }}>
              {room.name}
            </div>
          </div>
          <div className="flex g1g aic">
            <RoomChip type={room.type} />
            <button
              className="i-btn i-bg i-bsm"
              style={{ padding: "5px 10px", fontSize: ".7rem" }}
              onClick={() => onEdit(room)}
            >✏️ Edit</button>
          </div>
        </div>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4,1fr)",
          gap: ".4rem", marginTop: "1rem", position: "relative"
        }}>
          {[
            ["📐", "Area", `${room.area} m²`],
            ["📏", "Perim", `${room.perim} m`],
            ["🪟", "Glass", `${room.gf}%`],
            ["❄️", "TR", `${room.tr}`],
          ].map(([ico, k, v]) => (
            <div key={k} style={{
              background: "var(--paper2)", borderRadius: "var(--radius-sm)",
              padding: "7px 4px", textAlign: "center"
            }}>
              <div style={{ fontSize: ".85rem", lineHeight: 1 }}>{ico}</div>
              <div style={{
                fontSize: ".57rem", color: "var(--text3)", fontWeight: 700,
                letterSpacing: ".5px", textTransform: "uppercase", marginTop: 3
              }}>{k}</div>
              <div style={{ fontSize: ".78rem", color: "var(--primary)", fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
        {room.objects && (
          <div style={{
            marginTop: 8, fontSize: ".68rem", color: "var(--text3)",
            fontFamily: "'DM Mono',monospace", position: "relative"
          }}>📦 {room.objects}</div>
        )}
      </div>

      <div className="i-card i-card-sm">
        <div className="flex jb aic" style={{ marginBottom: "1rem" }}>
          <div className="i-card-title" style={{ margin: 0 }}>
            <div className="i-ctbar" />Calculate
          </div>
          {doneCnt > 0 && (
            <span style={{
              fontSize: ".66rem", fontFamily: "'DM Mono',monospace",
              color: "var(--ok-c)", background: "var(--ok-bg)",
              border: "1px solid var(--ok-bd)", borderRadius: 99, padding: "2px 10px"
            }}>{doneCnt}/{calcDefs.length} done</span>
          )}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".45rem", marginBottom: ".75rem" }}>
          {calcDefs.map(def => {
            const isDone = !!results[def.key];
            return (
              <button
                key={def.key}
                onClick={() => calculate(def)}
                className="i-btn i-bsm"
                style={{
                  justifyContent: "flex-start", gap: 7,
                  padding: "9px 11px",
                  background: isDone ? "var(--p50)" : "var(--paper2)",
                  color: isDone ? "var(--primary)" : "var(--text2)",
                  outline: isDone ? "1.5px solid var(--p300)" : "1.5px solid var(--divider)",
                  border: "none",
                  transition: "all .18s",
                  fontSize: ".72rem", fontWeight: 600,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "var(--p50)";
                  e.currentTarget.style.color = "var(--primary)";
                  e.currentTarget.style.outline = "1.5px solid var(--p300)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = isDone ? "var(--p50)" : "var(--paper2)";
                  e.currentTarget.style.color = isDone ? "var(--primary)" : "var(--text2)";
                  e.currentTarget.style.outline = isDone ? "1.5px solid var(--p300)" : "1.5px solid var(--divider)";
                  e.currentTarget.style.transform = "none";
                }}
              >
                <span style={{ flexShrink: 0 }}>{def.icon}</span>
                <span style={{ lineHeight: 1.3, textAlign: "left" }}>{def.label}</span>
                {isDone && <span style={{ marginLeft: "auto", color: "var(--ok-c)", flexShrink: 0 }}>✓</span>}
              </button>
            );
          })}
        </div>
        <button
          className="i-btn i-bp i-wf"
          style={{ justifyContent: "center", gap: 8, marginBottom: hasResults ? ".4rem" : 0 }}
          onClick={calculateAll}
        >⚡ Calculate All Measurements</button>
        {hasResults && (
          <button
            className="i-btn i-bg i-bsm i-wf"
            style={{ justifyContent: "center" }}
            onClick={() => { setResults({}); setLastCalc(null); }}
          >🗑 Clear All Results</button>
        )}
      </div>

      {hasResults && (
        <div className="i-card i-card-sm" style={{ animation: "fadein .25s ease" }}>
          <div className="i-card-title" style={{ marginBottom: "1rem" }}>
            <div className="i-ctbar" />Results — {room.name}
          </div>
          {results.loadBreakdown && (
            <div style={{ marginBottom: "1rem" }}>
              <div style={{
                fontSize: ".67rem", color: "var(--text3)", marginBottom: 6,
                fontWeight: 700, letterSpacing: ".5px", textTransform: "uppercase"
              }}>HEAT LOAD DISTRIBUTION</div>
              <div style={{ display: "flex", height: 10, borderRadius: 99, overflow: "hidden", gap: 1 }}>
                <div style={{ width: `${(room.q_wall / room.q_total) * 100}%`, background: "var(--primary)" }} />
                <div style={{ width: `${(room.q_glass / room.q_total) * 100}%`, background: "var(--tertiary)" }} />
                <div style={{ width: `${(room.q_people / room.q_total) * 100}%`, background: "var(--wn-bd)" }} />
              </div>
              <div className="flex g2g mt1">
                {[["Wall", room.q_wall, "var(--primary)"], ["Glass", room.q_glass, "var(--tertiary)"], ["People", room.q_people, "var(--wn-bd)"]].map(([l, v, col]) => (
                  <div key={l} style={{ fontSize: ".62rem", color: col, fontWeight: 700 }}>
                    {l}: {v}W ({((v / room.q_total) * 100).toFixed(0)}%)
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
            {calcDefs.filter(d => results[d.key]).map(def => {
              const res = results[def.key];
              const isNew = lastCalc === def.key || lastCalc === "all";
              return (
                <div key={def.key} style={{
                  background: "var(--paper2)",
                  borderLeft: "3px solid var(--p300)",
                  borderRadius: "var(--radius-sm)",
                  padding: "10px 14px",
                  animation: isNew ? "fuUp .28s ease" : "none",
                }}>
                  <div className="flex jb aic" style={{ marginBottom: 3 }}>
                    <div style={{
                      fontSize: ".64rem", fontWeight: 700, color: "var(--text2)",
                      letterSpacing: ".5px", textTransform: "uppercase",
                      display: "flex", alignItems: "center", gap: 5
                    }}>
                      <span>{def.icon}</span>{def.label}
                    </div>
                    <div style={{
                      fontFamily: "'DM Serif Display',serif",
                      fontSize: "1rem", color: "var(--primary)", fontWeight: 700
                    }}>{res.value}</div>
                  </div>
                  <div style={{ fontSize: ".7rem", color: "var(--text3)", lineHeight: 1.55 }}>
                    <div>{res.detail}</div>
                    <div style={{
                      fontFamily: "'DM Mono',monospace",
                      fontSize: ".63rem", opacity: .82
                    }}>{res.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════
   iCAD DASHBOARD APP
═══════════════════════════════════════════════════════════ */
function IcadApp({ user, project, dark, setDark, onLogout }) {
  const [step, setStep] = useState(() => {
    const saved = localStorage.getItem(`icad_progress_${project?.id}`);
    return saved ? JSON.parse(saved).step : 0;
  });
  const [file, setFile] = useState(null);
  const [layers, setLayers] = useState(LAYERS_DATA.map(l => ({ ...l, sel: l.type !== "other" })));
  const [progress, setProg] = useState(0);
  const [stage, setStage] = useState("");
  const [rooms, setRooms] = useState(ROOMS_DATA);
  const [selRoom, setSel] = useState(null);
  const [editRoom, setEdit] = useState(null);
  const [view, setView] = useState("floor");
  const [chart, setChart] = useState("area");
  const [sortCol, setSortCol] = useState("id");
  const [sortDir, setSortDir] = useState(1);
  const [toast, setToast] = useState({ m: "", show: false });
  const [selectedRoomIds, setSelectedRoomIds] = useState([]);
  const [calcResults, setCalcResults] = useState(null);
  const selectedRooms = rooms.filter(r => selectedRoomIds.includes(r.id));
  const fileRef = useRef();
  const [showUserProfile, setShowUserProfile] = useState(false);



useEffect(() => {
  if (window.THREE) return;
  const s1 = document.createElement("script");
  s1.src   = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  s1.async = true;
  s1.onload = () => {
    // Load CSS2DRenderer after Three.js
    const s2 = document.createElement("script");
    s2.src   = "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/renderers/CSS2DRenderer.js";
    s2.async = true;
    document.head.appendChild(s2);
  };
  document.head.appendChild(s1);
}, []);

  useEffect(() => {
    if (!project) return;
    const updated = { ...project, progress: NAV_STEPS[step], lastStep: step };
    localStorage.setItem(`icad_progress_${project.id}`, JSON.stringify({ step, file: file?.name }));
  }, [step]);

  const showToast = useCallback((m) => {
    setToast({ m, show: true });
    setTimeout(() => setToast(p => ({ ...p, show: false })),3000);
  }, []);

  useEffect(() => { showToast(`👋 Welcome, ${user.firstName}! You're now in iCAD.`); }, []);

  const tArea = rooms.reduce((s, r) => s + r.area, 0).toFixed(1);
  const tTR = rooms.reduce((s, r) => s + r.tr, 0).toFixed(2);
  const tKW = (rooms.reduce((s, r) => s + r.q_total, 0) / 1000).toFixed(2);
  const gN = rooms.filter(r => r.type === "glass").length;
  const maxQ = Math.max(...rooms.map(r => r.q_total));
  const maxTR = Math.max(...rooms.map(r => r.tr));
  const maxA = Math.max(...rooms.map(r => r.area));
  const sorted = [...rooms].sort((a, b) => { const va = a[sortCol], vb = b[sortCol]; return typeof va === "number" ? (va - vb) * sortDir : String(va).localeCompare(String(vb)) * sortDir; });

  async function runDetect() {
    setStep(2); setProg(0);
    for (let i = 0; i < DETECT_STGS.length; i++) {
      setStage(DETECT_STGS[i]); setProg(((i + 1) / DETECT_STGS.length) * 100);
      await new Promise(r => setTimeout(r, 850));
    }
    setStep(3);
    // Save progress
    const progressData = { step: 3, progress: "Detect" };
    localStorage.setItem(`icad_progress_${project?.id}`, JSON.stringify(progressData));
    // Update project in localStorage
    const storageKey = `icad_projects_${user?.email}`;
    const projects = JSON.parse(localStorage.getItem(storageKey) || "[]");
    const updated = projects.map(p => p.id === project.id ? { ...p, progress: "Detect", lastStep: 3 } : p);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  }
  function resetAll() { setStep(0); setFile(null); setProg(0); setStage(""); setRooms(ROOMS_DATA); setLayers(LAYERS_DATA.map(l => ({ ...l, sel: l.type !== "other" }))); }
  function toggle(name) { setLayers(ls => ls.map(l => l.name === name ? { ...l, sel: !l.sel } : l)); }
  function saveRoom(u) { setRooms(rs => rs.map(r => r.id === u.id ? u : r)); }

 
const Metrics = (arr) => arr.map((m,i) => (
  <div className="i-metric" key={i} style={{cursor:"default"}}>
    <div style={{display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:".5rem"}}>
      <div className="i-mval" style={{fontSize:"1.6rem"}}>{m.v}</div>
      {m.icon && <span style={{fontSize:"1.2rem", opacity:.6}}>{m.icon}</span>}
    </div>
    <div className="i-mlbl">{m.l}</div>
    <div className="i-msub">{m.s}</div>
    {m.trend && (
      <div style={{marginTop:6, fontSize:".68rem", color: m.trend.startsWith("+") ? "var(--ok-c)" : "var(--wn-c)", fontFamily:"'DM Mono',monospace", fontWeight:700}}>
        {m.trend}
      </div>
    )}
  </div>
));


  const initial = user.firstName.charAt(0).toUpperCase();

  return (
    <div className="icad-app">
      {editRoom && <EditModal room={editRoom} onSave={saveRoom} onClose={() => setEdit(null)} />}
      <Toast msg={toast.m} show={toast.show} />

      {showUserProfile && (
        <div className="i-overlay" onClick={e => { if (e.target === e.currentTarget) setShowUserProfile(false); }}>
          <div className="i-modal" style={{ maxWidth: 460 }}>

            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <div className="i-mtitle" style={{ margin: 0 }}>My Profile</div>
              <button
                onClick={() => setShowUserProfile(false)}
                style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--hover-bg)", border: "1px solid var(--divider)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text2)", fontSize: ".9rem" }}
              >✕</button>
            </div>

            {/* Avatar hero */}
            <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", padding: "1.2rem", background: "var(--paper2)", border: "1px solid var(--divider)", borderRadius: "var(--radius)", marginBottom: "1.5rem" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg,${C.teal},${C.tealDk})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", fontWeight: 800, color: "#fff", flexShrink: 0, boxShadow: `0 4px 18px ${C.tealGlow}` }}>
                {user.avatar
                  ? <img src={user.avatar} alt="av" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                  : user.firstName.charAt(0).toUpperCase()
                }
              </div>
              <div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)", marginBottom: 3 }}>
                  {user.firstName} {user.lastName || ""}
                </div>
                <div style={{ fontSize: ".7rem", fontWeight: 700, color: C.teal, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 4 }}>
                  {user.roleLabel || user.role || "Member"}
                </div>
                <div style={{ fontSize: ".72rem", color: "var(--text3)" }}>
                  Joined {user.joinedAt || "—"}
                </div>
              </div>
            </div>

            {/* Details */}
            <div style={{ background: "var(--paper2)", border: "1px solid var(--divider)", borderRadius: "var(--radius)", overflow: "hidden", marginBottom: "1rem" }}>
              {[
                ["✉️", "Email", user.email || "—"],
                ["👤", "Username", user.username ? `@${user.username}` : "—"],
                ["📱", "Phone", user.phone || "—"],
                ["🏢", "Role", user.roleLabel || user.role || "—"],
                ["📅", "Joined", user.joinedAt || "—"],
              ].map(([icon, label, value], i, arr) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: ".9rem 1.2rem", borderBottom: i < arr.length - 1 ? "1px solid var(--divider)" : "none" }}>
                  <span style={{ fontSize: "1rem", width: 26, textAlign: "center", flexShrink: 0 }}>{icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: ".62rem", fontWeight: 700, color: "var(--text3)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: ".85rem", color: "var(--text)", fontWeight: 500 }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            {user.newsletter && (
              <div style={{ display: "flex", alignItems: "center", gap: 9, padding: ".85rem 1.2rem", background: "var(--ok-bg)", border: "1px solid var(--ok-bd)", borderRadius: "var(--radius-sm)", fontSize: ".8rem", color: "var(--ok-c)", marginBottom: "1rem" }}>
                ✅ Subscribed to platform updates &amp; HVAC news
              </div>
            )}

            {/* Footer */}
            <div className="i-mfoot">
              <button className="i-btn i-bg i-bsm" onClick={() => setShowUserProfile(false)}>Close</button>
            </div>

          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="i-nav">
        <div className="i-nav-brand">
          <IcadLogoMark size={36} dark={dark} />
          <div className="i-nav-div" />
          <div><div className="i-nav-proj">iCAD Platform</div><div className="i-nav-sub">ICEBERGTECH · HVAC Automation</div></div>
        </div>
         

  

<div className="i-nav-steps" style={{background:"var(--paper3)", borderRadius:99, padding:4}}>
  {NAV_STEPS.map((l,i)=>(
    <button key={i}
      className={`i-step${step===i?" on":""}${step>i?" done":""}`}
      onClick={()=>step>=i&&setStep(i)}
      style={{position:"relative"}}
    >
      {step>i ? "✓ " : `${i+1}. `}{l}
      {i===step && (
        <span style={{position:"absolute", bottom:-6, left:"50%", transform:"translateX(-50%)", width:4, height:4, borderRadius:"50%", background:"var(--primary)"}}/>
      )}
    </button>
  ))}
</div>
     

        
        <div className="i-nav-right">
          {file && <span className="i-chip i-chs" style={{ fontSize: ".68rem" }}>✓ {file.name}</span>}
          {step >= 3 && <span className="i-chip i-chp" style={{ fontSize: ".68rem" }}>🏠 {rooms.length} Rooms</span>}
          <div className="i-user-pill" onClick={() => setShowUserProfile(true)} style={{ cursor: "pointer" }}>
            {user.avatar ? <img src={user.avatar} alt="av" style={{ width: 26, height: 26, borderRadius: "50%", objectFit: "cover" }} /> : <div className="i-user-ava">{initial}</div>}
            <div className="i-user-name">{user.firstName}</div>
          </div>
          <button className="i-dtgl" onClick={() => setDark(d => !d)} title="Toggle theme" />
          <button className="i-btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      {/* PROJECT BANNER */}
      {project && (
        <div style={{
          background: dark ? "rgba(13,36,56,.85)" : "rgba(237,244,248,.9)",
          borderBottom: `1px solid ${dark ? "rgba(69,152,151,.18)" : "rgba(59,115,149,.12)"}`,
          borderRadius: "var(--radius)",
          padding: "1rem 1.5rem",
          marginBottom: "1.5rem",
          boxShadow: "var(--shadow-sm)",
          transition: "all .2s ease",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 6,
                background: `linear-gradient(135deg,${C.teal},${C.tealDk})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: ".85rem", flexShrink: 0, boxShadow: `0 2px 8px ${C.tealGlow}`
              }}>🏢</div>
              <span style={{
                fontWeight: 700, fontSize: ".88rem",
                color: dark ? "#e6f1f7" : "#1c1c1c",
                maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
              }}>{project.name}</span>
            </div>
            <div style={{ width: 1, height: 20, background: dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)", flexShrink: 0 }} />
            {project.description && (
              <>
                <div style={{ width: 1, height: 20, background: dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)", flexShrink: 0 }} />
                <span style={{
                  fontSize: ".75rem", color: dark ? "#9fb4c3" : "#5a6b75", fontWeight: "600",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 320, flexShrink: 1
                }}>"{project.description}"</span>
              </>
            )}
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0, flexWrap: "wrap" }}>
              {project.buildingType && (
                <span style={{
                  fontSize: ".68rem", fontWeight: 600, color: dark ? "#8fafbe" : "#5a6b75",
                  background: dark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.04)",
                  border: `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"}`,
                  borderRadius: 6, padding: "2px 9px", whiteSpace: "nowrap"
                }}>{project.buildingType}</span>
              )}
              {project.city && (
                <span style={{
                  fontSize: ".68rem", fontWeight: 600, color: dark ? "#8fafbe" : "#5a6b75",
                  background: dark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.04)",
                  border: `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"}`,
                  borderRadius: 6, padding: "2px 9px", whiteSpace: "nowrap"
                }}>📍 {project.city}</span>
              )}
              {project.area && (
                <span style={{
                  fontSize: ".68rem", fontWeight: 600, color: dark ? "#8fafbe" : "#5a6b75",
                  background: dark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.04)",
                  border: `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"}`,
                  borderRadius: 6, padding: "2px 9px", whiteSpace: "nowrap"
                }}>{project.area} m²</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MAIN */}
      <main className="icad-main">

        {/* ── STEP 0: UPLOAD ── */}
        {step === 0 && (
          <div style={{ maxWidth: 680, margin: "3rem auto" }}>
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <h1 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "2.2rem", color: "var(--text)", lineHeight: 1.2 }}>
                Upload Your <span style={{ color: "var(--primary)" }}>Floor Plan</span>
              </h1>
              <p style={{ color: "var(--text2)", marginTop: ".5rem", fontSize: ".9rem" }}>Supports DWG · DXF · IFC — fully automated HVAC analysis pipeline</p>
              <p style={{ color: "var(--text3)", marginTop: ".25rem", fontSize: ".78rem", fontFamily: "'DM Mono',monospace" }}>
                Signed in as {user.firstName} {user.lastName} · {user.roleLabel}
              </p>
            </div>
            <div className="i-uzone" onClick={() => fileRef.current.click()}
              onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add("drag"); }}
              onDragLeave={e => e.currentTarget.classList.remove("drag")}
              onDrop={e => { e.preventDefault(); e.currentTarget.classList.remove("drag"); const f = e.dataTransfer.files[0]; if (f) { setFile(f); setStep(1); } }}>
              <div className="i-uiconw">📐</div>
              <div className="i-utitle">Drop your CAD file here</div>
              <div className="i-usub">or click to browse your files</div>
              <div className="i-utypes">{["DWG", "DXF", "IFC"].map(t => <span key={t} className="i-tpill">.{t}</span>)}</div>
              <div className="mt3"><button className="i-btn i-bp i-blg" onClick={e => { e.stopPropagation(); fileRef.current.click(); }}>Browse Files</button></div>
              <input ref={fileRef} type="file" accept=".dwg,.dxf,.ifc" style={{ display: "none" }} onChange={e => { if (e.target.files[0]) { setFile(e.target.files[0]); setStep(1); } }} />
            </div>
            <div className="i-card mt3">
              <div className="i-card-title"><div className="i-ctbar" />Processing Pipeline</div>
              <div className="i-pipeline">
                {PIPE_STAGES.map((s, i) => <div key={i} className="i-pstep"><div className="i-pdot">{s.icon}</div><div className="i-plbl">{s.label}</div></div>)}
              </div>
              <div className="i-alert i-ai mt2">ℹ️ Upload a DWG floor plan. The system auto-converts, detects layers, extracts room geometry and computes HVAC heat loads.</div>
            </div>
          </div>
        )}

        {/* ── STEP 1: LAYERS ── */}
        {step === 1 && (
          <div>
            <div className="i-shdr">
              <h2 className="i-stitle">Layer <span>Configuration</span></h2>
              <div className="flex g2g"><button className="i-btn i-bg i-bsm" onClick={() => setStep(0)}>← Back</button><button className="i-btn i-bp" onClick={runDetect}>Run Detection →</button></div>
            </div>
            <div className="i-alert i-as mb3">✅ <strong>{file?.name || "sample_office.dwg"}</strong> loaded — {LAYERS_DATA.reduce((s, l) => s + l.entities, 0).toLocaleString()} entities across {LAYERS_DATA.length} layers detected.</div>
            <div className="g2">
              <div className="i-card">
                <div className="i-card-title"><div className="i-ctbar" />Layers in File</div>
                <div className="flex jb aic mb2">
                  <span className="txs tm">{layers.filter(l => l.sel).length} of {layers.length} selected</span>
                  <div className="flex g1g">
                    <button className="i-btn i-bg i-bsm" onClick={() => setLayers(ls => ls.map(l => ({ ...l, sel: true })))}>Select All</button>
                    <button className="i-btn i-bg i-bsm" onClick={() => setLayers(ls => ls.map(l => ({ ...l, sel: false })))}>Clear</button>
                  </div>
                </div>
                <div className="i-twrap">
                  <table>
                    <thead><tr><th>Layer</th><th>Entities</th><th>Auto Type</th><th>Include</th></tr></thead>
                    <tbody>
                      {LAYERS_DATA.map(l => {
                        const active = layers.find(x => x.name === l.name)?.sel;
                        const meta = { wall: { e: "🟩", t: "Wall" }, glass: { e: "🔵", t: "Glass" }, furn: { e: "🪑", t: "Furn" }, other: { e: "⚪", t: "Other" } }[l.type];
                        return (
                          <tr key={l.name} style={{ opacity: active ? 1 : .5 }}>
                            <td style={{ fontWeight: 600 }}>{l.name}</td>
                            <td style={{ color: "var(--primary)", fontWeight: 600 }}>{l.entities}</td>
                            <td><span className="i-chip i-chp" style={{ padding: "2px 10px", fontSize: ".68rem" }}>{meta.e} {meta.t}</span></td>
                            <td><input type="checkbox" checked={!!active} onChange={() => toggle(l.name)} style={{ accentColor: "var(--primary)", width: 16, height: 16, cursor: "pointer" }} /></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex col g3g">
                {[["wall", "🟩 Wall / Base Layers"], ["glass", "🔵 Glass Layers"], ["furn", "🪑 Furniture / Door Layers"]].map(([type, title]) => (
                  <div className="i-card i-card-sm" key={type}>
                    <div className="i-card-title" style={{ marginBottom: ".75rem" }}><div className="i-ctbar" />{title}</div>
                    <div className="flex wrap g1g">
                      {layers.filter(l => l.type === type).map(l => (
                        <span key={l.name} className={`i-ltag ${type}${l.sel ? " sel" : ""}`} onClick={() => toggle(l.name)}>{l.sel ? "✓ " : ""}{l.name}</span>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="i-card i-card-sm">
                  <div className="i-card-title" style={{ marginBottom: ".75rem" }}><div className="i-ctbar" />Detection Parameters</div>
                  <div className="g2" style={{ gap: "1rem" }}>
                    {[["Min Area (m²)", "2.0"], ["Max Area (m²)", "500"], ["Wall Height (m)", "3.0"], ["Temp Diff ΔT", "10"]].map(([l, v]) => (
                      <div className="i-field" key={l} style={{ marginBottom: 0 }}><label className="i-flbl">{l}</label><input className="i-finp" defaultValue={v} /></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex jb aic mt3">
              <div className="i-alert i-aw" style={{ flex: 1, marginRight: "1rem" }}>⚠️ Ensure at least one WALL layer is selected before running detection.</div>
              <button className="i-btn i-bp i-blg" onClick={runDetect}>▶ Run Room Detection</button>
            </div>
          </div>
        )}

        {/* ── STEP 2: PROCESSING ── */}
        {step === 2 && (
          <div style={{ maxWidth: 560, margin: "5rem auto", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "1.8rem", color: "var(--text)", marginBottom: "2rem" }}>
              Processing <span style={{ color: "var(--primary)" }}>Floor Plan</span>
            </h2>
            <div className="i-card">
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.2rem" }}>
                <div className="i-spin" style={{ width: 52, height: 52, borderWidth: 4 }} />
              </div>
              <div style={{ fontWeight: 600, color: "var(--primary)", marginBottom: "1rem", fontSize: ".95rem" }}>{stage}</div>
              <div className="i-pbar" style={{ height: 8 }}><div className="i-pfill anim" style={{ width: `${progress}%` }} /></div>
              <div className="txs tm mt1">{Math.round(progress)}% complete</div>
              <div className="i-pipeline mt3">
                {PIPE_STAGES.map((s, i) => {
                  const sp = (progress / 100) * PIPE_STAGES.length; return (
                    <div key={i} className={`i-pstep${sp > i + 1 ? " done" : sp > i ? " active" : ""}`}>
                      <div className="i-pdot">{sp > i + 1 ? "✓" : s.icon}</div><div className="i-plbl">{s.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 3: FLOOR PLAN ── */}
        {step === 3 && (
          <div>
            <div className="i-shdr">
              <h2 className="i-stitle">Floor Plan — <span>Room Detection</span></h2>
              <div className="flex aic g2g">
                <div className="i-tglg">
                  {[["floor", "🗺️ Floor Plan"], ["cards", "🃏 Cards"], ["table", "📋 Table"]].map(([v, l]) => (
                    <button key={v} className={`i-tgl${view === v ? " on" : ""}`} onClick={() => setView(v)}>{l}</button>
                  ))}
                </div>
                <button className="i-btn i-bp i-bsm" onClick={() => setStep(4)}>Heat Load →</button>
              </div>
            </div>
            <div className="g4 mb3">{Metrics([
  {v:rooms.length, l:"Total Rooms",  s:`${gN} glass · ${rooms.length-gN} wall`, icon:"🏠", trend:"+0 changes"},
  {v:`${tArea} m²`,l:"Total Area",   s:"all rooms combined",                    icon:"📐", trend:"floor area"},
  {v:`${tTR} TR`,  l:"HVAC Load",    s:"tons of refrigeration",                 icon:"❄️", trend:"cooling required"},
  {v:`${tKW} kW`,  l:"Heat Load",    s:"kilowatts total",                       icon:"🔥", trend:"peak demand"},
])}</div>

            {view === "floor" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "1.5rem", alignItems: "start" }}>
                <div className="flex col g2g">
                  <FloorPlan rooms={rooms} selRoom={selRoom} onSel={setSel} dark={dark} />
                  <div className="i-card i-card-sm">
                    <div className="flex jb aic" style={{ marginBottom: "1rem" }}>
                      <div className="i-card-title" style={{ margin: 0 }}>
                        <div className="i-ctbar" />All Rooms
                        <span className="txs tm" style={{ marginLeft: 8, fontWeight: 400 }}>
                          — click to select &amp; calculate
                        </span>
                      </div>
                      {selRoom && (
                        <button className="i-btn i-bg i-bsm" style={{ padding: "4px 10px" }}
                          onClick={() => setSel(null)}>✕ Deselect</button>
                      )}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: ".5rem" }}>
                      {rooms.map(r => (
                        <div
                          key={r.id}
                          className={`i-rcard${selRoom?.id === r.id ? " sel" : ""}`}
                          style={{ padding: "10px 12px", outline: selRoom?.id === r.id ? "2px solid var(--primary)" : "none", transition: "all .18s" }}
                          onClick={() => setSel(selRoom?.id === r.id ? null : r)}
                        >
                          <div className="flex jb aic">
                            <div className="i-rid" style={{ fontSize: ".62rem" }}>{r.id}</div>
                            <RoomChip type={r.type} />
                          </div>
                          <div className="i-rname" style={{ fontSize: ".82rem", margin: "4px 0 6px" }}>{r.name}</div>
                          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                            <span className="i-rstat" style={{ fontSize: ".65rem" }}><b>{r.area}</b> m²</span>
                            <span className="i-rstat" style={{ fontSize: ".65rem" }}><b>{r.tr}</b> TR</span>
                          </div>
                          {selRoom?.id === r.id && (
                            <div style={{ marginTop: 6, fontSize: ".6rem", color: "var(--primary)", fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>▶ SELECTED</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ position: "sticky", top: "82px" }}>
                  <RoomCalculator room={selRoom} onEdit={(r) => setEdit(r)} />
                </div>
              </div>
            )}

            {view === "cards" && (
              <div className="g3">
                {rooms.map(r => (
                  <div key={r.id} className="i-card">
                    <div className="flex jb aic mb2"><div className="i-rid">{r.id}</div><div className="flex g1g aic"><RoomChip type={r.type} /><button className="i-btn i-bg i-bsm" style={{ padding: "4px 8px" }} onClick={() => setEdit(r)}>✏️</button></div></div>
                    <div className="i-rname" style={{ fontSize: "1rem", marginBottom: "1rem" }}>{r.name}</div>
                    <div className="g2" style={{ gap: ".6rem", marginBottom: "1rem" }}>
                    {[
  ["Area",    `${r.area} m²`],
  ["Perim",   `${r.perim} m`],
  ["Q Total", `${r.q_total} W`],
  ["HVAC",    `${r.tr} TR`],
  ["CFM",     `${calcCFM(r.q_total)}`],
  ["ACH",     `${calcACH(calcCFM(r.q_total), r.area)}`],
  ["Glass",   `${r.gf}%`],
  ["Grade",   `${calcEff(r.tr, r.area).grade}`],
].map(([k,v])=>(
  <div key={k} style={{background:"var(--paper2)", padding:"8px 12px", borderRadius:"var(--radius-sm)"}}>
    <div style={{fontSize:".62rem", color:"var(--text3)", fontWeight:600}}>{k}</div>
    <div style={{color:"var(--primary)", fontFamily:"'DM Serif Display',serif", fontSize:"1rem"}}>{v}</div>
  </div>
))}
                    </div>
                    <div className="i-pbar"><div className="i-pfill" style={{ width: `${(r.q_total / maxQ) * 100}%` }} /></div>
                    <div className="txs tm mt1">{r.objects}</div>
                  </div>
                ))}
              </div>
            )}

 {view === "table" && (
  <div className="i-card">
    <div className="i-card-title"><div className="i-ctbar"/>Room Measurements & Parameters</div>
    <div className="i-twrap">
      <table>
        <thead>
          <tr>
            {[
              ["id","ID"],["name","Room Name"],["type","Type"],
              ["area","Area m²"],["perim","Perim m"],["gf","Glass %"],
              ["q_wall","Wall W"],["q_glass","Glass W"],["q_people","People W"],
              ["q_total","Q Total W"],["tr","TR"],
              ["cfm","CFM"],["ach","ACH"],["eff","Grade"],
            ].map(([k,l])=>(
              <th key={k} onClick={()=>{ if(sortCol===k) setSortDir(d=>-d); else{ setSortCol(k); setSortDir(1); } }}>
                {l}{sortCol===k?(sortDir===1?" ↑":" ↓"):""}
              </th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(r=>(
            <tr key={r.id}>
              <td style={{color:"var(--primary)",fontWeight:700}}>{r.id}</td>
              <td style={{fontWeight:500}}>{r.name}</td>
              <td><RoomChip type={r.type}/></td>
              <td>{r.area}</td>
              <td>{r.perim}</td>
              <td>{r.gf}%</td>
              <td>{r.q_wall}</td>
              <td>{r.q_glass}</td>
              <td>{r.q_people}</td>
              <td>{r.q_total}</td>
              <td>{r.tr}</td>
              <td style={{fontFamily:"'DM Mono',monospace",color:"var(--primary)",fontWeight:600}}>
                {calcCFM(r.q_total)}
              </td>
              <td style={{fontFamily:"'DM Mono',monospace"}}>
                {calcACH(calcCFM(r.q_total),r.area)}
              </td>
              <td>
                <span style={{padding:"2px 8px",borderRadius:99,fontSize:".68rem",fontWeight:800,background:calcEff(r.tr,r.area).color+"22",color:calcEff(r.tr,r.area).color,border:`1px solid ${calcEff(r.tr,r.area).color}44`}}>
                  Grade {calcEff(r.tr,r.area).grade}
                </span>
              </td>
              <td><button className="i-btn i-bg i-bsm" onClick={()=>setEdit(r)}>✏️ Edit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}
          </div>
        )}
        
        {/* ── STEP 4: HEAT LOAD ── */}
        {step === 4 && (
          <div>
            <div className="i-shdr">
              <h2 className="i-stitle">Heat Load <span>Analysis</span></h2>
              <div className="flex g2g"><button className="i-btn i-bg i-bsm" onClick={() => setStep(3)}>← Floor Plan</button><button className="i-btn i-bp" onClick={() => setStep(5)}>Export →</button></div>
            </div>
            <div className="g4 mb3">{Metrics([{ v: rooms.length, l: "Total Rooms", s: `${gN} glass` }, { v: tArea, l: "Area (m²)", s: "total" }, { v: tKW, l: "Load (kW)", s: "heat load" }, { v: tTR, l: "Capacity (TR)", s: "tons refrigeration" }])}</div>
            <div className="g2">
              <div className="i-card">
                <div className="flex jb aic mb3">
                  <div className="i-card-title" style={{ margin: 0 }}><div className="i-ctbar" />Room Comparison</div>
                  <div className="i-tglg">{[["area", "Area"], ["tr", "TR"], ["q_total", "Heat W"]].map(([v, l]) => <button key={v} className={`i-tgl${chart === v ? " on" : ""}`} onClick={() => setChart(v)}>{l}</button>)}</div>
                </div>
                {rooms.map((r, i) => {
                  const val = r[chart]; const max = chart === "area" ? maxA : chart === "tr" ? maxTR : maxQ; return (
                    <div className="i-barrow" key={r.id}><div className="i-barlbl">{r.id}</div><div className="i-bartrk"><div className="i-barfil" style={{ width: `${(val / max) * 100}%`, background: ROOM_COLS[i % ROOM_COLS.length] }}><span className="i-barval">{typeof val === "number" ? val.toFixed(1) : val}</span></div></div></div>
                  );
                })}
              </div>
              <div className="i-card">
                <div className="i-card-title mb3"><div className="i-ctbar" />Heat Load Breakdown</div>
                <div className="flex col g2g">
                  {rooms.map(r => {
                    const tot = r.q_wall + r.q_glass + r.q_people; return (
                      <div key={r.id} style={{ background: "var(--paper2)", borderRadius: "var(--radius-sm)", padding: "10px 14px" }}>
                        <div className="flex jb aic mb2"><div style={{ fontSize: ".78rem", fontWeight: 600 }}>{r.id}: {r.name}</div><span className="i-chip i-chp" style={{ padding: "2px 10px", fontSize: ".66rem" }}>{r.tr} TR</span></div>
                        <div style={{ display: "flex", height: 8, borderRadius: 99, overflow: "hidden", gap: 1 }}>
                          <div style={{ width: `${(r.q_wall / tot) * 100}%`, background: "var(--primary)" }} />
                          <div style={{ width: `${(r.q_glass / tot) * 100}%`, background: "var(--tertiary)" }} />
                          <div style={{ width: `${(r.q_people / tot) * 100}%`, background: "var(--wn-bd)" }} />
                        </div>
                        <div className="flex g2g mt1">{[["Wall", r.q_wall, "var(--primary)"], ["Glass", r.q_glass, "var(--tertiary)"], ["People", r.q_people, "var(--wn-bd)"]].map(([l, v, col]) => <div key={l} style={{ fontSize: ".65rem", color: col, fontWeight: 600 }}>{l}: {v}W</div>)}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="i-card mt3">
              <div className="i-card-title"><div className="i-ctbar" />Complete HVAC Data Table</div>
              <div className="i-twrap">
                <table>
                  <thead><tr>{["Room", "Type", "Area m²", "Perim m", "Glass %", "Q Wall W", "Q Glass W", "Q People W", "Q Total W", "TR", ""].map(h => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{rooms.map(r => (
                    <tr key={r.id}>
                      <td><span style={{ color: "var(--primary)", fontWeight: 700 }}>{r.id}</span> {r.name}</td>
                      <td><RoomChip type={r.type} /></td>
                      <td>{r.area}</td><td>{r.perim}</td><td>{r.gf}%</td>
                      <td>{r.q_wall}</td><td>{r.q_glass}</td><td>{r.q_people}</td>
                      <td><span className="i-hcell" style={{ background: heatCol(r.q_total, maxQ) }}>{r.q_total}</span></td>
                      <td><span className="i-hcell" style={{ background: heatCol(r.tr, maxTR) }}>{r.tr}</span></td>
                      <td><button className="i-btn i-bg i-bsm" onClick={() => setEdit(r)}>✏️</button></td>
                    </tr>
                  ))}</tbody>
                  <tfoot><tr>
                    <td colSpan={2} style={{ color: "var(--primary)", fontWeight: 700 }}>Totals</td>
                    <td style={{ color: "var(--primary)", fontWeight: 700 }}>{tArea}</td><td colSpan={5} />
                    <td style={{ fontWeight: 700 }}>{rooms.reduce((s, r) => s + r.q_total, 0)}</td>
                    <td style={{ color: "var(--primary)", fontWeight: 700 }}>{tTR}</td><td />
                  </tr></tfoot>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 5: EXPORT ── */}
        {step === 5 && (
          <div style={{ maxWidth: 700, margin: "2rem auto" }}>
            <div className="i-shdr">
              <h2 className="i-stitle">Export <span>Results</span></h2>
              <button className="i-btn i-bg i-bsm" onClick={() => setStep(4)}>← Heat Load</button>
            </div>
            <div className="i-alert i-as mb3">✅ Analysis complete — {rooms.length} rooms · <strong>{tTR} TR</strong> / <strong>{tKW} kW</strong></div>
            <div className="g2">
              {[{ f: "CSV", i: "📊", d: "Room data with all measurements" }, { f: "JSON", i: "📋", d: "Full structured data" }, { f: "PDF", i: "📄", d: "Printable report" }, { f: "DXF", i: "📐", d: "Annotated DXF export" }].map(({ f, i, d }) => (
                <div key={f} className="i-card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div className="flex aic g2g">
                    <div style={{ width: 48, height: 48, borderRadius: "var(--radius-sm)", background: "var(--p50)", border: "1.5px solid var(--p200)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>{i}</div>
                    <div><div style={{ fontWeight: 700 }}>Export as {f}</div><div style={{ fontSize: ".78rem", color: "var(--text3)", marginTop: ".2rem" }}>{d}</div></div>
                  </div>
                  <button className="i-btn i-bp i-wf" onClick={() => {
                    const data = f === "JSON" ? JSON.stringify({ rooms, summary: { tArea, tTR, tKW } }, null, 2) : `Room ID,Name,Type,Area,TR\n` + rooms.map(r => `${r.id},${r.name},${r.type},${r.area},${r.tr}`).join("\n");
                    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: "text/plain" })); a.download = `icad_export.${f.toLowerCase()}`; a.click();
                    showToast(`⬇ Downloading ${f}…`);
                  }}>⬇ Download {f}</button>
                </div>
              ))}
            </div>
            <div className="i-card mt3">
              <div className="i-card-title"><div className="i-ctbar" />Export Summary</div>
              <div className="g4">{[["Rooms", rooms.length], ["Area", `${tArea} m²`], ["Load", `${tTR} TR`], ["Power", `${tKW} kW`]].map(([k, v]) => <div className="i-metric" key={k}><div className="i-mval" style={{ fontSize: "1.3rem" }}>{v}</div><div className="i-mlbl">{k}</div></div>)}</div>
              <hr className="hdiv" />
              <div className="flex jb aic">
                <div className="txs tm">IcebergTech iCAD™ · {user.firstName} {user.lastName} · {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</div>
                <button className="i-btn i-bp" onClick={resetAll}>🔄 New Analysis</button>
              </div>
            </div>



          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="i-foot">
        <div className="i-footbrand"><IcadLogoMark size={20} dark={dark} /><span>IcebergTech iCAD™ · HVAC Automation Platform</span></div>
        <div className="flex aic g2g">
          <span className="i-chip i-chs" style={{ fontSize: ".65rem", padding: "2px 10px" }}>● System Online</span>
          <span>v1.0.0-beta</span>
        </div>
      </footer>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT  —  auth gate → iCAD app
═══════════════════════════════════════════════════════════ */
export default function App({ onAuthSuccess, project: initialProject }) {

  const [dark, setDark] = useState(false);
  const [user, setUser] = useState(null);
  const [project, setProject] = useState(initialProject || null);
  const [showAuth, setShowAuth] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);

  useEffect(() => {
    const savedUser =
      JSON.parse(localStorage.getItem("icad_user")) ||
      JSON.parse(sessionStorage.getItem("icad_user"));
    if (savedUser) {
      setUser(savedUser);
      if (onAuthSuccess) onAuthSuccess(savedUser);
    }
  }, [onAuthSuccess]);

  useEffect(() => {
    let el = document.getElementById("icad-css");
    if (!el) {
      el = document.createElement("style");
      el.id = "icad-css";
      document.head.prepend(el);
    }
    el.textContent = GLOBAL_CSS(dark);
  }, [dark]);

  function handleLogin(loggedUser) {
    setUser(loggedUser);
    localStorage.setItem("icad_user", JSON.stringify(loggedUser));
    sessionStorage.setItem("icad_user", JSON.stringify(loggedUser));
    if (onAuthSuccess) onAuthSuccess(loggedUser);
  }

  function handleLogout() {
    localStorage.removeItem("icad_user");
    sessionStorage.removeItem("icad_user");
    setUser(null);
    setProject(null);
    setShowAuth(false);
  }

  /* Landing */
  if (!user && !showAuth) {
    return <LandingPage onGetStarted={() => setShowAuth(true)} />;
  }

  /* Auth */
  if (!user && showAuth) {
    return <AuthPage onLogin={handleLogin} />;
  }

  /* iCAD Dashboard */
  if (user && project) {
    return (
      <IcadApp
        user={user}
        project={project}
        setProject={setProject}
        dark={dark}
        setDark={setDark}
        onLogout={handleLogout}
      />
    );
  }

  /* Project creation */
  return (
    <ProjectDashboard
      user={user}
      onProjectCreated={(proj) => setProject(proj)}
    />
  );
}












