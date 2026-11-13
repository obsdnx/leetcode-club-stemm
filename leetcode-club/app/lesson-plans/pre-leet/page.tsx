"use client";

import { useState } from "react";
import Link from "next/link";
import PythonEditor from "../../components/PythonEditor";

// ─── Tag colours ─────────────────────────────────────────────────────────────

const TAG_COLORS: Record<string, string> = {
  concept:  "bg-[#dbeafe] text-[#1d4ed8]",
  problem:  "bg-[#fef9c3] text-[#92400e]",
  syntax:   "bg-[#f0fdf4] text-[#166534]",
  practice: "bg-[#fce7f3] text-[#9d174d]",
};

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    id: 1,
    title: "Storing your grades",
    tag: "problem",
    questions: ["What would you do if you had 100 grades to store?", "What does 'zeroth_number' tell you about how counting works in code?"],
    activity: "Turn to your neighbour: if grades started at 1 instead of 0, what would change?",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5 bg-[#fef9c3]">
          <p className="font-mono text-xs text-[#92400e] uppercase tracking-wider font-bold mb-2">The goal</p>
          <p className="text-lg font-black">Calculate your grade average.</p>
          <p className="text-sm text-[#374151] mt-2">You have four grades. You want to write code that adds them up and tells you your average.</p>
        </div>

        <p className="text-sm text-[#374151]">We&apos;ll store the grades like this — one variable each, named by position:</p>

        <div className="border-2 border-[#0a0a0a] p-5 bg-[#111827] font-mono text-sm space-y-0.5">
          <p className="text-[#6b7280]"># we will store the average here</p>
          <p className="text-[#9ca3af]">average = 0</p>
          <p className="text-[#9ca3af] mt-3">zeroth_number = 5</p>
          <p className="text-[#9ca3af]">first_number  = 68</p>
          <p className="text-[#9ca3af]">second_number = 78</p>
          <p className="text-[#9ca3af]">third_number  = 67</p>
        </div>

        {/* Code → English */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "average = 0",         english: 'Create a box called "average". Start it at 0. We\'ll fill it in later.' },
              { code: "zeroth_number = 5",   english: 'Create a box called "zeroth_number". Put the value 5 in it.' },
              { code: "first_number = 68",   english: 'Create a box called "first_number". Put 68 in it.' },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-56 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">&quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">What these variables look like</p>
          <div className="flex gap-3 flex-wrap">
            {[
              { name: "zeroth_number", v: 5 },
              { name: "first_number",  v: 68 },
              { name: "second_number", v: 78 },
              { name: "third_number",  v: 67 },
            ].map(({ name, v }) => (
              <div key={name} className="flex flex-col items-center gap-1">
                <span className="font-mono text-xs text-[#6b7280] text-center">{name}</span>
                <div className="w-12 h-12 border-2 border-[#0a0a0a] flex items-center justify-center font-mono font-black text-lg bg-[#dbeafe]">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <PythonEditor defaultCode={`average = 0

zeroth_number = 5
first_number  = 68
second_number = 78
third_number  = 67

print(zeroth_number)
print(first_number)`} />
      </div>
    ),
  },
  {
    id: 2,
    title: "Put the grades in a list",
    tag: "syntax",
    questions: ["What is grades[0]? What is grades[3]?", "If you added a 5th grade, how would you access it?"],
    activity: "In pairs: without running it, predict what print(grades[2]) outputs.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Four separate variables work, but they&apos;re hard to loop through — they all have different names. Instead, put them all in one <strong>list</strong>:</p>

        <div className="border-2 border-[#0a0a0a] p-5 bg-[#111827] font-mono text-sm space-y-0.5">
          <p className="text-[#6b7280]"># one variable, all four grades</p>
          <p className="text-[#a3e635] font-bold">grades = [5, 68, 78, 67]</p>
        </div>

        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "grades = [5, 68, 78, 67]", english: "One list holding all four grades in order." },
              { code: "grades[0]",                english: "Give me the item at position 0 — that's 5 (zeroth grade)." },
              { code: "grades[1]",                english: "Give me the item at position 1 — that's 68 (first grade)." },
              { code: "grades[3]",                english: "Give me the item at position 3 — that's 67 (last grade)." },
              { code: "len(grades)",              english: "How many items in this list? → 4." },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-60 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">&quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">grades = [5, 68, 78, 67]</p>
          <div className="flex gap-3 mb-2">
            {[{v:5,i:0},{v:68,i:1},{v:78,i:2},{v:67,i:3}].map(({v,i})=>(
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 border-2 border-[#0a0a0a] flex items-center justify-center font-mono font-black text-base">{v}</div>
                <span className="font-mono text-xs text-[#1d4ed8] font-bold">grades[{i}]</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#6b7280]">Positions always start at 0 — that&apos;s why the first one is <span className="font-mono font-bold">grades[0]</span>, not grades[1].</p>
        </div>

        <PythonEditor defaultCode={`grades = [5, 68, 78, 67]

print(grades[0])   # 5
print(grades[1])   # 68
print(len(grades)) # 4`} />
      </div>
    ),
  },
  {
    id: 3,
    title: "For loop — go through every grade",
    tag: "syntax",
    questions: ["Why do we write range(len(grades)) instead of just range(4)?", "How many times will the loop run?"],
    activity: "On paper, trace through the loop step by step — write i = 0, grades[0] = ..., i = 1, ...",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5 bg-[#fef9c3]">
          <p className="font-mono text-xs text-[#92400e] font-bold uppercase tracking-wider mb-1">Why it&apos;s called a &quot;for&quot; loop</p>
          <p className="text-sm text-[#374151]">You&apos;re saying: <strong>&quot;do this, <em>for</em> each item in the list.&quot;</strong> The word <em>for</em> is literally in the code.</p>
        </div>

        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "len(grades)",                  english: "How many grades are there? → 4" },
              { code: "range(4)",                     english: "Give me: 0, 1, 2, 3 — one number per position." },
              { code: "range(len(grades))",           english: "Give me one number per position in grades." },
              { code: "for i in range(len(grades)):", english: "For each position i in grades, run the code below." },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-64 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">&quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Watch i go through every grade</p>
          <div className="font-mono text-sm mb-3 bg-[#111827] p-3 rounded-sm">
            <p className="text-[#a3e635]">for i in range(len(grades)):</p>
            <p className="ml-6 text-[#e5e7eb]">print(grades[i])</p>
          </div>
          <div className="space-y-1">
            {[{i:0,v:5},{i:1,v:68},{i:2,v:78},{i:3,v:67}].map(({i,v})=>(
              <div key={i} className="flex items-center gap-3 font-mono text-sm border border-dashed border-[#c5bfb5] px-3 py-2 bg-[#fafaf8]">
                <span className="text-[#6b7280]">i =</span>
                <span className="font-bold w-4">{i}</span>
                <span className="text-[#6b7280]">→ grades[{i}] =</span>
                <span className="font-bold text-[#1d4ed8]">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <PythonEditor defaultCode={`grades = [5, 68, 78, 67]

for i in range(len(grades)):
    print(grades[i])

# The loop visits every grade, one by one`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "Calculate the average",
    tag: "syntax",
    questions: ["Why does total start at 0? What would happen if it started at 10?", "What would happen if we forgot to divide at the end?"],
    activity: "In pairs: trace through the loop on paper, writing down total after each step.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Now we use the loop to add up all the grades, then divide by how many there are.</p>

        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "total = 0",                     english: 'Start a running total at zero. We\'ll add each grade to it.' },
              { code: "total = total + grades[i]",     english: "Each time through the loop: add this grade to the total so far." },
              { code: "average = total / len(grades)", english: "Once all grades are added, divide by the number of grades." },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-64 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">&quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Watch total grow — grades = [5, 68, 78, 67]</p>
          <div className="space-y-1">
            {[
              { i:0, grade:5,  total:5,   note:"0 + 5 = 5" },
              { i:1, grade:68, total:73,  note:"5 + 68 = 73" },
              { i:2, grade:78, total:151, note:"73 + 78 = 151" },
              { i:3, grade:67, total:218, note:"151 + 67 = 218" },
            ].map(({i, grade, total, note})=>(
              <div key={i} className="flex items-center gap-3 font-mono text-sm border border-dashed border-[#c5bfb5] px-3 py-2 bg-[#fafaf8]">
                <span className="text-[#6b7280] text-xs">loop {i+1}:</span>
                <span className="text-[#6b7280]">grades[{i}] = </span>
                <span className="font-bold text-[#1d4ed8] w-6">{grade}</span>
                <span className="text-[#6b7280]">→ total =</span>
                <span className="font-bold text-[#166534]">{total}</span>
                <span className="text-[#9ca3af] text-xs ml-auto">({note})</span>
              </div>
            ))}
            <div className="flex items-center gap-3 font-mono text-sm border-2 border-[#a3e635] bg-[#f7ffe8] px-3 py-2 mt-1">
              <span className="font-bold">average = 218 / 4 =</span>
              <span className="font-bold text-[#166534] text-base">54.5</span>
            </div>
          </div>
        </div>

        <PythonEditor defaultCode={`grades = [5, 68, 78, 67]

average = 0
total = 0

for i in range(len(grades)):
    total = total + grades[i]

average = total / len(grades)
print(average)  # 54.5`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Store it and check it",
    tag: "practice",
    questions: ["If average is exactly 10, which message prints?", "Can you change the grades so the other message prints?"],
    activity: "Breakout: change the grades list so it prints 'May Allah facilitate your affairs'. What grades did you use?",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">We can both store the result in <span className="font-mono font-bold">average</span> <em>and</em> print a message based on it.</p>

        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: 'print("Your average:", average)',         english: "Print the word 'Your average:' followed by the number." },
              { code: "if average < 10:",                                   english: "If the average is below 10, run the code below." },
              { code: '    print("May Allah facilitate...")',              english: "Print this — only runs when average is below 10." },
              { code: "if average >= 10:",                                 english: "If the average is 10 or above, run this instead." },
              { code: '    print("Allahuma barik!")',                      english: "Print this — only runs when average is 10 or above." },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-72 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">&quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        {/* Conditional diagram */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">The if statement as a conditional</p>
          <div className="flex flex-col items-center font-mono text-sm gap-0">
            <div className="border-2 border-[#0a0a0a] bg-[#fef9c3] px-5 py-2 font-bold text-center">
              average = ?
            </div>
            <div className="w-0.5 h-5 bg-[#0a0a0a]" />
            <div className="border-2 border-[#0a0a0a] bg-[#f3f4f6] px-5 py-2 font-bold text-center">
              is average &lt; 10?
            </div>
            <div className="flex gap-16 mt-1 w-full justify-center">
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-5 bg-[#ef4444]" />
                <div className="border-2 border-[#ef4444] bg-[#fef2f2] px-3 py-1 text-xs font-bold text-[#ef4444]">YES (below 10)</div>
                <div className="w-0.5 h-5 bg-[#ef4444]" />
                <div className="border-2 border-[#0a0a0a] bg-[#fef2f2] px-3 py-2 text-xs text-center max-w-36">
                  &quot;May Allah facilitate your affairs&quot;
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-5 bg-[#166534]" />
                <div className="border-2 border-[#166534] bg-[#f0fdf4] px-3 py-1 text-xs font-bold text-[#166534]">NO (10 or above)</div>
                <div className="w-0.5 h-5 bg-[#166534]" />
                <div className="border-2 border-[#0a0a0a] bg-[#f0fdf4] px-3 py-2 text-xs text-center max-w-36">
                  &quot;Allahuma barik!&quot;
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4 text-sm">
          <p className="font-medium"><span className="font-mono font-bold">average</span> holds the value so we can use it again anywhere — in a print, in an if check, or both. We store it once, use it many times.</p>
        </div>

        <p className="text-sm text-[#374151] font-medium">The full solution — try changing the grades and see what message you get:</p>
        <PythonEditor defaultCode={`grades = [5, 68, 78, 67]

average = 0
total = 0

for i in range(len(grades)):
    total = total + grades[i]

average = total / len(grades)

print("Your average:", average)

if average < 10:
    print("May Allah facilitate your affairs")

if average >= 10:
    print("Allahuma barik!")

# Try grades that average below 10:
# grades = [5, 3, 8, 2]`} />
      </div>
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PreLeetPage() {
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
            <span className="text-[#0a0a0a] font-bold">pre-leet</span>
          </div>
          <h1 className="text-4xl font-black leading-tight">Pre-LeetCode</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">Week 0</span>
            <span className="text-sm text-[#6b7280]">Python fundamentals</span>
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
            "Store numbers in variables and in a list.",
            "Read items from a list using an index (grades[0], grades[1] ...).",
            "Write a for loop to go through every item in a list.",
            "Use a loop to calculate a total, then divide to get an average.",
            "Store a result and use an if statement to check it.",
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
              { label: "Declare a list",    syntax: "grades = [5, 68, 78, 67]",                 example: "# one variable, four values" },
              { label: "Read by index",     syntax: "grades[0]  # → 5\ngrades[1]  # → 68",     example: "# positions start at 0" },
              { label: "Length of a list",  syntax: "len(grades)  # → 4",                        example: "# how many items" },
              { label: "For loop + total",  syntax: "total = 0\nfor i in range(len(grades)):\n    total = total + grades[i]", example: "# adds up every item" },
            ].map((item) => (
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
          : <Link href="/lesson-plans/contains-duplicate" className="btn-primary text-sm">Week 1: Contains Duplicate →</Link>
        }
      </div>
    </div>
  );
}
