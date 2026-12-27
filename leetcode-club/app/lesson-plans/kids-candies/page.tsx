"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Trace data: candies = [2, 3, 5, 1, 3], extra = 3 ──────────────────────────

const CANDIES = [2, 3, 5, 1, 3];
const EXTRA = 3;
const MOST = Math.max(...CANDIES);
const TRACE = CANDIES.map((d, i) => ({ i, d, total: d + EXTRA, ok: d + EXTRA >= MOST }));

// ─── Category 1: LeetCode problems ───────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "1929",
    title: "Concatenation of Array",
    url: "https://leetcode.com/problems/concatenation-of-array/",
    task: <>Build a new list that is <span className="font-mono font-bold">nums</span> followed by <span className="font-mono font-bold">nums</span> again.</>,
    example: "nums = [1, 2, 1]  →  [1, 2, 1, 1, 2, 1]",
    hints: [
      { q: "What do you start with?", hint: "ans = []" },
      { q: "How do you add the first copy?", hint: "for n in nums: ans.append(n)" },
      { q: "And the second copy?", hint: "the exact same loop again" },
    ],
    starter: `nums = [1, 2, 1]

ans = []
# your code here

print(ans)  # should print [1, 2, 1, 1, 2, 1]`,
  },
  {
    num: "1470",
    title: "Shuffle the Array",
    url: "https://leetcode.com/problems/shuffle-the-array/",
    task: <><span className="font-mono font-bold">nums</span> has two halves of length <span className="font-mono font-bold">n</span>. Build a new list taking one from the first half, then one from the second half, then the next from the first half, and so on.</>,
    example: "nums = [2, 5, 1, 3, 4, 7], n = 3  →  [2, 3, 5, 4, 1, 7]",
    hints: [
      { q: "How many turns does the loop need?", hint: "for i in range(n):" },
      { q: "Which item from the first half?", hint: "nums[i]" },
      { q: "Which item from the second half?", hint: "nums[i + n]" },
    ],
    starter: `nums = [2, 5, 1, 3, 4, 7]
n = 3

ans = []
# your code here

print(ans)  # should print [2, 3, 5, 4, 1, 7]`,
  },
  {
    num: "1480",
    title: "Running Sum of 1d Array",
    url: "https://leetcode.com/problems/running-sum-of-1d-array/",
    task: <>Build a new list where each item is the total of everything so far.</>,
    example: "nums = [1, 2, 3, 4]  →  [1, 3, 6, 10]",
    hints: [
      { q: "What do you need to remember as you go?", hint: "total = 0" },
      { q: "What happens each turn?", hint: "total = total + n" },
      { q: "What do you append?", hint: "ans.append(total)" },
    ],
    starter: `nums = [1, 2, 3, 4]

ans = []
total = 0
# your code here

print(ans)  # should print [1, 3, 6, 10]`,
  },
];

// ─── Category 2: Discipline problems ─────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Password lengths",
    task: <>Build a list of how long each password is. (Short passwords are weak!)</>,
    example: 'passwords = ["abc", "hello1", "x"]  →  [3, 6, 1]',
    hints: [
      { q: "What do you loop over?", hint: "for p in passwords:" },
      { q: "How do you get a length?", hint: "len(p)" },
      { q: "What do you append?", hint: "lengths.append(len(p))" },
    ],
    starter: `passwords = ["abc", "hello1", "x"]

lengths = []
# your code here

print(lengths)  # should print [3, 6, 1]`,
  },
  {
    theme: "➗ Maths",
    title: "Square numbers",
    task: <>Build a list of the square numbers from 1×1 up to 5×5.</>,
    example: "→  [1, 4, 9, 16, 25]",
    hints: [
      { q: "Which numbers do you loop over?", hint: "for i in range(1, 6):" },
      { q: "What is i squared?", hint: "i * i" },
      { q: "What do you append?", hint: "squares.append(i * i)" },
    ],
    starter: `squares = []
# your code here

print(squares)  # should print [1, 4, 9, 16, 25]`,
  },
  {
    theme: "🧬 Bio",
    title: "High heart rates",
    task: <>A resting heart rate above 100 beats per minute is high. Build a list of only the readings <strong>above 100</strong>.</>,
    example: "rates = [72, 110, 95, 130]  →  [110, 130]",
    hints: [
      { q: "What do you loop over?", hint: "for r in rates:" },
      { q: "When do you append?", hint: "if r > 100:" },
      { q: "What do you append?", hint: "high.append(r)" },
    ],
    starter: `rates = [72, 110, 95, 130]

high = []
# your code here

print(high)  # should print [110, 130]`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Millimetres to centimetres",
    task: <>A drawing lists part lengths in millimetres. Build a new list in centimetres (divide by 10).</>,
    example: "mm = [120, 45, 300]  →  [12.0, 4.5, 30.0]",
    hints: [
      { q: "What do you loop over?", hint: "for m in mm:" },
      { q: "How do you convert?", hint: "m / 10" },
      { q: "What do you append?", hint: "cm.append(m / 10)" },
    ],
    starter: `mm = [120, 45, 300]

cm = []
# your code here

print(cm)  # should print [12.0, 4.5, 30.0]`,
  },
  {
    theme: "💼 Business",
    title: "Sale prices",
    task: <>For a shop sale, everything is 20% off. Build a list of the new prices (multiply by 0.8).</>,
    example: "prices = [10, 25, 40]  →  [8.0, 20.0, 32.0]",
    hints: [
      { q: "What do you loop over?", hint: "for p in prices:" },
      { q: "What is 20% off?", hint: "p * 0.8" },
      { q: "What do you append?", hint: "sale.append(p * 0.8)" },
    ],
    starter: `prices = [10, 25, 40]

sale = []
# your code here

print(sale)  # should print [8.0, 20.0, 32.0]`,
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
      "If you give all the extra candies to one child, what number do they need to reach?",
      "Can more than one child end up with the most? Look at the example.",
    ],
    activity: "In pairs: one person points at a child in the example, the other says whether giving them all the extra candies makes them have the most. Go through all 5.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5 bg-[#fef9c3]">
          <p className="font-mono text-xs text-[#92400e] uppercase tracking-wider font-bold mb-2">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            Five children each have some candies. You have <span className="font-mono font-bold">3</span> extra candies to give away — all to one child.
            For <strong>each</strong> child: if you gave them all 3 extra candies, would they have <strong>the most candies</strong> (or tie for the most)?
          </p>
        </div>

        <div className="border-2 border-[#0a0a0a] p-4 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">candies = [2, 3, 5, 1, 3], extra = 3</p>
          <div className="flex gap-3 flex-wrap">
            {TRACE.map((r) => (
              <div key={r.i} className={`border-2 p-2 text-center min-w-20 ${r.ok ? "border-[#0a0a0a] bg-[#f7ffe8]" : "border-dashed border-[#c5bfb5] bg-[#fafaf8]"}`}>
                <div className="text-xs text-[#6b7280] font-mono">child {r.i}</div>
                <div className="text-lg">{Array.from({ length: r.d }).map((_, k) => <span key={k}>🍬</span>)}</div>
                <div className="font-mono text-xs">{r.d} candies</div>
                <div className={`font-mono text-xs font-bold ${r.ok ? "text-[#166534]" : "text-[#9d174d]"}`}>{r.ok ? "True" : "False"}</div>
              </div>
            ))}
          </div>
          <p className="font-mono text-sm mt-3">answer: <strong>[True, True, True, False, True]</strong></p>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 1431</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="text-sm text-[#374151] leading-relaxed">
            On LeetCode the inputs are called <span className="font-mono bg-[#f3f4f6] px-1">candies</span> and <span className="font-mono bg-[#f3f4f6] px-1">extraCandies</span>. We&apos;ll use the shorter names <span className="font-mono bg-[#f3f4f6] px-1">candies</span> and <span className="font-mono bg-[#f3f4f6] px-1">extra</span>.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Rephrase + make your own example",
    tag: "understand",
    method: [1, 2],
    questions: [
      "In your own words — what goes in, and what comes out?",
      "Make your own example with 4 children. What list should come out?",
    ],
    activity: "In pairs: each person writes a list of 4 numbers and an extra amount on paper. Swap, work out your partner's answer, then check together.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;For every child, add the extra candies to what they have. If that&apos;s at least as many as the child with the most, write True. Otherwise False. Give back all the answers as a list.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">candies, extra</p>
            <p className="font-mono text-xs text-[#6b7280]">(a list and a number)</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">[True, True, True, False, True]</p>
            <p className="font-mono text-xs text-[#6b7280]">(a new list — one answer per child)</p>
          </div>
        </div>

        <Note kind="green">
          <strong>Two new things this week:</strong> the answer is a <strong>list we build ourselves</strong>, and we need the <strong>biggest number</strong> in a list. Next two slides.
        </Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: [] and .append()",
    tag: "syntax",
    questions: [
      "What is the difference between [] and [0]?",
      "If answers = [] and we append 3 times, how long is answers?",
    ],
    activity: "Volunteer: draw an empty box on the board. The class calls out numbers — add each one to the end of the box. That's .append(). Then in pairs: predict the editor output before running it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Last time we built a <strong>string</strong> from nothing with <span className="font-mono">&quot;&quot;</span> and <span className="font-mono">+=</span>. Lists work the same way: start with an <strong>empty list</strong> and <strong>add to the end</strong>.</p>

        <CodeToEnglish rows={[
          { code: "answers = []",          english: "Make an empty list. Nothing inside yet.",                 result: "→ []" },
          { code: "answers.append(5)",     english: "Add 5 to the end of answers.",                             result: "→ [5]" },
          { code: "answers.append(True)",  english: "Add True to the end. Lists can hold any kind of value.",   result: "→ [5, True]" },
          { code: "len(answers)",          english: "How many items are in answers.",                          result: "→ 2" },
        ]} />

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Watch the list grow</p>
          <div className="space-y-2 font-mono text-sm">
            {[
              { line: "doubled = []",         value: "[]" },
              { line: "doubled.append(4)",    value: "[4]" },
              { line: "doubled.append(6)",    value: "[4, 6]" },
              { line: "doubled.append(10)",   value: "[4, 6, 10]" },
            ].map(({ line, value }) => (
              <div key={line} className="flex items-center gap-4">
                <span className="bg-[#111827] text-[#a3e635] px-3 py-1 w-52 shrink-0">{line}</span>
                <span className="text-[#6b7280]">→ doubled is</span>
                <span className="font-bold border-2 border-[#0a0a0a] bg-[#f7ffe8] px-2 py-0.5">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <Note kind="warn">
          <span className="font-mono">.append</span> has a dot and round brackets: <span className="font-mono">answers.append(x)</span>. Writing <span className="font-mono">answers = answers.append(x)</span> is a common bug — it wipes your list and leaves <span className="font-mono">None</span>.
        </Note>

        <PythonEditor defaultCode={`nums = [2, 3, 5]

doubled = []
for n in nums:
    doubled.append(n * 2)

print(doubled)       # [4, 6, 10]
print(len(doubled))  # 3`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: max()",
    tag: "syntax",
    questions: [
      "How would you find the biggest number in a list with only a loop and an if?",
      "Why should you start biggest at nums[0] and not at 0?",
    ],
    activity: "In pairs: one person reads the list out slowly. The other holds up the “biggest so far” on their fingers, changing only when a bigger number comes. Then run the editor to compare by-hand and max().",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Python has a built-in <span className="font-mono font-bold">max()</span>. But first, <strong>know what it does inside</strong> — interviewers sometimes ask you to write it yourself.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
          <div>
            <p className="font-bold mb-1 text-[#374151]">By hand (what max does inside)</p>
            <div className="bg-[#111827] text-[#e5e7eb] p-3 whitespace-pre">{`biggest = nums[0]
for n in nums:
    if n > biggest:
        biggest = n`}</div>
          </div>
          <div>
            <p className="font-bold mb-1 text-[#374151]">Built-in (same answer, one line)</p>
            <div className="bg-[#111827] text-[#a3e635] p-3 whitespace-pre">{`biggest = max(nums)`}</div>
          </div>
        </div>

        <CodeToEnglish rows={[
          { code: "max([2, 3, 5, 1])",  english: "The biggest item in the list.",  result: "→ 5" },
          { code: "max(4, 9)",          english: "The bigger of two numbers.",     result: "→ 9" },
          { code: "x >= most",          english: "Is x at least as big as most?",  result: "True/False" },
        ]} />

        <Note kind="interview">
          <span className="font-mono">max()</span> still has to look at every item once — it&apos;s a loop hidden inside one word. Built-ins save typing, not work.
        </Note>

        <PythonEditor defaultCode={`nums = [2, 3, 5, 1, 3]

# by hand
biggest = nums[0]
for n in nums:
    if n > biggest:
        biggest = n
print(biggest)    # 5

# built-in
print(max(nums))  # 5`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Brute force, then optimise",
    tag: "trace",
    method: [3, 4, 5],
    questions: [
      "In the brute force version, how many times do we work out the most candies? Is that wasted work?",
      "What number stays the same for every child?",
    ],
    activity: "In pairs: cover the table. For each child, write their total and True/False on paper. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]"><strong>Brute force idea:</strong> for each child, loop over <em>all</em> the children again to check nobody has more. That&apos;s a loop inside a loop — it works, but it repeats the same search for every child.</p>
        <p className="text-[#374151]"><strong>Optimise:</strong> the most candies is the <strong>same number every time</strong>. Work it out <strong>once</strong>, before the loop. Here, <span className="font-mono font-bold">most = max(candies) = {MOST}</span>.</p>

        <SimpleTable
          head={["child", "candies", "+ extra", "total", ">= 5?", "answers after"]}
          rows={TRACE.map((r) => [
            r.i, r.d, `+ ${EXTRA}`, r.total, r.ok ? "True" : "False",
            `[${TRACE.slice(0, r.i + 1).map((t) => (t.ok ? "True" : "False")).join(", ")}]`,
          ])}
          highlight={(i) => !TRACE[i].ok}
        />

        <Note kind="green">
          Spotting work that gets repeated, and doing it once instead, is one of the most useful optimising tricks.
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
      "Why is most = max(candies) before the loop, not inside it?",
      "What does answers.append(total >= most) add to the list?",
    ],
    activity: "Cover the code. Try to write the solution from memory on paper. Compare with your neighbour, then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time — each stage adds one new idea.</p>

        <CodeStage n={1} title="Find the most, once"
          lines={[
            { text: "def kids_with_most(candies, extra):", isNew: true },
            { text: "    most = max(candies)", isNew: true },
          ]}
          note={<>The optimise step: one <span className="font-mono">max</span>, before the loop.</>}
        />

        <CodeStage n={2} title="Start an empty answer list"
          lines={[
            { text: "def kids_with_most(candies, extra):" },
            { text: "    most = max(candies)" },
            { text: "    answers = []", isNew: true },
          ]}
          note={<>We&apos;ll add one True/False per child.</>}
        />

        <CodeStage n={3} title="Loop, check, append"
          lines={[
            { text: "def kids_with_most(candies, extra):" },
            { text: "    most = max(candies)" },
            { text: "    answers = []" },
            { text: "    for d in candies:", isNew: true },
            { text: "        if d + extra >= most:", isNew: true },
            { text: "            answers.append(True)", isNew: true },
            { text: "        else:", isNew: true },
            { text: "            answers.append(False)", isNew: true },
          ]}
          note={<><span className="font-mono">&gt;=</span> because a tie for the most still counts.</>}
        />

        <CodeStage n={4} title="Return the list"
          lines={[
            { text: "def kids_with_most(candies, extra):" },
            { text: "    most = max(candies)" },
            { text: "    answers = []" },
            { text: "    for d in candies:" },
            { text: "        if d + extra >= most:" },
            { text: "            answers.append(True)" },
            { text: "        else:" },
            { text: "            answers.append(False)" },
            { text: "    return answers", isNew: true },
          ]}
          note={<>Shorter version: <span className="font-mono">d + extra &gt;= most</span> is already True or False, so you can write <span className="font-mono">answers.append(d + extra &gt;= most)</span>.</>}
        />

        <PythonEditor defaultCode={`def kids_with_most(candies, extra):
    most = max(candies)
    answers = []
    for d in candies:
        if d + extra >= most:
            answers.append(True)
        else:
            answers.append(False)
    return answers

print(kids_with_most([2, 3, 5, 1, 3], 3))  # [True, True, True, False, True]
print(kids_with_most([4, 2, 1, 1, 2], 1))  # [True, False, False, False, False]`} />
      </div>
    ),
  },
  {
    id: 7,
    title: "Test it",
    tag: "trace",
    method: [7],
    questions: [
      "What should happen if there is only one child?",
      "What if there are no extra candies at all?",
    ],
    activity: "In pairs: each person writes one tricky test on paper. Swap, predict the answer for your partner's test, then run it to check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Check normal cases, then the <strong>odd ones</strong>.</p>

        <SimpleTable
          head={["kind of test", "candies, extra", "expected"]}
          rows={[
            ["normal", "[2, 3, 5, 1, 3], 3", "[True, True, True, False, True]"],
            ["only one child", "[4], 0", "[True]"],
            ["everyone ties", "[1, 1, 1], 0", "[True, True, True]"],
            ["no extra candies", "[2, 5], 0", "[False, True]"],
          ]}
          highlight={(i) => i > 0}
        />

        <PythonEditor defaultCode={`def kids_with_most(candies, extra):
    most = max(candies)
    answers = []
    for d in candies:
        answers.append(d + extra >= most)
    return answers

print(kids_with_most([2, 3, 5, 1, 3], 3))
print(kids_with_most([4], 0))
print(kids_with_most([1, 1, 1], 0))
print(kids_with_most([2, 5], 0))

# Add your own tricky test!`} />
      </div>
    ),
  },
  {
    id: 8,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "What does your answer list start as?",
      "On each turn of your loop, what do you append — and is there an if?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem builds a new list: start with <span className="font-mono font-bold">[]</span>, loop, and <span className="font-mono font-bold">.append()</span>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function KidsCandiesPage() {
  return (
    <LessonShell
      week={7}
      slug="kids-candies"
      title="Kids With the Greatest Number of Candies"
      subtitle="[] · .append() · max()"
      objectives={[
        "Build a new list from nothing with [] and .append().",
        "Find the biggest number with a loop by hand — and with max().",
        "Spot repeated work and do it once, before the loop (optimise).",
        "Return a list from a function.",
        "Test with odd inputs: one item, all equal, nothing extra.",
      ]}
      cheatsheet={[
        { label: "Empty list + append", syntax: "answers = []\nanswers.append(5)", example: "# answers is [5]" },
        { label: "Biggest by hand",     syntax: "biggest = nums[0]\nfor n in nums:\n    if n > biggest:\n        biggest = n", example: "# what max() does inside" },
        { label: "max()",               syntax: "max([2, 3, 5])\nmax(4, 9)",  example: "# → 5, → 9" },
        { label: "Return a list",       syntax: "def f(nums):\n    ans = []\n    ...\n    return ans", example: "# build, then return" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/richest-customer", label: "Week 8: 2D lists →" }}
    />
  );
}
