"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Trace data: hours = [0, 1, 2, 3, 4], target = 2 ─────────────────────────

const TRACE = (() => {
  const hours = [0, 1, 2, 3, 4];
  const target = 2;
  let count = 0;
  return hours.map((h, i) => {
    const met = h >= target;
    if (met) count += 1;
    return { i, h, met, count };
  });
})();

// ─── Category 1: LeetCode problems ───────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "2235",
    title: "Add Two Integers",
    url: "https://leetcode.com/problems/add-two-integers/",
    task: <>Write a function <span className="font-mono font-bold">add(num1, num2)</span> that <strong>returns</strong> the sum of the two numbers. The smallest possible function — perfect for practising the shape.</>,
    example: "add(12, 5)  →  17        add(-10, 4)  →  -6",
    hints: [
      { q: "How does the first line start?", hint: "def add(num1, num2):" },
      { q: "What goes inside?", hint: "return num1 + num2" },
      { q: "How do you see the answer?", hint: "print(add(12, 5))" },
    ],
    starter: `# your code here — write def add(num1, num2):


print(add(12, 5))   # should print 17
print(add(-10, 4))  # should print -6`,
  },
  {
    num: "2469",
    title: "Convert the Temperature",
    url: "https://leetcode.com/problems/convert-the-temperature/",
    task: <>Write <span className="font-mono font-bold">convert(celsius)</span>. Return a list with two numbers: Kelvin (<span className="font-mono">celsius + 273.15</span>) and Fahrenheit (<span className="font-mono">celsius * 1.80 + 32</span>).</>,
    example: "convert(36.50)  →  [309.65, 97.7]",
    hints: [
      { q: "How many parameters?", hint: "one: def convert(celsius):" },
      { q: "Work out each number first", hint: "kelvin = celsius + 273.15" },
      { q: "How do you return two numbers?", hint: "return [kelvin, fahrenheit]" },
    ],
    starter: `# your code here — write def convert(celsius):


print(convert(36.50))  # should print [309.65, 97.7]`,
  },
  {
    num: "1342",
    title: "Number of Steps to Reduce a Number to Zero — as a function",
    url: "https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/",
    task: <>Last week&apos;s problem! Wrap your Week 5 code in a function <span className="font-mono font-bold">number_of_steps(num)</span> that <strong>returns</strong> the count instead of printing it.</>,
    example: "number_of_steps(14)  →  6        number_of_steps(8)  →  4",
    hints: [
      { q: "What is the first line?", hint: "def number_of_steps(num):" },
      { q: "What happens to last week's code?", hint: "indent it all inside the function" },
      { q: "What replaces print(steps)?", hint: "return steps" },
    ],
    starter: `# your code here — write def number_of_steps(num):
# (copy your Week 5 code inside and indent it)


print(number_of_steps(14))  # should print 6
print(number_of_steps(8))   # should print 4`,
  },
];

// ─── Category 2: Discipline problems ─────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "count_ones(bits)",
    task: <>Write a function that takes a binary string and <strong>returns</strong> how many <span className="font-mono font-bold">1</span>s it has. (You did this in Week 4 — now make it a function you can reuse.)</>,
    example: 'count_ones("1011001")  →  4',
    hints: [
      { q: "First line?", hint: "def count_ones(bits):" },
      { q: "Inside?", hint: "a counter + for c in bits:" },
      { q: "Last line inside the function?", hint: "return count" },
    ],
    starter: `# your code here — write def count_ones(bits):


print(count_ones("1011001"))  # should print 4`,
  },
  {
    theme: "➗ Maths",
    title: "average(nums)",
    task: <>Write a function that takes a list of numbers and <strong>returns</strong> their average (total divided by how many).</>,
    example: "average([2, 4, 9])  →  5.0",
    hints: [
      { q: "First line?", hint: "def average(nums):" },
      { q: "How do you get the total?", hint: "loop and total = total + n" },
      { q: "What do you return?", hint: "return total / len(nums)" },
    ],
    starter: `# your code here — write def average(nums):


print(average([2, 4, 9]))  # should print 5.0`,
  },
  {
    theme: "🧬 Bio",
    title: "gc_count(dna)",
    task: <>The letters <span className="font-mono font-bold">G</span> and <span className="font-mono font-bold">C</span> make DNA more stable. Write a function that <strong>returns</strong> how many G or C letters are in a DNA string.</>,
    example: 'gc_count("GATTACA")  →  2',
    hints: [
      { q: "First line?", hint: "def gc_count(dna):" },
      { q: "How do you check G or C?", hint: 'if c in "GC":' },
      { q: "Last line inside?", hint: "return count" },
    ],
    starter: `# your code here — write def gc_count(dna):


print(gc_count("GATTACA"))  # should print 2`,
  },
  {
    theme: "⚙️ MechEng",
    title: "stress(force, area)",
    task: <>Stress is force divided by area. Write a function with <strong>two parameters</strong> that <strong>returns</strong> the stress.</>,
    example: "stress(500, 25)  →  20.0",
    hints: [
      { q: "First line?", hint: "def stress(force, area):" },
      { q: "How many lines inside?", hint: "just one!" },
      { q: "What is it?", hint: "return force / area" },
    ],
    starter: `# your code here — write def stress(force, area):


print(stress(500, 25))  # should print 20.0`,
  },
  {
    theme: "💼 Business",
    title: "total_sales(sales)",
    task: <>Write a function that takes a list of the day&apos;s sales and <strong>returns</strong> the total.</>,
    example: "total_sales([120, 80, 200])  →  400",
    hints: [
      { q: "First line?", hint: "def total_sales(sales):" },
      { q: "What do you start with?", hint: "total = 0" },
      { q: "Last line inside?", hint: "return total" },
    ],
    starter: `# your code here — write def total_sales(sales):


print(total_sales([120, 80, 200]))  # should print 400`,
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
      "Does an employee who worked exactly the target count? Which word in the problem tells you?",
      "Have you solved a problem like this before? Which week?",
    ],
    activity: "In pairs: one person reads out the hours one by one, the other says “yes” or “no” for each. Count the yeses together.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 2798</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            A company has a list <span className="font-mono font-bold bg-[#f3f4f6] px-1">hours</span> — how many hours each employee worked. Every employee must work <strong>at least</strong> <span className="font-mono font-bold bg-[#f3f4f6] px-1">target</span> hours. Return how many employees met the target.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: "hours = [0, 1, 2, 3, 4], target = 2", output: "3" },
            { label: "Example 2", input: "hours = [5, 1, 4, 2, 2], target = 6", output: "0" },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
        </div>

        <Note>
          <strong>Listen for details:</strong> “at least” means <span className="font-mono">&gt;=</span>, not <span className="font-mono">&gt;</span>. One word changes the code.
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
      "In your own words — what goes in, and what comes out?",
      "Make your own example with 6 employees. What should the answer be?",
    ],
    activity: "In pairs: each person writes a list of 6 hours and a target on paper. Swap, work out your partner's answer, then check together.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Go through every employee&apos;s hours. If they worked target hours or more, count them. Give back the count.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">hours, target</p>
            <p className="font-mono text-xs text-[#6b7280]">(a list and a number)</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">3</p>
            <p className="font-mono text-xs text-[#6b7280]">(how many met the target)</p>
          </div>
        </div>

        <Note kind="green">
          You already know how to do this — it&apos;s a loop, an if, and a counter. <strong>The new thing this week:</strong> packaging the code as a <strong>function</strong> with inputs and an output. That&apos;s exactly how LeetCode wants your answer. Next two slides.
        </Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: def, parameters, and calling",
    tag: "syntax",
    questions: [
      "Why would you put code in a function instead of copying it each time?",
      "In greet(\"Amira\"), what is the parameter and what is the value passed in?",
    ],
    activity: "Volunteer: be the function on the board. The class “calls” you with a name — you write “Salam, <name>!”. Then in pairs: predict the output of the editor before running it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">A <strong>function</strong> is a named block of code you can run whenever you want. You give it <strong>inputs</strong> (parameters) and it does the same job each time.</p>

        <CodeToEnglish rows={[
          { code: "def greet(name):",    english: "Make a function called greet. It takes one input, called name." },
          { code: '    print("Salam,", name)', english: "The indented lines are the body — what the function does." },
          { code: 'greet("Amira")',      english: "Call (run) the function. Inside it, name will be \"Amira\"." },
          { code: "def area(w, h):",     english: "Two parameters — separate them with a comma." },
        ]} />

        <div className="border-2 border-[#0a0a0a] p-4 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Anatomy of a function</p>
          <div className="font-mono text-sm space-y-1">
            <p><span className="bg-[#dbeafe] px-1 font-bold">def</span> <span className="bg-[#f7ffe8] px-1 font-bold">greet</span>(<span className="bg-[#fce7f3] px-1 font-bold">name</span>)<span className="font-bold">:</span></p>
            <p className="ml-8 text-[#374151]">print(&quot;Salam,&quot;, name)</p>
          </div>
          <div className="flex gap-4 mt-3 text-xs text-[#374151] flex-wrap">
            <span><span className="bg-[#dbeafe] px-1 font-mono">def</span> = “define a function”</span>
            <span><span className="bg-[#f7ffe8] px-1 font-mono">greet</span> = its name</span>
            <span><span className="bg-[#fce7f3] px-1 font-mono">name</span> = parameter (input)</span>
            <span><span className="font-mono font-bold">:</span> + indent = the body</span>
          </div>
        </div>

        <Note kind="warn">
          writing <span className="font-mono">def</span> doesn&apos;t run anything — it only <em>defines</em> the function. Nothing happens until you <strong>call</strong> it.
        </Note>

        <PythonEditor defaultCode={`def greet(name):
    print("Salam,", name)

greet("Amira")
greet("Yusuf")

def area(w, h):
    print(w * h)

area(3, 4)   # 12`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: return vs print",
    tag: "syntax",
    questions: [
      "What is the difference between showing an answer and giving an answer back?",
      "If a function has no return, what do you think you get back?",
    ],
    activity: "In pairs: predict exactly what each line of the editor code prints — including the “None”. Then run it. Who predicted all of them right?",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">This is the <strong>most common beginner mix-up</strong>. They look similar, but they do completely different jobs.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-sm font-bold mb-2">print(x)</p>
            <p className="text-sm text-[#374151]"><strong>Shows</strong> x on the screen, for a human to read. The rest of your code can&apos;t use it.</p>
            <p className="text-xs text-[#6b7280] mt-2">Like saying the answer out loud.</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4 bg-[#f7ffe8]">
            <p className="font-mono text-sm font-bold mb-2">return x</p>
            <p className="text-sm text-[#374151]"><strong>Gives x back</strong> to whoever called the function, so it can be stored or used. Also <strong>ends</strong> the function immediately.</p>
            <p className="text-xs text-[#6b7280] mt-2">Like handing over the answer on paper.</p>
          </div>
        </div>

        <CodeToEnglish rows={[
          { code: "return a + b",        english: "Stop the function and hand back a + b." },
          { code: "total = add(2, 3)",   english: "Call add, and store what it hands back in total.", result: "total is 5" },
          { code: "print(add(2, 3))",    english: "Call add, then show what it handed back.",          result: "shows 5" },
        ]} />

        <Note kind="warn">
          LeetCode checks what your function <strong>returns</strong>. If you <span className="font-mono">print</span> instead, LeetCode sees <span className="font-mono">None</span> and marks it wrong — even though the right number appeared on screen.
        </Note>

        <PythonEditor defaultCode={`def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)    # shows 5 ...
print("x is", x)       # ... but x is None!

y = add_return(2, 3)   # shows nothing ...
print("y is", y)       # ... but y is 5`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Trace it by hand",
    tag: "trace",
    method: [3, 5],
    questions: [
      "Before you look — how many times will the loop run for 5 employees?",
      "On which turns does count go up?",
    ],
    activity: "In pairs: cover the table. On paper, write h, h >= target?, and count for each turn. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">The simplest plan (brute force) is also the best one here: look at every employee once. For <span className="font-mono font-bold">hours = [0, 1, 2, 3, 4], target = 2</span>:</p>

        <SimpleTable
          head={["turn", "h", "h >= 2?", "count after"]}
          rows={TRACE.map((r) => [r.i + 1, r.h, r.met ? "True" : "False", r.count])}
          highlight={(i) => TRACE[i].met}
        />

        <Note kind="green">
          The loop runs <strong>5 times</strong> (once per employee). Count goes up <strong>3 times</strong>. The function returns <strong>3</strong>.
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
      "Why is return count lined up with for, not inside the loop?",
      "What would happen if return count were inside the loop?",
    ],
    activity: "Cover the code. Try to write the function from memory on paper. Compare with your neighbour, then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time — each stage adds one new idea.</p>

        <CodeStage n={1} title="Name the function and its inputs"
          lines={[
            { text: "def count_met(hours, target):", isNew: true },
          ]}
          note={<>Two parameters: the list and the target.</>}
        />

        <CodeStage n={2} title="Start the counter"
          lines={[
            { text: "def count_met(hours, target):" },
            { text: "    count = 0", isNew: true },
          ]}
          note={<>Everything inside the function is indented.</>}
        />

        <CodeStage n={3} title="Loop and check"
          lines={[
            { text: "def count_met(hours, target):" },
            { text: "    count = 0" },
            { text: "    for h in hours:", isNew: true },
            { text: "        if h >= target:", isNew: true },
            { text: "            count = count + 1", isNew: true },
          ]}
          note={<><span className="font-mono font-bold">&gt;=</span> because the problem says “at least”.</>}
        />

        <CodeStage n={4} title="Return the answer (after the loop)"
          lines={[
            { text: "def count_met(hours, target):" },
            { text: "    count = 0" },
            { text: "    for h in hours:" },
            { text: "        if h >= target:" },
            { text: "            count = count + 1" },
            { text: "    return count", isNew: true },
          ]}
          note={<>If <span className="font-mono">return</span> were inside the loop, the function would stop after the first employee.</>}
        />

        <PythonEditor defaultCode={`def count_met(hours, target):
    count = 0
    for h in hours:
        if h >= target:
            count = count + 1
    return count

print(count_met([0, 1, 2, 3, 4], 2))  # 3
print(count_met([5, 1, 4, 2, 2], 6))  # 0`} />

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">On LeetCode it looks like this</p>
          <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-3 whitespace-pre">{`class Solution:
    def numberOfEmployeesWhoMetTarget(self, hours: List[int], target: int) -> int:
        count = 0
        for h in hours:
            if h >= target:
                count = count + 1
        return count`}</div>
          <ul className="text-xs text-[#374151] mt-3 space-y-1">
            <li><span className="font-mono font-bold">class Solution:</span> — a box LeetCode puts your function in. Just indent everything one more level.</li>
            <li><span className="font-mono font-bold">self</span> — always the first parameter inside the box. Ignore it; you never use it in these problems.</li>
            <li><span className="font-mono font-bold">hours: List[int]</span> and <span className="font-mono font-bold">-&gt; int</span> — labels saying “hours is a list of whole numbers” and “this returns a whole number”. Notes for humans; Python doesn&apos;t check them.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Test it",
    tag: "trace",
    method: [7],
    questions: [
      "What should the answer be if there are no employees at all?",
      "What if the target is 0?",
    ],
    activity: "In pairs: each person writes one tricky test on paper. Swap, predict the answer for your partner's test, then run it to check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">A function makes testing easy — just call it again with different inputs. Check normal cases, then the <strong>odd ones</strong>.</p>

        <SimpleTable
          head={["kind of test", "hours, target", "expected"]}
          rows={[
            ["normal", "[0, 1, 2, 3, 4], 2", "3"],
            ["nobody meets it", "[1, 1], 5", "0"],
            ["empty list", "[], 3", "0"],
            ["target is 0", "[0, 0], 0", "2"],
          ]}
          highlight={(i) => i > 0}
        />

        <PythonEditor defaultCode={`def count_met(hours, target):
    count = 0
    for h in hours:
        if h >= target:
            count = count + 1
    return count

print(count_met([0, 1, 2, 3, 4], 2))  # 3
print(count_met([1, 1], 5))           # 0
print(count_met([], 3))               # 0
print(count_met([0, 0], 0))           # 2

# Add your own tricky test!`} />

        <Note kind="interview">
          interviewers love it when you write your tests as function calls like this. It shows you think about odd inputs before being asked.
        </Note>
      </div>
    ),
  },
  {
    id: 8,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "What are the parameters of your function, and what does it return?",
      "Did you use return — not print — to give back the answer?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem is one small function: <span className="font-mono font-bold">def</span>, parameters, and <span className="font-mono font-bold">return</span>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function EmployeesTargetPage() {
  return (
    <LessonShell
      week={6}
      slug="employees-target"
      title="Number of Employees Who Met the Target"
      subtitle="def · parameters · return"
      objectives={[
        "Define a function with def, a name, and parameters.",
        "Call a function and pass values in.",
        "Use return to give a value back — and know how it differs from print.",
        "Read the LeetCode class Solution wrapper without panicking.",
        "Test a function by calling it with odd inputs.",
      ]}
      cheatsheet={[
        { label: "Define a function",  syntax: "def add(a, b):\n    return a + b", example: "# nothing runs yet" },
        { label: "Call a function",    syntax: "total = add(2, 3)",              example: "# total is 5" },
        { label: "return vs print",    syntax: "return x   # gives x back\nprint(x)   # shows x", example: "# LeetCode checks return" },
        { label: "LeetCode wrapper",   syntax: "class Solution:\n    def f(self, nums):\n        return ...", example: "# ignore self" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/kids-candies", label: "Week 7: Building lists →" }}
    />
  );
}
