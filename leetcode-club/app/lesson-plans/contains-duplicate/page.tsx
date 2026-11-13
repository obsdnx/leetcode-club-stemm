"use client";

import { useState, useEffect } from "react";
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

const RUNNING_SUM_HINTS = [
  "Think about what single value you need to keep track of as you go through the list.",
  "At each position, running_sum[i] = running_sum[i−1] + nums[i]. You just need to remember the last total.",
  "Create an empty result list. Loop through nums, add each number to a running total, then append that total to result.",
];

function HintReveal() {
  const [revealed, setRevealed] = useState(0);
  return (
    <div className="border-2 border-[#0a0a0a] p-5 bg-white space-y-3">
      <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-1">Hints — reveal one at a time</p>
      {RUNNING_SUM_HINTS.map((hint, i) => (
        <div key={i}>
          {i < revealed ? (
            <div className="flex items-start gap-3 p-3 border border-dashed border-[#a3e635] bg-[#f7ffe8]">
              <span className="font-mono text-xs font-bold px-1.5 py-0.5 bg-[#a3e635] border border-[#0a0a0a] shrink-0 mt-0.5">{i + 1}</span>
              <p className="text-sm text-[#374151]">{hint}</p>
            </div>
          ) : i === revealed ? (
            <button
              onClick={() => setRevealed((n) => n + 1)}
              className="btn-outline text-sm w-full text-left"
            >
              💡 Show hint {i + 1} of {RUNNING_SUM_HINTS.length}
            </button>
          ) : (
            <div className="px-4 py-2.5 border border-dashed border-[#c5bfb5] text-xs font-mono text-[#c5bfb5]">
              Hint {i + 1} — locked until you reveal hint {i}
            </div>
          )}
        </div>
      ))}
      {revealed >= RUNNING_SUM_HINTS.length && (
        <button onClick={() => setRevealed(0)} className="font-mono text-xs text-[#6b7280] underline mt-1">
          Hide hints
        </button>
      )}
    </div>
  );
}

const TRACE_EXAMPLES = [
  { label: "[1, 2, 3, 3, 4]", arr: [1, 2, 3, 3, 4] },
  { label: "[1, 2, 3, 4]",    arr: [1, 2, 3, 4] },
  { label: "[5, 5]",           arr: [5, 5] },
];

function AnimatedTrace() {
  const [exIdx, setExIdx] = useState(0);
  const [step, setStep]   = useState(-1);
  const [playing, setPlaying] = useState(false);

  const { arr } = TRACE_EXAMPLES[exIdx];

  // Compute seen set and duplicate at current step
  const seenSoFar: number[] = [];
  let duplicateNum: number | null = null;
  for (let i = 0; i <= step && i < arr.length; i++) {
    if (seenSoFar.includes(arr[i])) { duplicateNum = arr[i]; break; }
    seenSoFar.push(arr[i]);
  }

  const isDone = duplicateNum !== null || step >= arr.length;

  useEffect(() => {
    if (!playing) return;
    if (isDone) { setPlaying(false); return; }
    const t = setTimeout(() => setStep((s) => s + 1), 850);
    return () => clearTimeout(t);
  }, [playing, step, isDone]);

  const reset = (newIdx?: number) => {
    setStep(-1);
    setPlaying(false);
    if (newIdx !== undefined) setExIdx(newIdx);
  };

  const advance = () => {
    if (step < 0) setStep(0);
    else if (!isDone) setStep((s) => s + 1);
  };

  // Status banner
  let statusText: string;
  let statusClass: string;
  if (step < 0) {
    statusText = "Press ▶ Play or Step → to start";
    statusClass = "bg-[#f3f4f6] text-[#6b7280]";
  } else if (duplicateNum !== null) {
    statusText = `${duplicateNum} is already in seen → return True`;
    statusClass = "bg-[#fecaca] text-[#b91c1c] font-bold";
  } else if (step >= arr.length) {
    statusText = "Loop finished — no duplicates found → return False";
    statusClass = "bg-[#dcfce7] text-[#166534] font-bold";
  } else {
    statusText = `Checking ${arr[step]}… not in seen yet — add it`;
    statusClass = "bg-[#f7ffe8] text-[#374151]";
  }

  return (
    <div className="border-2 border-[#0a0a0a] p-5 bg-white mt-4">
      <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">Interactive trace</p>

      {/* Example picker */}
      <div className="flex gap-2 flex-wrap mb-5">
        {TRACE_EXAMPLES.map((ex, i) => (
          <button
            key={i}
            onClick={() => reset(i)}
            className={`font-mono text-xs px-3 py-1.5 border-2 border-[#0a0a0a] font-bold transition-colors ${
              i === exIdx ? "bg-[#0a0a0a] text-white" : "bg-white hover:bg-[#f3f4f6]"
            }`}
          >
            {ex.label}
          </button>
        ))}
      </div>

      {/* nums array */}
      <p className="font-mono text-xs text-[#6b7280] mb-2">nums</p>
      <div className="flex gap-2 mb-6">
        {arr.map((num, i) => {
          const isCurrent = i === step && step < arr.length;
          const isDup     = duplicateNum !== null && i === step;
          const isPast    = i < step || step >= arr.length;
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className={`w-11 h-11 border-2 flex items-center justify-center font-mono font-bold text-base transition-all duration-300 ${
                  isDup      ? "bg-[#fecaca] border-[#ef4444] scale-110" :
                  isCurrent  ? "bg-[#a3e635] border-[#0a0a0a] scale-105" :
                  isPast     ? "bg-[#f3f4f6] border-[#c5bfb5] text-[#9ca3af]" :
                               "bg-white border-[#0a0a0a]"
                }`}
              >
                {num}
              </div>
              {isCurrent && <span className="font-mono text-xs text-[#6b7280] leading-none">↑</span>}
            </div>
          );
        })}
      </div>

      {/* seen set */}
      <p className="font-mono text-xs text-[#6b7280] mb-2">
        seen = {`{${seenSoFar.join(", ")}}`}
      </p>
      <div className="flex gap-2 min-h-[52px] p-3 border-2 border-dashed border-[#c5bfb5] bg-[#fafaf8] mb-5">
        {seenSoFar.length === 0 ? (
          <span className="font-mono text-xs text-[#c5bfb5] self-center">empty set</span>
        ) : (
          seenSoFar.map((num, i) => {
            const isJustAdded = i === seenSoFar.length - 1 && duplicateNum === null && step >= 0 && step < arr.length;
            const isDupMatch  = duplicateNum === num;
            return (
              <div
                key={isDupMatch ? `dup-${i}` : String(i)}
                className={`w-11 h-11 border-2 flex items-center justify-center font-mono font-bold text-base ${
                  isDupMatch   ? "bg-[#fecaca] border-[#ef4444] anim-shake" :
                  isJustAdded  ? "bg-[#a3e635] border-[#0a0a0a] anim-pop"  :
                                 "bg-[#f7ffe8] border-[#0a0a0a] anim-pop"
                }`}
              >
                {num}
              </div>
            );
          })
        )}
      </div>

      {/* Status */}
      <div className={`font-mono text-sm px-4 py-3 border-2 border-[#0a0a0a] mb-5 ${statusClass}`}>
        {statusText}
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        <button
          onClick={() => { if (step < 0) setStep(0); setPlaying((p) => !p); }}
          disabled={isDone && step >= 0}
          className="btn-primary text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>
        <button
          onClick={advance}
          disabled={isDone && step >= 0}
          className="btn-outline text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Step →
        </button>
        <button onClick={() => reset()} className="btn-outline text-sm">
          ↺ Reset
        </button>
      </div>
    </div>
  );
}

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
        <AnimatedTrace />
      </div>
    ),
  },
  {
    id: 3,
    title: "What do we need? 3 building blocks",
    tag: "build",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Before writing any code, ask: <strong>what does our solution need to do?</strong> Every solution to this problem uses these three things.</p>

        <div className="grid grid-cols-1 gap-4">
          {/* Block 1 */}
          <div className="border-2 border-[#0a0a0a] p-5" style={{ boxShadow: "4px 4px 0px #0a0a0a" }}>
            <div className="flex items-center gap-4 mb-3">
              <span className="text-3xl font-black font-mono w-10 h-10 flex items-center justify-center bg-[#a3e635] border-2 border-[#0a0a0a] shrink-0">1</span>
              <h3 className="text-lg font-black">We need to store what we&apos;ve seen</h3>
            </div>
            <p className="text-sm text-[#374151] mb-3">We need somewhere to keep track of numbers we have already visited. As we go through the list, we add each number here.</p>
            <div className="bg-[#f3f4f6] border border-dashed border-[#c5bfb5] p-3 font-mono text-sm">
              <span className="text-[#6b7280]"># a "seen" list — starts empty</span>
              <br />
              <span className="font-bold">seen = []</span>
            </div>
          </div>

          {/* Block 2 */}
          <div className="border-2 border-[#0a0a0a] p-5" style={{ boxShadow: "4px 4px 0px #0a0a0a" }}>
            <div className="flex items-center gap-4 mb-3">
              <span className="text-3xl font-black font-mono w-10 h-10 flex items-center justify-center bg-[#a3e635] border-2 border-[#0a0a0a] shrink-0">2</span>
              <h3 className="text-lg font-black">We need to go through each number</h3>
            </div>
            <p className="text-sm text-[#374151] mb-3">We can&apos;t check duplicates without looking at every number. A <strong>for loop</strong> visits each number one at a time.</p>
            <div className="bg-[#f3f4f6] border border-dashed border-[#c5bfb5] p-3 font-mono text-sm">
              <span className="text-[#6b7280]"># visit each number in nums</span>
              <br />
              <span className="font-bold">for num in nums:</span>
              <br />
              <span className="text-[#6b7280] ml-6">...</span>
            </div>
          </div>

          {/* Block 3 */}
          <div className="border-2 border-[#0a0a0a] p-5" style={{ boxShadow: "4px 4px 0px #0a0a0a" }}>
            <div className="flex items-center gap-4 mb-3">
              <span className="text-3xl font-black font-mono w-10 h-10 flex items-center justify-center bg-[#a3e635] border-2 border-[#0a0a0a] shrink-0">3</span>
              <h3 className="text-lg font-black">We need to consider our cases</h3>
            </div>
            <p className="text-sm text-[#374151] mb-3">For each number there are only <strong>two possibilities</strong>. We handle each one differently.</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#fecaca] border-2 border-[#ef4444] p-3">
                <p className="font-mono text-xs font-bold text-[#b91c1c] uppercase mb-1">Case A — already seen</p>
                <p className="text-sm">We found a duplicate. <strong>Return True</strong> and stop.</p>
              </div>
              <div className="bg-[#f7ffe8] border-2 border-[#0a0a0a] p-3">
                <p className="font-mono text-xs font-bold uppercase mb-1">Case B — new number</p>
                <p className="text-sm">Haven&apos;t seen it before. <strong>Add it</strong> to our seen list and continue.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">Put those three things together and you have the whole solution.</p>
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
  {
    id: 7,
    title: "Practice: Running Sum of 1D Array",
    tag: "practice",
    content: (
      <div className="space-y-5">
        {/* Problem card */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="px-4 pt-3 pb-2 border-b-2 border-[#0a0a0a] flex items-center gap-3 bg-[#fafaf8]">
            <span className="font-mono text-sm font-bold text-[#6b7280]">1480.</span>
            <h3 className="text-base font-black">Running Sum of 1D Array</h3>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#22c55e] text-white ml-1">Easy</span>
          </div>
          <div className="px-4 py-4 space-y-4">
            <p className="text-sm text-[#374151] leading-relaxed">
              Given an array <span className="font-mono font-bold bg-[#f3f4f6] px-1">nums</span>, define the{" "}
              <strong>running sum</strong> as{" "}
              <span className="font-mono font-bold bg-[#f3f4f6] px-1">runningSum[i] = sum(nums[0] … nums[i])</span>.
              Return the running sum of <span className="font-mono font-bold bg-[#f3f4f6] px-1">nums</span>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { input: "[1, 2, 3, 4]",         output: "[1, 3, 6, 10]" },
                { input: "[1, 1, 1, 1]",         output: "[1, 2, 3, 4]" },
                { input: "[3, 1, 2, 10, 1, 4]",  output: "[3, 4, 6, 16, 17, 21]" },
              ].map((ex, i) => (
                <div key={i} className="border border-dashed border-[#c5bfb5] p-3 bg-[#fafaf8]">
                  <p className="font-mono text-xs text-[#6b7280] mb-1">Example {i + 1}</p>
                  <p className="font-mono text-xs"><span className="text-[#6b7280]">in: </span>{ex.input}</p>
                  <p className="font-mono text-xs font-bold text-[#22c55e]"><span className="text-[#6b7280] font-normal">out: </span>{ex.output}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Framework */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">Framework — fill in the blanks</p>
          <div className="space-y-2 mb-4">
            {[
              { n: 1, text: "What am I building? A ________ list, same length as nums." },
              { n: 2, text: "What do I track? A running ________ that grows with each number." },
              { n: 3, text: "For each num in nums: total = total + ________, then append total." },
              { n: 4, text: "Return the ________ list." },
            ].map((s) => (
              <div key={s.n} className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold px-1.5 py-0.5 bg-[#f3f4f6] border border-[#0a0a0a] shrink-0 mt-0.5">{s.n}</span>
                <p className="text-sm text-[#374151]">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Your turn — write the solution:</p>
          <PythonEditor defaultCode={`def running_sum(nums):
    result = []
    total = 0
    for num in nums:
        # your code here


    return result

# Uncomment to test:
# print(running_sum([1, 2, 3, 4]))        # [1, 3, 6, 10]
# print(running_sum([1, 1, 1, 1]))        # [1, 2, 3, 4]
# print(running_sum([3, 1, 2, 10, 1, 4])) # [3, 4, 6, 16, 17, 21]`} />
        </div>

        {/* Cheatsheet */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">Cheatsheet for this problem</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { label: "Running total",      code: "total = 0\ntotal = total + num\n# or: total += num" },
              { label: "Append to a list",   code: "result = []\nresult.append(total)" },
              { label: "Previous element",   code: "result[-1]  # last item added" },
              { label: "Full skeleton",      code: "result = []\ntotal = 0\nfor num in nums:\n    total += num\n    result.append(total)\nreturn result" },
            ].map((item) => (
              <div key={item.label} className="border border-dashed border-[#c5bfb5] p-3">
                <p className="text-xs font-bold text-[#374151] mb-2">{item.label}</p>
                <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-2 whitespace-pre rounded-sm">{item.code}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hints */}
        <HintReveal />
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
  build:    "bg-[#e0e7ff] text-[#3730a3]",
  optimise: "bg-[#d1fae5] text-[#065f46]",
  practice: "bg-[#fef3c7] text-[#92400e]",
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

      {/* Learning objectives */}
      <div className="card p-5 mb-6">
        <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Learning objectives</p>
        <ul className="space-y-2">
          {[
            "Explain what Contains Duplicate asks in your own words — input, output, and what a duplicate means.",
            "Identify the 3 building blocks: a seen collection, a for loop, and two cases (already seen / new number).",
            "Write the O(n) solution using a Python set and explain why a set is faster than a list.",
          ].map((obj, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-[#374151]">
              <span className="font-mono text-xs font-bold px-1.5 py-0.5 bg-[#a3e635] border border-[#0a0a0a] shrink-0 mt-0.5">{i + 1}</span>
              {obj}
            </li>
          ))}
        </ul>
      </div>

      {/* Problem statement */}
      <div className="card mb-6">
        <div className="px-5 pt-4 pb-3 border-b-2 border-[#0a0a0a] flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-[#6b7280]">217.</span>
          <h2 className="text-xl font-black">Contains Duplicate</h2>
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#22c55e] text-white ml-1">Easy</span>
        </div>
        <div className="px-5 py-4 space-y-5">
          <p className="text-sm text-[#374151] leading-relaxed">
            Given an integer array <span className="font-mono font-bold bg-[#f3f4f6] px-1">nums</span>, return{" "}
            <span className="font-mono font-bold bg-[#a3e635] px-1">true</span> if any value appears{" "}
            <strong>at least twice</strong> in the array, and return{" "}
            <span className="font-mono font-bold bg-[#fecaca] px-1">false</span> if every element is distinct.
          </p>

          {/* Examples */}
          <div className="space-y-3">
            {[
              {
                n: 1,
                input: "nums = [1,2,3,1]",
                output: "true",
                explanation: "The element 1 occurs at indices 0 and 3.",
                good: true,
              },
              {
                n: 2,
                input: "nums = [1,2,3,4]",
                output: "false",
                explanation: "All elements are distinct.",
                good: false,
              },
              {
                n: 3,
                input: "nums = [1,1,1,3,3,4,3,2,4,2]",
                output: "true",
                explanation: "Multiple elements repeat.",
                good: true,
              },
            ].map((ex) => (
              <div key={ex.n} className="border border-dashed border-[#c5bfb5] p-4 bg-[#fafaf8]">
                <p className="font-mono text-xs font-bold text-[#6b7280] uppercase tracking-wider mb-2">Example {ex.n}</p>
                <div className="font-mono text-sm space-y-1">
                  <p><span className="text-[#6b7280]">Input: </span>{ex.input}</p>
                  <p>
                    <span className="text-[#6b7280]">Output: </span>
                    <span className={`font-bold ${ex.good ? "text-[#22c55e]" : "text-[#ef4444]"}`}>{ex.output}</span>
                  </p>
                  <p className="text-[#6b7280] text-xs">Explanation: {ex.explanation}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Constraints */}
          <div>
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Constraints</p>
            <ul className="font-mono text-xs text-[#374151] space-y-1 list-none">
              <li className="flex items-center gap-2"><span className="text-[#a3e635] font-bold">▸</span> 1 ≤ nums.length ≤ 10⁵</li>
              <li className="flex items-center gap-2"><span className="text-[#a3e635] font-bold">▸</span> −10⁹ ≤ nums[i] ≤ 10⁹</li>
            </ul>
          </div>
        </div>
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
