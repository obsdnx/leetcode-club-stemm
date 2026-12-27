"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Trace data for num = 14 ─────────────────────────────────────────────────

const TRACE = (() => {
  let num = 14;
  const rows: { step: number; before: number; even: boolean; after: number }[] = [];
  let step = 0;
  while (num > 0) {
    const even = num % 2 === 0;
    const after = even ? Math.floor(num / 2) : num - 1;
    step += 1;
    rows.push({ step, before: num, even, after });
    num = after;
  }
  return rows;
})();

// ─── Category 1: LeetCode problems ───────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "231",
    title: "Power of Two",
    url: "https://leetcode.com/problems/power-of-two/",
    task: <>Is <span className="font-mono font-bold">n</span> a power of two (1, 2, 4, 8, 16, …)? Keep halving <span className="font-mono font-bold">n</span> while it&apos;s even. If you end up at exactly 1, the answer is True.</>,
    example: "n = 16  →  True        n = 6  →  False",
    hints: [
      { q: "When do you keep going?", hint: "while n % 2 == 0:" },
      { q: "What do you do each turn?", hint: "n = n // 2" },
      { q: "Why does the starter check n <= 0 first?", hint: "0 % 2 == 0 and 0 // 2 == 0 — loops forever!" },
    ],
    starter: `n = 16

if n <= 0:
    print(False)   # 0 and negatives are never powers of two
else:
    # your code here — keep halving while n is even

    print(n == 1)  # should print True for 16, False for 6`,
  },
  {
    num: "326",
    title: "Power of Three",
    url: "https://leetcode.com/problems/power-of-three/",
    task: <>Same idea as Power of Two — but divide by <strong>3</strong>. Is <span className="font-mono font-bold">n</span> one of 1, 3, 9, 27, 81, …?</>,
    example: "n = 27  →  True        n = 45  →  False",
    hints: [
      { q: "What changes from Power of Two?", hint: "% 3 and // 3 instead of 2" },
      { q: "When do you keep going?", hint: "while n % 3 == 0:" },
      { q: "How do you know the answer at the end?", hint: "print(n == 1)" },
    ],
    starter: `n = 27

if n <= 0:
    print(False)
else:
    # your code here — keep dividing by 3 while you can

    print(n == 1)  # should print True for 27, False for 45`,
  },
  {
    num: "1688",
    title: "Count of Matches in Tournament",
    url: "https://leetcode.com/problems/count-of-matches-in-tournament/",
    task: <>A knockout tournament starts with <span className="font-mono font-bold">n</span> teams. Each round, teams pair up and play: <strong>even</strong> → <span className="font-mono">n // 2</span> matches and <span className="font-mono">n // 2</span> teams go through. <strong>Odd</strong> → one team sits out, <span className="font-mono">(n - 1) // 2</span> matches, and <span className="font-mono">(n - 1) // 2 + 1</span> teams go through. Stop when 1 team is left. How many matches in total?</>,
    example: "n = 7  →  6        n = 14  →  13",
    hints: [
      { q: "When do you stop?", hint: "while n > 1:" },
      { q: "How do you split even and odd?", hint: "if n % 2 == 0: ... else: ..." },
      { q: "What do you keep a running total of?", hint: "matches += n // 2" },
    ],
    starter: `n = 7

matches = 0
# your code here — play rounds until 1 team is left

print(matches)  # should print 6`,
  },
];

// ─── Category 2: Discipline problems ─────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Halve until 1",
    task: <>A sorting trick splits a list in half again and again until each piece has 1 item. Starting from a list of <span className="font-mono font-bold">1024</span> items, how many times can you halve it before you reach 1?</>,
    example: "size = 1024  →  10",
    hints: [
      { q: "When do you keep going?", hint: "while size > 1:" },
      { q: "What do you do each turn?", hint: "size = size // 2" },
      { q: "What do you count?", hint: "halvings = halvings + 1" },
    ],
    starter: `size = 1024

halvings = 0
# your code here

print(halvings)  # should print 10`,
  },
  {
    theme: "➗ Maths",
    title: "Collatz steps",
    task: <>Start with a number. If it&apos;s even, halve it. If it&apos;s odd, do <span className="font-mono font-bold">3 × n + 1</span>. Nobody has ever proved this always reaches 1 — but it always has so far! Count the steps from 6 to 1.</>,
    example: "n = 6  →  8   (6, 3, 10, 5, 16, 8, 4, 2, 1)",
    hints: [
      { q: "When do you stop?", hint: "while n != 1:" },
      { q: "How do you check even?", hint: "if n % 2 == 0:" },
      { q: "What is the odd rule in Python?", hint: "n = 3 * n + 1" },
    ],
    starter: `n = 6

steps = 0
# your code here

print(steps)  # should print 8`,
  },
  {
    theme: "🧬 Bio",
    title: "Bacteria doubling",
    task: <>A bacteria colony starts with <span className="font-mono font-bold">1</span> cell and doubles every hour. How many hours until there are at least <span className="font-mono font-bold">1000</span> cells?</>,
    example: "start 1, target 1000  →  10 hours",
    hints: [
      { q: "When do you keep going?", hint: "while cells < 1000:" },
      { q: "What happens each hour?", hint: "cells = cells * 2" },
      { q: "What do you count?", hint: "hours = hours + 1" },
    ],
    starter: `cells = 1

hours = 0
# your code here

print(hours)  # should print 10`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Engine cool-down",
    task: <>An engine is at <span className="font-mono font-bold">90°C</span>. Every minute it loses 10% of its temperature (multiply by 0.9). How many minutes until it&apos;s <strong>below 40°C</strong>?</>,
    example: "temp = 90  →  8 minutes",
    hints: [
      { q: "When do you keep going?", hint: "while temp >= 40:" },
      { q: "What happens each minute?", hint: "temp = temp * 0.9" },
      { q: "What do you count?", hint: "minutes = minutes + 1" },
    ],
    starter: `temp = 90

minutes = 0
# your code here

print(minutes)  # should print 8`,
  },
  {
    theme: "💼 Business",
    title: "Savings double",
    task: <>You put <span className="font-mono font-bold">£1000</span> in a savings account that adds 5% every year (multiply by 1.05). How many years until you have at least <span className="font-mono font-bold">£2000</span>?</>,
    example: "money = 1000  →  15 years",
    hints: [
      { q: "When do you keep going?", hint: "while money < 2000:" },
      { q: "What happens each year?", hint: "money = money * 1.05" },
      { q: "What do you count?", hint: "years = years + 1" },
    ],
    starter: `money = 1000

years = 0
# your code here

print(years)  # should print 15`,
  },
];

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    id: 1,
    title: "Introduce the problem",
    tag: "understand",
    method: [1],
    questions: [
      "Looking at the example — why did 14 go to 7, but 7 go to 6?",
      "Will the number always reach 0 in the end? Why?",
    ],
    activity: "In pairs: one person picks a number under 20, the other applies the rules out loud until it reaches 0. Count the steps together.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 1342</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed mb-4">
            You are given a whole number <span className="font-mono font-bold bg-[#f3f4f6] px-1">num</span>. Count how many steps it takes to get to <span className="font-mono font-bold bg-[#f3f4f6] px-1">0</span>. Each step:
          </p>
          <ul className="space-y-2 text-sm text-[#374151]">
            <li className="flex items-center gap-3 p-3 border-2 border-[#0a0a0a] bg-[#dbeafe]">
              <span className="font-mono font-black w-14 text-center">even</span>
              <span>→ divide it by 2</span>
            </li>
            <li className="flex items-center gap-3 p-3 border-2 border-[#0a0a0a] bg-[#fce7f3]">
              <span className="font-mono font-black w-14 text-center">odd</span>
              <span>→ subtract 1</span>
            </li>
          </ul>
        </div>

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Example: num = 14 → 6 steps</p>
          <div className="flex items-center gap-1 flex-wrap font-mono text-sm">
            {[14, 7, 6, 3, 2, 1, 0].map((n, i, arr) => (
              <div key={i} className="flex items-center gap-1">
                <span className={`border-2 px-2 py-1 font-bold ${n === 0 ? "border-[#0a0a0a] bg-[#a3e635]" : n % 2 === 0 ? "border-[#1d4ed8] bg-[#dbeafe]" : "border-[#9d174d] bg-[#fce7f3]"}`}>{n}</span>
                {i < arr.length - 1 && <span className="text-[#6b7280] text-xs">{n % 2 === 0 ? "÷2" : "−1"}→</span>}
              </div>
            ))}
          </div>
        </div>

        <Note>
          <strong>Listen for details:</strong> the number is never negative. So we never have to worry about going below 0.
        </Note>
      </div>
    ),
  },
  {
    id: 2,
    title: "Rephrase + make your own example",
    tag: "understand",
    method: [1, 2],
    questions: [
      "In your own words — what does the program need to do?",
      "Make your own example. How many steps does 8 take? What about 15?",
    ],
    activity: "In pairs: without looking at the slide, explain the problem to your partner in two sentences. Then each write down your own example and swap to check.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Keep changing the number until it hits 0. Halve it if it&apos;s even, take away 1 if it&apos;s odd. Count how many changes you made.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">num = 14</p>
            <p className="font-mono text-xs text-[#6b7280]">(a whole number)</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">6</p>
            <p className="font-mono text-xs text-[#6b7280]">(the number of steps)</p>
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Your own example: num = 8</p>
          <p className="font-mono text-sm">8 → 4 → 2 → 1 → 0 &nbsp; = <strong>4 steps</strong></p>
        </div>

        <Note kind="green">
          <strong>Something is different this time:</strong> we don&apos;t know how many times to repeat. 14 takes 6 steps, 8 takes 4. A <span className="font-mono">for</span> loop needs to know in advance — so we need a new kind of loop. Next slide.
        </Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: the while loop",
    tag: "syntax",
    questions: [
      "What's the difference between “do this 10 times” and “do this until you're done”?",
      "What would happen if the condition never became False?",
    ],
    activity: "Volunteer: stand at the board and count down from 5, writing each number. The class says “keep going” while the number is above 0. Then in pairs: predict the output of the editor code before running it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">A <strong>while</strong> loop repeats <strong>as long as a condition is True</strong>. It checks the condition before every turn. The moment it&apos;s False, the loop stops.</p>

        <CodeToEnglish rows={[
          { code: "while n > 0:",   english: "As long as n is bigger than 0, keep running the block below." },
          { code: "    n = n - 1",  english: "Make n one smaller. This is what eventually stops the loop." },
          { code: "for i in range(5):", english: "Repeat exactly 5 times. You know the count in advance." },
        ]} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider mb-2">Use for when…</p>
            <p className="text-sm text-[#374151]">you know how many times — “for every grade in the list”, “from 1 to 15”.</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4 bg-[#f7ffe8]">
            <p className="font-mono text-xs font-bold uppercase tracking-wider mb-2">Use while when…</p>
            <p className="text-sm text-[#374151]">you repeat <em>until something happens</em> — “until the number is 0”, “until the money doubles”.</p>
          </div>
        </div>

        <Note kind="warn">
          if nothing inside the loop changes the condition, it runs <strong>forever</strong> (an <em>infinite loop</em>). Every while loop needs a line that moves it towards stopping. If your code freezes, this is usually why.
        </Note>

        <PythonEditor defaultCode={`n = 5
while n > 0:
    print(n)
    n = n - 1
print("Lift off!")`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: // and % for even and odd",
    tag: "syntax",
    questions: [
      "What do you think 7 // 2 gives you? Why not 3.5?",
      "How can % tell us if a number is even?",
    ],
    activity: "In pairs: one person says a number, the other says its // 2 and its % 2 out loud. Swap after 3 numbers. Then run the editor to check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">You already know <span className="font-mono">%</span> from FizzBuzz. Today it has a partner: <span className="font-mono font-bold">{"//"}</span> (floor division) divides and <strong>throws away the remainder</strong>, so the answer is always a whole number.</p>

        <CodeToEnglish rows={[
          { code: "14 / 2",       english: "Normal division. Always gives a decimal.",          result: "→ 7.0" },
          { code: "14 // 2",      english: "Divide and keep the whole number part.",           result: "→ 7" },
          { code: "7 // 2",       english: "7 ÷ 2 is 3 remainder 1. Keep the 3.",               result: "→ 3" },
          { code: "7 % 2",        english: "7 ÷ 2 is 3 remainder 1. Keep the 1.",               result: "→ 1" },
          { code: "n % 2 == 0",   english: "n has no remainder when divided by 2 — n is even.", result: "True/False" },
        ]} />

        <div className="border-2 border-[#0a0a0a] p-4 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Two shorthand forms you&apos;ll see a lot</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
            <div className="bg-[#111827] text-[#e5e7eb] p-3 whitespace-pre">{`n //= 2     # same as n = n // 2`}</div>
            <div className="bg-[#111827] text-[#e5e7eb] p-3 whitespace-pre">{`n -= 1      # same as n = n - 1`}</div>
          </div>
        </div>

        <PythonEditor defaultCode={`print(14 / 2)   # 7.0
print(14 // 2)  # 7
print(7 // 2)   # 3
print(7 % 2)    # 1

n = 6
if n % 2 == 0:
    print(n, "is even")
else:
    print(n, "is odd")`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Trace it by hand",
    tag: "trace",
    method: [3, 5],
    questions: [
      "Before you look at the table — how many times will the while loop run for 14?",
      "Which row is the last one, and why does the loop stop there?",
    ],
    activity: "In pairs: cover the table. On paper, write num and steps for each turn of the loop. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">The simplest plan (the <strong>brute force</strong>) is just to <em>do what the problem says</em>, one step at a time. For <span className="font-mono font-bold">num = 14</span>:</p>

        <SimpleTable
          head={["turn", "num before", "even?", "do", "num after", "steps"]}
          rows={TRACE.map((r) => [
            r.step, r.before, r.even ? "yes" : "no", r.even ? "// 2" : "- 1", r.after, r.step,
          ])}
          highlight={(i) => !TRACE[i].even}
        />

        <Note kind="green">
          The loop checks <span className="font-mono">num &gt; 0</span> before each turn. After turn 6, num is 0, so the check is False and the loop stops. Answer: <strong>6</strong>.
        </Note>
      </div>
    ),
  },
  {
    id: 6,
    title: "Put the code together",
    tag: "code",
    method: [6],
    questions: [
      "Which line makes sure the loop eventually stops?",
      "Why is steps += 1 outside the if/else, not inside it?",
    ],
    activity: "Cover the code. Try to write the solution from memory on paper. Compare with your neighbour, then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time — each stage adds one new idea.</p>

        <CodeStage n={1} title="Start the counter"
          lines={[
            { text: "num = 14" },
            { text: "steps = 0", isNew: true },
          ]}
          note={<>We count every change in <span className="font-mono font-bold">steps</span>.</>}
        />

        <CodeStage n={2} title="Repeat until num is 0"
          lines={[
            { text: "num = 14" },
            { text: "steps = 0" },
            { text: "while num > 0:", isNew: true },
          ]}
          note={<>Keep going as long as there&apos;s something left.</>}
        />

        <CodeStage n={3} title="Even → halve, odd → subtract 1"
          lines={[
            { text: "num = 14" },
            { text: "steps = 0" },
            { text: "while num > 0:" },
            { text: "    if num % 2 == 0:", isNew: true },
            { text: "        num = num // 2", isNew: true },
            { text: "    else:", isNew: true },
            { text: "        num = num - 1", isNew: true },
          ]}
          note={<>Both branches make <span className="font-mono font-bold">num</span> smaller — that&apos;s what stops the loop.</>}
        />

        <CodeStage n={4} title="Count the step, print after the loop"
          lines={[
            { text: "num = 14" },
            { text: "steps = 0" },
            { text: "while num > 0:" },
            { text: "    if num % 2 == 0:" },
            { text: "        num = num // 2" },
            { text: "    else:" },
            { text: "        num = num - 1" },
            { text: "    steps = steps + 1", isNew: true },
            { text: "print(steps)", isNew: true },
          ]}
          note={<><span className="font-mono font-bold">steps = steps + 1</span> is lined up with the <span className="font-mono">if</span>, so it runs every turn — whichever branch we took.</>}
        />

        <PythonEditor defaultCode={`num = 14
steps = 0
while num > 0:
    if num % 2 == 0:
        num = num // 2
    else:
        num = num - 1
    steps = steps + 1
print(steps)  # 6

# Try num = 8 and num = 123`} />

        <Note kind="interview">
          there&apos;s a faster trick using <strong>binary</strong> (how computers store numbers): halving and subtracting 1 can be counted straight from the 1s and 0s. You don&apos;t need it today — but in an interview, saying “I think there&apos;s a faster way using binary” shows you&apos;re thinking about optimising.
        </Note>
      </div>
    ),
  },
  {
    id: 7,
    title: "Test it",
    tag: "trace",
    method: [7],
    questions: [
      "What should happen if num is already 0? Does the loop run at all?",
      "What is the strangest input you can think of for this problem?",
    ],
    activity: "In pairs: each person writes one tricky input on paper. Swap, predict the answer for your partner's input, then run it to check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Working code isn&apos;t finished code. Check a normal input, then the <strong>odd ones</strong> — the smallest possible, and a bigger one.</p>

        <SimpleTable
          head={["kind of test", "num", "expected"]}
          rows={[
            ["normal", "14", "6"],
            ["zero — loop never runs", "0", "0"],
            ["smallest non-zero", "1", "1"],
            ["bigger", "123", "12"],
          ]}
          highlight={(i) => i > 0}
        />

        <Note kind="green">
          The code below runs our solution on <strong>every test</strong> in a list. A <span className="font-mono">while</span> loop inside a <span className="font-mono">for</span> loop — the outer loop picks a number, the inner loop counts its steps.
        </Note>

        <PythonEditor defaultCode={`tests = [14, 0, 1, 123]

for num in tests:
    start = num
    steps = 0
    while num > 0:
        if num % 2 == 0:
            num = num // 2
        else:
            num = num - 1
        steps = steps + 1
    print(start, "->", steps)

# Add your own tricky input to the tests list!`} />
      </div>
    ),
  },
  {
    id: 8,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "What is the stopping condition in your problem?",
      "Which line inside your loop moves it towards stopping?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses a <span className="font-mono font-bold">while</span> loop with a clear stopping condition, plus a counter. Some use <span className="font-mono font-bold">{"//"}</span> and <span className="font-mono font-bold">%</span>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function StepsToZeroPage() {
  return (
    <LessonShell
      week={5}
      slug="steps-to-zero"
      title="Steps to Reduce a Number to Zero"
      subtitle="while · // · %"
      objectives={[
        "Use a while loop when you don't know in advance how many times to repeat.",
        "Make sure every while loop has a line that moves it towards stopping.",
        "Use // to divide and keep the whole number part.",
        "Use n % 2 == 0 to check if a number is even.",
        "Test your code on odd inputs: 0, 1, and a bigger number.",
      ]}
      cheatsheet={[
        { label: "while loop",       syntax: "while n > 0:\n    n = n - 1",   example: "# repeats until n > 0 is False" },
        { label: "Floor division",   syntax: "7 // 2",                       example: "# → 3" },
        { label: "Even or odd",      syntax: "if n % 2 == 0:\n    # even\nelse:\n    # odd", example: "# 0 remainder means even" },
        { label: "Shorthand",        syntax: "n //= 2\nn -= 1\nsteps += 1",   example: "# n = n // 2 etc." },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/employees-target", label: "Week 6: Functions →" }}
    />
  );
}
