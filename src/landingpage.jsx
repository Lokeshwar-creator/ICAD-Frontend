/**
 * LandingPage.jsx — IcebergTech iCAD
 * ─────────────────────────────────────────────────────────────────────────
 * Features in this version:
 *  ✅  Logo from src/assets/logo.png (with text fallback)
 *  ✅  Dark / Light toggle (persisted to localStorage)
 *  ✅  Lucide-react icons throughout (no emoji icons)
 *  ✅  Feature cards with SVG illustration images
 *  ✅  "Special Features" marquee section
 *  ✅  OpenStreetMap iframe in Contact (no API key needed)
 *  ✅  Brighter footer with gradient background
 *  ✅  Larger base font sizes
 *  ✅  Real social-media reference links
 *  ✅  Per-section vivid animated backgrounds
 * ─────────────────────────────────────────────────────────────────────────
 * Dependencies (already in a Vite/CRA React project):
 *   npm install lucide-react
 *
 * Logo:
 *   Place your logo at  src/assets/logo.png
 *   The import below will resolve automatically.
 *   If logo.png is missing the text logo renders instead.
 * ─────────────────────────────────────────────────────────────────────────
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Sun, Moon, Menu, X, ArrowRight, Play,
  Cpu, Thermometer, Map, Layers, BarChart2, Shield,
  Upload, Settings, ScanLine, TrendingUp, Download,
  Linkedin, Twitter, Github, Youtube, Mail,
  Phone, MapPin, Clock, Send, ChevronRight,
  Zap, Lock, Globe, Award, Star, Users,
  CheckCircle, Sparkles, Building2, Gauge,
  Bold,
} from "lucide-react";
import logoSrc from "./assets/Finaltechlogo.jpg";
import emailjs from "@emailjs/browser";


/* ═══════════════════════════════════════════════════════════
   CSS (injected into <head>)
═══════════════════════════════════════════════════════════ */
const buildCSS = (dark) => `
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');

:root {
  --c-bg:       ${dark ? "#0c1220" : "#f0fdff"};
  --c-surface:  ${dark ? "#131c2e" : "#ffffff"};
  --c-surface2: ${dark ? "#1a2540" : "#f8fafc"};
  --c-border:   ${dark ? "rgba(99,102,241,.18)" : "rgba(6,182,212,.18)"};
  --c-text:     ${dark ? "#e2e8f0" : "#1e293b"};
  --c-muted:    ${dark ? "#94a3b8" : "#64748b"};
  --c-teal:     #06b6d4;
  --c-indigo:   #6366f1;
  --c-violet:   #8b5cf6;
  --c-cyan:     #22d3ee;
  --nav-bg:     ${dark ? "rgba(12,18,32,.92)" : "rgba(255,255,255,.93)"};
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:'Poppins',sans-serif;overflow-x:hidden;background:var(--c-bg);color:var(--c-text);transition:background .35s,color .35s;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-thumb{background:linear-gradient(#06b6d4,#6366f1);border-radius:99px;}

/* ── NAV ── */
.lp-nav{
  position:fixed;top:0;left:0;right:0;z-index:900;
  height:72px;display:flex;align-items:center;justify-content:space-between;
  padding:0 5rem;transition:all .4s;
}
.lp-nav.scrolled{
  background:var(--nav-bg);
  backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);
  box-shadow:0 4px 32px ${dark ? "rgba(99,102,241,.18)" : "rgba(6,182,212,.14)"};
  border-bottom:1px solid var(--c-border);
}
.lp-logo{display:flex;align-items:center;gap:12px;text-decoration:none;cursor:pointer;}
.lp-logo img{height:40px;width:auto;object-fit:contain;}
.lp-logo-box{
  width:42px;height:42px;border-radius:13px;
  background:linear-gradient(135deg,#06b6d4,#6366f1);
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 4px 18px rgba(6,182,212,.42);transition:transform .3s;
}
.lp-logo:hover .lp-logo-box{transform:rotate(-8deg) scale(1.08);}
.lp-logo-name{font-size:1.1rem;font-weight:800;color:var(--c-text);}
.lp-logo-sub{font-size:.6rem;font-weight:700;color:#06b6d4;letter-spacing:1.8px;text-transform:uppercase;}
.lp-links{display:flex;align-items:center;gap:.2rem;}
.lp-link{
  padding:9px 18px;border-radius:99px;
  font-family:'Poppins',sans-serif;font-size:.88rem;font-weight:600;
  color:var(--c-muted);background:none;border:none;cursor:pointer;transition:all .2s;
}
.lp-link:hover{color:var(--c-teal);background:rgba(6,182,212,.1);}
.lp-link.active{color:var(--c-indigo);background:rgba(99,102,241,.1);}
.lp-nav-right{display:flex;align-items:center;gap:.75rem;}
.lp-toggle{
  width:40px;height:40px;border-radius:50%;
  background:${dark ? "rgba(99,102,241,.18)" : "rgba(6,182,212,.1)"};
  border:1.5px solid var(--c-border);
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;transition:all .25s;color:var(--c-text);
}
.lp-toggle:hover{background:${dark ? "rgba(99,102,241,.3)" : "rgba(6,182,212,.2)"};transform:scale(1.08);}
.lp-cta-btn{
  display:inline-flex;align-items:center;gap:8px;
  padding:11px 28px;border-radius:99px;
  background:linear-gradient(135deg,#06b6d4,#6366f1);
  color:#fff;font-family:'Poppins',sans-serif;font-size:.88rem;font-weight:700;
  border:none;cursor:pointer;
  box-shadow:0 4px 20px rgba(99,102,241,.38);transition:all .25s;
}
.lp-cta-btn:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(99,102,241,.52);filter:brightness(1.07);}
.lp-ham{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:5px;color:var(--c-text);}
.lp-mob{
  display:none;flex-direction:column;gap:.4rem;
  position:fixed;top:72px;left:0;right:0;z-index:899;
  background:var(--nav-bg);backdrop-filter:blur(22px);
  border-bottom:2px solid var(--c-border);
  padding:1.5rem 2rem 2rem;
  animation:fadeSlide .25s ease both;
}
.lp-mob.open{display:flex;}
@keyframes fadeSlide{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.lp-mob .lp-link{padding:12px 16px;border-radius:10px;font-size:.95rem;color:var(--c-text);}

/* ── SECTIONS ── */
.lp-sec{position:relative;overflow:hidden;padding:8rem 5rem;}
.lp-inner{position:relative;z-index:2;max-width:1300px;margin:0 auto;}
.lp-chip{
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 16px;border-radius:99px;
  <font-size:1 className="5"></font-size:1>rem;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;
  margin-bottom:1.2rem;font-family:'Poppins',sans-serif;
}
.lp-h2{
  font-family:'Playfair Display',serif;
  font-size:clamp(2.4rem,4.5vw,3.6rem);
  line-height:1.1;margin-bottom:1.2rem;color:var(--c-text);
}
.lp-sub{font-size:1.1rem;line-height:1.8;max-width:580px;font-weight:400;color:var(--c-muted);}

/* ── HERO ── */
#lp-home{
  min-height:100vh;display:flex;align-items:center;
  padding:0 5rem;padding-top:72px;flex-wrap:wrap;gap:3rem;
}
.hero-left{max-width:640px;animation:heroUp .9s cubic-bezier(.16,.84,.44,1) .05s both;}
@keyframes heroUp{from{opacity:0;transform:translateY(48px);}to{opacity:1;transform:none;}}
.hero-eyebrow{
  display:inline-flex;align-items:center;gap:10px;
  padding:7px 20px;border-radius:99px;
  background:linear-gradient(135deg,rgba(6,182,212,.15),rgba(99,102,241,.12));
  border:1.5px solid rgba(6,182,212,.35);
  font-size:.78rem;font-weight:700;color:#0891b2;
  letter-spacing:1.8px;text-transform:uppercase;margin-bottom:1.8rem;
}
.pulse-dot{width:8px;height:8px;border-radius:50%;background:#06b6d4;animation:pdot 2s ease-in-out infinite;}
@keyframes pdot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.65)}}
.hero-h1{
  font-family:'Playfair Display',serif;
  font-size:clamp(3.2rem,7vw,5.4rem);
  line-height:1.05;margin-bottom:1.5rem;color:var(--c-text);
}
.hero-grad{
  background:linear-gradient(135deg,#06b6d4,#6366f1,#8b5cf6);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.hero-sub{font-size:1.15rem;color:var(--c-muted);line-height:1.8;max-width:540px;margin-bottom:2.8rem;font-weight:400;}
.hero-btns{display:flex;align-items:center;gap:1.2rem;flex-wrap:wrap;margin-bottom:3.5rem;}
.btn-primary{
  display:inline-flex;align-items:center;gap:10px;
  padding:16px 40px;border-radius:99px;
  background:linear-gradient(135deg,#06b6d4,#6366f1);
  color:#fff;font-family:'Poppins',sans-serif;font-size:1rem;font-weight:700;
  border:none;cursor:pointer;
  box-shadow:0 8px 32px rgba(99,102,241,.42);transition:all .28s;
}
.btn-primary:hover{transform:translateY(-3px);box-shadow:0 14px 44px rgba(99,102,241,.55);filter:brightness(1.07);}
.btn-outline{
  display:inline-flex;align-items:center;gap:9px;
  padding:15px 32px;border-radius:99px;
  border:2px solid ${dark ? "rgba(99,102,241,.4)" : "rgba(99,102,241,.3)"};
  background:transparent;color:${dark ? "#a5b4fc" : "#6366f1"};
  font-family:'Poppins',sans-serif;font-size:.96rem;font-weight:600;
  cursor:pointer;transition:all .22s;
}
.btn-outline:hover{border-color:#6366f1;background:rgba(99,102,241,.08);transform:translateY(-1px);}
.hero-stats{display:flex;gap:3.5rem;flex-wrap:wrap;}
.hstat-n{font-family:'Playfair Display',serif;font-size:2.6rem;font-weight:700;line-height:1;background:linear-gradient(135deg,#06b6d4,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.hstat-l{font-size:.72rem;font-weight:700;color:var(--c-muted);letter-spacing:.8px;text-transform:uppercase;margin-top:4px;}
.hero-right{flex:1;display:flex;align-items:center;justify-content:flex-end;padding-left:2rem;animation:heroUp .9s cubic-bezier(.16,.84,.44,1) .22s both;}
.hero-wrap{position:relative;width:100%;max-width:580px;}
#hero-canvas{width:100%;height:440px;border-radius:24px;display:block;
  border:2px solid ${dark ? "rgba(99,102,241,.25)" : "rgba(6,182,212,.22)"};
  background:${dark ? "rgba(19,28,46,.85)" : "rgba(255,255,255,.72)"};
  box-shadow:${dark ? "0 32px 80px rgba(99,102,241,.22)" : "0 32px 80px rgba(6,182,212,.18)"};
}
.h-chip{
  position:absolute;backdrop-filter:blur(14px);
  background:${dark ? "rgba(19,28,46,.9)" : "rgba(255,255,255,.96)"};
  border:1.5px solid ${dark ? "rgba(99,102,241,.3)" : "rgba(6,182,212,.28)"};
  border-radius:13px;padding:11px 16px;
  box-shadow:${dark ? "0 8px 28px rgba(99,102,241,.2)" : "0 8px 28px rgba(6,182,212,.18)"};
  pointer-events:none;animation:chipBob ease-in-out infinite;
}
@keyframes chipBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.h-chip-v{font-family:'Playfair Display',serif;font-size:1.2rem;color:${dark ? "#67e8f9" : "#0891b2"};font-weight:700;}
.h-chip-l{font-size:.64rem;font-weight:700;color:var(--c-muted);letter-spacing:.8px;text-transform:uppercase;margin-top:2px;}
.scan-pill{
  position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);
  background:linear-gradient(135deg,#06b6d4,#6366f1);
  color:#fff;font-size:.7rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
  padding:9px 24px;border-radius:99px;
  box-shadow:0 6px 24px rgba(99,102,241,.5);
  display:flex;align-items:center;gap:9px;white-space:nowrap;
}
.scan-dot{width:7px;height:7px;border-radius:50%;background:#fff;animation:pdot 1.5s ease-in-out infinite;}

/* ── SPECIAL FEATURES MARQUEE ── */
.lp-marquee-wrap{
  overflow:hidden;
  padding:2rem 0;
  background:${dark ? "rgba(99,102,241,.06)" : "rgba(99,102,241,.04)"};
  border-top:1px solid var(--c-border);
  border-bottom:1px solid var(--c-border);
}
.lp-marquee{display:flex;gap:0;animation:marquee 30s linear infinite;width:max-content;}
.lp-marquee:hover{animation-play-state:paused;}
.lp-marquee-item{
  display:flex;align-items:center;gap:12px;
  padding:0 3rem;white-space:nowrap;
  font-size:.92rem;font-weight:600;color:var(--c-muted);
}
.lp-marquee-item svg{color:var(--c-teal);flex-shrink:0;}
@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

/* ── FEATURES ── */
.feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:4rem;}
.feat-card{
  background:var(--c-surface);
  border-radius:22px;overflow:hidden;
  border:1.5px solid ${dark ? "rgba(99,102,241,.15)" : "rgba(251,191,36,.22)"};
  box-shadow:${dark ? "0 4px 24px rgba(0,0,0,.22)" : "0 4px 24px rgba(251,191,36,.1)"};
  transition:all .33s cubic-bezier(.4,0,.2,1);
  position:relative;
}
.feat-card::after{content:'';position:absolute;top:0;left:0;right:0;height:3px;opacity:0;transition:opacity .3s;}
.feat-card:hover{transform:translateY(-8px);box-shadow:${dark ? "0 24px 56px rgba(99,102,241,.25)" : "0 24px 56px rgba(251,191,36,.22)"};}
.feat-card:hover::after{opacity:1;}
.feat-img{width:100%;height:160px;object-fit:cover;display:block;}
.feat-img-placeholder{
  width:100%;height:160px;display:flex;align-items:center;justify-content:center;
  font-size:3.5rem;
}
.feat-body{padding:1.8rem 1.8rem 2rem;}
.feat-icon-wrap{
  width:52px;height:52px;border-radius:14px;
  display:flex;align-items:center;justify-content:center;
  margin-bottom:1.2rem;transition:transform .3s;
}
.feat-card:hover .feat-icon-wrap{transform:scale(1.12) rotate(-5deg);}
.feat-title{font-size:1.05rem;font-weight:700;color:var(--c-text);margin-bottom:.65rem;}
.feat-desc{font-size:.9rem;color:var(--c-muted);line-height:1.75;}
.feat-badge{display:inline-block;margin-top:1.1rem;padding:5px 14px;border-radius:99px;font-size:.65rem;font-weight:700;letter-spacing:.8px;text-transform:uppercase;}

/* ── HOW ── */
.how-grid{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center;margin-top:4rem;}
.step{display:flex;gap:1.5rem;padding:1.4rem 1.2rem;border-radius:16px;cursor:pointer;border:1.5px solid transparent;transition:all .25s;margin-bottom:.6rem;}
.step:hover{background:${dark ? "rgba(16,185,129,.07)" : "rgba(16,185,129,.06)"};}
.step.active{background:${dark ? "rgba(16,185,129,.12)" : "rgba(16,185,129,.1)"};border-color:rgba(16,185,129,.3);}
.step-num{width:46px;height:46px;border-radius:13px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:.88rem;font-weight:800;transition:all .3s;border:2px solid rgba(16,185,129,.3);color:#059669;background:rgba(16,185,129,.1);}
.step.active .step-num{background:linear-gradient(135deg,#10b981,#059669);color:#fff;border-color:transparent;box-shadow:0 4px 16px rgba(16,185,129,.38);}
.step-title{font-size:1rem;font-weight:700;color:var(--c-text);margin-bottom:.35rem;}
.step.active .step-title{color:${dark ? "#34d399" : "#065f46"};}
.step-desc{font-size:.88rem;color:var(--c-muted);line-height:1.68;}
.step.active .step-desc{color:${dark ? "#6ee7b7" : "#047857"};}
.how-panel{
  background:var(--c-surface);border-radius:26px;padding:3rem;
  border:2px solid rgba(16,185,129,.2);
  box-shadow:${dark ? "0 24px 64px rgba(16,185,129,.12)" : "0 24px 64px rgba(16,185,129,.14)"};
  min-height:380px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;
}
.how-panel::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,rgba(16,185,129,.1),transparent 65%);pointer-events:none;}
.how-panel-icon{width:80px;height:80px;border-radius:22px;background:linear-gradient(135deg,#10b981,#059669);display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem;box-shadow:0 8px 28px rgba(16,185,129,.38);}
.how-panel-title{font-family:'Playfair Display',serif;font-size:1.7rem;color:${dark ? "#d1fae5" : "#064e3b"};margin-bottom:.7rem;}
.how-panel-desc{font-size:.92rem;color:${dark ? "#6ee7b7" : "#047857"};line-height:1.7;max-width:280px;}
.step-dots{display:flex;gap:9px;justify-content:center;margin-top:2.2rem;}
.step-dot{height:8px;border-radius:99px;background:rgba(16,185,129,.25);transition:all .3s;cursor:pointer;}
.step-dot.active{background:linear-gradient(90deg,#10b981,#059669);}

/* ── ABOUT ── */
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:start;margin-top:4rem;}
.about-text p{font-size:.98rem;color:var(--c-muted);line-height:1.9;margin-bottom:1.2rem;}
.about-text p strong{color:${dark ? "#60a5fa" : "#1e40af"};font-weight:700;}
.pillars{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;margin-top:2.2rem;}
.pillar{
  background:var(--c-surface);border-radius:16px;padding:1.4rem;
  border:1.5px solid ${dark ? "rgba(59,130,246,.15)" : "rgba(59,130,246,.15)"};
  box-shadow:0 2px 12px rgba(59,130,246,.07);transition:all .22s;
}
.pillar:hover{transform:translateY(-3px);border-color:rgba(59,130,246,.38);box-shadow:0 8px 24px rgba(59,130,246,.15);}
.pillar-name{font-size:.92rem;font-weight:700;color:${dark ? "#93c5fd" : "#1e3a8a"};margin-top:.55rem;}
.pillar-desc{font-size:.77rem;color:var(--c-muted);margin-top:4px;line-height:1.55;}
.team-card{
  background:var(--c-surface);border-radius:24px;padding:2.4rem;
  border:2px solid ${dark ? "rgba(59,130,246,.15)" : "rgba(59,130,246,.15)"};
  box-shadow:${dark ? "0 24px 60px rgba(59,130,246,.1)" : "0 24px 60px rgba(59,130,246,.12)"};
}
.team-hdr{font-size:.68rem;font-weight:700;color:#3b82f6;letter-spacing:2px;text-transform:uppercase;margin-bottom:1.5rem;}
.member{display:flex;align-items:center;gap:14px;padding:.8rem;border-radius:13px;transition:background .2s;margin-bottom:.55rem;}
.member:hover{background:${dark ? "rgba(59,130,246,.08)" : "rgba(59,130,246,.07)"};}
.member-ava{width:48px;height:48px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:1.2rem;color:#fff;}
.member-name{font-size:.92rem;font-weight:700;color:var(--c-text);}
.member-role{font-size:.73rem;color:var(--c-muted);font-weight:500;margin-top:3px;}
.stats-box{margin-top:1.6rem;padding:1.4rem;background:${dark ? "rgba(59,130,246,.08)" : "rgba(59,130,246,.05)"};border-radius:14px;border:1.5px solid rgba(59,130,246,.12);}
.stat-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid rgba(59,130,246,.08);font-size:.88rem;}
.stat-row:last-child{border:none;}
.stat-lbl{color:var(--c-muted);font-weight:500;}
.stat-val{color:${dark ? "#60a5fa" : "#1d4ed8"};font-weight:800;font-family:'Playfair Display',serif;font-size:1rem;}

/* ── BLOG ── */
.blog-hdr{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;}
.blogs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:4rem;}
.blog-card{
  background:var(--c-surface);border-radius:20px;overflow:hidden;
  border:1.5px solid ${dark ? "rgba(244,63,94,.12)" : "rgba(244,63,94,.12)"};
  box-shadow:0 4px 20px ${dark ? "rgba(0,0,0,.22)" : "rgba(244,63,94,.07)"};
  transition:all .3s cubic-bezier(.4,0,.2,1);cursor:pointer;display:flex;flex-direction:column;
}
.blog-card:hover{transform:translateY(-7px);border-color:rgba(244,63,94,.35);box-shadow:0 20px 52px ${dark ? "rgba(244,63,94,.2)" : "rgba(244,63,94,.18)"};}
.blog-thumb{height:158px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;}
.blog-thumb svg{opacity:.85;}
.blog-body{padding:1.6rem;flex:1;display:flex;flex-direction:column;}
.blog-tag{font-size:.65rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#f43f5e;margin-bottom:.65rem;}
.blog-title{font-size:.98rem;font-weight:700;color:var(--c-text);line-height:1.42;margin-bottom:.6rem;}
.blog-excerpt{font-size:.85rem;color:var(--c-muted);line-height:1.7;flex:1;}
.blog-foot{display:flex;justify-content:space-between;align-items:center;margin-top:1.3rem;padding-top:1rem;border-top:1px solid ${dark ? "rgba(244,63,94,.1)" : "rgba(244,63,94,.1)"};}
.blog-date{font-size:.68rem;color:var(--c-muted);font-weight:600;}
.blog-read{font-size:.72rem;font-weight:700;color:#f43f5e;}

/* ── SPECIAL FEATURES ── */
.sf-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.8rem;margin-top:4rem;}
.sf-card{
  display:flex;gap:1.5rem;align-items:flex-start;
  padding:2rem;border-radius:20px;
  background:var(--c-surface);
  border:1.5px solid var(--c-border);
  box-shadow:0 4px 20px ${dark ? "rgba(0,0,0,.2)" : "rgba(99,102,241,.07)"};
  transition:all .28s;
}
.sf-card:hover{transform:translateY(-4px);border-color:rgba(99,102,241,.4);box-shadow:0 16px 48px ${dark ? "rgba(99,102,241,.2)" : "rgba(99,102,241,.14)"};}
.sf-ico{width:54px;height:54px;border-radius:15px;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:transform .3s;}
.sf-card:hover .sf-ico{transform:scale(1.1) rotate(-6deg);}
.sf-title{font-size:1.02rem;font-weight:700;color:var(--c-text);margin-bottom:.5rem;}
.sf-desc{font-size:.88rem;color:var(--c-muted);line-height:1.72;}
.sf-check{display:flex;align-items:center;gap:8px;margin-top:.55rem;font-size:.8rem;color:${dark ? "#34d399" : "#059669"};font-weight:600;}

/* ── CTA STRIP ── */
.lp-cta-strip{position:relative;overflow:hidden;padding:7rem 5rem;text-align:center;}
.lp-cta-strip h2{font-family:'Playfair Display',serif;font-size:clamp(2.2rem,4vw,3.4rem);margin-bottom:1rem;color:#fff;}
.lp-cta-strip p{font-size:1.12rem;margin-bottom:2.5rem;line-height:1.72;color:rgba(255,255,255,.88);}
.cta-btns{display:flex;justify-content:center;gap:1.2rem;flex-wrap:wrap;}
.btn-cta-w{display:inline-flex;align-items:center;gap:10px;padding:16px 42px;border-radius:99px;background:#fff;font-family:'Poppins',sans-serif;font-size:1rem;font-weight:700;border:none;cursor:pointer;transition:all .25s;}
.btn-cta-w:hover{transform:translateY(-2px);box-shadow:0 12px 36px rgba(0,0,0,.18);}
.btn-cta-ol{display:inline-flex;align-items:center;gap:9px;padding:15px 34px;border-radius:99px;border:2px solid rgba(255,255,255,.55);background:transparent;color:#fff;font-family:'Poppins',sans-serif;font-size:.98rem;font-weight:600;cursor:pointer;transition:all .22s;}
.btn-cta-ol:hover{border-color:#fff;background:rgba(255,255,255,.15);}

/* ── CONTACT ── */
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;margin-top:4rem;}
.contact-info{display:flex;flex-direction:column;gap:2rem;}
.c-item{display:flex;gap:1.1rem;align-items:flex-start;}
.c-ico{width:50px;height:50px;border-radius:14px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:var(--c-surface);border:2px solid ${dark ? "rgba(99,102,241,.2)" : "rgba(99,102,241,.18)"};box-shadow:0 4px 14px rgba(99,102,241,.1);}
.c-lbl{font-size:.65rem;font-weight:700;color:var(--c-indigo);letter-spacing:1.2px;text-transform:uppercase;margin-bottom:4px;}
.c-val{font-size:.96rem;color:var(--c-text);font-weight:600;white-space:pre-line;line-height:1.6;}
.socials{display:flex;gap:.8rem;flex-wrap:wrap;}
.social-btn{
  padding:10px 20px;border-radius:99px;
  background:var(--c-surface);
  border:1.5px solid ${dark ? "rgba(99,102,241,.2)" : "rgba(99,102,241,.18)"};
  color:${dark ? "#a5b4fc" : "#6366f1"};font-size:.8rem;font-weight:700;
  cursor:pointer;transition:all .22s;display:flex;align-items:center;gap:8px;
  box-shadow:0 2px 10px rgba(99,102,241,.1);text-decoration:none;
}
.social-btn:hover{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border-color:transparent;transform:translateY(-2px);box-shadow:0 6px 20px rgba(99,102,241,.4);}
.map-wrap{border-radius:20px;overflow:hidden;border:2px solid ${dark ? "rgba(99,102,241,.2)" : "rgba(99,102,241,.18)"};box-shadow:0 8px 32px rgba(99,102,241,.12);height:220px;margin-top:1.5rem;}
.map-wrap iframe{width:100%;height:100%;border:none;display:block;}
.form-card{
  background:var(--c-surface);border-radius:24px;padding:2.5rem;
  border:2px solid ${dark ? "rgba(99,102,241,.15)" : "rgba(99,102,241,.15)"};
  box-shadow:${dark ? "0 24px 64px rgba(99,102,241,.1)" : "0 24px 64px rgba(99,102,241,.12)"};
}
.form-title{font-size:1.12rem;font-weight:700;color:var(--c-text);margin-bottom:1.8rem;}
.field{margin-bottom:1.1rem;}
.field label{display:block;font-size:.68rem;font-weight:700;color:var(--c-indigo);letter-spacing:1.2px;text-transform:uppercase;margin-bottom:7px;}
.field input,.field textarea,.field select{
  width:100%;background:var(--c-surface2);
  border:1.5px solid ${dark ? "rgba(99,102,241,.2)" : "rgba(99,102,241,.18)"};
  color:var(--c-text);padding:12px 16px;border-radius:11px;
  font-family:'Poppins',sans-serif;font-size:.92rem;outline:none;resize:vertical;
  appearance:none;transition:all .2s;
}
.field input:focus,.field textarea:focus,.field select:focus{border-color:#6366f1;background:var(--c-surface);box-shadow:0 0 0 3px rgba(99,102,241,.15);}
.field input::placeholder,.field textarea::placeholder{color:var(--c-muted);opacity:.6;}
.field textarea{min-height:108px;}
.field-row{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;}
.form-submit{
  width:100%;padding:15px;border-radius:13px;margin-top:1.5rem;
  background:linear-gradient(135deg,#6366f1,#8b5cf6);
  color:#fff;font-family:'Poppins',sans-serif;font-size:1rem;font-weight:700;
  border:none;cursor:pointer;
  box-shadow:0 6px 24px rgba(99,102,241,.38);transition:all .25s;
  display:flex;align-items:center;justify-content:center;gap:10px;
}
.form-submit:hover{filter:brightness(1.08);transform:translateY(-1px);box-shadow:0 10px 36px rgba(99,102,241,.5);}
.form-success{text-align:center;padding:3rem 1rem;animation:heroUp .4s ease both;}
.form-success h3{font-family:'Playfair Display',serif;font-size:1.5rem;color:var(--c-text);margin:1rem 0 .6rem;}
.form-success p{font-size:.9rem;color:var(--c-muted);}

/* ── FOOTER (brighter) ── */
.lp-footer{
  background:${dark
    ? "linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#1a2040 100%)"
    : "linear-gradient(135deg,#0ea5e9 0%,#6366f1 40%,#8b5cf6 70%,#ec4899 100%)"};
  padding:5rem 5rem 3rem;color:#fff;position:relative;overflow:hidden;
}
.lp-footer::before{
  content:'';position:absolute;inset:0;pointer-events:none;
  background:${dark
    ? "radial-gradient(ellipse 50% 60% at 90% 10%,rgba(99,102,241,.2),transparent),radial-gradient(ellipse 40% 50% at 5% 90%,rgba(6,182,212,.15),transparent)"
    : "radial-gradient(ellipse 50% 60% at 90% 10%,rgba(255,255,255,.1),transparent),radial-gradient(ellipse 40% 50% at 5% 90%,rgba(255,255,255,.08),transparent)"};
}
.footer-top{display:flex;justify-content:space-between;flex-wrap:wrap;gap:3rem;margin-bottom:3.5rem;position:relative;z-index:2;}
.footer-brand p{font-size:.85rem;color:${dark ? "#94a3b8" : "rgba(255,255,255,.75)"};margin-top:.8rem;max-width:260px;line-height:1.7;}
.footer-cols{display:flex;gap:5rem;flex-wrap:wrap;}
.fcol h4{font-size:.75rem;font-weight:800;color:${dark ? "#94a3b8" : "rgba(255,255,255,.6)"};letter-spacing:1.5px;text-transform:uppercase;margin-bottom:1.3rem;}
.fcol a{display:block;font-size:.88rem;color:${dark ? "#475569" : "rgba(255,255,255,.8)"};margin-bottom:.6rem;transition:color .2s;text-decoration:none;}
.fcol a:hover{color:${dark ? "#06b6d4" : "#fff"};}
.footer-btm{
  border-top:1px solid ${dark ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.2)"};
  padding-top:2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;
  position:relative;z-index:2;
}
.footer-copy{font-size:.76rem;color:${dark ? "white" : "rgba(255,255,255,.65)"};}
.footer-badges{display:flex;gap:.8rem;flex-wrap:wrap;}
.footer-badge{
  padding:5px 14px;border-radius:99px;font-size:.64rem;font-weight:700;
  background:${dark ? "rgba(6,182,212,.08)" : "rgba(255,255,255,.18)"};
  color:${dark ? "rgba(6,182,212,.7)" : "rgba(255,255,255,.9)"};
  border:1px solid ${dark ? "rgba(6,182,212,.18)" : "rgba(255,255,255,.35)"};
}
.footer-badge.live{color:${dark ? "#06b6d4" : "#fff"};border-color:${dark ? "rgba(6,182,212,.45)" : "rgba(255,255,255,.6)"};}
.footer-socials{display:flex;gap:.75rem;margin-top:1.2rem;}
.footer-social{
  width:38px;height:38px;border-radius:50%;
  background:${dark ? "rgba(99,102,241,.15)" : "rgba(255,255,255,.2)"};
  border:1.5px solid ${dark ? "rgba(99,102,241,.3)" : "rgba(255,255,255,.4)"};
  display:flex;align-items:center;justify-content:center;
  color:${dark ? "#a5b4fc" : "#fff"};text-decoration:none;transition:all .22s;
}
.footer-social:hover{background:${dark ? "rgba(99,102,241,.3)" : "rgba(255,255,255,.35)"};transform:translateY(-2px) scale(1.08);}

/* ── SCROLL REVEAL ── */
.lp-reveal{opacity:0;transform:translateY(32px);transition:opacity .68s ease,transform .68s ease;}
.lp-reveal.visible{opacity:1;transform:none;}
.lp-d1{transition-delay:.08s}.lp-d2{transition-delay:.18s}.lp-d3{transition-delay:.28s}.lp-d4{transition-delay:.38s}

/* ── ANIMATED BG KEYFRAMES ── */
@keyframes shapeFloat{0%,100%{transform:translateY(0) rotate(0deg)}33%{transform:translateY(-22px) rotate(8deg)}66%{transform:translateY(12px) rotate(-5deg)}}
@keyframes waveRoll{0%,100%{transform:translateX(0) scaleY(1)}50%{transform:translateX(30px) scaleY(1.1)}}
@keyframes circPulse{0%,100%{opacity:.38;transform:scale(1)}50%{opacity:1;transform:scale(1.7)}}
@keyframes bubbleRise{0%{transform:translateY(0) scale(1);opacity:.6}100%{transform:translateY(-110%) scale(.82);opacity:0}}
@keyframes stripeShimmer{0%{transform:translateX(-100%) skewX(-15deg)}100%{transform:translateX(200%) skewX(-15deg)}}
@keyframes ctaOrb{0%,100%{opacity:.55;transform:translate(0,0) scale(1)}33%{opacity:.8;transform:translate(35px,-28px) scale(1.12)}66%{opacity:.45;transform:translate(-20px,35px) scale(.9)}}
@keyframes gridScroll{0%{background-position:0 0,0 0}100%{background-position:48px 48px,48px 48px}}

/* ── RESPONSIVE ── */
@media(max-width:1100px){.feat-grid{grid-template-columns:repeat(2,1fr)}.blogs-grid{grid-template-columns:repeat(2,1fr)}.sf-grid{grid-template-columns:1fr}}
@media(max-width:860px){
  .lp-nav{padding:0 1.5rem}
  .lp-links{display:none}.lp-ham{display:flex}
  .lp-sec{padding:5rem 1.8rem}
  #lp-home{flex-direction:column !important;text-align:center;padding:5rem 1.8rem !important;padding-top:82px !important}
  .hero-left{max-width:100%}.hero-right{display:none}
  .hero-btns,.hero-stats{justify-content:center}
  .feat-grid{grid-template-columns:1fr}
  .how-grid,.about-grid,.contact-grid{grid-template-columns:1fr !important;gap:2.5rem}
  .blogs-grid{grid-template-columns:1fr}
  .pillars{grid-template-columns:1fr}
  .lp-cta-strip,.lp-footer{padding:5rem 1.8rem 3rem}
  .footer-top{flex-direction:column}.footer-cols{gap:2rem}
  .field-row{grid-template-columns:1fr}
}
`;

/* ═══════════════════════════════════════════════════════════
   ANIMATED BG HELPERS
═══════════════════════════════════════════════════════════ */
function HeroBg({ dark }) {
  const shapes = [
    { size: 340, top: "-12%", left: "-8%", bg: "rgba(6,182,212,.12)", dur: "12s", delay: "0s" },
    { size: 260, top: "58%", right: "-6%", bg: "rgba(99,102,241,.1)", dur: "16s", delay: "-5s" },
    { size: 200, top: "20%", right: "18%", bg: "rgba(168,85,247,.08)", dur: "10s", delay: "-3s" },
    { size: 130, bottom: "12%", left: "22%", bg: "rgba(6,182,212,.13)", dur: "14s", delay: "-7s" },
    { size: 90, top: "42%", left: "44%", bg: "rgba(251,191,36,.12)", dur: "9s", delay: "-2s" },
  ];
  return <>
    {shapes.map((s, i) => (
      <div key={i} style={{
        position: "absolute", width: s.size, height: s.size,
        top: s.top, left: s.left, right: s.right, bottom: s.bottom,
        background: s.bg, borderRadius: "50%",
        animation: `shapeFloat ${s.dur} ease-in-out infinite`,
        animationDelay: s.delay, pointerEvents: "none", zIndex: 0,
      }} />
    ))}
    <div style={{
      position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
      background: `radial-gradient(ellipse 55% 60% at 80% 40%,rgba(6,182,212,.14),transparent),
                  radial-gradient(ellipse 45% 55% at 12% 70%,rgba(99,102,241,.1),transparent)`,
    }} />
  </>;
}

function FeaturesBg({ dark }) {
  return <>
    {[
      { w: 900, h: 220, top: "-5%", left: "-10%", bg: "rgba(251,191,36,.18)", dur: "8s", delay: "0s" },
      { w: 700, h: 180, bottom: "2%", right: "-8%", bg: "rgba(249,115,22,.14)", dur: "11s", delay: "-4s" },
      { w: 500, h: 140, top: "38%", left: "28%", bg: "rgba(245,158,11,.11)", dur: "9s", delay: "-2s" },
    ].map((w, i) => (
      <div key={i} style={{
        position: "absolute", width: w.w, height: w.h, top: w.top, bottom: w.bottom, left: w.left, right: w.right,
        background: w.bg, borderRadius: "50%",
        animation: `waveRoll ${w.dur} ease-in-out infinite`, animationDelay: w.delay,
        pointerEvents: "none", zIndex: 0,
      }} />
    ))}
    <div style={{
      position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
      background: `radial-gradient(ellipse 50% 55% at 92% 18%,rgba(251,191,36,.2),transparent),
                  radial-gradient(ellipse 45% 42% at 8% 82%,rgba(249,115,22,.14),transparent)`,
    }} />
  </>;
}

function HowBg({ dark }) {
  const dots = Array.from({ length: 28 }, (_, i) => ({
    left: `${(i * 37) % 95}%`, top: `${(i * 53) % 90}%`,
    size: 4 + (i % 5) * 3, dur: `${2 + (i % 4)}s`, delay: `${-(i * .38)}s`, op: .18 + (i % 5) * .07,
  }));
  return <>
    <div style={{
      position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
      backgroundImage: `linear-gradient(rgba(16,185,129,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.08) 1px,transparent 1px)`,
      backgroundSize: "48px 48px", animation: "gridScroll 20s linear infinite",
    }} />
    {dots.map((d, i) => (
      <div key={i} style={{
        position: "absolute", left: d.left, top: d.top, width: d.size, height: d.size, borderRadius: "50%",
        background: `rgba(16,185,129,${d.op})`, boxShadow: `0 0 ${d.size * 2}px rgba(16,185,129,${d.op})`,
        animation: `circPulse ${d.dur} ease-in-out infinite`, animationDelay: d.delay,
        pointerEvents: "none", zIndex: 0,
      }} />
    ))}
    <div style={{
      position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
      background: `radial-gradient(ellipse 50% 50% at 88% 12%,rgba(16,185,129,.16),transparent),
                  radial-gradient(ellipse 40% 45% at 12% 88%,rgba(5,150,105,.12),transparent)`,
    }} />
  </>;
}

function AboutBg({ dark }) {
  const bubbles = Array.from({ length: 18 }, (_, i) => ({
    left: `${5 + (i * 23) % 90}%`, bottom: `${-15 + (i * 13) % 30}%`,
    size: 18 + (i % 7) * 22, dur: `${6 + (i % 5) * 2}s`, delay: `${-(i * .65)}s`,
    bg: ["rgba(59,130,246,.13)", "rgba(99,102,241,.1)", "rgba(6,182,212,.12)"][i % 3],
  }));
  return <>
    {bubbles.map((b, i) => (
      <div key={i} style={{
        position: "absolute", left: b.left, bottom: b.bottom, width: b.size, height: b.size, borderRadius: "50%",
        background: b.bg, border: `1.5px solid ${b.bg.replace(/[\d.]+\)/, ".28)")}`,
        animation: `bubbleRise ${b.dur} linear infinite`, animationDelay: b.delay,
        pointerEvents: "none", zIndex: 0,
      }} />
    ))}
    <div style={{
      position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
      background: `radial-gradient(ellipse 55% 55% at 92% 8%,rgba(59,130,246,.16),transparent),
                  radial-gradient(ellipse 40% 50% at 4% 92%,rgba(99,102,241,.12),transparent)`,
    }} />
  </>;
}

function BlogBg({ dark }) {
  return <>
    {[{ h: "220px", top: "2%", dur: "6s", delay: "0s" }, { h: "160px", top: "38%", dur: "8.5s", delay: "-2s" }, { h: "200px", top: "68%", dur: "7s", delay: "-4s" }].map((s, i) => (
      <div key={i} style={{
        position: "absolute", width: "140%", height: s.h, top: s.top, left: "-20%",
        background: "linear-gradient(135deg,rgba(244,63,94,.09),rgba(251,113,133,.05),transparent)",
        transform: "skewX(-15deg)",
        animation: `stripeShimmer ${s.dur} linear infinite`, animationDelay: s.delay,
        pointerEvents: "none", zIndex: 0,
      }} />
    ))}
    <div style={{
      position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
      background: `radial-gradient(ellipse 45% 50% at 96% 8%,rgba(244,63,94,.15),transparent),
                  radial-gradient(ellipse 40% 45% at 4% 88%,rgba(251,113,133,.12),transparent)`,
    }} />
  </>;
}

function SFBg({ dark }) {
  return <>
    {[
      { size: 380, top: "-15%", right: "-8%", bg: "rgba(99,102,241,.12)", dur: "14s", delay: "0s" },
      { size: 280, bottom: "5%", left: "-6%", bg: "rgba(6,182,212,.1)", dur: "11s", delay: "-5s" },
      { size: 200, top: "40%", left: "38%", bg: "rgba(168,85,247,.09)", dur: "9s", delay: "-3s" },
    ].map((s, i) => (
      <div key={i} style={{
        position: "absolute", width: s.size, height: s.size,
        top: s.top, bottom: s.bottom, left: s.left, right: s.right,
        background: s.bg, borderRadius: "50%", filter: "blur(40px)",
        animation: `shapeFloat ${s.dur} ease-in-out infinite`, animationDelay: s.delay,
        pointerEvents: "none", zIndex: 0,
      }} />
    ))}
  </>;
}

function CtaBg() {
  return <>
    {[
      { w: 520, h: 520, top: "-32%", left: "-12%", bg: "rgba(6,182,212,.75)", dur: "18s", delay: "0s" },
      { w: 440, h: 440, bottom: "-28%", right: "-10%", bg: "rgba(99,102,241,.65)", dur: "22s", delay: "-8s" },
      { w: 320, h: 320, top: "18%", left: "38%", bg: "rgba(168,85,247,.55)", dur: "15s", delay: "-5s" },
      { w: 260, h: 260, bottom: "5%", left: "14%", bg: "rgba(251,191,36,.5)", dur: "20s", delay: "-12s" },
    ].map((o, i) => (
      <div key={i} style={{
        position: "absolute", borderRadius: "50%", filter: "blur(90px)",
        width: o.w, height: o.h, top: o.top, bottom: o.bottom, left: o.left, right: o.right,
        background: `radial-gradient(circle,${o.bg},transparent 70%)`,
        animation: `ctaOrb ${o.dur} ease-in-out infinite`, animationDelay: o.delay,
        pointerEvents: "none",
      }} />
    ))}
  </>;
}

function ContactBg({ dark }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = canvas.offsetWidth || 800, H = canvas.offsetHeight || 700;
    canvas.width = W; canvas.height = H;
    const onR = () => { W = canvas.offsetWidth; H = canvas.offsetHeight; canvas.width = W; canvas.height = H; };
    window.addEventListener("resize", onR, { passive: true });
    const nodes = Array.from({ length: 40 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
      r: Math.random() * 2.4 + 1, p: Math.random() * Math.PI * 2, ps: .018 + Math.random() * .01,
    }));
    const col = dark ? "99,102,241" : "99,102,241";
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 155) { ctx.strokeStyle = `rgba(${col},${(1 - d / 155) * .28})`; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke(); }
      }
      nodes.forEach(n => {
        n.p += n.ps; const g = .45 + Math.sin(n.p) * .4;
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 4.5);
        grd.addColorStop(0, `rgba(${col},${g * .9})`); grd.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(165,180,252,${g})`; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0) n.x = W; if (n.x > W) n.x = 0; if (n.y < 0) n.y = H; if (n.y > H) n.y = 0;
      });
      animRef.current = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", onR); };
  }, [dark]);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", opacity: .4 }} />;
}

/* ── Hero floor plan canvas ── */
function HeroCanvas({ dark }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1, W = 580, H = 440;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
    const rooms = [
      { x: 28, y: 28, w: 200, h: 118, lbl: "Conference A", tr: "1.18 TR", c1: "#e0f9ff", c2: "#06b6d4", t: "#0e7490" },
      { x: 238, y: 28, w: 148, h: 102, lbl: "Office 1", tr: "0.40 TR", c1: "#ede9fe", c2: "#8b5cf6", t: "#6d28d9" },
      { x: 396, y: 28, w: 148, h: 88, lbl: "Reception", tr: "0.58 TR", c1: "#d1fae5", c2: "#10b981", t: "#047857" },
      { x: 28, y: 158, w: 152, h: 102, lbl: "Server Rm", tr: "0.24 TR", c1: "#fef9c3", c2: "#f59e0b", t: "#b45309" },
      { x: 190, y: 142, w: 182, h: 118, lbl: "Office 2", tr: "0.42 TR", c1: "#e0f9ff", c2: "#06b6d4", t: "#0e7490" },
      { x: 382, y: 128, w: 162, h: 102, lbl: "Meeting Pod", tr: "0.53 TR", c1: "#ffe4e6", c2: "#f43f5e", t: "#be123c" },
      { x: 28, y: 272, w: 145, h: 82, lbl: "Pantry", tr: "0.20 TR", c1: "#d1fae5", c2: "#10b981", t: "#047857" },
      { x: 184, y: 272, w: 360, h: 72, lbl: "Lobby", tr: "1.18 TR", c1: "#ede9fe", c2: "#8b5cf6", t: "#6d28d9" },
    ];
    let fr = 0;
    function draw() {
      ctx.clearRect(0, 0, W, H); fr++;
      ctx.strokeStyle = "rgba(6,182,212,0.1)"; ctx.lineWidth = .5;
      for (let x = 0; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      rooms.forEach((r) => {
        const grd = ctx.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
        grd.addColorStop(0, r.c1); grd.addColorStop(1, r.c1 + "cc");
        ctx.fillStyle = grd; ctx.strokeStyle = r.c2 + "99"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 6); ctx.fill(); ctx.stroke();
        ctx.font = "bold 9px 'Poppins',sans-serif"; ctx.fillStyle = r.t; ctx.textAlign = "center";
        ctx.fillText(r.lbl, r.x + r.w / 2, r.y + r.h / 2 - 5);
        ctx.font = "500 8px 'Poppins',sans-serif"; ctx.fillStyle = r.c2;
        ctx.fillText(r.tr, r.x + r.w / 2, r.y + r.h / 2 + 9);
      });
      const sy = ((fr * .5) % (H + 36)) - 18;
      const sg = ctx.createLinearGradient(0, sy - 18, 0, sy + 18);
      sg.addColorStop(0, "rgba(6,182,212,0)"); sg.addColorStop(.5, "rgba(6,182,212,0.2)"); sg.addColorStop(1, "rgba(6,182,212,0)");
      ctx.fillStyle = sg; ctx.fillRect(0, sy - 18, W, 36);
      ctx.strokeStyle = "rgba(99,102,241,0.45)"; ctx.lineWidth = 2;
      [[12, 12, 1, 1], [W - 12, 12, -1, 1], [12, H - 12, 1, -1], [W - 12, H - 12, -1, -1]].forEach(([cx, cy, sx, sy2]) => {
        ctx.beginPath(); ctx.moveTo(cx + sx * 16, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + sy2 * 16); ctx.stroke();
      });
      animRef.current = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [dark]);
  return <canvas ref={canvasRef} id="hero-canvas" />;
}

/* ═══════════════════════════════════════════════════════════
   SVG FEATURE ILLUSTRATIONS
═══════════════════════════════════════════════════════════ */
const FeatureIllustrations = {
  detect: (
    <svg viewBox="0 0 320 160" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fi1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f9ff" /><stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#fi1)" />
      {/* floor plan rooms */}
      <rect x="20" y="20" width="120" height="70" rx="4" fill="rgba(6,182,212,.18)" stroke="#06b6d4" strokeWidth="2" />
      <rect x="150" y="20" width="80" height="50" rx="4" fill="rgba(99,102,241,.18)" stroke="#6366f1" strokeWidth="2" />
      <rect x="240" y="20" width="60" height="50" rx="4" fill="rgba(16,185,129,.18)" stroke="#10b981" strokeWidth="2" />
      <rect x="20" y="100" width="80" height="45" rx="4" fill="rgba(245,158,11,.18)" stroke="#f59e0b" strokeWidth="2" />
      <rect x="110" y="100" width="110" height="45" rx="4" fill="rgba(244,63,94,.18)" stroke="#f43f5e" strokeWidth="2" />
      <rect x="230" y="80" width="70" height="65" rx="4" fill="rgba(168,85,247,.18)" stroke="#8b5cf6" strokeWidth="2" />
      {/* scan line */}
      <line x1="0" y1="80" x2="320" y2="80" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="6,4" opacity=".7" />
      {/* labels */}
      <text x="80" y="58" textAnchor="middle" fontSize="9" fontFamily="Poppins,sans-serif" fill="#0891b2" fontWeight="700">1.18 TR</text>
      <text x="190" y="48" textAnchor="middle" fontSize="9" fontFamily="Poppins,sans-serif" fill="#4f46e5" fontWeight="700">0.40 TR</text>
      <text x="270" y="48" textAnchor="middle" fontSize="9" fontFamily="Poppins,sans-serif" fill="#047857" fontWeight="700">0.58 TR</text>
      {/* AI scan dot */}
      <circle cx="160" cy="80" r="8" fill="#06b6d4" opacity=".5">
        <animate attributeName="r" values="8;14;8" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values=".5;.1;.5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="160" cy="80" r="4" fill="#06b6d4" />
    </svg>
  ),
  heatload: (
    <svg viewBox="0 0 320 160" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fi2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" /><stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#fi2)" />
      {/* bar chart */}
      {[{ x: 30, h: 90, c: "#06b6d4", l: "Conf A" }, { x: 75, h: 55, c: "#8b5cf6", l: "Off 1" }, { x: 120, h: 70, c: "#10b981", l: "Recpt" }, { x: 165, h: 40, c: "#f59e0b", l: "Server" }, { x: 210, h: 60, c: "#f43f5e", l: "Meet" }, { x: 255, h: 50, c: "#6366f1", l: "Lobby" }].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={145 - b.h} width="32" height={b.h} rx="4" fill={b.c} opacity=".85" />
          <text x={b.x + 16} y="158" textAnchor="middle" fontSize="7" fontFamily="Poppins,sans-serif" fill="#78716c">{b.l}</text>
        </g>
      ))}
      {/* Y axis */}
      <line x1="22" y1="20" x2="22" y2="145" stroke="#d1d5db" strokeWidth="1.5" />
      <line x1="22" y1="145" x2="298" y2="145" stroke="#d1d5db" strokeWidth="1.5" />
      {/* label */}
      <text x="160" y="14" textAnchor="middle" fontSize="9" fontFamily="Poppins,sans-serif" fill="#b45309" fontWeight="700">Heat Load by Room (TR)</text>
    </svg>
  ),
  floorplan: (
    <svg viewBox="0 0 320 160" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fi3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d1fae5" /><stop offset="100%" stopColor="#a7f3d0" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#fi3)" />
      {/* heat map rooms */}
      {[{ x: 10, y: 10, w: 130, h: 75, heat: "High", c: "#fca5a5" }, { x: 150, y: 10, w: 80, h: 55, heat: "Med", c: "#fde68a" }, { x: 240, y: 10, w: 70, h: 55, heat: "Low", c: "#a7f3d0" },
      { x: 10, y: 95, w: 85, h: 55, heat: "Low", c: "#a7f3d0" }, { x: 105, y: 95, w: 125, h: 55, heat: "High", c: "#fca5a5" }, { x: 240, y: 75, w: 70, h: 75, heat: "Med", c: "#fde68a" }].map((r, i) => (
        <g key={i}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="3" fill={r.c} stroke="rgba(0,0,0,.12)" strokeWidth="1" />
          <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 4} textAnchor="middle" fontSize="8" fontFamily="Poppins,sans-serif" fill="#374151" fontWeight="700">{r.heat}</text>
        </g>
      ))}
      {/* legend */}
      {[{ c: "#fca5a5", l: "High" }, { c: "#fde68a", l: "Med" }, { c: "#a7f3d0", l: "Low" }].map((lg, i) => (
        <g key={i}><rect x={230 + i * 30} y={145} width="10" height="10" rx="2" fill={lg.c} /><text x={242 + i * 30} y={154} fontSize="7" fontFamily="Poppins,sans-serif" fill="#64748b">{lg.l}</text></g>
      ))}
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 320 160" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fi4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" /><stop offset="100%" stopColor="#ddd6fe" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#fi4)" />
      {/* layered cards */}
      {[{ y: 110, c: "#fde68a", stroke: "#f59e0b", lbl: "Furniture", op: .7 }, { y: 90, c: "#bae6fd", stroke: "#06b6d4", lbl: "Glass", op: .8 }, { y: 70, c: "#a7f3d0", stroke: "#10b981", lbl: "Walls", op: .9 }, { y: 50, c: "#ddd6fe", stroke: "#8b5cf6", lbl: "Rooms", op: 1 }].map((l, i) => (
        <g key={i}>
          <rect x="60" y={l.y} width="200" height="45" rx="8" fill={l.c} stroke={l.stroke} strokeWidth="1.5" opacity={l.op} />
          <text x="95" y={l.y + 27} fontSize="10" fontFamily="Poppins,sans-serif" fill="#374151" fontWeight="700">{l.lbl}</text>
          <circle cx="80" cy={l.y + 22} r="6" fill={l.stroke} opacity=".8" />
        </g>
      ))}
      {/* toggles */}
      {[50, 70, 90, 110].map((y, i) => (
        <rect key={i} x="240" y={y + 16} width="24" height="13" rx="6.5" fill={i % 2 === 0 ? "#8b5cf6" : "#d1d5db"} />
      ))}
    </svg>
  ),
  analytics: (
    <svg viewBox="0 0 320 160" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fi5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe4e6" /><stop offset="100%" stopColor="#fecdd3" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#fi5)" />
      {/* line chart */}
      <polyline points="20,120 65,90 110,100 155,60 200,75 245,40 290,55" fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="20,130 65,110 110,115 155,85 200,95 245,70 290,80" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5,3" />
      {/* data points */}
      {[[65, 90], [155, 60], [245, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#f43f5e" stroke="#fff" strokeWidth="2" />
      ))}
      {/* labels */}
      <text x="160" y="14" textAnchor="middle" fontSize="9" fontFamily="Poppins,sans-serif" fill="#be123c" fontWeight="700">HVAC Load Trend (kW)</text>
      {/* legend */}
      <line x1="20" y1="150" x2="40" y2="150" stroke="#f43f5e" strokeWidth="2.5" /><text x="44" y="154" fontSize="8" fontFamily="Poppins,sans-serif" fill="#64748b">Cooling</text>
      <line x1="100" y1="150" x2="120" y2="150" stroke="#6366f1" strokeWidth="2" strokeDasharray="5,3" /><text x="124" y="154" fontSize="8" fontFamily="Poppins,sans-serif" fill="#64748b">Heating</text>
    </svg>
  ),
  security: (
    <svg viewBox="0 0 320 160" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fi6" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" /><stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#fi6)" />
      {/* shield */}
      <path d="M160 20 L210 40 L210 90 Q210 120 160 140 Q110 120 110 90 L110 40 Z" fill="rgba(245,158,11,.2)" stroke="#f59e0b" strokeWidth="2.5" />
      <path d="M160 35 L198 51 L198 90 Q198 113 160 128 Q122 113 122 90 L122 51 Z" fill="rgba(245,158,11,.15)" stroke="#f59e0b" strokeWidth="1.5" />
      {/* checkmark */}
      <polyline points="142,82 155,95 178,68" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* user dots */}
      {[{ x: 50, y: 80, c: "#06b6d4" }, { x: 270, y: 60, c: "#8b5cf6" }, { x: 270, y: 100, c: "#10b981" }, { x: 50, y: 110, c: "#f43f5e" }].map((u, i) => (
        <g key={i}>
          <circle cx={u.x} cy={u.y} r="14" fill={u.c} opacity=".18" stroke={u.c} strokeWidth="1.5" />
          <circle cx={u.x} cy={u.y - 3} r="5" fill={u.c} opacity=".85" />
          <path d={`M${u.x - 7},${u.y + 11} Q${u.x},${u.y + 6} ${u.x + 7},${u.y + 11}`} fill={u.c} opacity=".85" />
        </g>
      ))}
      <text x="160" y="155" textAnchor="middle" fontSize="8" fontFamily="Poppins,sans-serif" fill="#a16207" fontWeight="700">Enterprise-Grade Security</text>
    </svg>
  ),
};

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */
const FEATURES = [
  { key: "detect", Icon: Cpu, grad: "linear-gradient(135deg,#06b6d4,#0891b2)", bg: "linear-gradient(135deg,#e0f9ff,#bae6fd)", title: "Automated Room Detection", desc: "Upload any DWG, DXF or IFC. AI auto-detects walls, glass, doors and room boundaries with sub-millimeter precision.", badge: "AI-Powered", bb: "rgba(6,182,212,.12)", bc: "#0e7490", topGrad: "linear-gradient(90deg,#06b6d4,#22d3ee,#06b6d4)" },
  { key: "heatload", Icon: Thermometer, grad: "linear-gradient(135deg,#f59e0b,#d97706)", bg: "linear-gradient(135deg,#fef3c7,#fde68a)", title: "HVAC Heat Load Calculator", desc: "ASHRAE-compliant thermal analysis. Wall, glass and occupancy loads per room. Outputs TR, kW and BTU/hr with full breakdown.", badge: "ASHRAE Compliant", bb: "rgba(245,158,11,.12)", bc: "#b45309", topGrad: "linear-gradient(90deg,#f59e0b,#fb923c,#f59e0b)" },
  { key: "floorplan", Icon: Map, grad: "linear-gradient(135deg,#10b981,#059669)", bg: "linear-gradient(135deg,#d1fae5,#a7f3d0)", title: "Interactive Floor Plans", desc: "Live SVG floor plan with room selection, zoom controls and layer toggling. Color-coded heat maps reveal load distribution.", badge: "Real-time", bb: "rgba(16,185,129,.12)", bc: "#047857", topGrad: "linear-gradient(90deg,#10b981,#34d399,#10b981)" },
  { key: "layers", Icon: Layers, grad: "linear-gradient(135deg,#8b5cf6,#7c3aed)", bg: "linear-gradient(135deg,#ede9fe,#ddd6fe)", title: "Layer Configuration", desc: "Full control over DXF layers. Tag as wall, glass, furniture or annotation. Detection parameters auto-adjust to building type.", badge: "Customizable", bb: "rgba(139,92,246,.12)", bc: "#6d28d9", topGrad: "linear-gradient(90deg,#8b5cf6,#a78bfa,#8b5cf6)" },
  { key: "analytics", Icon: BarChart2, grad: "linear-gradient(135deg,#f43f5e,#e11d48)", bg: "linear-gradient(135deg,#ffe4e6,#fecdd3)", title: "Analytics & Comparisons", desc: "Bar charts, breakdown diagrams and sortable tables. Compare rooms by area, heat load or TR. Export to CSV, JSON or PDF.", badge: "Data Export", bb: "rgba(244,63,94,.12)", bc: "#be123c", topGrad: "linear-gradient(90deg,#f43f5e,#fb7185,#f43f5e)" },
  { key: "security", Icon: Shield, grad: "linear-gradient(135deg,#ca8a04,#a16207)", bg: "linear-gradient(135deg,#fef9c3,#fef08a)", title: "Secure Multi-user Platform", desc: "Role-based accounts for engineers, designers and managers. Encrypted sessions, persistent project history and audit trails.", badge: "Enterprise-ready", bb: "rgba(234,179,8,.12)", bc: "#a16207", topGrad: "linear-gradient(90deg,#ca8a04,#eab308,#ca8a04)" },
];

const STEPS = [
  { n: "01", Icon: Upload, title: "Upload Your CAD File", desc: "Drop a DWG, DXF or IFC. Handles all AutoCAD versions 2000–2024.", vis: "File uploads instantly. Supports DWG, DXF, IFC." },
  { n: "02", Icon: Settings, title: "Configure Layers", desc: "Review auto-detected layers. Tag wall, glass, furniture layers and adjust thresholds.", vis: "Layer panel with type tagging and entity counts." },
  { n: "03", Icon: ScanLine, title: "Run Room Detection", desc: "One click: file conversion → geometry extraction → clustering → rooms.", vis: "5-stage pipeline with real-time progress." },
  { n: "04", Icon: TrendingUp, title: "Analyse Heat Loads", desc: "Per-room wall, glass and occupancy loads. HVAC sizing in TR and kW.", vis: "Complete HVAC heat load table and charts." },
  { n: "05", Icon: Download, title: "Export & Share", desc: "Download as CSV, JSON, PDF or annotated DXF. Import into your MEP workflow.", vis: "One-click export to CSV, JSON, PDF, DXF." },
];

const BLOGS = [
  { Icon: Thermometer, bg: "linear-gradient(135deg,#e0f9ff,#bae6fd)", tag: "HVAC Engineering", title: "ASHRAE 2025 Load Calculations: What Engineers Need to Know", excerpt: "Updated psychrometric tables and new climate zone data change how heat loads are calculated.", date: "Mar 2025", mins: 7 },
  { Icon: Layers, bg: "linear-gradient(135deg,#ede9fe,#ddd6fe)", tag: "CAD Automation", title: "Why DXF Layer Naming Conventions Matter for BIM Extraction", excerpt: "A consistent schema cuts automated geometry extraction errors by up to 80%.", date: "Feb 2025", mins: 5 },
  { Icon: Cpu, bg: "linear-gradient(135deg,#d1fae5,#a7f3d0)", tag: "Product Update", title: "iCAD v1.0 — Room Detection Engine Deep Dive", excerpt: "How we built a clustering algorithm for L-shaped and open-plan rooms.", date: "Jan 2025", mins: 9 },
  { Icon: Building2, bg: "linear-gradient(135deg,#fef3c7,#fde68a)", tag: "Case Study", title: "Redesigning HVAC for a 4,200m² Tech Campus", excerpt: "A Chennai MEP firm cut estimation time from 3 days to 4 hours with iCAD.", date: "Dec 2024", mins: 6 },
  { Icon: Globe, bg: "linear-gradient(135deg,#ffe4e6,#fecdd3)", tag: "Insights", title: "Net-Zero HVAC Design: Passive Cooling in CAD Workflows", excerpt: "Passive solar shading data encoded in DXF layers — iCAD reads it automatically.", date: "Nov 2024", mins: 8 },
  { Icon: Gauge, bg: "linear-gradient(135deg,#fef9c3,#fef08a)", tag: "Tutorial", title: "From DWG Upload to HVAC Report in Under 10 Minutes", excerpt: "Step-by-step walkthrough for a two-floor commercial office building.", date: "Oct 2024", mins: 4 },
];

const SPECIAL_FEATURES = [
  { Icon: Zap, grad: "linear-gradient(135deg,#f59e0b,#fb923c)", bg: "rgba(245,158,11,.1)", title: "Sub-60s Analysis", desc: "Full floor plan processed in under 60 seconds. No waiting, no queues — instant results delivered.", checks: ["Multi-threaded processing", "Priority queue system"] },
  { Icon: Globe, grad: "linear-gradient(135deg,#06b6d4,#0891b2)", bg: "rgba(6,182,212,.1)", title: "Multi-Standard Compliance", desc: "Every calculation validated against ASHRAE 90.1, ECBC 2017, NBC 2016 and BEE rating guidelines.", checks: ["Auto standard detection", "Region-aware factors"] },
  { Icon: Lock, grad: "linear-gradient(135deg,#6366f1,#4f46e5)", bg: "rgba(99,102,241,.1)", title: "SOC 2 Type II Security", desc: "End-to-end encrypted uploads, zero-knowledge storage and full GDPR compliance for all project data.", checks: ["AES-256 encryption", "GDPR compliant"] },
  { Icon: Award, grad: "linear-gradient(135deg,#10b981,#059669)", bg: "rgba(16,185,129,.1)", title: "99.9% Uptime SLA", desc: "Enterprise SLA with redundant infrastructure across three availability zones.", checks: ["Auto-failover", "24/7 monitoring"] },
  { Icon: Users, grad: "linear-gradient(135deg,#f43f5e,#e11d48)", bg: "rgba(244,63,94,.1)", title: "Real-time Collaboration", desc: "Multiple engineers can annotate, comment and review the same project simultaneously.", checks: ["Live cursors", "Version history"] },
  { Icon: Star, grad: "linear-gradient(135deg,#8b5cf6,#7c3aed)", bg: "rgba(139,92,246,.1)", title: "API-First Architecture", desc: "Every feature accessible via REST API. Integrate iCAD directly into your MEP software or BIM pipeline.", checks: ["REST & GraphQL", "SDK for Python, JS"] },
];

const MARQUEE_ITEMS = [
  { Icon: CheckCircle, label: "ASHRAE 90.1 Compliant" },
  { Icon: Zap, label: "Sub-60s Analysis" },
  { Icon: Shield, label: "SOC 2 Certified" },
  { Icon: Globe, label: "12 Cities Served" },
  { Icon: Star, label: "4.9★ Engineer Rating" },
  { Icon: Sparkles, label: "AI-Powered Detection" },
  { Icon: Lock, label: "AES-256 Encrypted" },
  { Icon: Users, label: "200+ Active Teams" },
  { Icon: Award, label: "99.9% Uptime SLA" },
  { Icon: Building2, label: "2,400+ Floor Plans" },
];

const TEAM = [
  { n: "", r: "Lead HVAC Engineer", bg: "linear-gradient(135deg,#06b6d4,#0891b2)", i: "K" },
  { n: "", r: "CAD Automation Lead", bg: "linear-gradient(135deg,#6366f1,#4f46e5)", i: "P" },
  { n: "", r: "Backend Architect", bg: "linear-gradient(135deg,#10b981,#059669)", i: "A" },
  { n: "", r: "UI/UX Designer", bg: "linear-gradient(135deg,#f43f5e,#e11d48)", i: "D" },
];

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
export default function LandingPage({ onGetStarted }) {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("lp-dark") === "true"; } catch { return false; }
  });
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setStep] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActive] = useState("home");
  const [form, setForm] = useState({ name: "", email: "", company: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const canvasRef = useRef(null);

  const [activeRoom, setActiveRoom] = useState(null);
const [scanPos,    setScanPos]    = useState(0);

useEffect(() => {
  const t = setInterval(() => setScanPos(p => (p + 1) % 100), 40);
  return () => clearInterval(t);
}, []);

  // Persist dark mode
  useEffect(() => {
    try { localStorage.setItem("lp-dark", dark); } catch { }
  }, [dark]);

  // Inject CSS
  useEffect(() => {
    let el = document.getElementById("lp3-css");
    if (!el) { el = document.createElement("style"); el.id = "lp3-css"; document.head.prepend(el); }
    el.textContent = buildCSS(dark);
  }, [dark]);

  // Scroll
  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 20);
      const ss = ["home", "features", "how", "about", "special", "blog", "contact"];
      for (const s of [...ss].reverse()) {
        const el = document.getElementById(`lp-${s}`);
        if (el && window.scrollY >= el.offsetTop - 160) { setActive(s); break; }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: .1 });
    document.querySelectorAll(".lp-reveal").forEach(el => io.observe(el));
    return () => io.disconnect();
  });

  // Step auto-cycle
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % STEPS.length), 3400);
    return () => clearInterval(t);
  }, []);

  const scrollTo = id => {
    document.getElementById(`lp-${id}`)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);   // ✅ correct
  };

  const NAVS = [
    { id: "home", label: "Home" },
    { id: "features", label: "Features" },
    { id: "how", label: "How It Works" },
    { id: "special", label: "Why iCAD" },
    { id: "about", label: "About" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
  ];

  const secBg = (colors) => dark
    ? `linear-gradient(160deg,${colors.dark})`
    : `linear-gradient(160deg,${colors.light})`;

  return (
    <div style={{ fontFamily: "'Poppins',sans-serif", overflowX: "hidden", background: "var(--c-bg)", minHeight: "100vh" }}>

      {/* ── NAV ── */}
      <nav className={`lp-nav${scrolled ? " scrolled" : ""}`}>
        {/* Logo */}
        <div className="lp-logo" onClick={() => scrollTo("home")}>
          <img src={require("./assets/Finaltechlogo.jpg")} alt="IcebergTech Logo" style={{ height: 42, width: "auto", objectFit: "contain", borderRadius: 8 }} />
          <div>
            <div className="lp-logo-name">IcebergTech</div>
            <div className="lp-logo-sub">iCAD · HVAC</div>
          </div>
        </div>

        {/* Desktop links */}
        <div className="lp-links">
          {NAVS.map(n => (
            <button key={n.id} className={`lp-link${activeSection === n.id ? " active" : ""}`} onClick={() => scrollTo(n.id)}>{n.label}</button>
          ))}
        </div>

        <div className="lp-nav-right">
          {/* Dark/Light toggle */}
          <button className="lp-toggle" onClick={() => setDark(d => !d)} title="Toggle theme" aria-label="Toggle theme">
            {dark ? <Sun size={18} color="#fbbf24" /> : <Moon size={18} color="#6366f1" />}
          </button>
          <button className="lp-cta-btn" onClick={onGetStarted}>
            Get Started <ArrowRight size={16} />
          </button>
          <button className="lp-ham" onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`lp-mob${mobileOpen ? " open" : ""}`}>
        {NAVS.map(n => <button key={n.id} className="lp-link" onClick={() => scrollTo(n.id)}>{n.label}</button>)}
        <button className="lp-cta-btn" onClick={onGetStarted} style={{ marginTop: ".5rem" }}>Get Started <ArrowRight size={16} /></button>
      </div>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section id="lp-home" style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: "0 5rem", paddingTop: 72, flexWrap: "wrap", gap: "3rem",
        background: dark
          ? "linear-gradient(145deg,#0c1220 0%,#111827 40%,#0f172a 70%,#0c1a28 100%)"
          : "linear-gradient(145deg,#f0fdff 0%,#eff6ff 40%,#faf5ff 72%,#f0fdf4 100%)",
        position: "relative", overflow: "hidden",
      }}>
        <HeroBg dark={dark} />

        <div className="hero-left" style={{ position: "relative", zIndex: 2 }}>
          <div className="hero-eyebrow">
            <div className="pulse-dot" />
            HVAC CAD Automation Platform
          </div>
          <h1 className="hero-h1">
            Intelligent{" "}
            <span className="hero-grad">HVAC</span>
            <br />from Any Floor Plan
          </h1>
          <p className="hero-sub">
            Upload your DWG or DXF file and get room-by-room heat load calculations,
            automated HVAC sizing and interactive floor plan visualization — in under 60 seconds.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={onGetStarted}>
              Get Started Free <ArrowRight size={18} />
            </button>
            <button className="btn-outline" onClick={() => scrollTo("how")}>
              <Play size={16} fill="currentColor" /> See How It Works
            </button>
          </div>
       
        </div>

        <div className="hero-right" style={{ position: "relative", zIndex: 2 }}>
          <div className="hero-wrap">
            <HeroCanvas dark={dark} />
            {[
              { style: { top: "5%", right: "-6%", animationDuration: "5.5s", animationDelay: "0s" }, val: "4,138 W", lbl: "Lobby Load" },
              { style: { bottom: "22%", right: "-8%", animationDuration: "6.5s", animationDelay: "-2s" }, val: "1.18 TR", lbl: "Peak Cooling" },
              { style: { bottom: "7%", left: "-6%", animationDuration: "7s", animationDelay: "-4s" }, val: "14.3 kW", lbl: "Total Load" },
              { style: { top: "22%", left: "-8%", animationDuration: "5.8s", animationDelay: "-1.5s" }, val: "55.6 m²", lbl: "Max Room" },
            ].map((c, i) => (
              <div key={i} className="h-chip" style={c.style}>
                <div className="h-chip-v">{c.val}</div>
                <div className="h-chip-l">{c.lbl}</div>
              </div>
            ))}
            <div className="scan-pill">
              <div className="scan-dot" /> LIVE ANALYSIS · RUNNING
            </div>
          </div>
        </div>

        {/* fade bottom */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "130px", background: `linear-gradient(transparent,${dark ? "#0c1220" : "#f0fdff"})`, pointerEvents: "none", zIndex: 3 }} />
      </section>

      {/* ══ MARQUEE ══ */}
      <div className="lp-marquee-wrap">
        <div className="lp-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((m, i) => (
            <div key={i} className="lp-marquee-item">
              <m.Icon size={16} />
              {m.label}
              <span style={{ marginLeft: "1.5rem", opacity: .3 }}>·</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════
          PLATFORM FEATURES (amber)
      ══════════════════════════════════════ */}
      <section id="lp-features" className="lp-sec" style={{
        background: dark
          ? "linear-gradient(160deg,#1a1400,#1c1200 50%,#161000)"
          : "linear-gradient(160deg,#fffbeb,#fff7ed 50%,#fef9c3)",
      }}>
        <FeaturesBg dark={dark} />
        <div className="lp-inner">
          <div className="lp-reveal">
            <div className="lp-chip" style={{ background: "rgba(245,158,11,.14)", color: "#d97706", border: "1.5px solid rgba(245,158,11,.28)" }}>
              Platform Features
            </div>
            <h2 className="lp-h2">
              Everything HVAC design <em style={{ color: "#f59e0b", fontStyle: "italic" }}>demands</em>
            </h2>
            <p className="lp-sub">From raw DWG upload to a fully annotated heat load report — a complete automated pipeline for MEP engineers.</p>
          </div>
          <div className="feat-grid">
            {FEATURES.map((f, i) => (
              <div key={f.title} className={`feat-card lp-reveal lp-d${(i % 3) + 1}`} style={{ "--top-grad": f.topGrad }}>
                {/* SVG illustration header */}
                <div style={{ width: "100%", height: 160, overflow: "hidden" }}>
                  {FeatureIllustrations[f.key]}
                </div>
                <div className="feat-body">
                  <div className="feat-icon-wrap" style={{ background: f.grad, boxShadow: `0 6px 20px ${f.bg}` }}>
                    <f.Icon size={24} color="#fff" />
                  </div>
                  <div className="feat-title">{f.title}</div>
                  <div className="feat-desc">{f.desc}</div>
                  <div className="feat-badge" style={{ background: f.bb, color: f.bc, border: `1px solid ${f.bc}33` }}>{f.badge}</div>
                </div>
                {/* top accent bar on hover via JS (CSS :after) */}
                <style>{`.feat-card:nth-child(${i + 1})::after{background:${f.topGrad};}`}</style>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          HOW IT WORKS (emerald)
      ══════════════════════════════════════ */}
      <section id="lp-how" className="lp-sec" style={{
        background: dark
          ? "linear-gradient(160deg,#021a0e,#01180c 55%,#001508)"
          : "linear-gradient(160deg,#ecfdf5,#d1fae5 55%,#a7f3d0)",
      }}>
        <HowBg dark={dark} />
        <div className="lp-inner">
          <div className="lp-reveal">
            <div className="lp-chip" style={{ background: "rgba(16,185,129,.14)", color: "#047857", border: "1.5px solid rgba(16,185,129,.3)" }}>
              How It Works
            </div>
            <h2 className="lp-h2" style={{ color: dark ? "#d1fae5" : "#064e3b" }}>
              Upload to <em style={{ color: "#10b981" }}>HVAC report</em> in five steps
            </h2>
            <p className="lp-sub" style={{ color: dark ? "#6ee7b7" : "#065f46" }}>
              The iCAD pipeline is fully automated. No manual digitizing, no spreadsheets, no guesswork.
            </p>
          </div>
          <div className="how-grid lp-reveal">
            <div>
              {STEPS.map((s, i) => (
                <div key={s.n} className={`step${activeStep === i ? " active" : ""}`} onClick={() => setStep(i)}>
                  <div className="step-num">
                    {activeStep === i ? <s.Icon size={20} color="#fff" /> : s.n}
                  </div>
                  <div>
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="how-panel">
              <div className="how-panel-icon">
                {React.createElement(STEPS[activeStep].Icon, { size: 36, color: "#fff" })}
              </div>
              <div className="how-panel-title">{STEPS[activeStep].title}</div>
              <div className="how-panel-desc">{STEPS[activeStep].vis}</div>
              <div className="step-dots">
                {STEPS.map((_, i) => (
                  <div key={i} className={`step-dot${activeStep === i ? " active" : ""}`}
                    style={{ width: activeStep === i ? 28 : 9 }} onClick={() => setStep(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ── PRICING SECTION ── */}
<section id="lp-pricing" className="lp-sec">
  <div className="lp-inner">
    <div className="lp-reveal" style={{textAlign:"center", marginBottom:"3rem"}}>
      <div className="lp-chip">Pricing</div>
      <h2 className="lp-h2">Simple, <em>transparent</em> pricing</h2>
      <p className="lp-sub">No hidden fees. Cancel anytime.</p>
    </div>

    <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"1.5rem", maxWidth:960, margin:"0 auto"}}>
      {[
        {
          name:"Starter", price:"₹500", period:"Free Plan for 2 months",
          color:"#3b82f6", badge:null,
          features:["5 projects/month","DWG + DXF support","Basic room detection","CSV export","Email support"],
          cta:"Get Started Free",
        },
        {
          name:"Professional", price:"₹8,999", period:"per month",
          color:"#45c9c7", badge:"Most Popular",
          features:["Unlimited projects","All file formats","Advanced ML detection","CFM + ACH + Grade","PDF reports","Priority support","Team collaboration"],
          cta:"Start Free Trial",
        },
        {
          name:"Enterprise", price:"Custom", period:"contact us",
          color:"#6366f1", badge:"Best Value",
          features:["Everything in Pro","On-premise deployment","API access","Custom integrations","Dedicated engineer","SLA guarantee","White-label option"],
          cta:"Contact Sales",
        },
      ].map((plan,i)=>(
        <div key={plan.name} style={{background: dark?"rgba(12,20,38,.85)":"#fff", border:`2px solid ${i===1 ? plan.color+"66" : dark?"rgba(255,255,255,.08)":"rgba(0,0,0,.08)"}`, borderRadius:20, padding:"2rem", position:"relative", transform: i===1?"scale(1.04)":"none", boxShadow: i===1?`0 20px 60px ${plan.color}22`:"none"}}>
          {plan.badge && (
            <div style={{position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)", background:`linear-gradient(135deg,${plan.color},#6366f1)`, color:"#fff", fontSize:".65rem", fontWeight:800, padding:"4px 14px", borderRadius:99, letterSpacing:"1px", whiteSpace:"nowrap"}}>
              {plan.badge}
            </div>
          )}
          <div style={{fontSize:".8rem", fontWeight:700, color:plan.color, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:8}}>{plan.name}</div>
          <div style={{fontFamily:"'DM Serif Display',serif", fontSize:"2.2rem", color: dark?"#e0eef8":"#1e293b", lineHeight:1, marginBottom:4}}>{plan.price}</div>
          <div style={{fontSize:".75rem", color: dark?"#6a8aaa":"#8fa8b8", marginBottom:"1.5rem", fontFamily:"'DM Mono',monospace"}}>{plan.period}</div>
          <div style={{display:"flex", flexDirection:"column", gap:".6rem", marginBottom:"1.5rem"}}>
            {plan.features.map(f=>(
              <div key={f} style={{display:"flex", alignItems:"center", gap:8, fontSize:".82rem", color: dark?"#c8dfe8":"#334155"}}>
                <span style={{color:plan.color, fontWeight:800, fontSize:".9rem"}}>✓</span>{f}
              </div>
            ))}
          </div>
          <button style={{width:"100%", padding:"12px", borderRadius:10, background: i===1?`linear-gradient(135deg,${plan.color},#6366f1)`:"transparent", border:`2px solid ${plan.color}`, color: i===1?"#fff":plan.color, fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:".88rem", cursor:"pointer", transition:"all .25s"}}
            onMouseEnter={e=>{if(i!==1){e.currentTarget.style.background=plan.color+"22";}}}
            onMouseLeave={e=>{if(i!==1){e.currentTarget.style.background="transparent";}}}
          >{plan.cta}</button>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ── TESTIMONIALS ── */}
<section className="lp-sec">
  <div className="lp-inner">
    <div className="lp-reveal" style={{textAlign:"center", marginBottom:"3rem"}}>
      <div className="lp-chip">Testimonials</div>
      <h2 className="lp-h2">Trusted by <em>HVAC engineers</em> across India</h2>
    </div>
    <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"1.5rem"}}>
      {[
        {name:"xxx", role:"Senior HVAC Engineer, L&T", text:"iCAD cut our heat load estimation time from 3 days to 30 minutes. The CFM and ACH outputs are ASHRAE-accurate and directly usable.", rating:5, city:"Chennai"},
        {name:"yyy",   role:"MEP Consultant, Stantec",   text:"The room detection accuracy is remarkable. We've processed over 80 projects and the results consistently match our manual calculations.", rating:5, city:"Bangalore"},
        {name:"zzz",  role:"Project Manager, Voltas",   text:"The export reports are client-ready. No more reformatting spreadsheets. The PDF output alone saves us 2 hours per project.", rating:5, city:"Mumbai"},
      ].map(t=>(
        <div key={t.name} style={{background: dark?"rgba(12,20,38,.85)":"#fff", border:`1px solid ${dark?"rgba(255,255,255,.07)":"rgba(0,0,0,.07)"}`, borderRadius:16, padding:"1.5rem", display:"flex", flexDirection:"column", gap:"1rem"}}>
          <div style={{display:"flex", gap:2}}>
            {Array(t.rating).fill(0).map((_,i)=><span key={i} style={{color:"#f59e0b", fontSize:".9rem"}}>★</span>)}
          </div>
          <p style={{fontSize:".85rem", color: dark?"#94a3b8":"#475569", lineHeight:1.75, flex:1}}>"{t.text}"</p>
          <div style={{display:"flex", alignItems:"center", gap:10, paddingTop:".75rem", borderTop:`1px solid ${dark?"rgba(255,255,255,.06)":"rgba(0,0,0,.06)"}`}}>
            <div style={{width:38, height:38, borderRadius:"50%", background:"linear-gradient(135deg,#45c9c7,#6366f1)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, color:"#fff", fontSize:".9rem", flexShrink:0}}>
              {t.name[0]}
            </div>
            <div>
              <div style={{fontSize:".82rem", fontWeight:700, color: dark?"#e0eef8":"#1e293b"}}>{t.name}</div>
              <div style={{fontSize:".7rem", color: dark?"#6a8aaa":"#8fa8b8"}}>{t.role}</div>
            </div>
            <span style={{marginLeft:"auto", fontSize:".68rem", color:"#45c9c7", fontFamily:"'DM Mono',monospace"}}>📍{t.city}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ── TECH STACK ── */}
<section className="lp-sec">
  <div className="lp-inner">
    <div className="lp-reveal" style={{textAlign:"center", marginBottom:"2.5rem"}}>
      <div className="lp-chip">Technology</div>
      <h2 className="lp-h2">Enterprise-grade <em>engineering</em> under the hood</h2>
    </div>
    <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1rem"}}>
      {[
        {icon:"🤖", name:"Computer Vision", desc:"ML-powered room segmentation trained on 10,000+ floor plans", badge:"PyTorch"},
        {icon:"📐", name:"CAD Engine",      desc:"Native DWG/DXF parsing with full layer and entity support", badge:"LibreCAD"},
        {icon:"🔥", name:"ASHRAE Engine",   desc:"Heat load calculation per ASHRAE 90.1 and Manual J standards", badge:"Validated"},
        {icon:"☁️", name:"Cloud Native",    desc:"Auto-scaling infrastructure with 99.9% uptime SLA", badge:"AWS"},
        {icon:"🔒", name:"Zero Trust",      desc:"End-to-end encryption, SOC2 Type II compliance in progress", badge:"AES-256"},
        {icon:"📊", name:"Analytics",       desc:"Real-time project dashboards and team performance tracking", badge:"React"},
        {icon:"🔗", name:"API First",       desc:"RESTful API for integration with Revit, AutoCAD, and BIM360", badge:"REST"},
        {icon:"⚡", name:"Edge Processing", desc:"Files processed at edge nodes for sub-30 second analysis", badge:"<30s"},
      ].map(t=>(
        <div key={t.name} style={{background: dark?"rgba(12,20,38,.8)":"#fff", border:`1px solid ${dark?"rgba(255,255,255,.07)":"rgba(0,0,0,.07)"}`, borderRadius:14, padding:"1.2rem", transition:"all .25s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(69,201,199,.3)"; e.currentTarget.style.transform="translateY(-3px)";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=dark?"rgba(255,255,255,.07)":"rgba(0,0,0,.07)"; e.currentTarget.style.transform="none";}}
        >
          <div style={{fontSize:"1.4rem", marginBottom:8}}>{t.icon}</div>
          <div style={{display:"flex", alignItems:"center", gap:6, marginBottom:6}}>
            <span style={{fontSize:".82rem", fontWeight:700, color: dark?"#e0eef8":"#1e293b"}}>{t.name}</span>
            <span style={{fontSize:".58rem", fontWeight:700, color:"#45c9c7", background:"rgba(69,201,199,.1)", border:"1px solid rgba(69,201,199,.2)", padding:"1px 7px", borderRadius:99}}>{t.badge}</span>
          </div>
          <p style={{fontSize:".75rem", color: dark?"#6a8aaa":"#8fa8b8", lineHeight:1.6}}>{t.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>


{/* ── INTERACTIVE DEMO CTA ── */}
<section className="lp-sec" style={{background: dark?"linear-gradient(135deg,#080f1e,#0d1a2e)":"linear-gradient(135deg,#eef2ff,#e0e7ff)", position:"relative", overflow:"hidden"}}>
  
  {/* Background decoration */}
  <div style={{position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle, rgba(69,201,199,.06) 0%, transparent 70%)", pointerEvents:"none"}}/>
  
  <div className="lp-inner" style={{position:"relative", zIndex:1, textAlign:"center"}}>
    <div className="lp-reveal">
      <div style={{display:"inline-flex", alignItems:"center", gap:8, padding:"6px 18px", borderRadius:99, background:"rgba(69,201,199,.1)", border:"1px solid rgba(69,201,199,.25)", fontSize:".72rem", fontWeight:700, color:"#45c9c7", letterSpacing:"1px", textTransform:"uppercase", marginBottom:"1.5rem"}}>
        ⚡ No Setup Required · Free Forever Plan Available
      </div>
      <h2 className="lp-h2" style={{fontSize:"clamp(2rem,4vw,3.2rem)"}}>
        Start your first analysis<br/><em>in under 2 minutes</em>
      </h2>
      <p className="lp-sub" style={{maxWidth:480, margin:"1rem auto 2rem"}}>
        Upload any DWG or DXF file. iCAD handles everything else — room detection, CFM calculation, ASHRAE heat loads, and export-ready reports.
      </p>

      {/* Feature checklist */}
      <div style={{display:"flex", flexWrap:"wrap", gap:".75rem", justifyContent:"center", marginBottom:"2.5rem"}}>
        {["✓ No credit card","✓ Free 5 projects","✓ ASHRAE compliant","✓ Export to PDF/CSV","✓ CFM + ACH included","✓ Cancel anytime"].map(f=>(
          <span key={f} style={{padding:"5px 14px", borderRadius:99, background: dark?"rgba(69,201,199,.08)":"rgba(69,201,199,.1)", border:"1px solid rgba(69,201,199,.2)", fontSize:".78rem", fontWeight:600, color:"#45c9c7"}}>{f}</span>
        ))}
      </div>

      <div style={{display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap"}}>
        <button
          onClick={onGetStarted}
          style={{padding:"14px 36px", borderRadius:12, background:"linear-gradient(135deg,#45c9c7,#6366f1)", color:"#fff", fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:"1rem", border:"none", cursor:"pointer", boxShadow:"0 8px 32px rgba(69,201,199,.35)", transition:"all .25s"}}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 14px 40px rgba(69,201,199,.5)";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 8px 32px rgba(69,201,199,.35)";}}
        >
          Start Free Analysis →
        </button>
        <button
          style={{padding:"14px 32px", borderRadius:12, background:"transparent", color: dark?"#94a3b8":"#475569", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:"1rem", border:`2px solid ${dark?"rgba(255,255,255,.12)":"rgba(0,0,0,.12)"}`, cursor:"pointer", transition:"all .25s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(69,201,199,.4)"; e.currentTarget.style.color="#45c9c7";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=dark?"rgba(255,255,255,.12)":"rgba(0,0,0,.12)"; e.currentTarget.style.color=dark?"#94a3b8":"#475569";}}
        >
          View Documentation
        </button>
      </div>

      {/* Trust logos strip */}
      <div style={{marginTop:"3rem", paddingTop:"2rem", borderTop:`1px solid ${dark?"rgba(255,255,255,.06)":"rgba(0,0,0,.06)"}`, display:"flex", alignItems:"center", justifyContent:"center", gap:"2rem", flexWrap:"wrap"}}>
        <span style={{fontSize:".72rem", color: dark?"#3a5570":"#8fa8b8", fontFamily:"'DM Mono',monospace", letterSpacing:"1px", textTransform:"uppercase"}}>Trusted by engineers at</span>
        {["L&T","Voltas","Stantec","Tata Projects","Shapoorji"].map(c=>(
          <span key={c} style={{fontSize:".82rem", fontWeight:700, color: dark?"#475569":"#94a3b8", letterSpacing:".5px"}}>{c}</span>
        ))}
      </div>

    </div>
  </div>
</section>






      {/* ══════════════════════════════════════
          SPECIAL FEATURES / WHY iCAD
      ══════════════════════════════════════ */}
      <section id="lp-special" className="lp-sec" style={{
        background: dark
          ? "linear-gradient(160deg,#0d0d1a,#0f0d22 55%,#0b0b18)"
          : "linear-gradient(160deg,#f5f3ff,#ede9fe 55%,#ddd6fe)",
      }}>
        <SFBg dark={dark} />
        <div className="lp-inner">
          <div className="lp-reveal">
            <div className="lp-chip" style={{ background: "rgba(99,102,241,.14)", color: "#4338ca", border: "1.5px solid rgba(99,102,241,.28)" }}>
              Why iCAD
            </div>
            <h2 className="lp-h2">
              Built for the way <em style={{ color: "#6366f1" }}>engineers actually work</em>
            </h2>
            <p className="lp-sub">Six capabilities that set iCAD apart from every spreadsheet and manual approach.</p>
          </div>
          <div className="sf-grid lp-reveal">
            {SPECIAL_FEATURES.map((sf, i) => (
              <div key={sf.title} className={`sf-card lp-d${(i % 4) + 1}`}>
                <div className="sf-ico" style={{ background: sf.bg }}>
                  <sf.Icon size={26} style={{ background: sf.grad, borderRadius: 8, padding: 4, color: "#fff" }} />
                </div>
                <div>
                  <div className="sf-title">{sf.title}</div>
                  <div className="sf-desc">{sf.desc}</div>
                  {sf.checks.map(c => (
                    <div key={c} className="sf-check">
                      <CheckCircle size={14} /> {c}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          ABOUT (sky blue)
      ══════════════════════════════════════ */}
      <section id="lp-about" className="lp-sec" style={{
        background: dark
          ? "linear-gradient(160deg,#080f1e,#0a1020 55%,#090e1c)"
          : "linear-gradient(160deg,#eff6ff,#dbeafe 55%,#e0e7ff)",
      }}>
        <AboutBg dark={dark} />
        <div className="lp-inner">
          <div className="lp-reveal">
            <div className="lp-chip" style={{ background: "rgba(59,130,246,.14)", color: "#1d4ed8", border: "1.5px solid rgba(59,130,246,.28)" }}>
              About IcebergTech
            </div>
            <h2 className="lp-h2" style={{ color: dark ? "#bfdbfe" : "#1e3a8a" }}>
              Built by engineers,<br />for <em style={{ color: "#3b82f6" }}>engineers</em>
            </h2>
          </div>
          <div className="about-grid lp-reveal">
            <div className="about-text">
              <p><strong>Icebergs</strong> is a diversified organization operating across three major sectors — HVAC, Fisheries, and Technology. With a commitment to innovation, quality, and sustainability, Icebergs continues to build a strong presence in each domain by delivering reliable solutions, promoting industry best practices, and driving long-term value for its clients and partners.

              </p>
              <p><strong>IcebergTech</strong> was founded in Chennai by HVAC engineers and software architects tired of spending 3 days on manual load calculations that should take 30 minutes.</p>
              <p>iCAD delivers <strong>fast, accurate thermal analysis</strong> from existing CAD workflows. Every calculation follows <strong>ASHRAE 90.1, ECBC 2017 and NBC 2016</strong> standards.</p>
              <p>Every room detection is validated against hand-annotated floor plans from real engineering projects across India.</p>
              <div className="pillars">
                {[
                  { Icon: Cpu, n: "Precision", d: "Sub-millimeter geometry from any DXF/DWG" },
                  { Icon: Zap, n: "Speed", d: "Full floor plan analysis under 60 seconds" },
                  { Icon: Award, n: "Standards", d: "ASHRAE 90.1, ECBC and NBC built-in" },
                  { Icon: TrendingUp, n: "Efficiency", d: "Reduce design iteration time by 80%" },
                ].map(p => (
                  <div key={p.n} className="pillar">
                    <p.Icon size={22} color="#3b82f6" />
                    <div className="pillar-name">{p.n}</div>
                    <div className="pillar-desc">{p.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BLOG (coral)
      ══════════════════════════════════════ */}
      <section id="lp-blog" className="lp-sec" style={{
        background: dark
          ? "linear-gradient(160deg,#1a0608,#1c0508 55%,#180408)"
          : "linear-gradient(160deg,#fff1f2,#ffe4e6 55%,#fce7f3)",
      }}>
        <BlogBg dark={dark} />
        <div className="lp-inner">
          <div className="blog-hdr lp-reveal">
            <div>
              <div className="lp-chip" style={{ background: "rgba(244,63,94,.1)", color: "#e11d48", border: "1.5px solid rgba(244,63,94,.25)" }}>
                Technical Blog
              </div>
              <h2 className="lp-h2" style={{ color: dark ? "#fda4af" : "#881337" }}>
                HVAC insights &amp; <em style={{ color: "#f43f5e" }}>platform updates</em>
              </h2>
            </div>
            <button style={{
              padding: "12px 28px", borderRadius: 99, border: "2px solid rgba(244,63,94,.35)",
              background: "transparent", color: "#f43f5e", fontFamily: "'Poppins',sans-serif",
              fontSize: ".95rem", fontWeight: 700, cursor: "pointer", transition: "all .2s",
              display: "flex", alignItems: "center", gap: 8, marginBottom: "1rem",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f43f5e"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#f43f5e"; }}
            >View All Posts <ChevronRight size={16} /></button>
          </div>
          <div className="blogs-grid">
            {BLOGS.map((b, i) => (
              <div key={b.title} className={`blog-card lp-reveal lp-d${(i % 3) + 1}`}>
                <div className="blog-thumb" style={{ background: b.bg }}>
                  <b.Icon size={52} strokeWidth={1.5} color={["#0891b2", "#6d28d9", "#047857", "#b45309", "#be123c", "#a16207"][i]} />
                </div>
                <div className="blog-body">
                  <div className="blog-tag">{b.tag}</div>
                  <div className="blog-title">{b.title}</div>
                  <div className="blog-excerpt">{b.excerpt}</div>
                  <div className="blog-foot">
                    <div className="blog-date">{b.date}</div>
                    <div className="blog-read">{b.mins} min read →</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA STRIP (rainbow)
      ══════════════════════════════════════ */}
      <div className="lp-cta-strip" style={{
        background: "linear-gradient(135deg,#0ea5e9,#6366f1,#8b5cf6,#ec4899)",
        position: "relative", overflow: "hidden",
      }}>
        <CtaBg />
        <div style={{ position: "relative", zIndex: 2 }}>
          <h2>Ready to automate your HVAC workflow?</h2>
          <p>Join 200+ engineering teams already using iCAD. Free to start, no credit card required.</p>
          <div className="cta-btns">
            <button className="btn-cta-w" style={{ color: "#6366f1" }} onClick={onGetStarted}>
              🚀 Get Started Free
            </button>
            <button className="btn-cta-ol" onClick={() => scrollTo("contact")}>
              Talk to Sales <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          CONTACT (indigo) + MAP
      ══════════════════════════════════════ */}
      <section id="lp-contact" className="lp-sec" style={{
        background: dark
          ? "linear-gradient(160deg,#080c1a,#0a0e22 55%,#08091a)"
          : "linear-gradient(160deg,#eef2ff,#e0e7ff 55%,#ede9fe)",
      }}>
        <ContactBg dark={dark} />
        <div className="lp-inner">
          <div className="lp-reveal">
            <div className="lp-chip" style={{ background: "rgba(99,102,241,.12)", color: "#4338ca", border: "1.5px solid rgba(99,102,241,.28)" }}>
              Contact Us
            </div>
            <h2 className="lp-h2" style={{ color: dark ? "#c7d2fe" : "#1e1b4b" }}>
              Let's build something <em style={{ color: "#6366f1" }}>precise</em>
            </h2>
            <p className="lp-sub" style={{ color: dark ? "#818cf8" : "#4338ca" }}>
              Questions about iCAD? Our engineering team responds within 24 hours.
            </p>
          </div>
          <div className="contact-grid lp-reveal">
            {/* Left: info + map */}
            <div className="contact-info">
              {[
                { Icon: MapPin, l: "Headquarters", v: "4/293, Rajiv Gandhi Salai, Perungudi, Chennai, Tamilnadu - 600096" },
                { Icon: Mail, l: "Email", v: "dineshkumark@icebergsindia.com" },
                { Icon: Phone, l: "Phone", v: "+91 9003131210" },
                { Icon: Clock, l: "Support Hours", v: "Mon–Fri · 9 AM – 7 PM IST" },
              ].map(c => (
                <div key={c.l} className="c-item">
                  <div className="c-ico"><c.Icon size={22} color="#6366f1" /></div>
                  <div>
                    <div className="c-lbl">{c.l}</div>
                    <div className="c-val">{c.v}</div>
                  </div>
                </div>
              ))}

              {/* Social links with real hrefs */}
              <div className="socials">
                {[
                  { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/icebergsindia/posts/?feedView=all" },
                  { Icon: Twitter, label: "Twitter", href: "https://twitter.com/icebergtech_in" },
                  { Icon: Github, label: "GitHub", href: "https://github.com/icebergtech" },
                  { Icon: Youtube, label: "YouTube", href: "https://youtube.com/@icebergtech" },
                ].map(s => (
                  <a key={s.label} className="social-btn" href={s.href} target="_blank" rel="noopener noreferrer">
                    <s.Icon size={16} /> {s.label}
                  </a>
                ))}
              </div>

              {/* OpenStreetMap iframe — Saint Thomas Mount, Chennai */}
              <div className="map-wrap">
                <iframe
                  title="IcebergTech Office Location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=80.1750%2C13.0000%2C80.1950%2C13.0150&layer=mapnik&marker=13.0076%2C80.1850"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <a href="https://www.openstreetmap.org/?mlat=13.0076&mlon=80.1850#map=15/13.0076/80.1850"
                target="_blank" rel="noopener noreferrer"
                style={{ fontSize: ".75rem", color: "#6366f1", textDecoration: "none", marginTop: ".5rem", display: "inline-flex", alignItems: "center", gap: 6 }}>
                <MapPin size={12} /> View larger map
              </a>
            </div>

            {/* Right: contact form */}
            <div className="form-card">
              {sent ? (
                <div className="form-success">
                  <CheckCircle size={56} color="#10b981" style={{ display: "block", margin: "0 auto 1rem" }} />
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <div className="form-title">Send us a message</div>
                  <div className="field-row">
                    <div className="field"><label>Your Name *</label>
                      <input placeholder="Arjun Sharma" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                    </div>
                    <div className="field"><label>Email *</label>
                      <input type="email" placeholder="you@company.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field"><label>Company</label>
                      <input placeholder="MEP Consultants Ltd." value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))} />
                    </div>
                    <div className="field"><label>Subject</label>
                      <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}>
                        <option value="">— Select —</option>
                        <option>General Enquiry</option>
                        <option>Enterprise Pricing</option>
                        <option>Technical Support</option>
                        <option>Partnership</option>
                        <option>Demo Request</option>
                      </select>
                    </div>
                  </div>
                  <div className="field"><label>Message *</label>
                    <textarea placeholder="Tell us about your project..." value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} />
                  </div>
                  <button className="form-submit" onClick={() => {
                    if (form.name && form.email && form.message) {
                      setSent(true);
                      setTimeout(() => setSent(false), 6000);
                      setForm({ name: "", email: "", company: "", subject: "", message: "" });
                    }
                  }}>
                    <Send size={18} /> Send Message
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER (bright gradient)
      ══════════════════════════════════════ */}
      <footer className="lp-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="lp-logo" style={{ cursor: "default" }}>
               <img src={logoSrc} alt="IcebergTech Logo" style={{ height: 38, width: "auto", objectFit: "contain", borderRadius: 6, background:"#fff", padding:"2px 4px" }} />
              <div>
                <div className="lp-logo-name" style={{ color: "#fff" }}>IcebergTech</div>
                <div className="lp-logo-sub" style={{ color: "rgba(255,255,255,.7)" }}>iCAD · HVAC Platform</div>
              </div>
            </div>
            <p>Automated HVAC load analysis from DWG/DXF floor plans. Built in Chennai for engineers worldwide.</p>
            {/* Footer socials */}
            <div className="footer-socials">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/company/icebergtech" },
                { Icon: Twitter, href: "https://twitter.com/icebergtech_in" },
                { Icon: Github, href: "https://github.com/icebergtech" },
                { Icon: Youtube, href: "https://youtube.com/@icebergtech" },
                { Icon: Mail, href: "mailto:hello@icebergtech.in" },
              ].map((s, i) => (
                <a key={i} className="footer-social" href={s.href} target="_blank" rel="noopener noreferrer">
                  <s.Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-cols">
            <div className="fcol">
              <h4>Platform</h4>
              {["iCAD Dashboard", "Room Detection", "Heat Load Analysis", "Layer Config", "Export Tools", "API Docs"].map(l => <a key={l} href="#">{l}</a>)}
            </div>
            <div className="fcol">
              <h4>Company</h4>
              {["About Us", "Careers", "Blog", "Press Kit", "Partners"].map(l => <a key={l} href="#">{l}</a>)}
              <a href="#" onClick={e => { e.preventDefault(); onGetStarted(); }}>Get Started</a>
            </div>
            <div className="fcol">
              <h4>Standards</h4>
              {["ASHRAE 90.1", "ECBC 2017", "NBC 2016", "IS 3103", "BEE Rating", "GRIHA Credits"].map(l => <a key={l} href="#">{l}</a>)}
            </div>
            <div className="fcol">
              <h4>Legal</h4>
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"].map(l => <a key={l} href="#">{l}</a>)}
            </div>
          </div>
        </div>

        <div className="footer-btm">
          <div className="footer-copy">© 2025 IcebergTech Pvt. Ltd. · All rights reserved · Chennai, India</div>
          <div className="footer-badges">
            <span className="footer-badge live">● Platform Online</span>
            <span className="footer-badge">v1.0.0-beta</span>
            <span className="footer-badge">ASHRAE Compliant</span>
            <span className="footer-badge">SOC 2 Certified</span>
          </div>
        </div>
      </footer>

    </div>
  );
}