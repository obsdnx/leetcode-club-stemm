"use client";

// Shared building blocks for every week's lesson page (Week 4 onwards).
// A lesson page only needs to define its data (steps, problems, cheatsheet)
// and render <LessonShell />.

import { useState, type ReactNode } from "react";
import Link from "next/link";
import PythonEditor from "../PythonEditor";

// ─── Types ────────────────────────────────────────────────────────────────────

export type StepTag = "understand" | "syntax" | "trace" | "build" | "code" | "practice";

export type Step = {
  id: number;
  title: string;
  tag: StepTag;
  /** Which of the 7 method steps this slide covers. Omit on syntax slides. */
  method?: number[];
  /** Exactly two "Think & discuss" questions, written to the students. */
  questions: string[];
  activity?: string;
  content: ReactNode;
};

export type Problem = {
  /** Category 1: LeetCode number, e.g. "231". Category 2: omit. */
  num?: string;
  /** Category 2: theme label, e.g. "💻 CS". */
  theme?: string;
  title: string;
  url?: string;
  task: ReactNode;
  example: string;
  hints: { q: string; hint: string }[];
  starter: string;
};

export type CheatItem = { label: string; syntax: string; example: string };

// ─── Tag colours ─────────────────────────────────────────────────────────────

export const TAG_COLORS: Record<StepTag, string> = {
  understand: "bg-[#dbeafe] text-[#1d4ed8]",
  syntax:     "bg-[#f0fdf4] text-[#166534]",
  trace:      "bg-[#fce7f3] text-[#9d174d]",
  build:      "bg-[#e0e7ff] text-[#3730a3]",
  code:       "bg-[#a3e635] text-[#0a0a0a]",
  practice:   "bg-[#fef3c7] text-[#92400e]",
};

// ─── 7-step problem-solving method (adapted from Cracking the Coding Interview) ─

export const METHOD = [
  { n: 1, name: "Listen",       tip: "Every detail in the problem is there for a reason." },
  { n: 2, name: "Example",      tip: "Make your own example. Big enough, and not a special case." },
  { n: 3, name: "Brute force",  tip: "Say the simplest solution first, even if it's slow." },
  { n: 4, name: "Optimise",     tip: "Look for repeated or unnecessary work." },
  { n: 5, name: "Walk through", tip: "Know every step before you write code." },
  { n: 6, name: "Code",         tip: "Write it neatly. Good variable names." },
  { n: 7, name: "Test",         tip: "Normal cases first, then odd ones." },
];

export const METHOD_CHEAT: CheatItem = {
  label: "The 7-step method",
  syntax: "1 Listen    2 Example\n3 Brute force  4 Optimise\n5 Walk through  6 Code\n7 Test",
  example: "# from Cracking the Coding Interview",
};

export function MethodStrip({ active }: { active?: number[] }) {
  if (!active) {
    return (
      <div className="border-2 border-dashed border-[#c5bfb5] bg-[#fafaf8] px-4 py-2 mb-5 font-mono text-xs text-[#6b7280]">
        Syntax break — learning a new tool before we use it.
      </div>
    );
  }
  const tips = METHOD.filter((m) => active.includes(m.n));
  return (
    <div className="mb-5">
      <div className="flex gap-1 flex-wrap">
        {METHOD.map((m) => (
          <div key={m.n} className={`border-2 px-2 py-1 font-mono text-xs ${
            active.includes(m.n) ? "border-[#0a0a0a] bg-[#a3e635] font-bold text-[#0a0a0a]" : "border-[#e5e7eb] text-[#9ca3af]"
          }`}>{m.n} {m.name}</div>
        ))}
      </div>
      {tips.length < METHOD.length && (
        <p className="mt-2 text-xs text-[#374151]">
          {tips.map((m) => <span key={m.n} className="mr-3"><strong>{m.name}:</strong> {m.tip}</span>)}
        </p>
      )}
    </div>
  );
}

// ─── Small reusable pieces ───────────────────────────────────────────────────

export function CodeToEnglish({ rows }: { rows: { code: string; english: string; result?: string }[] }) {
  return (
    <div className="border-2 border-[#0a0a0a]">
      <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
      <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
        {rows.map(({ code, english, result }) => (
          <div key={code} className="flex items-stretch">
            <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-48 shrink-0 flex items-center whitespace-pre">{code}</div>
            <div className="px-4 py-3 text-sm text-[#374151] flex-1 flex items-center">&quot;{english}&quot;</div>
            {result && <div className="px-4 py-3 font-mono text-xs font-bold text-[#166534] flex items-center shrink-0">{result}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CodeStage({ n, title, lines, note }: { n: number; title: string; lines: { text: string; isNew?: boolean }[]; note: ReactNode }) {
  return (
    <div className="border-2 border-[#0a0a0a]">
      <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
        <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step {n}</span>
        <span className="font-mono text-sm">{title}</span>
      </div>
      <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
        {lines.map((l, i) => (
          <p key={i} className={`whitespace-pre ${l.isNew ? "text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2" : "text-[#9ca3af]"}`}>{l.text}</p>
        ))}
      </div>
      <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">{note}</div>
    </div>
  );
}

/** A simple table. First row of `rows` matching `highlight` gets a pink background. */
export function SimpleTable({ head, rows, highlight }: { head: string[]; rows: ReactNode[][]; highlight?: (rowIndex: number) => boolean }) {
  return (
    <div className="border-2 border-[#0a0a0a] overflow-x-auto">
      <table className="w-full font-mono text-sm">
        <thead className="bg-[#0a0a0a] text-white text-xs uppercase tracking-wider">
          <tr>{head.map((h) => <th key={h} className="px-3 py-2 text-left">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y-2 divide-dashed divide-[#c5bfb5]">
          {rows.map((r, i) => (
            <tr key={i} className={highlight?.(i) ? "bg-[#fce7f3]" : "bg-white"}>
              {r.map((cell, j) => <td key={j} className={`px-3 py-2 ${j === 0 ? "text-[#6b7280]" : "font-bold"}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({ kind = "info", children }: { kind?: "info" | "warn" | "interview" | "green"; children: ReactNode }) {
  const styles = {
    info:      "border-dashed border-[#c5bfb5] bg-[#fafaf8]",
    warn:      "border-dashed border-[#9d174d] bg-[#fce7f3]",
    interview: "border-dashed border-[#c5bfb5] bg-[#fafaf8]",
    green:     "border-dashed border-[#a3e635] bg-[#f7ffe8]",
  }[kind];
  return (
    <div className={`border-2 p-4 text-sm text-[#374151] ${styles}`}>
      {kind === "warn" && <strong>Watch out: </strong>}
      {kind === "interview" && <strong>Interview note: </strong>}
      {children}
    </div>
  );
}

export function ProblemCard({ label, title, url, task, example, hints, starter }: {
  label: string; title: string; url?: string; task: ReactNode; example: string;
  hints: { q: string; hint: string }[]; starter: string;
}) {
  return (
    <div className="border-2 border-[#0a0a0a]">
      <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-3 flex-wrap">
        <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">{label}</span>
        <span className="font-bold text-sm">{title}</span>
        {url && <a href={url} target="_blank" rel="noreferrer" className="ml-auto font-mono text-xs underline text-[#a3e635]">open on LeetCode ↗</a>}
      </div>
      <div className="p-4 space-y-3">
        <p className="text-sm text-[#374151] leading-relaxed">{task}</p>
        <p className="font-mono text-xs bg-[#f3f4f6] px-3 py-2 border border-dashed border-[#c5bfb5]">{example}</p>
        <details className="border-2 border-[#0a0a0a]">
          <summary className="cursor-pointer px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#fafaf8]">Hints — only open if stuck</summary>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5] border-t-2 border-[#0a0a0a]">
            {hints.map(({ q, hint }) => (
              <div key={q} className="flex items-stretch">
                <div className="px-4 py-3 text-sm text-[#374151] flex-1">{q}</div>
                <div className="bg-[#f3f4f6] font-mono text-xs px-4 py-3 w-56 shrink-0 flex items-center text-[#6b7280]">hint: {hint}</div>
              </div>
            ))}
          </div>
        </details>
        <PythonEditor defaultCode={starter} />
      </div>
    </div>
  );
}

/** Content for the final "Now try it yourself" slide: two categories. */
export function PracticeSlide({ intro, leetcode, discipline }: { intro: ReactNode; leetcode: Problem[]; discipline: Problem[] }) {
  return (
    <div className="space-y-8">
      <div className="border-2 border-[#0a0a0a] p-4 bg-[#fef9c3]">
        <p className="font-mono text-xs text-[#92400e] uppercase tracking-wider font-bold mb-1">Your turn — same tools as today</p>
        <p className="text-sm text-[#374151]">{intro}</p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-3 border-b-4 border-[#0a0a0a] pb-2">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0a0a0a] text-white">Category 1</span>
          <h3 className="text-xl font-black">3 LeetCode problems</h3>
        </div>
        {leetcode.map((ex, idx) => (
          <ProblemCard key={ex.title} label={`LeetCode ${idx + 1}`} title={`LC ${ex.num} — ${ex.title}`} url={ex.url}
            task={ex.task} example={ex.example} hints={ex.hints} starter={ex.starter} />
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-3 border-b-4 border-[#0a0a0a] pb-2">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0a0a0a] text-white">Category 2</span>
          <h3 className="text-xl font-black">Discipline problems</h3>
        </div>
        <p className="text-sm text-[#374151]">Same pattern, applied to your subject. Pick the one that matches your degree.</p>
        {discipline.map((ex) => (
          <ProblemCard key={ex.title} label={ex.theme ?? ""} title={ex.title}
            task={ex.task} example={ex.example} hints={ex.hints} starter={ex.starter} />
        ))}
      </section>
    </div>
  );
}

// ─── Page shell ───────────────────────────────────────────────────────────────

export function LessonShell({ week, slug, title, subtitle, objectives, cheatsheet, steps, next }: {
  week: number;
  slug: string;
  title: string;
  subtitle: string;
  objectives: string[];
  cheatsheet: CheatItem[];
  steps: Step[];
  next: { href: string; label: string };
}) {
  const [step, setStep] = useState(0);
  const [showCheatsheet, setShowCheatsheet] = useState(false);
  const current = steps[step];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3 font-mono text-xs text-[#6b7280]">
            <Link href="/lesson-plans" className="hover:text-[#0a0a0a] transition-colors">lesson plans</Link>
            <span>/</span>
            <span>week {week}</span>
            <span>/</span>
            <span className="text-[#0a0a0a] font-bold">{slug}</span>
          </div>
          <h1 className="text-4xl font-black leading-tight">{title}</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">Week {week}</span>
            <span className="text-sm text-[#6b7280]">{subtitle}</span>
          </div>
        </div>
        <button
          onClick={() => setShowCheatsheet((v) => !v)}
          className={`btn-outline text-sm whitespace-nowrap shrink-0 ${showCheatsheet ? "bg-[#a3e635]" : ""}`}
        >
          {showCheatsheet ? "Hide cheatsheet" : "📋 Cheatsheet"}
        </button>
      </div>

      {/* Learning objectives */}
      <div className="card p-5 mb-6">
        <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Learning objectives</p>
        <ul className="space-y-2">
          {objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-[#374151]">
              <span className="font-mono text-xs font-bold px-1.5 py-0.5 bg-[#a3e635] border border-[#0a0a0a] shrink-0 mt-0.5">{i + 1}</span>
              {obj}
            </li>
          ))}
        </ul>
      </div>

      {/* Cheatsheet */}
      {showCheatsheet && (
        <div className="card p-5 mb-6">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">Python Cheatsheet</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...cheatsheet, METHOD_CHEAT].map((item) => (
              <div key={item.label} className="border border-dashed border-[#c5bfb5] p-3">
                <p className="text-xs font-bold text-[#374151] mb-2">{item.label}</p>
                <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-2 mb-2 rounded-sm whitespace-pre">{item.syntax}</div>
                <div className="bg-[#f3f4f6] font-mono text-xs p-2 rounded-sm whitespace-pre text-[#6b7280]">{item.example}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step navigator */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {steps.map((s, i) => (
          <button key={s.id} onClick={() => setStep(i)} title={s.title}
            className={`w-8 h-8 border-2 border-[#0a0a0a] font-mono text-xs font-bold transition-all ${
              i === step ? "bg-[#0a0a0a] text-white" :
              i < step   ? "bg-[#a3e635] text-[#0a0a0a]" :
                           "bg-white text-[#6b7280]"
            }`}>{s.id}
          </button>
        ))}
        <span className="ml-2 font-mono text-xs text-[#6b7280]">{step + 1} / {steps.length}</span>
      </div>

      {/* Current step */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-5">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#0a0a0a] text-white">Step {current.id}</span>
          <h2 className="text-2xl font-black">{current.title}</h2>
          <span className={`font-mono text-xs font-bold px-2 py-0.5 ml-auto ${TAG_COLORS[current.tag]}`}>{current.tag}</span>
        </div>

        <MethodStrip active={current.method} />

        {/* Think & discuss */}
        <div className="border-2 border-[#0a0a0a] bg-[#fef9c3] p-4 mb-5">
          <p className="font-mono text-xs font-bold text-[#92400e] uppercase tracking-wider mb-3">Think &amp; discuss</p>
          <div className="space-y-2">
            {current.questions.map((q, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="font-mono font-black text-[#92400e] text-lg leading-none mt-0.5">{i + 1}.</span>
                <p className="font-semibold text-sm text-[#0a0a0a]">{q}</p>
              </div>
            ))}
          </div>
          {current.activity && (
            <div className="mt-3 border-t-2 border-dashed border-[#92400e] pt-3 flex items-start gap-2">
              <span className="font-mono text-xs font-bold text-[#92400e] shrink-0">ACTIVITY:</span>
              <p className="text-xs text-[#374151]">{current.activity}</p>
            </div>
          )}
        </div>

        {current.content}
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between">
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}
          className="btn-outline text-sm disabled:opacity-30">
          ← Previous
        </button>
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <div key={i} className={`w-2 h-2 border border-[#0a0a0a] ${i <= step ? "bg-[#a3e635]" : "bg-white"}`} />
          ))}
        </div>
        {step < steps.length - 1
          ? <button onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} className="btn-primary text-sm">Next →</button>
          : <Link href={next.href} className="btn-primary text-sm">{next.label}</Link>
        }
      </div>
    </div>
  );
}
