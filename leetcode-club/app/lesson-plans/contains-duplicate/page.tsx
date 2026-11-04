"use client";

import { useState } from "react";
import Link from "next/link";
import PythonEditor from "../../components/PythonEditor";

const CHEATSHEET = [
  {
    label: "Define a function",
    syntax: "def function_name(arg):",
    example: "def contains_duplicate(nums):\n    ...",
  },
  {
    label: "For loop (go through each item)",
    syntax: "for item in collection:",
    example: "for num in nums:\n    print(num)",
  },
  {
    label: "Check membership",
    syntax: "if x in collection:",
    example: "if num in seen:\n    return True",
  },
  {
    label: "Return a value",
    syntax: "return value",
    example: "return True\nreturn False",
  },
  {
    label: "Empty list + append",
    syntax: "seen = []\nseen.append(x)",
    example: "seen = []\nseen.append(3)  # seen is [3]",
  },
  {
    label: "Empty set + add  (faster!)",
    syntax: "seen = set()\nseen.add(x)",
    example: "seen = set()\nseen.add(3)  # seen is {3}",
  },
];

const STEPS = [
  {
    id: 1,
    title: "Rephrase the problem",
    tag: "understand",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151] leading-relaxed">
          Before writing any code, make sure you understand what's being asked.
          Say it in plain words.
        </p>
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-4">
          <p className="font-mono text-sm font-bold text-[#0a0a0a]">
            "Is every number in this list unique? Return <span className="bg-[#a3e635] px-1">True</span> if any number repeats, <span className="bg-[#fecaca] px-1">False</span> if all are unique."
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Input</p>
            <p className="font-mono text-sm">a list of integers</p>
            <p className="font-mono text-sm text-[#a3e635] font-bold">[1, 2, 3, 3]</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Output</p>
            <p className="font-mono text-sm font-bold text-[#22c55e]">True</p>
            <p className="font-mono text-xs text-[#6b7280]">(3 appears twice)</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-sm text-[#a3e635] font-bold">[1, 2, 3, 4]</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-sm font-bold text-[#ef4444]">False</p>
            <p className="font-mono text-xs text-[#6b7280]">(all unique)</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Try a small example by hand",
    tag: "trace",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Walk through <span className="font-mono font-bold bg-[#f3f4f6] px-1">[1, 2, 3, 3, 4]</span> step by step, like a computer would.</p>
        <div className="border-2 border-[#0a0a0a] overflow-hidden">
          <table className="w-full text-sm font-mono">
            <thead className="bg-[#0a0a0a] text-white">
              <tr>
                <th className="px-4 py-2 text-left">Step</th>
                <th className="px-4 py-2 text-left">Number</th>
                <th className="px-4 py-2 text-left">Already seen?</th>
                <th className="px-4 py-2 text-left">Seen list</th>
              </tr>
            </thead>
            <tbody>
              {[
                { step: 1, num: 1, seen: "No", list: "[1]", highlight: false },
                { step: 2, num: 2, seen: "No", list: "[1, 2]", highlight: false },
                { step: 3, num: 3, seen: "No", list: "[1, 2, 3]", highlight: false },
                { step: 4, num: 3, seen: "YES → return True", list: "—", highlight: true },
              ].map((row) => (
                <tr key={row.step} className={row.highlight ? "bg-[#fef9c3] border-l-4 border-[#a3e635]" : "border-b border-dashed border-[#c5bfb5]"}>
                  <td className="px-4 py-2.5 text-[#6b7280]">{row.step}</td>
                  <td className="px-4 py-2.5 font-bold">{row.num}</td>
                  <td className={`px-4 py-2.5 ${row.highlight ? "font-black text-[#0a0a0a]" : "text-[#6b7280]"}`}>{row.seen}</td>
                  <td className="px-4 py-2.5 text-[#6b7280]">{row.list}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">We don&apos;t need to look at every number. We stop as soon as we see a repeat.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Compare three ideas",
    tag: "design",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">There are several ways to solve this. Let&apos;s compare three:</p>
        <div className="space-y-3">
          <div className="border-2 border-[#0a0a0a] p-4 opacity-60">
            <div className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#f3f4f6] border border-[#0a0a0a] mt-0.5">1</span>
              <div>
                <p className="font-bold text-sm mb-1">Count everything</p>
                <p className="text-sm text-[#374151]">Count how many times each number appears. If any count &gt; 1 → duplicate.</p>
                <p className="text-xs text-[#6b7280] mt-1">Works, but overkill. We only need to know if ONE duplicate exists.</p>
              </div>
            </div>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4 opacity-60">
            <div className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#f3f4f6] border border-[#0a0a0a] mt-0.5">2</span>
              <div>
                <p className="font-bold text-sm mb-1">Sort first, compare neighbours</p>
                <p className="text-sm text-[#374151]">Sort the list. Duplicates will be next to each other. Compare each number to the one after it.</p>
                <p className="text-xs text-[#6b7280] mt-1"><span className="font-mono">[1, 2, 3, 3, 4]</span> → check: 1≠2, 2≠3, 3=3 → True</p>
              </div>
            </div>
          </div>
          <div className="border-2 border-2 border-[#a3e635] p-4" style={{ boxShadow: "4px 4px 0px #a3e635" }}>
            <div className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a] mt-0.5">3</span>
              <div>
                <p className="font-bold text-sm mb-1">Remember what you&apos;ve seen ✓</p>
                <p className="text-sm text-[#374151]">Keep a list of numbers already visited. Stop as soon as one repeats.</p>
                <p className="text-xs text-[#6b7280] mt-1">We&apos;ll use this one. It&apos;s the clearest and stops early.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Write the algorithm in plain steps",
    tag: "algorithm",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Before writing Python, write it in plain English. This is the algorithm:</p>
        <div className="border-2 border-[#0a0a0a] p-5 space-y-3 bg-white">
          {[
            { n: 1, text: 'Make an empty "seen" collection.' },
            { n: 2, text: "For each number in the list:" },
            { n: "2a", text: 'Already in "seen"? → return True (found a duplicate)', indent: true },
            { n: "2b", text: 'Not in "seen"? → add it to "seen"', indent: true },
            { n: 3, text: "Loop finished with no repeat → return False." },
          ].map((step) => (
            <div key={step.n} className={`flex items-start gap-3 ${step.indent ? "ml-8" : ""}`}>
              <span className={`font-mono text-xs font-bold px-1.5 py-0.5 border border-[#0a0a0a] mt-0.5 shrink-0 ${step.indent ? "bg-[#f3f4f6]" : "bg-[#a3e635]"}`}>
                {step.n}
              </span>
              <p className="text-sm text-[#374151]">{step.text}</p>
            </div>
          ))}
        </div>
        <div className="border-2 border-dashed border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Analogy</p>
          <p className="text-sm text-[#374151]">
            Imagine calling names at roll call. If you hear a name you&apos;ve already ticked — stop, there&apos;s a duplicate. Otherwise tick it and continue.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Translate into Python",
    tag: "code",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Use the cheatsheet (top-right) to convert each plain-English step into a Python line.</p>
        <div className="border-2 border-[#0a0a0a] p-4 bg-white space-y-2 font-mono text-sm">
          <p><span className="text-[#6b7280]"># Step 1 → </span><span className="text-[#a3e635] font-bold">seen = []</span></p>
          <p><span className="text-[#6b7280]"># Step 2 → </span><span className="text-[#a3e635] font-bold">for num in nums:</span></p>
          <p className="ml-6"><span className="text-[#6b7280]"># Step 2a → </span><span className="text-[#a3e635] font-bold">if num in seen: return True</span></p>
          <p className="ml-6"><span className="text-[#6b7280]"># Step 2b → </span><span className="text-[#a3e635] font-bold">seen.append(num)</span></p>
          <p><span className="text-[#6b7280]"># Step 3 → </span><span className="text-[#a3e635] font-bold">return False</span></p>
        </div>
        <PythonEditor defaultCode={`def contains_duplicate(nums):
    seen = []
    for num in nums:
        if num in seen:
            return True
        seen.append(num)
    return False

# Test cases
print(contains_duplicate([1, 2, 3, 3]))  # True
print(contains_duplicate([1, 2, 3, 4]))  # False
print(contains_duplicate([]))            # False`} />
      </div>
    ),
  },
  {
    id: 6,
    title: "Improve speed: list → set",
    tag: "optimise",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Our solution works. But checking <span className="font-mono font-bold">x in list</span> is slow for big inputs.</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#ef4444] p-4">
            <p className="font-mono text-xs font-bold text-[#ef4444] uppercase tracking-wider mb-2">List (slow)</p>
            <p className="text-sm text-[#374151]">Python looks at every item one by one until it finds a match.</p>
            <p className="font-mono text-xs mt-2 text-[#6b7280]">O(n) per lookup → O(n²) total</p>
          </div>
          <div className="border-2 border-[#22c55e] p-4">
            <p className="font-mono text-xs font-bold text-[#22c55e] uppercase tracking-wider mb-2">Set (fast)</p>
            <p className="text-sm text-[#374151]">Python jumps straight to the answer using a hash — no scanning.</p>
            <p className="font-mono text-xs mt-2 text-[#6b7280]">O(1) per lookup → O(n) total</p>
          </div>
        </div>
        <div className="border-2 border-[#0a0a0a] p-4 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Two-line change</p>
          <div className="font-mono text-sm space-y-1">
            <p><span className="line-through text-[#ef4444]">seen = []</span> → <span className="text-[#22c55e] font-bold">seen = set()</span></p>
            <p><span className="line-through text-[#ef4444]">seen.append(num)</span> → <span className="text-[#22c55e] font-bold">seen.add(num)</span></p>
          </div>
        </div>
        <PythonEditor defaultCode={`def contains_duplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False

print(contains_duplicate([1, 2, 3, 3]))  # True
print(contains_duplicate([1, 2, 3, 4]))  # False
print(contains_duplicate([]))            # False`} />
      </div>
    ),
  },
];

const TAG_COLORS: Record<string, string> = {
  understand: "bg-[#dbeafe] text-[#1d4ed8]",
  trace: "bg-[#fce7f3] text-[#9d174d]",
  design: "bg-[#fef3c7] text-[#92400e]",
  algorithm: "bg-[#ede9fe] text-[#5b21b6]",
  code: "bg-[#a3e635] text-[#0a0a0a]",
  optimise: "bg-[#d1fae5] text-[#065f46]",
};

export default function ContainsDuplicatePage() {
  const [step, setStep] = useState(0);
  const [showCheatsheet, setShowCheatsheet] = useState(false);
  const current = STEPS[step];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3 font-mono text-xs text-[#6b7280]">
            <Link href="/lesson-plans" className="hover:text-[#0a0a0a] transition-colors">lesson plans</Link>
            <span>/</span>
            <span>week 1</span>
            <span>/</span>
            <span className="text-[#0a0a0a] font-bold">contains duplicate</span>
          </div>
          <h1 className="text-4xl font-black leading-tight">Contains Duplicate</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">Week 1</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#22c55e] text-white">Easy</span>
            <span className="text-sm text-[#6b7280]">Arrays & Hashing</span>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <a
            href="https://create.kahoot.it/details/4b644c02-2c84-4baf-9b7c-143a94a48ec1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm whitespace-nowrap"
          >
            🎮 Kahoot
          </a>
          <button
            onClick={() => setShowCheatsheet((v) => !v)}
            className={`btn-outline text-sm whitespace-nowrap ${showCheatsheet ? "bg-[#a3e635]" : ""}`}
          >
            {showCheatsheet ? "Hide cheatsheet" : "📋 Cheatsheet"}
          </button>
        </div>
      </div>

      {/* Learning objective */}
      <div className="card p-4 mb-6 bg-[#f7ffe8]">
        <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-1">Learning objective</p>
        <p className="text-sm text-[#374151]">
          By the end of this lesson you can write a Python function that returns <strong>True</strong> if a list has any duplicate number, and <strong>False</strong> if every number is unique.
        </p>
      </div>

      {/* Cheatsheet panel */}
      {showCheatsheet && (
        <div className="card p-5 mb-6">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">Python Cheatsheet</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CHEATSHEET.map((item) => (
              <div key={item.label} className="border border-dashed border-[#c5bfb5] p-3">
                <p className="text-xs font-bold text-[#374151] mb-2">{item.label}</p>
                <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-2 mb-2 rounded-sm whitespace-pre">
                  {item.syntax}
                </div>
                <div className="bg-[#f3f4f6] font-mono text-xs p-2 rounded-sm whitespace-pre text-[#374151]">
                  {item.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step navigator dots */}
      <div className="flex items-center gap-2 mb-6">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setStep(i)}
            className={`w-8 h-8 border-2 border-[#0a0a0a] font-mono text-xs font-bold transition-all ${
              i === step
                ? "bg-[#0a0a0a] text-white"
                : i < step
                ? "bg-[#a3e635] text-[#0a0a0a]"
                : "bg-white text-[#6b7280]"
            }`}
            title={s.title}
          >
            {s.id}
          </button>
        ))}
        <span className="ml-2 font-mono text-xs text-[#6b7280]">{step + 1} / {STEPS.length}</span>
      </div>

      {/* Current step */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-5">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#0a0a0a] text-white">
            Step {current.id}
          </span>
          <h2 className="text-2xl font-black">{current.title}</h2>
          <span className={`font-mono text-xs font-bold px-2 py-0.5 ml-auto ${TAG_COLORS[current.tag]}`}>
            {current.tag}
          </span>
        </div>
        {current.content}
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="btn-outline text-sm disabled:opacity-30"
        >
          ← Previous
        </button>
        <div className="flex gap-1">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 border border-[#0a0a0a] ${i <= step ? "bg-[#a3e635]" : "bg-white"}`}
            />
          ))}
        </div>
        {step < STEPS.length - 1 ? (
          <button
            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            className="btn-primary text-sm"
          >
            Next →
          </button>
        ) : (
          <a
            href="https://create.kahoot.it/details/4b644c02-2c84-4baf-9b7c-143a94a48ec1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            🎮 Kahoot time!
          </a>
        )}
      </div>
    </div>
  );
}
