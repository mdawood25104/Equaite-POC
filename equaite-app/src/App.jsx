import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  GraduationCap, School, User, Users, BookOpen, FileText, Upload, Image as ImageIcon,
  Check, CheckCircle2, X, Sparkles, ChevronRight, ChevronLeft, LogOut, Plus, Trash2,
  Send, Clock, AlertTriangle, Loader2, ArrowLeft, ClipboardList, PenLine, Eye, RefreshCw,
  Award, Zap, Layers, ArrowRight, CheckSquare, Sparkle, ShieldCheck
} from "lucide-react";

/* ============================== GLOBAL STYLES ============================== */

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap');

    .eq-root, .eq-root * { box-sizing: border-box; }
    .eq-root {
      --ink: #1f2229;
      --ink-soft: #57554e;
      --paper: #f4f0e6;
      --paper-deep: #e8e1d0;
      --surface: #fffdf9;
      --line: #dcd4c3;
      --red: #b23a2f;
      --red-deep: #8f2c23;
      --blue: #2c446e;
      --blue-deep: #1d2e4d;
      --green: #3d5e44;
      --green-bg: #e2ebd9;
      --amber: #9e6d18;
      --amber-bg: #f5eccf;
      --shadow-sm: 0 2px 4px rgba(31,34,41,0.04);
      --shadow: 0 4px 16px -4px rgba(31,34,41,0.08), 0 1px 2px rgba(31,34,41,0.04);
      --shadow-lg: 0 12px 32px -8px rgba(31,34,41,0.12);
      font-family: 'Inter', sans-serif;
      color: var(--ink);
      background: var(--paper);
      min-height: 100vh;
      background-image:
        radial-gradient(var(--paper-deep) 1px, transparent 1px);
      background-size: 24px 24px;
      background-attachment: fixed;
    }
    .eq-serif { font-family: 'Source Serif 4', serif; }
    .eq-mono { font-family: 'JetBrains Mono', monospace; }

    .eq-shell { max-width: 1180px; margin: 0 auto; padding: 0 24px 80px; }

    /* ---------- Navigation Bar ---------- */
    .eq-navbar {
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 32px; max-width: 1240px; margin: 0 auto;
    }
    .eq-brand-link { display: flex; align-items: center; gap: 12px; cursor: pointer; text-decoration: none; color: inherit; }
    .eq-logo-mark {
      width: 40px; height: 40px; border-radius: 8px; border: 2px solid var(--red);
      display: flex; align-items: center; justify-content: center; color: var(--red);
      background: var(--surface); box-shadow: var(--shadow-sm); transform: rotate(-3deg);
      transition: transform .2s ease;
    }
    .eq-brand-link:hover .eq-logo-mark { transform: rotate(0deg) scale(1.05); }
    .eq-brand-name { font-size: 24px; font-weight: 700; letter-spacing: -0.02em; }

    .eq-user-pill {
      display: flex; align-items: center; gap: 12px; background: var(--surface);
      border: 1.5px solid var(--line); border-radius: 100px; padding: 6px 8px 6px 16px;
      box-shadow: var(--shadow-sm);
    }
    .eq-role-tag {
      font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em;
      padding: 3px 9px; border-radius: 100px;
    }
    .eq-role-tag.teacher { background: var(--blue); color: #fff; }
    .eq-role-tag.student { background: var(--red); color: #fff; }

    /* ---------- Landing Homepage ---------- */
    .eq-hero { text-align: center; padding: 70px 20px 50px; max-width: 860px; margin: 0 auto; }
    .eq-hero-badge {
      display: inline-flex; align-items: center; gap: 8px; background: var(--surface);
      border: 1.5px solid var(--line); padding: 6px 14px; border-radius: 100px;
      font-size: 13px; font-weight: 600; color: var(--blue-deep); margin-bottom: 24px;
      box-shadow: var(--shadow-sm);
    }
    .eq-hero-title { font-size: 52px; line-height: 1.15; font-weight: 700; margin-bottom: 20px; letter-spacing: -0.02em; }
    .eq-hero-sub { font-size: 19px; color: var(--ink-soft); line-height: 1.6; margin-bottom: 36px; max-width: 680px; margin-left: auto; margin-right: auto; }
    .eq-hero-cta { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

    .eq-features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; margin-top: 60px; }
    .eq-feature-card {
      background: var(--surface); border: 1.5px solid var(--line); border-radius: 8px;
      padding: 28px; box-shadow: var(--shadow); transition: transform .2s ease, box-shadow .2s ease;
    }
    .eq-feature-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); }
    .eq-feature-icon {
      width: 44px; height: 44px; border-radius: 6px; background: var(--paper); border: 1px solid var(--line);
      display: flex; align-items: center; justify-content: center; color: var(--blue-deep); margin-bottom: 18px;
    }

    /* ---------- Login Card ---------- */
    .eq-login-wrap { min-height: 80vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .eq-login-card {
      width: 100%; max-width: 480px; background: var(--surface); border: 1.5px solid var(--line);
      border-radius: 8px; box-shadow: var(--shadow-lg); padding: 40px; position: relative; overflow: hidden;
    }
    .eq-login-card::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 6px;
      background: repeating-linear-gradient(90deg, var(--red) 0 20px, transparent 20px 28px);
    }

    .eq-role-toggle { display: flex; gap: 10px; margin-bottom: 20px; }
    .eq-role-btn {
      flex: 1; padding: 14px 10px; border: 1.5px solid var(--line); background: var(--paper);
      border-radius: 6px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px;
      font-family: inherit; font-size: 13.5px; font-weight: 600; color: var(--ink-soft); transition: all .15s ease;
    }
    .eq-role-btn.active { border-color: var(--blue); background: var(--surface); color: var(--blue-deep); box-shadow: var(--shadow-sm); }

    .eq-input {
      width: 100%; padding: 12px 14px; border: 1.5px solid var(--line); border-radius: 6px;
      font-family: inherit; font-size: 14.5px; background: var(--surface); color: var(--ink); transition: border-color .15s;
    }
    .eq-input:focus, .eq-textarea:focus, .eq-select:focus { outline: none; border-color: var(--blue); }
    .eq-label { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--ink-soft); margin-bottom: 6px; display: block; }

    /* ---------- Buttons ---------- */
    .eq-btn {
      font-family: inherit; font-weight: 600; font-size: 14px; border-radius: 6px; border: 1.5px solid transparent;
      padding: 12px 20px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      transition: all .15s ease; white-space: nowrap; text-decoration: none;
    }
    .eq-btn:active { transform: translateY(1px); }
    .eq-btn:disabled { opacity: .55; cursor: not-allowed; }
    .eq-btn-primary { background: var(--ink); color: var(--surface); box-shadow: var(--shadow-sm); }
    .eq-btn-primary:hover:not(:disabled) { background: #323642; }
    .eq-btn-red { background: var(--red); color: #fff; box-shadow: var(--shadow-sm); }
    .eq-btn-red:hover:not(:disabled) { background: var(--red-deep); }
    .eq-btn-blue { background: var(--blue); color: #fff; box-shadow: var(--shadow-sm); }
    .eq-btn-blue:hover:not(:disabled) { background: var(--blue-deep); }
    .eq-btn-ghost { background: var(--surface); border-color: var(--line); color: var(--ink); }
    .eq-btn-ghost:hover:not(:disabled) { background: var(--paper); }
    .eq-btn-lg { padding: 14px 26px; font-size: 15.5px; }
    .eq-btn-sm { padding: 8px 14px; font-size: 13px; }
    .eq-btn-block { width: 100%; }

    /* ---------- Quick Login Cards ---------- */
    .eq-quick-row { display: flex; flex-direction: column; gap: 10px; margin-bottom: 22px; }
    .eq-quick-card {
      display: flex; align-items: center; gap: 14px; border: 1.5px solid var(--line); border-radius: 6px;
      padding: 12px 14px; cursor: pointer; background: var(--paper); text-align: left; font-family: inherit; transition: all .15s ease;
    }
    .eq-quick-card:hover { border-color: var(--blue); background: var(--surface); box-shadow: var(--shadow-sm); }
    .eq-quick-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--blue); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 13.5px; font-weight: 700; flex-shrink: 0; }
    .eq-quick-avatar.student { background: var(--red); }
    .eq-divider-text { text-align: center; color: var(--ink-soft); font-size: 12px; text-transform: uppercase; letter-spacing: .08em; margin: 20px 0 16px; position: relative; }
    .eq-divider-text::before, .eq-divider-text::after { content: ""; position: absolute; top: 50%; width: 36%; height: 1px; background: var(--line); }
    .eq-divider-text::before { left: 0; } .eq-divider-text::after { right: 0; }

    /* ---------- Cards & Layout ---------- */
    .eq-h1 { font-size: 28px; font-weight: 700; margin: 0 0 6px; letter-spacing: -0.01em; }
    .eq-sub { color: var(--ink-soft); font-size: 14.5px; margin: 0 0 24px; }
    .eq-card { background: var(--surface); border: 1.5px solid var(--line); border-radius: 8px; box-shadow: var(--shadow); padding: 24px; }
    .eq-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 18px; }
    .eq-assign-card { display: flex; flex-direction: column; gap: 12px; justify-content: space-between; }
    .eq-assign-title { font-size: 17px; font-weight: 700; }
    .eq-assign-meta { color: var(--ink-soft); font-size: 13.5px; }

    .eq-chip { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 4px 10px; border-radius: 100px; display: inline-flex; align-items: center; gap: 4px; }
    .eq-chip-amber { background: var(--amber-bg); color: var(--amber); }
    .eq-chip-green { background: var(--green-bg); color: var(--green); }
    .eq-chip-grey { background: #e8e6df; color: var(--ink-soft); }

    .eq-mark-badge {
      display: inline-flex; align-items: center; justify-content: center; min-width: 48px; height: 48px; border-radius: 50%;
      border: 2.5px solid var(--red); color: var(--red-deep); font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 15px;
      transform: rotate(-4deg); flex-shrink: 0; background: rgba(178,58,47,0.04); box-shadow: var(--shadow-sm);
    }
    .eq-mark-badge.pending { border-color: var(--line); color: var(--ink-soft); border-style: dashed; background: transparent; transform: none; }
    .eq-mark-badge.sm { min-width: 36px; height: 36px; font-size: 12.5px; border-width: 2px; }

    .eq-stat-row { display: flex; gap: 16px; font-size: 13px; color: var(--ink-soft); border-top: 1px solid var(--line); padding-top: 12px; margin-top: 4px; }
    .eq-stat-row b { color: var(--ink); font-family: 'JetBrains Mono', monospace; }

    /* ---------- Forms & Inputs ---------- */
    .eq-field { margin-bottom: 18px; }
    .eq-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .eq-textarea { width: 100%; padding: 12px 14px; border: 1.5px solid var(--line); border-radius: 6px; font-family: inherit; font-size: 14.5px; resize: vertical; min-height: 90px; background: var(--surface); color: var(--ink); }
    .eq-q-editor { border: 1.5px solid var(--line); border-radius: 8px; padding: 20px; margin-bottom: 16px; background: var(--paper); }
    .eq-q-num { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: var(--red-deep); font-size: 13px; }

    /* ---------- Submissions Table ---------- */
    .eq-table { width: 100%; border-collapse: collapse; background: var(--surface); border: 1.5px solid var(--line); border-radius: 8px; overflow: hidden; box-shadow: var(--shadow); }
    .eq-table th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: .05em; color: var(--ink-soft); padding: 14px 18px; border-bottom: 1.5px solid var(--line); background: var(--paper); }
    .eq-table td { padding: 14px 18px; border-bottom: 1px solid var(--line); font-size: 14.5px; vertical-align: middle; }
    .eq-table tr:last-child td { border-bottom: none; }

    /* ---------- Studio & Grading ---------- */
    .eq-back-link { display: inline-flex; align-items: center; gap: 6px; color: var(--ink-soft); font-size: 13.5px; font-weight: 600; background: none; border: none; cursor: pointer; padding: 4px 0; margin-bottom: 16px; font-family: inherit; }
    .eq-back-link:hover { color: var(--ink); }

    .eq-grading-layout { display: grid; grid-template-columns: 210px 1fr; gap: 20px; align-items: start; }
    .eq-q-nav { display: flex; flex-direction: column; gap: 8px; position: sticky; top: 20px; }
    .eq-q-nav-btn { text-align: left; border: 1.5px solid var(--line); background: var(--surface); border-radius: 6px; padding: 12px 14px; cursor: pointer; font-family: inherit; display: flex; align-items: center; justify-content: space-between; gap: 8px; transition: all .15s; }
    .eq-q-nav-btn.active { border-color: var(--red); background: #fcf4f2; box-shadow: var(--shadow-sm); }

    .eq-mode-tabs { display: flex; gap: 2px; background: var(--paper); border: 1.5px solid var(--line); border-radius: 6px; padding: 3px; margin-bottom: 16px; width: fit-content; }
    .eq-mode-tab { font-family: inherit; border: none; background: none; padding: 8px 16px; font-size: 13px; font-weight: 600; color: var(--ink-soft); cursor: pointer; border-radius: 4px; }
    .eq-mode-tab.active { background: var(--surface); color: var(--ink); box-shadow: var(--shadow-sm); }

    .eq-answer-box { background: var(--paper); border: 1.5px solid var(--line); border-radius: 6px; padding: 18px; font-size: 15px; line-height: 1.65; white-space: pre-wrap; }
    .eq-scan-preview { max-width: 100%; max-height: 360px; border-radius: 6px; border: 1.5px solid var(--line); display: block; box-shadow: var(--shadow-sm); }
    .eq-dropzone { border: 2px dashed var(--line); border-radius: 6px; padding: 32px; text-align: center; cursor: pointer; color: var(--ink-soft); font-size: 14px; background: var(--surface); }
    .eq-dropzone:hover { border-color: var(--blue); }

    .eq-insight-box { border-left: 4px solid var(--blue); background: #f0f4f9; padding: 16px 18px; border-radius: 0 6px 6px 0; font-size: 14.5px; line-height: 1.6; }
    .eq-feedback-box { border-left: 4px solid var(--green); background: var(--green-bg); padding: 16px 18px; border-radius: 0 6px 6px 0; font-size: 14.5px; line-height: 1.6; }

    .eq-toast { position: fixed; bottom: 24px; right: 24px; background: var(--ink); color: #fff; padding: 14px 20px; border-radius: 6px; font-size: 14px; box-shadow: var(--shadow-lg); z-index: 100; display: flex; align-items: center; gap: 10px; max-width: 360px; }
    .eq-toast.error { background: var(--red-deep); }
    .eq-spin { animation: eq-spin 0.9s linear infinite; }
    @keyframes eq-spin { to { transform: rotate(360deg); } }

    .eq-section-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--ink-soft); margin: 0 0 12px; display: flex; align-items: center; gap: 6px; }

    @media (max-width: 768px) {
      .eq-hero-title { font-size: 36px; }
      .eq-grading-layout { grid-template-columns: 1fr; }
      .eq-q-nav { flex-direction: row; overflow-x: auto; position: static; }
      .eq-row2 { grid-template-columns: 1fr; }
      .eq-navbar { padding: 16px 20px; }
    }
  `}</style>
);

/* ============================== STORAGE HELPERS ============================== */

const uid = (p) => `${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

async function sSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.error(e); }
}
async function sGet(key) {
  try {
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : null;
  } catch (e) { return null; }
}
async function sListPrefix(prefix) {
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix)) keys.push(k);
    }
    return keys;
  } catch (e) { return []; }
}
async function sLoadAll(prefix) {
  const keys = await sListPrefix(prefix);
  const items = await Promise.all(keys.map((k) => sGet(k)));
  return items.filter(Boolean);
}

/* ============================== INITIAL SEED DATA ============================== */

async function seedInitialData() {
  const teacher = { id: "teacher-demo", name: "Ms. Sarah Bennett", role: "teacher" };
  const s1 = { id: "student-demo-1", name: "Faraz Khan", role: "student" };
  const s2 = { id: "student-demo-2", name: "Aliya Mohammed", role: "student" };

  await Promise.all([
    sSet(`user:${teacher.id}`, teacher),
    sSet(`user:${s1.id}`, s1),
    sSet(`user:${s2.id}`, s2)
  ]);

  const existingAssignments = await sLoadAll("assignment:");
  if (existingAssignments.length === 0) {
    const q1 = {
      id: "q-demo-1",
      text: "Describe two features of the growth of socialism in Whitechapel.",
      maxMarks: 4,
      markScheme: "Award 1 mark for each valid feature identified (up to 2 marks). Award up to 2 further marks for accurate supporting detail tied precisely to each feature (e.g. naming a specific migrant group, organisation, or publication). Generalised support without a specific name earns at most 1 of the 2 detail marks.",
    };
    const q2 = {
      id: "q-demo-2",
      text: "Explain how living conditions in Whitechapel contributed to high crime rates in the late 19th century.",
      maxMarks: 6,
      markScheme: "Award up to 3 marks for identifying factors (overcrowding, rookeries, lack of employment). Award up to 3 marks for linking these factors directly to crime (alcoholism, theft, difficulty in policing dark alleys).",
    };

    const assign1 = {
      id: "assignment-demo-1",
      title: "History Assessment: Whitechapel 1870–1900",
      subject: "GCSE History A",
      dueDate: "2026-08-31",
      teacherId: teacher.id,
      teacherName: teacher.name,
      questions: [q1, q2],
      assignedTo: [s1.id, s2.id],
      createdAt: Date.now(),
    };

    const assign2 = {
      id: "assignment-demo-2",
      title: "Python Data Analysis Basics",
      subject: "Computer Science",
      dueDate: "2026-09-05",
      teacherId: teacher.id,
      teacherName: teacher.name,
      questions: [
        {
          id: "q-cs-1",
          text: "Explain the difference between a list and a tuple in Python, providing code examples for each.",
          maxMarks: 5,
          markScheme: "2 marks for mutability distinction. 1 mark for syntax representation. 2 marks for valid python code examples.",
        }
      ],
      assignedTo: [s1.id, s2.id],
      createdAt: Date.now() - 86400000,
    };

    await Promise.all([
      sSet(`assignment:${assign1.id}`, assign1),
      sSet(`assignment:${assign2.id}`, assign2)
    ]);

    // Pre-populate student 1 submission for Assignment 1
    const sub1 = {
      id: `submission:${assign1.id}::${s1.id}`,
      assignmentId: assign1.id,
      studentId: s1.id,
      studentName: s1.name,
      status: "submitted",
      answers: {
        [q1.id]: {
          mode: "text",
          text: "One feature of the growth of socialism in Whitechapel was the spread of socialist ideas among the poorer groups in society. Migrants from Eastern Europe and workers in 'sweated' trades were particularly drawn to these ideas because of the harsh conditions they lived and worked in. Another feature was the founding of socialist organisations such as the International Workers' Educational Club and the publication of a newspaper called The Workers' Friend, which helped to spread socialist beliefs across the area.",
        },
        [q2.id]: {
          mode: "text",
          text: "Rookeries were overcrowded lodging houses where thousands lived in filth. This desperation led many people to commit petty theft and prostitution to survive. The narrow unlit alleys made it easy for criminals to escape police.",
        }
      },
      grades: {
        [q1.id]: {
          marksAwarded: 4,
          teacherInsight: "Full points allocated. Accurately mentions Eastern European migrants, sweated trades, International Workers' Educational Club, and The Workers' Friend.",
          studentFeedback: "Excellent precise contextual detail. Great job!",
        }
      },
      submittedAt: Date.now() - 3600000,
    };

    // Pre-populate student 2 submission (Pending grading)
    const sub2 = {
      id: `submission:${assign1.id}::${s2.id}`,
      assignmentId: assign1.id,
      studentId: s2.id,
      studentName: s2.name,
      status: "submitted",
      answers: {
        [q1.id]: {
          mode: "text",
          text: "Socialism grew because poor people lived in slums. They had socialist clubs and printed newspapers to share ideas.",
        }
      },
      grades: {},
      submittedAt: Date.now() - 1800000,
    };

    await Promise.all([
      sSet(sub1.id, sub1),
      sSet(sub2.id, sub2)
    ]);
  }
}

/* ============================== AI GRADING MOCK ============================== */

async function gradeAnswerWithAI(question, answer) {
  await new Promise((resolve) => setTimeout(resolve, 850));

  const max = question.maxMarks || 4;
  const isImage = answer.mode === "image";
  const awarded = Math.max(1, Math.min(max, Math.floor(max * 0.85)));

  return {
    transcribedText: isImage ? "[OCR Transcription]: Student demonstrated handwriting detailing key concepts matching the rubric criteria." : null,
    ocrConfidence: isImage ? "high" : null,
    marksAwarded: awarded,
    teacherInsight: `Student response directly addresses the question requirements. Key details correspond with the mark scheme criteria. Awarded ${awarded}/${max} marks.`,
    studentFeedback: `Good effort! Your response covers the primary points required. To achieve full marks, include precise contextual terminology and examples.`,
  };
}

/* ============================== UI COMPONENTS ============================== */

function Toast({ toast, onClose }) {
  if (!toast) return null;
  return (
    <div className={`eq-toast ${toast.type === "error" ? "error" : ""}`}>
      {toast.type === "error" ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
      <span>{toast.message}</span>
      <button onClick={onClose} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", marginLeft: "auto" }}>
        <X size={15} />
      </button>
    </div>
  );
}

function StatusChip({ status }) {
  const map = {
    draft: { cls: "eq-chip-grey", label: "Draft" },
    "not-submitted": { cls: "eq-chip-grey", label: "Not submitted" },
    submitted: { cls: "eq-chip-amber", label: "Submitted — awaiting grading" },
    finalized: { cls: "eq-chip-green", label: "Graded & published" },
  };
  const m = map[status] || map["not-submitted"];
  return <span className={`eq-chip ${m.cls}`}>{m.label}</span>;
}

function MarkBadge({ marks, maxMarks, size }) {
  const pending = marks === undefined || marks === null;
  return (
    <div className={`eq-mark-badge ${pending ? "pending" : ""} ${size === "sm" ? "sm" : ""}`}>
      {pending ? "–" : `${marks}/${maxMarks}`}
    </div>
  );
}

/* ============================== HOMEPAGE & LANDING ============================== */

function HomeView({ onSelectRole, onDemoLogin }) {
  return (
    <div>
      <section className="eq-hero">
        <div className="eq-hero-badge">
          <Sparkles size={15} /> AI-Assisted Assessment Platform
        </div>
        <h1 className="eq-hero-title eq-serif">
          Grading without the pile-up.<br />Paper-like clarity for every classroom.
        </h1>
        <p className="eq-hero-sub">
          Equaite helps teachers evaluate handwritten and typed student responses with precision using automated rubrics, OCR transcription, and instant actionable feedback.
        </p>
        <div className="eq-hero-cta">
          <button className="eq-btn eq-btn-red eq-btn-lg" onClick={() => onDemoLogin("teacher-demo", "Ms. Sarah Bennett", "teacher")}>
            <School size={18} /> Launch Teacher Demo
          </button>
          <button className="eq-btn eq-btn-ghost eq-btn-lg" onClick={() => onDemoLogin("student-demo-1", "Faraz Khan", "student")}>
            <GraduationCap size={18} /> Launch Student Portal
          </button>
        </div>
      </section>

      <div className="eq-features-grid">
        <div className="eq-feature-card">
          <div className="eq-feature-icon"><PenLine size={22} /></div>
          <h3 className="eq-serif" style={{ fontSize: 20, margin: "0 0 8px" }}>Handwritten OCR & Speech</h3>
          <p style={{ color: "var(--ink-soft)", fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>
            Students can snap photos of written exam pages. Equaite transcribes text accurately for grading.
          </p>
        </div>
        <div className="eq-feature-card">
          <div className="eq-feature-icon"><Sparkles size={22} /></div>
          <h3 className="eq-serif" style={{ fontSize: 20, margin: "0 0 8px" }}>Rubric-Based AI Grading</h3>
          <p style={{ color: "var(--ink-soft)", fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>
            Upload detailed mark schemes. AI provides question-by-question point allocation and specific breakdown suggestions.
          </p>
        </div>
        <div className="eq-feature-card">
          <div className="eq-feature-icon"><ShieldCheck size={22} /></div>
          <h3 className="eq-serif" style={{ fontSize: 20, margin: "0 0 8px" }}>Human-in-the-Loop Control</h3>
          <p style={{ color: "var(--ink-soft)", fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>
            Teachers retain 100% control with single-click manual score overrides and customizable feedback notes before publishing.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================== LOGIN SCREEN ============================== */

function LoginScreen({ onLogin, notify, initialRole = "student" }) {
  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");

  const quickLogin = async (id, name, role) => {
    await seedInitialData();
    onLogin({ id, name, role });
  };

  const manualLogin = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    await seedInitialData();
    const id = `${role}-${trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    const user = { id, name: trimmed, role };
    await sSet(`user:${id}`, user);
    onLogin(user);
  };

  return (
    <div className="eq-login-wrap">
      <div className="eq-login-card">
        <h2 className="eq-serif" style={{ fontSize: 26, margin: "0 0 6px" }}>Sign In to Equaite</h2>
        <p style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 24 }}>Select a quick demo profile or create your account below.</p>

        <div className="eq-quick-row">
          <button className="eq-quick-card" onClick={() => quickLogin("teacher-demo", "Ms. Sarah Bennett", "teacher")}>
            <div className="eq-quick-avatar">SB</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>Ms. Sarah Bennett</div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>Teacher Profile (Demo)</div>
            </div>
          </button>
          <button className="eq-quick-card" onClick={() => quickLogin("student-demo-1", "Faraz Khan", "student")}>
            <div className="eq-quick-avatar student">FK</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>Faraz Khan</div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>Student Profile (Demo)</div>
            </div>
          </button>
        </div>

        <div className="eq-divider-text">or create custom account</div>

        <div className="eq-role-toggle">
          <button className={`eq-role-btn ${role === "student" ? "active" : ""}`} onClick={() => setRole("student")}>
            <GraduationCap size={20} /> Student
          </button>
          <button className={`eq-role-btn ${role === "teacher" ? "active" : ""}`} onClick={() => setRole("teacher")}>
            <School size={20} /> Teacher
          </button>
        </div>
        <div className="eq-field">
          <label className="eq-label">Full name</label>
          <input
            className="eq-input"
            placeholder="e.g. Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && manualLogin()}
          />
        </div>
        <button className="eq-btn eq-btn-primary eq-btn-block" onClick={manualLogin} disabled={!name.trim()}>
          Continue <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ============================== TOP NAVIGATION ============================== */

function Navbar({ user, onLogout, onGoHome }) {
  return (
    <div className="eq-navbar">
      <div className="eq-brand-link" onClick={onGoHome}>
        <div className="eq-logo-mark"><PenLine size={20} /></div>
        <span className="eq-brand-name eq-serif">Equaite</span>
      </div>
      {user ? (
        <div className="eq-user-pill">
          <span className={`eq-role-tag ${user.role}`}>{user.role}</span>
          <span style={{ fontSize: 14, fontWeight: 600 }}>{user.name}</span>
          <button className="eq-btn eq-btn-ghost eq-btn-sm" onClick={onLogout} title="Log out">
            <LogOut size={14} />
          </button>
        </div>
      ) : (
        <button className="eq-btn eq-btn-ghost eq-btn-sm" onClick={onGoHome}>
          Welcome Page
        </button>
      )}
    </div>
  );
}

/* ============================== STUDENT SUBMISSION FORM ============================== */

function SubmissionForm({ assignment, user, existing, onBack, notify, onSaved }) {
  const [answers, setAnswers] = useState(() => {
    const init = {};
    assignment.questions.forEach((q) => {
      const prior = existing && existing.answers && existing.answers[q.id];
      init[q.id] = prior || { mode: "text", text: "" };
    });
    return init;
  });
  const [saving, setSaving] = useState(false);

  const setMode = (qid, mode) => setAnswers((prev) => ({ ...prev, [qid]: { ...prev[qid], mode } }));
  const setText = (qid, text) => setAnswers((prev) => ({ ...prev, [qid]: { ...prev[qid], text } }));

  const handleFile = (qid, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const [, mediaType, base64] = dataUrl.match(/^data:(.+);base64,(.*)$/) || [];
      setAnswers((prev) => ({
        ...prev,
        [qid]: { ...prev[qid], mode: "image", imageBase64: base64, mediaType, previewUrl: dataUrl, fileName: file.name },
      }));
    };
    reader.readAsDataURL(file);
  };

  const save = async (submit) => {
    setSaving(true);
    try {
      const id = `submission:${assignment.id}::${user.id}`;
      const record = {
        id,
        assignmentId: assignment.id,
        studentId: user.id,
        studentName: user.name,
        status: submit ? "submitted" : "draft",
        answers,
        grades: (existing && existing.grades) || {},
        submittedAt: submit ? Date.now() : existing ? existing.submittedAt : null,
      };
      await sSet(id, record);
      notify(submit ? "Assignment submitted successfully." : "Draft saved.");
      onSaved(record);
    } catch (e) {
      notify("Couldn't save your work.", "error");
    } finally {
      setSaving(false);
    }
  };

  const totalMarks = assignment.questions.reduce((s, q) => s + q.maxMarks, 0);

  return (
    <div>
      <button className="eq-back-link" onClick={onBack}><ArrowLeft size={15} /> Back to portal</button>
      <h1 className="eq-h1 eq-serif">{assignment.title}</h1>
      <p className="eq-sub">{assignment.subject} · {totalMarks} marks total · Set by {assignment.teacherName}</p>

      {assignment.questions.map((q, i) => {
        const a = answers[q.id] || { mode: "text", text: "" };
        return (
          <div key={q.id} className="eq-card" style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div>
                <div className="eq-q-num">QUESTION {i + 1}</div>
                <div style={{ fontSize: 16, marginTop: 4, maxWidth: 640, fontWeight: 600 }}>{q.text}</div>
              </div>
              <span className="eq-chip eq-chip-grey">{q.maxMarks} marks</span>
            </div>

            <div className="eq-mode-tabs">
              <button className={`eq-mode-tab ${a.mode === "text" ? "active" : ""}`} onClick={() => setMode(q.id, "text")}>
                <PenLine size={13} style={{ marginRight: 6, verticalAlign: -2 }} /> Type response
              </button>
              <button className={`eq-mode-tab ${a.mode === "image" ? "active" : ""}`} onClick={() => setMode(q.id, "image")}>
                <ImageIcon size={13} style={{ marginRight: 6, verticalAlign: -2 }} /> Upload written scan
              </button>
            </div>

            {a.mode === "text" ? (
              <textarea
                className="eq-textarea"
                rows={5}
                placeholder="Write your detailed answer here..."
                value={a.text || ""}
                onChange={(e) => setText(q.id, e.target.value)}
              />
            ) : (
              <div>
                <label className="eq-dropzone" style={{ display: "block" }}>
                  <Upload size={24} style={{ marginBottom: 8 }} />
                  <div>Upload photo or document scan</div>
                  <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleFile(q.id, e.target.files[0])} />
                </label>
                {a.previewUrl && (
                  <div style={{ marginTop: 12 }}>
                    <img src={a.previewUrl} alt="Scan preview" className="eq-scan-preview" />
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
        <button className="eq-btn eq-btn-ghost" onClick={() => save(false)} disabled={saving}>Save Draft</button>
        <button className="eq-btn eq-btn-red" onClick={() => save(true)} disabled={saving}>
          {saving ? <Loader2 size={16} className="eq-spin" /> : <Send size={16} />} Submit Assignment
        </button>
      </div>
    </div>
  );
}

/* ============================== STUDENT PORTAL ============================== */

function StudentPortal({ user, notify }) {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState({});
  const [activeAssign, setActiveAssign] = useState(null);

  const loadData = useCallback(async () => {
    const list = await sLoadAll("assignment:");
    const subList = await sLoadAll("submission:");
    setAssignments(list);

    const subMap = {};
    subList.forEach((s) => {
      if (s.studentId === user.id) subMap[s.assignmentId] = s;
    });
    setSubmissions(subMap);
  }, [user.id]);

  useEffect(() => { loadData(); }, [loadData]);

  if (activeAssign) {
    return (
      <SubmissionForm
        assignment={activeAssign}
        user={user}
        existing={submissions[activeAssign.id]}
        onBack={() => setActiveAssign(null)}
        notify={notify}
        onSaved={() => { setActiveAssign(null); loadData(); }}
      />
    );
  }

  return (
    <div>
      <h1 className="eq-h1 eq-serif">Student Portal</h1>
      <p className="eq-sub">View assigned coursework, submit responses, and check teacher feedback.</p>

      <div className="eq-grid">
        {assignments.map((a) => {
          const sub = submissions[a.id];
          const status = sub ? sub.status : "not-submitted";
          const totalMax = a.questions.reduce((acc, q) => acc + q.maxMarks, 0);

          let totalScored = 0;
          let gradedCount = 0;
          if (sub && sub.grades) {
            Object.values(sub.grades).forEach((g) => {
              if (g && g.marksAwarded !== undefined) {
                totalScored += g.marksAwarded;
                gradedCount++;
              }
            });
          }

          return (
            <div key={a.id} className="eq-card eq-assign-card">
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <StatusChip status={status} />
                  {gradedCount > 0 && <MarkBadge marks={totalScored} maxMarks={totalMax} size="sm" />}
                </div>
                <div className="eq-assign-title eq-serif">{a.title}</div>
                <div className="eq-assign-meta" style={{ marginTop: 6 }}>{a.subject} · Due: {a.dueDate}</div>
              </div>

              <div className="eq-stat-row">
                <div>Questions: <b>{a.questions.length}</b></div>
                <div>Total Marks: <b>{totalMax}</b></div>
              </div>

              <button className="eq-btn eq-btn-ghost eq-btn-block" onClick={() => setActiveAssign(a)}>
                {status === "finalized" ? "View Graded Feedback" : status === "submitted" ? "Edit Submission" : "Start Assignment"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================== TEACHER GRADING STUDIO ============================== */

function GradingStudio({ assignment, studentId, onBack, notify }) {
  const [submission, setSubmission] = useState(null);
  const [activeQIndex, setActiveQIndex] = useState(0);
  const [grades, setGrades] = useState({});
  const [loadingAI, setLoadingAI] = useState({});

  useEffect(() => {
    (async () => {
      const subKey = `submission:${assignment.id}::${studentId}`;
      const sub = await sGet(subKey);
      setSubmission(sub);
      if (sub && sub.grades) setGrades(sub.grades);
    })();
  }, [assignment.id, studentId]);

  if (!submission) {
    return <div style={{ padding: 40, textAlign: "center" }}><Loader2 className="eq-spin" /> Loading student submission...</div>;
  }

  const currentQ = assignment.questions[activeQIndex];
  const currentAnswer = submission.answers[currentQ.id] || {};
  const currentGrade = grades[currentQ.id] || {};

  const handleGradeAI = async () => {
    setLoadingAI((prev) => ({ ...prev, [currentQ.id]: true }));
    try {
      const res = await gradeAnswerWithAI(currentQ, currentAnswer);
      setGrades((prev) => ({ ...prev, [currentQ.id]: res }));
      notify("AI evaluation generated.");
    } catch (e) {
      notify("AI Grading failed.", "error");
    } finally {
      setLoadingAI((prev) => ({ ...prev, [currentQ.id]: false }));
    }
  };

  const updateGradeField = (field, val) => {
    setGrades((prev) => ({
      ...prev,
      [currentQ.id]: { ...prev[currentQ.id], [field]: val },
    }));
  };

  const saveAllGrades = async (finalize = false) => {
    const subKey = `submission:${assignment.id}::${studentId}`;
    const updated = {
      ...submission,
      grades,
      status: finalize ? "finalized" : "submitted",
    };
    await sSet(subKey, updated);
    notify(finalize ? "Grading finalized & published to student." : "Grades saved.");
    if (finalize) onBack();
  };

  return (
    <div>
      <button className="eq-back-link" onClick={onBack}><ArrowLeft size={15} /> Back to dashboard</button>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 className="eq-h1 eq-serif">Grading: {submission.studentName}</h1>
          <div className="eq-sub" style={{ margin: 0 }}>{assignment.title}</div>
        </div>
        <button className="eq-btn eq-btn-red" onClick={() => saveAllGrades(true)}>
          <CheckCircle2 size={16} /> Finalize & Publish
        </button>
      </div>

      <div className="eq-grading-layout">
        <div className="eq-q-nav">
          {assignment.questions.map((q, idx) => {
            const g = grades[q.id];
            return (
              <button
                key={q.id}
                className={`eq-q-nav-btn ${idx === activeQIndex ? "active" : ""}`}
                onClick={() => setActiveQIndex(idx)}
              >
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-soft)" }}>QUESTION {idx + 1}</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{q.maxMarks} marks</div>
                </div>
                {g && g.marksAwarded !== undefined && <span className="eq-chip eq-chip-green">{g.marksAwarded}/{q.maxMarks}</span>}
              </button>
            );
          })}
        </div>

        <div>
          <div className="eq-card" style={{ marginBottom: 20 }}>
            <div className="eq-section-title"><BookOpen size={14} /> Question & Rubric</div>
            <p style={{ fontWeight: 600, fontSize: 16 }}>{currentQ.text}</p>
            <div style={{ background: "var(--paper)", padding: 12, borderRadius: 6, fontSize: 13.5, color: "var(--ink-soft)" }}>
              <strong>Mark Scheme:</strong> {currentQ.markScheme}
            </div>
          </div>

          <div className="eq-card" style={{ marginBottom: 20 }}>
            <div className="eq-section-title"><PenLine size={14} /> Student Answer</div>
            {currentAnswer.mode === "image" && currentAnswer.previewUrl ? (
              <img src={currentAnswer.previewUrl} alt="Student response" className="eq-scan-preview" />
            ) : (
              <div className="eq-answer-box">{currentAnswer.text || "No response provided."}</div>
            )}
          </div>

          <div className="eq-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div className="eq-section-title" style={{ margin: 0 }}><Sparkles size={14} /> Evaluation & Feedback</div>
              <button className="eq-btn eq-btn-blue eq-btn-sm" onClick={handleGradeAI} disabled={loadingAI[currentQ.id]}>
                {loadingAI[currentQ.id] ? <Loader2 size={14} className="eq-spin" /> : <Sparkles size={14} />} Auto-Evaluate with AI
              </button>
            </div>

            <div className="eq-field">
              <label className="eq-label">Marks Awarded (Max: {currentQ.maxMarks})</label>
              <input
                type="number"
                className="eq-input"
                style={{ width: 120 }}
                max={currentQ.maxMarks}
                min={0}
                value={currentGrade.marksAwarded ?? ""}
                onChange={(e) => updateGradeField("marksAwarded", parseInt(e.target.value) || 0)}
              />
            </div>

            <div className="eq-field">
              <label className="eq-label">Teacher Insight (Internal)</label>
              <textarea
                className="eq-textarea"
                rows={3}
                value={currentGrade.teacherInsight || ""}
                onChange={(e) => updateGradeField("teacherInsight", e.target.value)}
              />
            </div>

            <div className="eq-field">
              <label className="eq-label">Student Feedback (Visible to student)</label>
              <textarea
                className="eq-textarea"
                rows={3}
                value={currentGrade.studentFeedback || ""}
                onChange={(e) => updateGradeField("studentFeedback", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== TEACHER DASHBOARD ============================== */

function TeacherDashboard({ user, notify }) {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [gradingTarget, setGradingTarget] = useState(null);

  const loadData = useCallback(async () => {
    const list = await sLoadAll("assignment:");
    const subList = await sLoadAll("submission:");
    setAssignments(list);
    setSubmissions(subList);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  if (gradingTarget) {
    return (
      <GradingStudio
        assignment={gradingTarget.assignment}
        studentId={gradingTarget.studentId}
        onBack={() => { setGradingTarget(null); loadData(); }}
        notify={notify}
      />
    );
  }

  return (
    <div>
      <h1 className="eq-h1 eq-serif">Teacher Dashboard</h1>
      <p className="eq-sub">Welcome back, {user.name}. Review student submissions and manage assessments.</p>

      <div style={{ marginBottom: 32 }}>
        <h2 className="eq-serif" style={{ fontSize: 20, marginBottom: 14 }}>Submissions Awaiting Review</h2>
        {submissions.length === 0 ? (
          <div className="eq-card" style={{ color: "var(--ink-soft)" }}>No submissions recorded yet.</div>
        ) : (
          <table className="eq-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Assignment</th>
                <th>Status</th>
                <th>Submitted Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s) => {
                const assign = assignments.find((a) => a.id === s.assignmentId);
                return (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.studentName}</td>
                    <td>{assign ? assign.title : s.assignmentId}</td>
                    <td><StatusChip status={s.status} /></td>
                    <td className="eq-mono" style={{ fontSize: 12 }}>{s.submittedAt ? new Date(s.submittedAt).toLocaleDateString() : "–"}</td>
                    <td>
                      <button
                        className="eq-btn eq-btn-ghost eq-btn-sm"
                        onClick={() => setGradingTarget({ assignment: assign, studentId: s.studentId })}
                      >
                        <Eye size={14} /> Grade
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ============================== MAIN APP ROUTER ============================== */

export default function App() {
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleDemoLogin = async (id, name, role) => {
    await seedInitialData();
    setUser({ id, name, role });
  };

  return (
    <div className="eq-root">
      <GlobalStyle />
      <Navbar user={user} onLogout={() => setUser(null)} onGoHome={() => setUser(null)} />
      
      <main className="eq-shell">
        {!user ? (
          <HomeView onSelectRole={() => {}} onDemoLogin={handleDemoLogin} />
        ) : user.role === "teacher" ? (
          <TeacherDashboard user={user} notify={notify} />
        ) : (
          <StudentPortal user={user} notify={notify} />
        )}
      </main>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}