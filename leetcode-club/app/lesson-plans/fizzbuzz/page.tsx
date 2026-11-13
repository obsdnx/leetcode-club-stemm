"use client";

import { useState } from "react";
import Link from "next/link";
import PythonEditor from "../../components/PythonEditor";

// ─── Tag colours ─────────────────────────────────────────────────────────────

const TAG_COLORS: Record<string, string> = {
  understand: "bg-[#dbeafe] text-[#1d4ed8]",
  syntax:     "bg-[#f0fdf4] text-[#166534]",
  trace:      "bg-[#fce7f3] text-[#9d174d]",
  build:      "bg-[#e0e7ff] text-[#3730a3]",
  code:       "bg-[#a3e635] text-[#0a0a0a]",
  practice:   "bg-[#fef3c7] text-[#92400e]",
};

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    id: 1,
    title: "Introduce the problem",
    tag: "understand",
    questions: [
      "Have you heard of FizzBuzz before? What do you think it does?",
      "What does it mean for a number to be 'divisible by 3'?",
    ],
    activity: "Turn to your neighbour — say out loud which numbers from 1 to 15 are divisible by 3.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed mb-4">
            For every number from <span className="font-mono font-bold bg-[#f3f4f6] px-1">1</span> to <span className="font-mono font-bold bg-[#f3f4f6] px-1">n</span>:
          </p>
          <ul className="space-y-2 text-sm text-[#374151]">
            <li className="flex items-center gap-3 p-3 border-2 border-[#0a0a0a] bg-[#dbeafe]">
              <span className="font-mono font-black w-6 text-center">3×</span>
              <span>If the number is divisible by <strong>3</strong> → print <span className="font-mono font-bold">&quot;Fizz&quot;</span></span>
            </li>
            <li className="flex items-center gap-3 p-3 border-2 border-[#0a0a0a] bg-[#fce7f3]">
              <span className="font-mono font-black w-6 text-center">5×</span>
              <span>If the number is divisible by <strong>5</strong> → print <span className="font-mono font-bold">&quot;Buzz&quot;</span></span>
            </li>
            <li className="flex items-center gap-3 p-3 border-2 border-[#0a0a0a] bg-[#a3e635]">
              <span className="font-mono font-black w-6 text-center">15×</span>
              <span>If the number is divisible by <strong>both 3 and 5</strong> → print <span className="font-mono font-bold">&quot;FizzBuzz&quot;</span></span>
            </li>
            <li className="flex items-center gap-3 p-3 border-2 border-dashed border-[#c5bfb5] bg-[#fafaf8]">
              <span className="font-mono font-black w-6 text-center">—</span>
              <span>Otherwise → print the number itself</span>
            </li>
          </ul>
        </div>

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Expected output for 1 → 15</p>
          <div className="flex flex-wrap gap-2 font-mono text-sm">
            {[
              {n:1,out:"1"},{n:2,out:"2"},{n:3,out:"Fizz"},{n:4,out:"4"},{n:5,out:"Buzz"},
              {n:6,out:"Fizz"},{n:7,out:"7"},{n:8,out:"8"},{n:9,out:"Fizz"},{n:10,out:"Buzz"},
              {n:11,out:"11"},{n:12,out:"Fizz"},{n:13,out:"13"},{n:14,out:"14"},{n:15,out:"FizzBuzz"},
            ].map(({n, out}) => (
              <div key={n} className={`flex flex-col items-center border-2 px-2 py-1 ${
                out === "FizzBuzz" ? "border-[#0a0a0a] bg-[#a3e635] font-bold" :
                out === "Fizz"     ? "border-[#1d4ed8] bg-[#dbeafe]" :
                out === "Buzz"     ? "border-[#9d174d] bg-[#fce7f3]" :
                                     "border-dashed border-[#c5bfb5] bg-white"
              }`}>
                <span className="text-xs text-[#6b7280]">{n}</span>
                <span className="font-bold text-xs">{out}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Rephrase the problem",
    tag: "understand",
    questions: [
      "In your own words — what does the program need to do?",
      "What goes in? What comes out?",
    ],
    activity: "In pairs: without looking at the slide, explain FizzBuzz to your partner in two sentences.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Go through every number from 1 to n. For each number, decide what to print based on whether it divides evenly by 3, 5, or both.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">n = 15</p>
            <p className="font-mono text-xs text-[#6b7280]">(how far to count)</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">1, 2, Fizz, 4, Buzz...</p>
            <p className="font-mono text-xs text-[#6b7280]">(one line per number)</p>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">New thing to learn: how do we check if a number divides evenly? That&apos;s what the <strong>modulo operator</strong> does. Next slide.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: modulo %",
    tag: "syntax",
    questions: [
      "What do you think 10 % 3 gives you?",
      "If n % 5 == 0 is True, what does that tell us about n?",
    ],
    activity: "Volunteer: explain modulo on the board — what does 10 ÷ 3 give you, and what's left over? Then in pairs: predict the result of 15 % 3, 15 % 5, 7 % 3 without running it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">The <strong>%</strong> operator (called <em>modulo</em>) gives you the <strong>remainder</strong> after dividing. If the remainder is 0, the number divides evenly.</p>

        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "10 % 3",    english: "10 divided by 3 leaves a remainder of 1.",        result: "→ 1" },
              { code: "9 % 3",     english: "9 divided by 3 leaves no remainder.",              result: "→ 0 ✓ divisible" },
              { code: "10 % 5",    english: "10 divided by 5 leaves no remainder.",             result: "→ 0 ✓ divisible" },
              { code: "7 % 5",     english: "7 divided by 5 leaves a remainder of 2.",          result: "→ 2" },
              { code: "n % 3 == 0", english: "n divides evenly by 3 — no remainder.",          result: "True/False" },
            ].map(({ code, english, result }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-44 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex-1 flex items-center">&quot;{english}&quot;</div>
                <div className="px-4 py-3 font-mono text-xs font-bold text-[#166534] flex items-center shrink-0">{result}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Applied to FizzBuzz</p>
          <div className="space-y-2 font-mono text-sm">
            {[
              { check: "i % 3 == 0", means: 'i is divisible by 3 → print "Fizz"', color: "bg-[#dbeafe]" },
              { check: "i % 5 == 0", means: 'i is divisible by 5 → print "Buzz"', color: "bg-[#fce7f3]" },
              { check: "i % 15 == 0", means: 'i is divisible by both → print "FizzBuzz"', color: "bg-[#a3e635]" },
            ].map(({ check, means, color }) => (
              <div key={check} className={`flex items-center gap-4 p-3 border-2 border-[#0a0a0a] ${color}`}>
                <span className="font-bold w-36 shrink-0">{check}</span>
                <span className="text-sm">{means}</span>
              </div>
            ))}
          </div>
        </div>

        <PythonEditor defaultCode={`# Try the modulo operator
print(9 % 3)   # 0 — divisible
print(10 % 3)  # 1 — not divisible
print(15 % 5)  # 0 — divisible
print(15 % 15) # 0 — divisible by both`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: elif and else",
    tag: "syntax",
    questions: [
      "What's the difference between if and elif?",
      "What does else mean — when does it run?",
    ],
    activity: "In pairs: draw the decision tree — 4 boxes, one for each possible output.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">FizzBuzz has <strong>four possible outcomes</strong>. We need a way to chain conditions. That&apos;s what <strong>elif</strong> and <strong>else</strong> are for.</p>

        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Code → English</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { code: "if condition:",    english: "Check this first. If true, run the block below." },
              { code: "elif condition:",  english: "Otherwise, check this next. Only checked if the first if was false." },
              { code: "else:",            english: "If nothing above was true, run this. The fallback." },
            ].map(({ code, english }) => (
              <div key={code} className="flex items-stretch">
                <div className="bg-[#111827] text-[#a3e635] font-mono text-xs px-4 py-3 w-44 shrink-0 flex items-center">{code}</div>
                <div className="px-4 py-3 text-sm text-[#374151] flex items-center">&quot;{english}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decision tree */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-4">For each number i — which path do we take?</p>
          <div className="flex flex-col items-center font-mono text-xs gap-0">
            <div className="border-2 border-[#0a0a0a] bg-[#fef9c3] px-4 py-2 font-bold">i % 15 == 0?</div>
            <div className="flex gap-10 mt-1">
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-4 bg-[#a3e635]" />
                <div className="border-2 border-[#0a0a0a] bg-[#a3e635] px-3 py-1 font-bold">YES</div>
                <div className="w-0.5 h-4 bg-[#0a0a0a]" />
                <div className="border-2 border-[#0a0a0a] px-3 py-1">print(&quot;FizzBuzz&quot;)</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-4 bg-[#6b7280]" />
                <div className="border-2 border-[#6b7280] bg-[#f3f4f6] px-3 py-1 text-[#6b7280]">NO → i % 3 == 0?</div>
                <div className="flex gap-6 mt-1">
                  <div className="flex flex-col items-center">
                    <div className="w-0.5 h-4 bg-[#1d4ed8]" />
                    <div className="border-2 border-[#1d4ed8] bg-[#dbeafe] px-2 py-1 font-bold text-[#1d4ed8]">YES</div>
                    <div className="w-0.5 h-4 bg-[#0a0a0a]" />
                    <div className="border-2 border-[#0a0a0a] px-2 py-1">print(&quot;Fizz&quot;)</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-0.5 h-4 bg-[#6b7280]" />
                    <div className="border-2 border-[#6b7280] bg-[#f3f4f6] px-2 py-1 text-[#6b7280]">NO → i % 5 == 0?</div>
                    <div className="flex gap-4 mt-1">
                      <div className="flex flex-col items-center">
                        <div className="w-0.5 h-4 bg-[#9d174d]" />
                        <div className="border-2 border-[#9d174d] bg-[#fce7f3] px-2 py-1 font-bold text-[#9d174d]">YES</div>
                        <div className="w-0.5 h-4 bg-[#0a0a0a]" />
                        <div className="border-2 border-[#0a0a0a] px-2 py-1">print(&quot;Buzz&quot;)</div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-0.5 h-4 bg-[#6b7280]" />
                        <div className="border-2 border-dashed border-[#6b7280] bg-[#fafaf8] px-2 py-1 text-[#6b7280]">NO (else)</div>
                        <div className="w-0.5 h-4 bg-[#0a0a0a]" />
                        <div className="border-2 border-[#0a0a0a] px-2 py-1">print(i)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Put the code together",
    tag: "code",
    questions: [
      "Why do we check % 15 first, before % 3 and % 5?",
      "What would happen if we checked % 3 first?",
    ],
    activity: "Cover the code. Try to write FizzBuzz from memory on paper. Compare with your neighbour.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time — each stage adds one new line.</p>

        {/* Stage 1 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 1</span>
            <span className="font-mono text-sm">Loop through 1 to 15</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">for i in range(1, 16):</p>
            <p className="text-[#4b5563] ml-4">    # ...</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            <span className="font-mono font-bold">range(1, 16)</span> gives 1, 2, 3 … 15. (range stops <em>before</em> the second number, so we write 16 to include 15.)
          </div>
        </div>

        {/* Stage 2 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 2</span>
            <span className="font-mono text-sm">Check FizzBuzz first (divisible by both)</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#9ca3af]">for i in range(1, 16):</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">    if i % 15 == 0:</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">        print(&quot;FizzBuzz&quot;)</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            Check FizzBuzz <strong>first</strong> — if we checked % 3 first, 15 would print &quot;Fizz&quot; and never reach FizzBuzz.
          </div>
        </div>

        {/* Stage 3 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 3</span>
            <span className="font-mono text-sm">Add Fizz and Buzz</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#9ca3af]">for i in range(1, 16):</p>
            <p className="text-[#9ca3af]">    if i % 15 == 0:</p>
            <p className="text-[#9ca3af]">        print(&quot;FizzBuzz&quot;)</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">    elif i % 3 == 0:</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">        print(&quot;Fizz&quot;)</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">    elif i % 5 == 0:</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">        print(&quot;Buzz&quot;)</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            <span className="font-mono font-bold">elif</span> means &quot;otherwise, if&quot;. It only runs if everything above it was false.
          </div>
        </div>

        {/* Stage 4 */}
        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] text-[#0a0a0a]">Step 4</span>
            <span className="font-mono text-sm">Add the else — print the number itself</span>
          </div>
          <div className="p-4 bg-[#111827] font-mono text-sm space-y-0.5">
            <p className="text-[#9ca3af]">for i in range(1, 16):</p>
            <p className="text-[#9ca3af]">    if i % 15 == 0:</p>
            <p className="text-[#9ca3af]">        print(&quot;FizzBuzz&quot;)</p>
            <p className="text-[#9ca3af]">    elif i % 3 == 0:</p>
            <p className="text-[#9ca3af]">        print(&quot;Fizz&quot;)</p>
            <p className="text-[#9ca3af]">    elif i % 5 == 0:</p>
            <p className="text-[#9ca3af]">        print(&quot;Buzz&quot;)</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">    else:</p>
            <p className="text-[#a3e635] font-bold bg-[#1a2a0a] px-2 py-0.5 -mx-2">        print(i)</p>
          </div>
          <div className="px-4 py-3 bg-[#f7ffe8] border-t-2 border-dashed border-[#a3e635] text-sm">
            <span className="font-mono font-bold">else</span> is the fallback — if none of the conditions above matched, just print the number.
          </div>
        </div>

        <PythonEditor defaultCode={`for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`} />
      </div>
    ),
  },
  {
    id: 6,
    title: "Now try it yourself",
    tag: "practice",
    questions: [
      "Without looking — can you write FizzBuzz from scratch?",
      "What's the most important thing to get right for it to work?",
    ],
    activity: "Everyone closes the lesson and writes FizzBuzz from memory. First person done explains their solution to the group.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5 bg-[#fef9c3]">
          <p className="font-mono text-xs text-[#92400e] uppercase tracking-wider font-bold mb-2">Your turn — similar difficulty</p>
          <p className="text-lg font-black">OddBuzz</p>
          <p className="text-sm text-[#374151] mt-2 leading-relaxed">
            For every number from 1 to 20:<br />
            — if the number is <strong>odd and divisible by 3</strong> → print <span className="font-mono font-bold">&quot;OddBuzz&quot;</span><br />
            — if the number is just <strong>odd</strong> → print <span className="font-mono font-bold">&quot;Odd&quot;</span><br />
            — if the number is just <strong>divisible by 3</strong> → print <span className="font-mono font-bold">&quot;Buzz&quot;</span><br />
            — otherwise → print the number
          </p>
        </div>

        <div className="border-2 border-[#0a0a0a]">
          <div className="bg-[#0a0a0a] text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">Hints — only peek if stuck</div>
          <div className="divide-y-2 divide-dashed divide-[#c5bfb5]">
            {[
              { q: "How do you check if a number is odd?",         hint: "i % 2 != 0" },
              { q: "How do you combine two conditions?",            hint: "if i % 2 != 0 and i % 3 == 0:" },
              { q: "Which condition do you check first and why?",   hint: "The combined one — same reason as FizzBuzz" },
            ].map(({ q, hint }) => (
              <div key={q} className="flex items-stretch">
                <div className="px-4 py-3 text-sm text-[#374151] flex-1">{q}</div>
                <div className="bg-[#f3f4f6] font-mono text-xs px-4 py-3 w-56 shrink-0 flex items-center text-[#6b7280]">hint: {hint}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Expected output for 1 → 10</p>
          <div className="flex flex-wrap gap-2 font-mono text-sm">
            {[
              {n:1,out:"Odd"},{n:2,out:"2"},{n:3,out:"Buzz"},{n:4,out:"4"},{n:5,out:"Odd"},
              {n:6,out:"Buzz"},{n:7,out:"Odd"},{n:8,out:"8"},{n:9,out:"OddBuzz"},{n:10,out:"10"},
            ].map(({n, out}) => (
              <div key={n} className={`flex flex-col items-center border-2 px-2 py-1 ${
                out === "OddBuzz" ? "border-[#0a0a0a] bg-[#a3e635] font-bold" :
                out === "Odd"     ? "border-[#1d4ed8] bg-[#dbeafe]" :
                out === "Buzz"    ? "border-[#9d174d] bg-[#fce7f3]" :
                                    "border-dashed border-[#c5bfb5] bg-white"
              }`}>
                <span className="text-xs text-[#6b7280]">{n}</span>
                <span className="font-bold text-xs">{out}</span>
              </div>
            ))}
          </div>
        </div>

        <PythonEditor defaultCode={`# OddBuzz — write it yourself!
# For every number from 1 to 20:
# - odd AND divisible by 3 → "OddBuzz"
# - just odd               → "Odd"
# - just divisible by 3    → "Buzz"
# - otherwise              → print the number

for i in range(1, 21):
    # your code here
    pass`} />
      </div>
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function FizzBuzzPage() {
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
            <span className="text-[#0a0a0a] font-bold">fizzbuzz</span>
          </div>
          <h1 className="text-4xl font-black leading-tight">FizzBuzz</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">Week 2</span>
            <span className="text-sm text-[#6b7280]">Loops · Modulo · elif</span>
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
            "Use a for loop with range(1, n) to count from 1 to n.",
            "Use the modulo operator % to check if a number divides evenly.",
            "Chain conditions with if, elif, and else.",
            "Understand why order matters when checking conditions.",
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
              { label: "range with start",  syntax: "range(1, 16)",                              example: "# gives 1, 2, 3 ... 15" },
              { label: "Modulo",            syntax: "9 % 3  # → 0\n10 % 3 # → 1",               example: "# 0 means divisible" },
              { label: "if / elif / else",  syntax: "if x:\n    ...\nelif y:\n    ...\nelse:\n    ...", example: "# only one block runs" },
              { label: "FizzBuzz check",    syntax: "if i % 15 == 0:\n    print('FizzBuzz')",   example: "# check 15 before 3 or 5!" },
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
          {STEPS.map((_, i) => (
            <div key={i} className={`w-2 h-2 border border-[#0a0a0a] ${i <= step ? "bg-[#a3e635]" : "bg-white"}`} />
          ))}
        </div>
        {step < STEPS.length - 1
          ? <button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} className="btn-primary text-sm">Next →</button>
          : <Link href="/lesson-plans/two-sum" className="btn-primary text-sm">Week 3: Two Sum →</Link>
        }
      </div>
    </div>
  );
}
