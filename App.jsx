import { useState } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES injected as a <style> tag
   (Pure CSS – no Tailwind, no CSS-in-JS lib)
───────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #f4f1eb;
      --surface:   #ffffff;
      --ink:       #1a1a2e;
      --ink-light: #5c5c7a;
      --accent:    #e63946;
      --accent2:   #457b9d;
      --pass:      #2d6a4f;
      --pass-bg:   #d8f3dc;
      --fail:      #c1121f;
      --fail-bg:   #ffe0de;
      --border:    #ddd8ce;
      --radius:    8px;
      --shadow:    0 4px 24px rgba(26,26,46,.08);
    }

    body {
      background: var(--bg);
      font-family: 'DM Sans', sans-serif;
      color: var(--ink);
      min-height: 100vh;
    }

    /* ── HEADER ── */
    .header {
      background: var(--ink);
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 72px;
      border-bottom: 3px solid var(--accent);
    }
    .header-left { display: flex; align-items: center; gap: 14px; }
    .header-badge {
      background: var(--accent);
      color: #fff;
      font-family: 'DM Mono', monospace;
      font-size: .68rem;
      font-weight: 500;
      letter-spacing: .08em;
      padding: 4px 10px;
      border-radius: 4px;
    }
    .header h1 {
      font-family: 'Syne', sans-serif;
      font-size: 1.35rem;
      font-weight: 800;
      color: #fff;
      letter-spacing: -.01em;
    }
    .header-meta {
      font-family: 'DM Mono', monospace;
      font-size: .72rem;
      color: #9191af;
      letter-spacing: .04em;
    }

    /* ── LAYOUT ── */
    .app-body {
      max-width: 980px;
      margin: 2.5rem auto;
      padding: 0 1.5rem;
      display: grid;
      grid-template-columns: 1fr 320px;
      gap: 1.5rem;
      align-items: start;
    }

    /* ── CARD ── */
    .card {
      background: var(--surface);
      border-radius: 12px;
      box-shadow: var(--shadow);
      border: 1px solid var(--border);
      overflow: hidden;
    }
    .card-header {
      padding: 1.1rem 1.5rem;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .card-title {
      font-family: 'Syne', sans-serif;
      font-size: 1rem;
      font-weight: 700;
      color: var(--ink);
    }
    .count-pill {
      background: var(--ink);
      color: #fff;
      font-family: 'DM Mono', monospace;
      font-size: .72rem;
      border-radius: 20px;
      padding: 2px 10px;
    }

    /* ── TABLE ── */
    .table-wrap { overflow-x: auto; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: .9rem;
    }
    thead tr { background: #f7f6f2; }
    th {
      text-align: left;
      padding: .75rem 1rem;
      font-family: 'DM Mono', monospace;
      font-size: .72rem;
      font-weight: 500;
      color: var(--ink-light);
      letter-spacing: .06em;
      text-transform: uppercase;
      border-bottom: 2px solid var(--border);
    }
    td {
      padding: .8rem 1rem;
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
    }
    tbody tr:last-child td { border-bottom: none; }
    tbody tr:hover { background: #faf9f7; }

    /* student name */
    .student-name {
      font-weight: 600;
      color: var(--ink);
    }
    .student-id {
      font-family: 'DM Mono', monospace;
      font-size: .7rem;
      color: var(--ink-light);
    }

    /* score input */
    .score-cell { display: flex; align-items: center; gap: 8px; }
    .score-input {
      width: 70px;
      padding: 5px 8px;
      border: 1.5px solid var(--border);
      border-radius: var(--radius);
      font-family: 'DM Mono', monospace;
      font-size: .88rem;
      font-weight: 500;
      color: var(--ink);
      outline: none;
      transition: border-color .2s;
      text-align: center;
    }
    .score-input:focus { border-color: var(--accent2); }
    .btn-update {
      padding: 5px 12px;
      background: var(--accent2);
      color: #fff;
      border: none;
      border-radius: var(--radius);
      font-size: .78rem;
      font-weight: 600;
      cursor: pointer;
      transition: background .18s, transform .12s;
    }
    .btn-update:hover { background: #346887; transform: translateY(-1px); }
    .btn-update:active { transform: translateY(0); }

    /* status badge */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 11px;
      border-radius: 20px;
      font-size: .75rem;
      font-weight: 600;
      letter-spacing: .03em;
    }
    .badge-pass { background: var(--pass-bg); color: var(--pass); }
    .badge-fail { background: var(--fail-bg); color: var(--fail); }

    /* score bar */
    .score-bar-wrap {
      width: 90px;
      height: 5px;
      background: #eee;
      border-radius: 10px;
      overflow: hidden;
    }
    .score-bar { height: 100%; border-radius: 10px; transition: width .3s; }
    .score-bar.pass { background: var(--pass); }
    .score-bar.fail { background: var(--fail); }

    /* ── STATS ROW ── */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .stat-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem 1.2rem;
      box-shadow: var(--shadow);
    }
    .stat-label {
      font-family: 'DM Mono', monospace;
      font-size: .68rem;
      color: var(--ink-light);
      letter-spacing: .06em;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .stat-value {
      font-family: 'Syne', sans-serif;
      font-size: 1.8rem;
      font-weight: 800;
      line-height: 1;
    }
    .stat-value.pass { color: var(--pass); }
    .stat-value.fail { color: var(--fail); }
    .stat-value.neutral { color: var(--ink); }

    /* ── ADD FORM ── */
    .form-body { padding: 1.2rem 1.5rem; }
    .form-group { margin-bottom: 1rem; }
    .form-label {
      display: block;
      font-size: .78rem;
      font-weight: 600;
      color: var(--ink-light);
      margin-bottom: 5px;
      letter-spacing: .02em;
    }
    .form-input {
      width: 100%;
      padding: 9px 12px;
      border: 1.5px solid var(--border);
      border-radius: var(--radius);
      font-family: 'DM Sans', sans-serif;
      font-size: .9rem;
      color: var(--ink);
      outline: none;
      transition: border-color .2s, box-shadow .2s;
      background: #fafaf8;
    }
    .form-input:focus {
      border-color: var(--accent2);
      box-shadow: 0 0 0 3px rgba(69,123,157,.12);
      background: #fff;
    }
    .btn-add {
      width: 100%;
      padding: 11px;
      background: var(--accent);
      color: #fff;
      border: none;
      border-radius: var(--radius);
      font-family: 'Syne', sans-serif;
      font-size: .95rem;
      font-weight: 700;
      cursor: pointer;
      letter-spacing: .02em;
      transition: background .18s, transform .12s;
      margin-top: .25rem;
    }
    .btn-add:hover { background: #c1121f; transform: translateY(-1px); }
    .btn-add:active { transform: translateY(0); }
    .form-note {
      font-family: 'DM Mono', monospace;
      font-size: .68rem;
      color: var(--ink-light);
      text-align: center;
      margin-top: .75rem;
    }

    /* toast */
    .toast {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      background: var(--ink);
      color: #fff;
      font-size: .85rem;
      font-weight: 500;
      padding: .7rem 1.2rem;
      border-radius: var(--radius);
      box-shadow: 0 8px 24px rgba(0,0,0,.18);
      animation: slideIn .25s ease, fadeOut .3s ease 2s forwards;
      z-index: 999;
      border-left: 3px solid var(--accent);
    }
    @keyframes slideIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeOut { to { opacity:0; transform:translateY(6px); } }

    /* empty state */
    .empty {
      padding: 2.5rem;
      text-align: center;
      color: var(--ink-light);
      font-size: .9rem;
    }

    @media (max-width: 720px) {
      .app-body { grid-template-columns: 1fr; }
      .stats-row { grid-template-columns: repeat(3,1fr); }
      .header h1 { font-size: 1.05rem; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   HEADER COMPONENT
───────────────────────────────────────────── */
function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <h1>Student Scoreboard</h1>
      </div>
    </header>
  );
}

/* ─────────────────────────────────────────────
   STUDENT ROW COMPONENT
───────────────────────────────────────────── */
function StudentRow({ student, onUpdateScore }) {
  const [inputVal, setInputVal] = useState(student.score);
  const isPassing = student.score >= 40;
  const pct = Math.min(100, Math.max(0, student.score));

  const handleUpdate = () => {
    const parsed = Number(inputVal);
    if (isNaN(parsed) || parsed < 0 || parsed > 100) return;
    onUpdateScore(student.id, parsed);
  };

  const handleKey = (e) => { if (e.key === "Enter") handleUpdate(); };

  return (
    <tr>
      <td>
        <div className="student-name">{student.name}</div>
        <div className="student-id">#{String(student.id).padStart(3, "0")}</div>
      </td>
      <td>
        <div className="score-cell">
          <input
            type="number"
            className="score-input"
            value={inputVal}
            min="0"
            max="100"
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKey}
          />
          <button className="btn-update" onClick={handleUpdate}>Save</button>
        </div>
        <div className="score-bar-wrap" style={{ marginTop: 6 }}>
          <div
            className={`score-bar ${isPassing ? "pass" : "fail"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </td>
      <td>
        <span className={`badge ${isPassing ? "badge-pass" : "badge-fail"}`}>
          {isPassing ? "✓ Pass" : "✗ Fail"}
        </span>
      </td>
    </tr>
  );
}

/* ─────────────────────────────────────────────
   STUDENT TABLE COMPONENT
───────────────────────────────────────────── */
function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Students</span>
        <span className="count-pill">{students.length} enrolled</span>
      </div>
      <div className="table-wrap">
        {students.length === 0 ? (
          <div className="empty">No students yet. Add one using the form →</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Score / 100</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <StudentRow key={s.id} student={s} onUpdateScore={onUpdateScore} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ADD STUDENT FORM COMPONENT
───────────────────────────────────────────── */
function AddStudentForm({ onAddStudent }) {
  const [name, setName]   = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = () => {
    const trimmed = name.trim();
    const parsed  = Number(score);
    if (!trimmed || score === "" || isNaN(parsed) || parsed < 0 || parsed > 100) return;
    onAddStudent(trimmed, parsed);
    setName("");
    setScore("");
  };

  const handleKey = (e) => { if (e.key === "Enter") handleSubmit(); };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Add Student</span>
      </div>
      <div className="form-body">
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Aanya Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Score (0–100)</label>
          <input
            type="number"
            className="form-input"
            placeholder="e.g. 75"
            value={score}
            min="0"
            max="100"
            onChange={(e) => setScore(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <button className="btn-add" onClick={handleSubmit}>+ Add Student</button>
        <p className="form-note">Pass threshold: score ≥ 40</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   STATS COMPONENT  (bonus UI element)
───────────────────────────────────────────── */
function StatsRow({ students }) {
  const total   = students.length;
  const passing = students.filter((s) => s.score >= 40).length;
  const avg     = total ? Math.round(students.reduce((a, s) => a + s.score, 0) / total) : 0;

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="stat-label">Average</div>
        <div className={`stat-value ${avg >= 40 ? "pass" : "fail"}`}>{total ? avg : "—"}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Passing</div>
        <div className="stat-value pass">{passing}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Failing</div>
        <div className="stat-value fail">{total - passing}</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   APP  (root component — holds all state)
───────────────────────────────────────────── */
const INITIAL_STUDENTS = [
  { id: 1, name: "Aanya Sharma",   score: 82 },
  { id: 2, name: "Rohan Mehta",    score: 35 },
  { id: 3, name: "Priya Kapoor",   score: 67 },
  { id: 4, name: "Arjun Verma",    score: 91 },
  { id: 5, name: "Sneha Iyer",     score: 28 },
];

export default function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [nextId,   setNextId]   = useState(6);
  const [toast,    setToast]    = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  /* update score of existing student */
  const handleUpdateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
    const name = students.find((s) => s.id === id)?.name;
    showToast(`✓ Score updated for ${name}`);
  };

  /* add a new student */
  const handleAddStudent = (name, score) => {
    setStudents((prev) => [...prev, { id: nextId, name, score }]);
    setNextId((n) => n + 1);
    showToast(`✓ ${name} added to the scoreboard`);
  };

  return (
    <>
      <GlobalStyles />
      <Header />
      <div className="app-body">
        <div>
          <StatsRow students={students} />
          <StudentTable students={students} onUpdateScore={handleUpdateScore} />
        </div>
        <AddStudentForm onAddStudent={handleAddStudent} />
      </div>
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}