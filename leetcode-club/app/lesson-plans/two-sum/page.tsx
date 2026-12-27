"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PythonEditor from "../../components/PythonEditor";

// ─── Animated brute-force trace ───────────────────────────────────────────────

const TRACE_EXAMPLES = [
  { label: "[2,7,11,15] t=9", arr: [2, 7, 11, 15], target: 9 },
  { label: "[3,2,4] t=6",     arr: [3, 2, 4],       target: 6 },
  { label: "[3,3] t=6",       arr: [3, 3],           target: 6 },
];

// Build the list of (i, j) pairs to check in order
function buildPairs(n: number) {
  const pairs: [number, number][] = [];
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      pairs.push([i, j]);
  return pairs;
}

function AnimatedTrace() {
  const [exIdx, setExIdx]     = useState(0);
  const [step, setStep]       = useState(-1);
  const [playing, setPlaying] = useState(false);

  const { arr, target } = TRACE_EXAMPLES[exIdx];
  const pairs = buildPairs(arr.length);

  const currentPair  = step >= 0 && step < pairs.length ? pairs[step] : null;
  const foundAt      = pairs.findIndex(([i, j]) => arr[i] + arr[j] === target);
  const isDone       = step >= pairs.length || (currentPair !== null && arr[currentPair[0]] + arr[currentPair[1]] === target);

  useEffect(() => {
    if (!playing) return;
    if (isDone) { setPlaying(false); return; }
    const t = setTimeout(() => setStep((s) => s + 1), 800);
    return () => clearTimeout(t);
  }, [playing, step, isDone]);

  const reset = (newIdx?: number) => {
    setStep(-1); setPlaying(false);
    if (newIdx !== undefined) setExIdx(newIdx);
  };
  const advance = () => {
    if (step < 0) setStep(0);
    else if (!isDone) setStep((s) => s + 1);
  };

  const ci = currentPair ? currentPair[0] : -1;
  const cj = currentPair ? currentPair[1] : -1;
  const isMatch = currentPair !== null && arr[ci] + arr[cj] === target;

  let statusText: string;
  let statusClass: string;
  if (step < 0) {
    statusText = "Press ▶ Play or Step → to start";
    statusClass = "bg-[#f3f4f6] text-[#6b7280]";
  } else if (isMatch) {
    statusText = `nums[${ci}] + nums[${cj}] = ${arr[ci]} + ${arr[cj]} = ${target} ✓ → return [${ci}, ${cj}]`;
    statusClass = "bg-[#a3e635] text-[#0a0a0a] font-bold";
  } else if (step >= pairs.length) {
    statusText = "Checked all pairs — no match found → return []";
    statusClass = "bg-[#fecaca] text-[#b91c1c] font-bold";
  } else {
    statusText = `nums[${ci}] + nums[${cj}] = ${arr[ci]} + ${arr[cj]} = ${arr[ci] + arr[cj]} ≠ ${target} — keep going`;
    statusClass = "bg-[#f3f4f6] text-[#374151]";
  }

  return (
    <div className="border-2 border-[#0a0a0a] p-5 bg-white mt-4">
      <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">
        Interactive trace — target = {target}
      </p>

      <div className="flex gap-2 flex-wrap mb-5">
        {TRACE_EXAMPLES.map((ex, i) => (
          <button key={i} onClick={() => reset(i)}
            className={`font-mono text-xs px-3 py-1.5 border-2 border-[#0a0a0a] font-bold transition-colors ${i === exIdx ? "bg-[#0a0a0a] text-white" : "bg-white hover:bg-[#f3f4f6]"}`}>
            {ex.label}
          </button>
        ))}
      </div>

      {/* Array */}
      <p className="font-mono text-xs text-[#6b7280] mb-2">nums</p>
      <div className="flex gap-2 mb-2">
        {arr.map((num, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1">
            <div className={`w-11 h-11 border-2 flex items-center justify-center font-mono font-bold text-base transition-all duration-300 ${
              isMatch && (idx === ci || idx === cj) ? "bg-[#a3e635] border-[#0a0a0a] scale-110" :
              idx === ci ? "bg-[#dbeafe] border-[#3b82f6] scale-105" :
              idx === cj ? "bg-[#fce7f3] border-[#db2777] scale-105" :
              "bg-white border-[#0a0a0a]"
            }`}>{num}</div>
            <span className="font-mono text-xs text-[#9ca3af]">[{idx}]</span>
          </div>
        ))}
      </div>

      {/* Pointer labels */}
      <div className="flex gap-2 mb-6">
        {arr.map((_, idx) => (
          <div key={idx} className="w-11 flex items-center justify-center">
            {idx === ci && <span className="font-mono text-xs font-bold text-[#3b82f6]">i</span>}
            {idx === cj && <span className="font-mono text-xs font-bold text-[#db2777]">j</span>}
          </div>
        ))}
      </div>

      {/* Current check */}
      {currentPair && (
        <div className="font-mono text-sm border-2 border-dashed border-[#c5bfb5] bg-[#fafaf8] px-4 py-3 mb-5">
          <span className="text-[#6b7280]">checking: </span>
          <span className="text-[#3b82f6] font-bold">nums[{ci}]</span>
          <span> + </span>
          <span className="text-[#db2777] font-bold">nums[{cj}]</span>
          <span> = </span>
          <span className="font-bold">{arr[ci]} + {arr[cj]} = {arr[ci] + arr[cj]}</span>
        </div>
      )}

      <div className={`font-mono text-sm px-4 py-3 border-2 border-[#0a0a0a] mb-5 ${statusClass}`}>
        {statusText}
      </div>

      <div className="flex gap-2">
        <button onClick={() => { if (step < 0) setStep(0); setPlaying((p) => !p); }}
          disabled={isDone && step >= 0}
          className="btn-primary text-sm disabled:opacity-40 disabled:cursor-not-allowed">
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>
        <button onClick={advance} disabled={isDone && step >= 0}
          className="btn-outline text-sm disabled:opacity-40 disabled:cursor-not-allowed">
          Step →
        </button>
        <button onClick={() => reset()} className="btn-outline text-sm">↺ Reset</button>
      </div>

      {step >= 0 && (
        <p className="font-mono text-xs text-[#6b7280] mt-3">
          Checked {Math.min(step + 1, pairs.length)} of {pairs.length} pair{pairs.length !== 1 ? "s" : ""}
          {foundAt >= 0 ? ` — answer found at pair ${foundAt + 1}` : ""}
        </p>
      )}
    </div>
  );
}

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    id: 1,
    title: "Introduce the problem",
    tag: "understand",
    questions: ["What do you think this problem is asking us to do?", "What does the word 'indices' mean — are we returning the numbers, or their positions?"],
    activity: "Turn to your neighbour — read example 1 out loud and explain what the input and output mean.",
    content: (
      <div className="space-y-5">
        <div className="border-2 border-[#0a0a0a]">
          <div className="px-5 pt-4 pb-3 border-b-2 border-[#0a0a0a] flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-[#6b7280]">1.</span>
            <h2 className="text-xl font-black">Two Sum</h2>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#22c55e] text-white ml-1">Easy</span>
          </div>
          <div className="px-5 py-4 space-y-4">
            <p className="text-sm text-[#374151] leading-relaxed">
              Given an array of integers <span className="font-mono font-bold bg-[#f3f4f6] px-1">nums</span> and an integer{" "}
              <span className="font-mono font-bold bg-[#f3f4f6] px-1">target</span>, return the <strong>indices</strong> of the two numbers that add up to target. Exactly one solution always exists.
            </p>
            <div className="space-y-3">
              {[
                { n: 1, input: "nums = [2, 7, 11, 15], target = 9",  output: "[0, 1]", note: "nums[0] + nums[1] = 2 + 7 = 9" },
                { n: 2, input: "nums = [3, 2, 4], target = 6",        output: "[1, 2]", note: "nums[1] + nums[2] = 2 + 4 = 6" },
                { n: 3, input: "nums = [3, 3], target = 6",            output: "[0, 1]", note: "nums[0] + nums[1] = 3 + 3 = 6" },
              ].map((ex) => (
                <div key={ex.n} className="border border-dashed border-[#c5bfb5] p-4 bg-[#fafaf8]">
                  <p className="font-mono text-xs font-bold text-[#6b7280] uppercase tracking-wider mb-2">Example {ex.n}</p>
                  <div className="font-mono text-sm space-y-1">
                    <p><span className="text-[#6b7280]">Input: </span>{ex.input}</p>
                    <p><span className="text-[#6b7280]">Output: </span><span className="font-bold text-[#22c55e]">{ex.output}</span></p>
                    <p className="text-[#6b7280] text-xs">{ex.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Rephrase the problem",
    tag: "understand",
    questions: ["Can someone explain the problem in one sentence, in their own words?", "What's one thing you noticed that might be tricky?"],
    activity: "In pairs: without looking at the slide, write down what goes in and what comes out.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Before writing any code — say what the problem is asking <strong>in your own words</strong>.</p>

        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;I&apos;m given a list of numbers and a target. I need to find two numbers in the list that add up to the target — and tell me <span className="bg-[#a3e635] px-1">where they are</span> in the list, not what they are.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm">a list: <span className="font-bold">[2, 7, 11, 15]</span></p>
            <p className="font-mono text-sm">a number: <span className="font-bold">target = 9</span></p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold text-[#22c55e]">[0, 1]</p>
            <p className="font-mono text-xs text-[#6b7280]">positions, not values</p>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Two things to notice</p>
          <ul className="space-y-2 text-sm text-[#374151]">
            <li className="flex items-start gap-2"><span className="text-[#a3e635] font-bold mt-0.5">→</span>We return the <strong>positions</strong>, not the numbers themselves.</li>
            <li className="flex items-start gap-2"><span className="text-[#a3e635] font-bold mt-0.5">→</span>We can&apos;t use the same element twice — the two positions must be different.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Rough idea of a solution",
    tag: "design",
    questions: ["If you had to solve this with a pen and paper, how would you start?", "What does 'brute force' mean? Is brute force always bad?"],
    activity: "Think-pair-share: before the next slide, tell your partner one approach you'd try.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">We don&apos;t need a perfect solution yet. What&apos;s the <strong>simplest thing</strong> we could try?</p>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white" style={{ boxShadow: "4px 4px 0px #a3e635" }}>
          <p className="font-black text-lg mb-2">Try every possible pair.</p>
          <p className="text-sm text-[#374151]">
            Pick the first number. Try adding it to every other number. If the sum equals the target — done.
            If not, pick the next number and repeat.
          </p>
        </div>

        <p className="text-sm text-[#374151]">For example with <span className="font-mono font-bold bg-[#f3f4f6] px-1">[3, 2, 4]</span> and target <span className="font-mono font-bold bg-[#f3f4f6] px-1">6</span>:</p>

        <div className="space-y-2">
          {[
            { pair: "3 + 2 = 5", match: false, note: "not 6, keep going" },
            { pair: "3 + 4 = 7", match: false, note: "not 6, keep going" },
            { pair: "2 + 4 = 6", match: true,  note: "that's 6! → return their positions [1, 2]" },
          ].map((row, i) => (
            <div key={i} className={`flex items-center gap-4 px-4 py-3 border-2 font-mono text-sm ${row.match ? "border-[#0a0a0a] bg-[#a3e635]" : "border-dashed border-[#c5bfb5] bg-[#fafaf8]"}`}>
              <span className="font-bold w-20 shrink-0">{row.pair}</span>
              <span className={row.match ? "font-bold" : "text-[#6b7280]"}>{row.note}</span>
            </div>
          ))}
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">This is called <strong>brute force</strong> — we check everything. It&apos;s not the fastest approach, but it&apos;s simple and correct. That&apos;s a great place to start.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Work through examples",
    tag: "trace",
    questions: ["How many pairs did we have to check before finding the answer?", "Will the number of pairs always be the same? What affects it?"],
    activity: "In pairs: trace through nums=[3,3], target=6 on paper. How many pairs do you check?",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Let&apos;s trace through every pair for <span className="font-mono font-bold bg-[#f3f4f6] px-1">[3, 2, 4]</span>, target = <span className="font-mono font-bold bg-[#f3f4f6] px-1">6</span>.</p>

        <div className="border-2 border-[#0a0a0a] overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <thead className="bg-[#0a0a0a] text-white">
              <tr>
                <th className="px-4 py-2 text-left">first pick</th>
                <th className="px-4 py-2 text-left">second pick</th>
                <th className="px-4 py-2 text-left">sum</th>
                <th className="px-4 py-2 text-left">equals 6?</th>
              </tr>
            </thead>
            <tbody>
              {[
                { a: "3  (position 0)", b: "2  (position 1)", sum: 5, match: false },
                { a: "3  (position 0)", b: "4  (position 2)", sum: 7, match: false },
                { a: "2  (position 1)", b: "4  (position 2)", sum: 6, match: true  },
              ].map((row, ri) => (
                <tr key={ri} className={row.match ? "bg-[#fef9c3] border-l-4 border-[#a3e635]" : "border-b border-dashed border-[#c5bfb5]"}>
                  <td className="px-4 py-2.5">{row.a}</td>
                  <td className="px-4 py-2.5">{row.b}</td>
                  <td className="px-4 py-2.5 font-bold">{row.sum}</td>
                  <td className={`px-4 py-2.5 font-bold ${row.match ? "" : "text-[#6b7280]"}`}>
                    {row.match ? "YES → return [1, 2] ✓" : "No"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">We checked 3 pairs and found the answer on the third try. The key observation: the second pick always comes <strong>after</strong> the first pick — we never go backwards.</p>
        </div>

        <AnimatedTrace />
      </div>
    ),
  },
  {
    id: 5,
    title: "Realise what we need",
    tag: "build",
    questions: ["From the trace, what three things do we need to write this in code?", "Which of the three do you think will be the trickiest to write?"],
    activity: "Without looking at the code, name the three building blocks to your partner.",
    content: (
      <div className="space-y-5">
        <p className="text-[#374151]">From working through the examples by hand, what did we actually <em>do</em>? Each action maps to a piece of Python syntax.</p>

        {/* Card 1 — Arrays */}
        <div className="border-2 border-[#0a0a0a] overflow-hidden" style={{ boxShadow: "4px 4px 0px #1d4ed8" }}>
          <div className="bg-[#dbeafe] border-b-2 border-[#0a0a0a] px-5 py-3 flex items-center gap-3">
            <span className="font-mono font-black text-xl w-8 h-8 flex items-center justify-center bg-[#1d4ed8] text-white border-2 border-[#0a0a0a] shrink-0">1</span>
            <div>
              <p className="text-xs font-mono text-[#1d4ed8] uppercase tracking-wider font-bold">What we did by hand</p>
              <p className="font-black">We stored the numbers in a list</p>
            </div>
          </div>
          <div className="px-5 py-4 bg-white flex flex-col md:flex-row gap-5 items-start">
            <div className="flex-1">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">By hand we wrote:</p>
              <div className="flex gap-2">
                {[{v:"3",i:0},{v:"2",i:1},{v:"4",i:2}].map(({v,i}) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 border-2 border-[#1d4ed8] bg-[#dbeafe] flex items-center justify-center font-mono font-black text-base">{v}</div>
                    <span className="font-mono text-xs text-[#6b7280]">{i}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-2xl font-black text-[#6b7280] self-center hidden md:block">→</div>
            <div className="flex-1">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">In Python that&apos;s:</p>
              <div className="bg-[#111827] text-[#e5e7eb] font-mono text-sm p-3 rounded-sm">
                <span className="text-[#a3e635]">nums</span> = [3, 2, 4]
              </div>
              <p className="font-mono text-sm font-bold text-[#1d4ed8] mt-2">→ we need: arrays</p>
            </div>
          </div>
        </div>

        {/* Card 2 — For loops */}
        <div className="border-2 border-[#0a0a0a] overflow-hidden" style={{ boxShadow: "4px 4px 0px #9d174d" }}>
          <div className="bg-[#fce7f3] border-b-2 border-[#0a0a0a] px-5 py-3 flex items-center gap-3">
            <span className="font-mono font-black text-xl w-8 h-8 flex items-center justify-center bg-[#9d174d] text-white border-2 border-[#0a0a0a] shrink-0">2</span>
            <div>
              <p className="text-xs font-mono text-[#9d174d] uppercase tracking-wider font-bold">What we did by hand</p>
              <p className="font-black">We went through every pair one by one</p>
            </div>
          </div>
          <div className="px-5 py-4 bg-white flex flex-col md:flex-row gap-5 items-start">
            <div className="flex-1">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">By hand we checked:</p>
              <div className="space-y-1 font-mono text-xs">
                {[["3","2"],["3","4"],["2","4"]].map(([a,b],i)=>(
                  <div key={i} className="flex gap-2 items-center">
                    <span className="w-4 h-4 bg-[#9d174d] text-white flex items-center justify-center text-xs font-bold">{i+1}</span>
                    <span className="border border-[#9d174d] px-1.5 py-0.5 bg-[#fce7f3]">{a}</span>
                    <span>+</span>
                    <span className="border border-[#9d174d] px-1.5 py-0.5 bg-[#fce7f3]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-2xl font-black text-[#6b7280] self-center hidden md:block">→</div>
            <div className="flex-1">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">In Python that&apos;s:</p>
              <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-3 rounded-sm space-y-0.5">
                <p><span className="text-[#a3e635]">for</span> i <span className="text-[#a3e635]">in</span> range(len(nums)):</p>
                <p className="ml-4"><span className="text-[#a3e635]">for</span> j <span className="text-[#a3e635]">in</span> range(i+1, len(nums)):</p>
              </div>
              <p className="font-mono text-sm font-bold text-[#9d174d] mt-2">→ we need: for loops</p>
            </div>
          </div>
        </div>

        {/* Card 3 — If statements */}
        <div className="border-2 border-[#0a0a0a] overflow-hidden" style={{ boxShadow: "4px 4px 0px #166534" }}>
          <div className="bg-[#f0fdf4] border-b-2 border-[#0a0a0a] px-5 py-3 flex items-center gap-3">
            <span className="font-mono font-black text-xl w-8 h-8 flex items-center justify-center bg-[#166534] text-white border-2 border-[#0a0a0a] shrink-0">3</span>
            <div>
              <p className="text-xs font-mono text-[#166534] uppercase tracking-wider font-bold">What we did by hand</p>
              <p className="font-black">We checked: does this pair add up?</p>
            </div>
          </div>
          <div className="px-5 py-4 bg-white flex flex-col md:flex-row gap-5 items-start">
            <div className="flex-1">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">By hand we asked:</p>
              <div className="border-2 border-[#166534] bg-[#f0fdf4] p-3 font-mono text-sm text-center">
                <p>2 + 4 = 6?</p>
                <p className="mt-2 font-black text-[#166534]">YES → write down [1, 2]</p>
              </div>
            </div>
            <div className="text-2xl font-black text-[#6b7280] self-center hidden md:block">→</div>
            <div className="flex-1">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">In Python that&apos;s:</p>
              <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-3 rounded-sm space-y-0.5">
                <p><span className="text-[#a3e635]">if</span> nums[i] + nums[j] == target:</p>
                <p className="ml-4"><span className="text-[#a3e635]">return</span> [i, j]</p>
              </div>
              <p className="font-mono text-sm font-bold text-[#166534] mt-2">→ we need: if statements</p>
            </div>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">That&apos;s the whole solution — <strong>arrays, for loops, if statements</strong>. Nothing else. The next three slides introduce each one.</p>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Introduce: arrays",
    tag: "syntax",
    questions: ["What happens if you try to access nums[10] when the list only has 4 items?", "Why do positions start at 0 and not 1?"],
    activity: "On paper, draw nums=[2,7,11,15] as a row of boxes. Label each box with its index.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">An <strong>array</strong> (called a <em>list</em> in Python) is a way to store multiple values together in one place, in order.</p>

        {/* Code → English translation */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "seen = []", english: "Create an empty list called seen. It has nothing in it yet." },
              { code: "seen = [3, 2, 4]", english: "Create a list called seen that already contains 3, then 2, then 4." },
              { code: "seen[0]", english: "Give me the item at position 0 — the first one." },
              { code: "seen[1]", english: "Give me the item at position 1 — the second one." },
              { code: "len(seen)", english: "How many items are in this list?" },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-sm px-4 py-3 w-56 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">= &quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual diagram */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">seen = [3, 2, 4] — what it looks like</p>
          <div className="flex gap-3 mb-3">
            {[{v:3,i:0},{v:2,i:1},{v:4,i:2}].map(({v,i}) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="w-14 h-14 border-2 border-[#0a0a0a] flex items-center justify-center font-mono font-black text-xl">{v}</div>
                <span className="font-mono text-xs text-[#6b7280]">position {i}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#6b7280]">Each box is one item. The number underneath is its <strong>position</strong> (also called its <strong>index</strong>). Positions always start at 0, not 1.</p>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">In Two Sum, <span className="font-mono font-bold">nums</span> is the array the problem gives us. We also return our answer as a list: <span className="font-mono font-bold">return [i, j]</span> — two positions in a list.</p>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Introduce: for loops",
    tag: "syntax",
    questions: ["Before seeing this, how would you have printed every item in a list of 100 numbers?", "How many times will the loop run for a list of 5 items?"],
    activity: "In pairs: predict the output of range(len([10, 20, 30])) — then run it to check.",
    content: (
      <div className="space-y-4">

        {/* Why it's called a for loop */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-[#fef9c3]">
          <p className="font-mono text-xs text-[#92400e] uppercase tracking-wider font-bold mb-2">Why is it called a "for" loop?</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            Because you&apos;re saying: <strong>&quot;do this, <em>for</em> each item in the list.&quot;</strong><br />
            It&apos;s a direct translation of plain English into code.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div className="bg-white border-2 border-[#0a0a0a] p-3">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-1">In English</p>
              <p>&quot;For each number in my list, print it.&quot;</p>
            </div>
            <div className="bg-white border-2 border-[#0a0a0a] p-3">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-1">In Python</p>
              <p className="font-mono text-sm font-bold">for i in range(len(nums)):</p>
            </div>
          </div>
        </div>

        {/* range(len(nums)) → English */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "len(nums)", english: 'How many items are in nums? For [3, 2, 4] → that\'s 3.' },
              { code: "range(3)", english: "Give me the numbers 0, 1, 2 — one for each position." },
              { code: "range(len(nums))", english: "Give me a number for each position in nums." },
              { code: "for i in range(len(nums)):", english: 'For each position in nums, run the code below. i takes the value 0, then 1, then 2...' },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-56 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">&quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        {/* Basic loop demo */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Watch i change — nums = [3, 2, 4]</p>
          <div className="font-mono text-sm mb-3">
            <p><span className="text-[#a3e635] font-bold">for i in range(len(nums)):</span></p>
            <p className="ml-6 text-[#6b7280]">print(i, nums[i])</p>
          </div>
          <div className="space-y-1">
            {[{i:0,v:3},{i:1,v:2},{i:2,v:4}].map(({i,v})=>(
              <div key={i} className="flex items-center gap-3 font-mono text-sm border border-dashed border-[#c5bfb5] px-3 py-2 bg-[#fafaf8]">
                <span className="text-[#6b7280]">i =</span>
                <span className="font-bold w-4">{i}</span>
                <span className="text-[#6b7280]">→</span>
                <span className="text-[#6b7280]">nums[{i}] =</span>
                <span className="font-bold text-[#1d4ed8]">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-dashed border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-1">Why j starts at i + 1</p>
          <p className="text-sm text-[#374151]">If j started at 0 we&apos;d check the same element against itself. <span className="font-mono font-bold">i + 1</span> ensures j always points to a <strong>different</strong> element that comes after i — no duplicates, no going backwards.</p>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: "Introduce: if statements",
    tag: "syntax",
    questions: ["What is the difference between = and ==?", "What happens if the condition is never true — does the code crash or just skip?"],
    activity: "Turn to your neighbour: explain the difference between = and == in one sentence.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">An <strong>if statement</strong> runs code only when a condition is true. We use it to check whether the current pair adds up to the target.</p>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Structure</p>
          <div className="font-mono text-sm space-y-1">
            <p><span className="text-[#a3e635] font-bold">if</span> <span className="text-[#3b82f6]">condition</span><span className="text-[#a3e635] font-bold">:</span></p>
            <p className="ml-6 text-[#6b7280]">do this — only runs when condition is True</p>
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">In Two Sum</p>
          <div className="font-mono text-sm space-y-1 mb-4">
            <p><span className="text-[#a3e635] font-bold">if nums[i] + nums[j] == target:</span></p>
            <p className="ml-6 text-[#6b7280]">return [i, j]  <span className="text-[#9ca3af]"># found it! stop here.</span></p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#a3e635] border-2 border-[#0a0a0a] p-3">
              <p className="font-mono text-xs font-bold uppercase mb-1">When it&apos;s True</p>
              <p className="text-sm">The two numbers add up to target → <strong>return [i, j]</strong> immediately.</p>
            </div>
            <div className="bg-[#f3f4f6] border-2 border-[#0a0a0a] p-3">
              <p className="font-mono text-xs font-bold uppercase mb-1">When it&apos;s False</p>
              <p className="text-sm">Not a match → loop continues to next pair automatically.</p>
            </div>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">Why we need it: without an if statement, the loop would have no way to <em>decide</em>. It would just run through all pairs and do nothing useful. The if is the moment of judgement.</p>
        </div>
      </div>
    ),
  },
  {
    id: 9,
    title: "Put the code together",
    tag: "code",
    questions: ["Can you explain what each line of the solution does in plain English?", "What does 'return' do — what happens to the loop after we return?"],
    activity: "In pairs: cover the code and try to write it from memory. Then compare.",
    content: (
      <div className="space-y-5">
        <p className="text-[#374151]">We build it one piece at a time. Each step adds one new thing — highlighted in green.</p>

        {/* Stage 1 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 1</span>
            <span className="font-mono text-sm">The whole solution — commented out</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">def two_sum(nums, target):</p>
            <p className="text-[#4b5563]">    # for i in range(len(nums)):</p>
            <p className="text-[#4b5563]">    #     for j in range(i + 1, len(nums)):</p>
            <p className="text-[#4b5563]">    #         if nums[i] + nums[j] == target:</p>
            <p className="text-[#4b5563]">    #             return [i, j]</p>
            <p className="text-[#4b5563]">    # return []</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            Everything is commented out — the <span className="font-mono font-bold">#</span> means Python ignores that line. We can see the whole shape of the solution, and we&apos;ll uncomment one piece at a time.
          </div>
        </div>

        {/* Stage 2 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 2</span>
            <span className="font-mono text-sm">Uncomment the outer for loop</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#9ca3af]">def two_sum(nums, target):</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">    for i in range(len(nums)):</p>
            <p className="text-[#4b5563]">    #     for j in range(i + 1, len(nums)):</p>
            <p className="text-[#4b5563]">    #         if nums[i] + nums[j] == target:</p>
            <p className="text-[#4b5563]">    #             return [i, j]</p>
            <p className="text-[#4b5563]">    # return []</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            <span className="font-mono font-bold">for i in range(len(nums)):</span> — for each position in nums, run the code below. <span className="font-mono font-bold">i</span> is our first pick.
          </div>
        </div>

        {/* Stage 3 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 3</span>
            <span className="font-mono text-sm">Uncomment the inner for loop</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#9ca3af]">def two_sum(nums, target):</p>
            <p className="text-[#9ca3af]">    for i in range(len(nums)):</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">        for j in range(i + 1, len(nums)):</p>
            <p className="text-[#4b5563]">    #         if nums[i] + nums[j] == target:</p>
            <p className="text-[#4b5563]">    #             return [i, j]</p>
            <p className="text-[#4b5563]">    # return []</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            <span className="font-mono font-bold">j</span> starts at <span className="font-mono font-bold">i + 1</span> — the position after i — so we always pick two <strong>different</strong> elements and never repeat a pair.
          </div>
        </div>

        {/* Stage 4 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 4</span>
            <span className="font-mono text-sm">Uncomment the if check and return</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#9ca3af]">def two_sum(nums, target):</p>
            <p className="text-[#9ca3af]">    for i in range(len(nums)):</p>
            <p className="text-[#9ca3af]">        for j in range(i + 1, len(nums)):</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">            if nums[i] + nums[j] == target:</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">                return [i, j]</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">    return []</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            For each pair: does it add up? If yes → <span className="font-mono font-bold">return [i, j]</span> immediately. If no → keep going. <span className="font-mono font-bold">return []</span> is a fallback — the problem guarantees we always find a match.
          </div>
        </div>

        <p className="text-sm text-[#374151] font-medium">The full solution — try running it:</p>
        <PythonEditor defaultCode={`def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))       # [1, 2]
print(two_sum([3, 3], 6))          # [0, 1]`} />
      </div>
    ),
  },
  {
    id: 10,
    title: "Summarise the logic",
    tag: "diagram",
    questions: ["Looking at the flowchart — what happens if no pair adds up to the target?", "Can you trace through the diagram for nums=[3,2,4], target=6?"],
    activity: "Without the slide: draw the flowchart from memory on paper. Compare with a partner.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Here&apos;s the full logic as a flowchart. Every path through the code maps to one of these arrows.</p>

        <div className="border-2 border-[#0a0a0a] p-6 bg-white">
          <div className="flex flex-col items-center gap-0 font-mono text-sm">

            <div className="border-2 border-[#0a0a0a] bg-[#a3e635] px-5 py-2 font-bold">Start</div>
            <div className="w-0.5 h-5 bg-[#0a0a0a]" />

            <div className="border-2 border-[#1d4ed8] bg-[#dbeafe] px-5 py-2 text-center">
              <p className="font-bold">for i in range(len(nums))</p>
              <p className="text-xs text-[#1d4ed8]">pick first number</p>
            </div>
            <div className="w-0.5 h-5 bg-[#0a0a0a]" />

            <div className="border-2 border-[#9d174d] bg-[#fce7f3] px-5 py-2 text-center">
              <p className="font-bold">for j in range(i+1, len(nums))</p>
              <p className="text-xs text-[#9d174d]">pick second number (always after i)</p>
            </div>
            <div className="w-0.5 h-5 bg-[#0a0a0a]" />

            <div className="border-2 border-[#166534] bg-[#f7ffe8] px-5 py-2 text-center">
              <p className="font-bold">nums[i] + nums[j] == target?</p>
            </div>

            <div className="flex gap-10 mt-1">
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-5 bg-[#0a0a0a]" />
                <div className="border-2 border-[#0a0a0a] bg-[#a3e635] px-4 py-2 font-bold">YES</div>
                <div className="w-0.5 h-5 bg-[#0a0a0a]" />
                <div className="border-2 border-[#0a0a0a] px-4 py-2">return [i, j]</div>
                <div className="w-0.5 h-5 bg-[#0a0a0a]" />
                <div className="border-2 border-[#a3e635] bg-[#a3e635] px-4 py-2 font-bold">Done ✓</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-5 bg-[#0a0a0a]" />
                <div className="border-2 border-[#0a0a0a] bg-[#f3f4f6] px-4 py-2 font-bold">NO</div>
                <div className="w-0.5 h-5 bg-[#0a0a0a]" />
                <div className="border-2 border-dashed border-[#9d174d] px-4 py-2 text-xs text-center text-[#9d174d]">next j<br/>(inner loop)</div>
              </div>
            </div>

            <div className="mt-4 border-2 border-dashed border-[#1d4ed8] px-4 py-2 text-xs text-center text-[#1d4ed8]">
              all j exhausted → next i (outer loop)
            </div>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Reading it</p>
          <p className="text-sm text-[#374151]">
            The outer loop controls <span className="font-mono font-bold">i</span>. For each <span className="font-mono font-bold">i</span>, the inner loop runs all values of <span className="font-mono font-bold">j</span>. At every (i, j) pair we ask the question. If YES → stop. If NO → keep going.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 11,
    title: "Apply on a worked example",
    tag: "apply",
    questions: ["Before running it — what do you predict the output will be for nums=[3,3], target=6?", "Can you think of a list where the answer is found on the very last pair?"],
    activity: "Change the input to something new, predict the answer, then run it to verify.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Let&apos;s run the code step by step on <span className="font-mono font-bold bg-[#f3f4f6] px-1">nums = [2, 7, 11, 15]</span>, <span className="font-mono font-bold bg-[#f3f4f6] px-1">target = 9</span>.</p>

        <div className="border-2 border-[#0a0a0a] overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <thead className="bg-[#0a0a0a] text-white">
              <tr>
                <th className="px-3 py-2 text-left">i</th>
                <th className="px-3 py-2 text-left">j</th>
                <th className="px-3 py-2 text-left">nums[i]</th>
                <th className="px-3 py-2 text-left">nums[j]</th>
                <th className="px-3 py-2 text-left">sum</th>
                <th className="px-3 py-2 text-left">== 9?</th>
              </tr>
            </thead>
            <tbody>
              {[
                { i:0, j:1, ni:2,  nj:7,  sum:9,  match:true  },
              ].map((row, ri) => (
                <tr key={ri} className="bg-[#fef9c3] border-l-4 border-[#a3e635]">
                  <td className="px-3 py-2.5">{row.i}</td>
                  <td className="px-3 py-2.5">{row.j}</td>
                  <td className="px-3 py-2.5 font-bold text-[#1d4ed8]">{row.ni}</td>
                  <td className="px-3 py-2.5 font-bold text-[#9d174d]">{row.nj}</td>
                  <td className="px-3 py-2.5 font-bold">{row.sum}</td>
                  <td className="px-3 py-2.5 font-bold">YES → return [0, 1] ✓</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-4 font-mono text-sm space-y-1">
          <p className="text-[#6b7280]"># i = 0, j = 1</p>
          <p><span className="font-bold">nums[0] + nums[1]</span> = 2 + 7 = <span className="font-bold text-[#166534]">9</span></p>
          <p>9 == target (9) → <span className="font-bold text-[#a3e635] bg-[#166534] px-1">return [0, 1]</span></p>
        </div>

        <p className="text-sm text-[#374151]">The answer was found on the very first pair. Now try it yourself — change the input and run it:</p>

        <PythonEditor defaultCode={`def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []

# Try these:
print(two_sum([2, 7, 11, 15], 9))  # [0, 1] — found on first pair
print(two_sum([3, 2, 4], 6))       # [1, 2] — found on third pair
print(two_sum([3, 3], 6))          # [0, 1] — only one pair to check`} />

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">You can solve Two Sum with just <strong>arrays, for loops, and if statements</strong>. The same three things you learned today are enough.</p>
        </div>
      </div>
    ),
  },
];

// ─── Tag colours ─────────────────────────────────────────────────────────────

const TAG_COLORS: Record<string, string> = {
  understand: "bg-[#dbeafe] text-[#1d4ed8]",
  design:     "bg-[#fef9c3] text-[#92400e]",
  trace:      "bg-[#fce7f3] text-[#9d174d]",
  build:      "bg-[#e0e7ff] text-[#3730a3]",
  syntax:     "bg-[#f0fdf4] text-[#166534]",
  code:       "bg-[#a3e635] text-[#0a0a0a]",
  diagram:    "bg-[#f3f4f6] text-[#374151]",
  apply:      "bg-[#fef3c7] text-[#92400e]",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TwoSumPage() {
  const [step, setStep]           = useState(0);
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
            <span>week 2</span>
            <span>/</span>
            <span className="text-[#0a0a0a] font-bold">two sum</span>
          </div>
          <h1 className="text-4xl font-black leading-tight">Two Sum</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">Week 2</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#22c55e] text-white">Easy</span>
            <span className="text-sm text-[#6b7280]">Arrays & Hashing</span>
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
          {[
            "Read the problem and rephrase it — return indices, not values.",
            "Work through examples by hand and identify the 3 things needed: arrays, for loops, if statements.",
            "Understand each piece of syntax and why it's needed here.",
            "Put the code together and trace it on a worked example.",
          ].map((obj, i) => (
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
            {[
              { label: "Loop with index",          syntax: "for i in range(len(nums)):",         example: "nums = [3, 2, 4]\nfor i in range(len(nums)):\n    print(i, nums[i])\n# 0 3 → 1 2 → 2 4" },
              { label: "Nested loops",              syntax: "for i in ...:\n    for j in ...:",   example: "for i in range(3):\n    for j in range(i+1, 3):\n        print(i, j)\n# (0,1) (0,2) (1,2)" },
              { label: "Access by index",           syntax: "nums[i]",                            example: "nums = [10, 20, 30]\nprint(nums[1])  # 20" },
              { label: "Return a list",             syntax: "return [i, j]",                      example: "def find(nums):\n    return [0, 1]  # positions" },
            ].map((item) => (
              <div key={item.label} className="border border-dashed border-[#c5bfb5] p-3">
                <p className="text-xs font-bold text-[#374151] mb-2">{item.label}</p>
                <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-2 mb-2 rounded-sm whitespace-pre">{item.syntax}</div>
                <div className="bg-[#f3f4f6] font-mono text-xs p-2 rounded-sm whitespace-pre text-[#374151]">{item.example}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step navigator */}
      <div className="flex items-center gap-2 mb-6">
        {STEPS.map((s, i) => (
          <button key={s.id} onClick={() => setStep(i)} title={s.title}
            className={`w-8 h-8 border-2 border-[#0a0a0a] font-mono text-xs font-bold transition-all ${
              i === step ? "bg-[#0a0a0a] text-white" :
              i < step   ? "bg-[#a3e635] text-[#0a0a0a]" :
                           "bg-white text-[#6b7280]"
            }`}>{s.id}
          </button>
        ))}
        <span className="ml-2 font-mono text-xs text-[#6b7280]">{step + 1} / {STEPS.length}</span>
      </div>

      {/* Current step */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-5">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#0a0a0a] text-white">Step {current.id}</span>
          <h2 className="text-2xl font-black">{current.title}</h2>
          <span className={`font-mono text-xs font-bold px-2 py-0.5 ml-auto ${TAG_COLORS[current.tag]}`}>{current.tag}</span>
        </div>
        {(current as any).questions && (
          <div className="border-2 border-[#0a0a0a] bg-[#fef9c3] p-4 mb-5">
            <p className="font-mono text-xs font-bold text-[#92400e] uppercase tracking-wider mb-3">Think & discuss</p>
            <div className="space-y-2">
              {(current as any).questions.map((q: string, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="font-mono font-black text-[#92400e] text-lg leading-none mt-0.5">{i + 1}.</span>
                  <p className="font-semibold text-sm text-[#0a0a0a]">{q}</p>
                </div>
              ))}
            </div>
            {(current as any).activity && (
              <div className="mt-3 border-t-2 border-dashed border-[#92400e] pt-3 flex items-start gap-2">
                <span className="font-mono text-xs font-bold text-[#92400e] shrink-0">ACTIVITY:</span>
                <p className="text-xs text-[#374151]">{(current as any).activity}</p>
              </div>
            )}
          </div>
        )}
        {current.content}
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between">
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}
          className="btn-outline text-sm disabled:opacity-30">
          ← Previous
        </button>
        <div className="flex gap-1">
          {STEPS.map((_, i) => (
            <div key={i} className={`w-2 h-2 border border-[#0a0a0a] ${i <= step ? "bg-[#a3e635]" : "bg-white"}`} />
          ))}
        </div>
        {step < STEPS.length - 1
          ? <button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} className="btn-primary text-sm">Next →</button>
          : <Link href="/lesson-plans/defanging-ip" className="btn-primary text-sm">Week 4: Defanging an IP →</Link>
        }
      </div>
    </div>
  );
}
