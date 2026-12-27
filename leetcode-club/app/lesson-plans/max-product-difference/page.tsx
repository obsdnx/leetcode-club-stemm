"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Index boxes for the sorted list ─────────────────────────────────────────

function IndexBoxes({ values, highlight = [] }: { values: number[]; highlight?: number[] }) {
  return (
    <div className="flex gap-1">
      {values.map((v, i) => (
        <div key={i} className="flex flex-col items-center">
          <span className="font-mono text-xs text-[#6b7280] mb-1">{i}</span>
          <div className={`w-12 h-12 border-2 border-[#0a0a0a] flex items-center justify-center font-mono text-lg font-black ${highlight.includes(i) ? "bg-[#a3e635]" : "bg-[#f7ffe8]"}`}>{v}</div>
          <span className="font-mono text-xs text-[#9d174d] mt-1">{i - values.length}</span>
        </div>
      ))}
    </div>
  );
}

// ─── LeetCode extras ─────────────────────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "1464",
    title: "Maximum Product of Two Elements in an Array",
    url: "https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/",
    task: <>Pick two numbers from the list. Take 1 away from each, then multiply. What&apos;s the biggest answer you can get?</>,
    example: "nums = [3, 4, 5, 2]  →  (5-1) × (4-1) = 12",
    hints: [
      { q: "Which two numbers should you pick?", hint: "the two biggest" },
      { q: "How do you find them?", hint: "s = sorted(nums)" },
      { q: "Where are they in s?", hint: "s[-1] and s[-2]" },
    ],
    starter: `nums = [3, 4, 5, 2]

# your code here

print(answer)  # should print 12`,
  },
  {
    num: "2706",
    title: "Buy Two Chocolates",
    url: "https://leetcode.com/problems/buy-two-chocolates/",
    task: <>You must buy exactly two chocolates. Buy the two cheapest. If you can afford them, the answer is the money left over. If you can&apos;t, the answer is all your money (you buy nothing).</>,
    example: "prices = [1, 2, 2], money = 3  →  0",
    hints: [
      { q: "Which two do you buy?", hint: "the two cheapest" },
      { q: "Where are they after sorting?", hint: "s[0] and s[1]" },
      { q: "How do you check you can afford it?", hint: "if cost <= money:" },
    ],
    starter: `prices = [1, 2, 2]
money = 3

# your code here

print(answer)  # should print 0`,
  },
  {
    num: "217",
    title: "Contains Duplicate (sorting version)",
    url: "https://leetcode.com/problems/contains-duplicate/",
    task: <>Does any number appear twice? After sorting, equal numbers sit <strong>next to each other</strong> — so you only need to compare neighbours.</>,
    example: "nums = [1, 2, 3, 1]  →  True",
    hints: [
      { q: "What do you do first?", hint: "s = sorted(nums)" },
      { q: "What do you loop over?", hint: "for i in range(1, len(s)):" },
      { q: "What do you compare?", hint: "s[i] == s[i - 1]" },
    ],
    starter: `nums = [1, 2, 3, 1]

found = False
# your code here

print(found)  # should print True`,
  },
];

// ─── Discipline problems ─────────────────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Slowest 3 requests",
    task: <>A server measured how long each request took (in milliseconds). Print the <strong>3 slowest</strong>.</>,
    example: "times = [120, 45, 300, 80, 210]  →  [120, 210, 300]",
    hints: [
      { q: "What do you do first?", hint: "sorted(times)" },
      { q: "Where are the biggest?", hint: "at the end" },
      { q: "How do you take the last 3?", hint: "s[-3:]" },
    ],
    starter: `times = [120, 45, 300, 80, 210]

# your code here

print(slowest)  # should print [120, 210, 300]`,
  },
  {
    theme: "➗ Maths",
    title: "Find the median",
    task: <>The <strong>median</strong> is the middle number once the list is in order. Find it (the list has an odd length).</>,
    example: "nums = [7, 1, 5, 3, 9]  →  5",
    hints: [
      { q: "What do you do first?", hint: "s = sorted(nums)" },
      { q: "Which position is the middle?", hint: "len(s) // 2" },
      { q: "How do you read it?", hint: "s[len(s) // 2]" },
    ],
    starter: `nums = [7, 1, 5, 3, 9]

# your code here

print(median)  # should print 5`,
  },
  {
    theme: "🧬 Bio",
    title: "Shortest genes",
    task: <>You have the lengths of some genes (in base pairs). Print the <strong>2 shortest</strong>.</>,
    example: "lengths = [1500, 300, 4200, 800]  →  [300, 800]",
    hints: [
      { q: "What do you do first?", hint: "sorted(lengths)" },
      { q: "Where are the smallest?", hint: "at the start" },
      { q: "How do you take the first 2?", hint: "s[:2]" },
    ],
    starter: `lengths = [1500, 300, 4200, 800]

# your code here

print(shortest)  # should print [300, 800]`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Measurement range",
    task: <>You measured the same part four times (in mm). The <strong>range</strong> is biggest minus smallest. Find it.</>,
    example: "readings = [98, 101, 99, 103]  →  5",
    hints: [
      { q: "What do you do first?", hint: "s = sorted(readings)" },
      { q: "Where is the biggest?", hint: "s[-1]" },
      { q: "Where is the smallest?", hint: "s[0]" },
    ],
    starter: `readings = [98, 101, 99, 103]

# your code here

print(spread)  # should print 5`,
  },
  {
    theme: "💼 Business",
    title: "Top 2 months",
    task: <>Here are four months of sales. Print the <strong>2 best</strong> months&apos; sales.</>,
    example: "sales = [340, 1200, 560, 980]  →  [980, 1200]",
    hints: [
      { q: "What do you do first?", hint: "sorted(sales)" },
      { q: "Where are the biggest?", hint: "at the end" },
      { q: "How do you take the last 2?", hint: "s[-2:]" },
    ],
    starter: `sales = [340, 1200, 560, 980]

# your code here

print(best)  # should print [980, 1200]`,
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
      "To make (a × b) as big as possible, which numbers would you pick?",
      "To make (c × d) as small as possible, which numbers would you pick?",
    ],
    activity: "In pairs: using [5, 6, 2, 7, 4], each person picks four numbers and works out the answer. Whoever gets the bigger result explains how they chose.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 1913</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            Pick <strong>four different positions</strong> from the list: two numbers for a pair <span className="font-mono font-bold">(a, b)</span> and two for a pair <span className="font-mono font-bold">(c, d)</span>.
            Make <span className="font-mono font-bold bg-[#fce7f3] px-1">(a × b) − (c × d)</span> as big as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: "[5, 6, 2, 7, 4]",       output: "34   (7×6 − 2×4)" },
            { label: "Example 2", input: "[4, 2, 5, 9, 7, 4, 8]", output: "64   (9×8 − 2×4)" },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
        </div>

        <Note>
          <strong>Listen for details:</strong> the problem says every number is <strong>positive</strong>. That matters — it means the biggest product always comes from the two biggest numbers.
        </Note>
      </div>
    ),
  },
  {
    id: 2,
    title: "Brute force vs. a smarter idea",
    tag: "understand",
    method: [2, 3, 4],
    questions: [
      "How many ways are there to pick a, b, c, d from 5 numbers? Guess first.",
      "If the list were in order, where would the two biggest and two smallest be?",
    ],
    activity: "In pairs: write [5, 6, 2, 7, 4] on paper in order from smallest to biggest. Circle the two numbers you'd use for (a, b) and the two for (c, d).",
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Brute force</p>
            <p className="text-sm text-[#374151]">Try <strong>every</strong> way to choose a, b, c and d, and keep the best. For just 5 numbers that&apos;s <strong>120</strong> choices. For 1,000 numbers it&apos;s about a trillion.</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4 bg-[#f7ffe8]">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Optimised</p>
            <p className="text-sm text-[#374151]"><strong>Sort</strong> the list. The two biggest are at the end, the two smallest at the start. Done.</p>
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">[5, 6, 2, 7, 4] sorted → [2, 4, 5, 6, 7]</p>
          <IndexBoxes values={[2, 4, 5, 6, 7]} highlight={[0, 1, 3, 4]} />
          <p className="text-sm text-[#374151] mt-3">(7 × 6) − (2 × 4) = 42 − 8 = <strong>34</strong></p>
        </div>

        <Note kind="interview">
          &quot;Would sorting help?&quot; is a great question to ask yourself whenever a problem talks about the biggest, smallest, or closest values.
        </Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: sorted() and .sort()",
    tag: "syntax",
    questions: [
      "After b = sorted(a), what do you think a looks like — changed or not?",
      "After a.sort(), what is a?",
    ],
    activity: "Predict-then-run: in pairs, write down what each print in the editor will show. Then run it. Who got all four right?",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Python has two ways to sort a list. They give the same order — the difference is <strong>what happens to the original</strong>.</p>

        <CodeToEnglish rows={[
          { code: "b = sorted(a)", english: "Make a NEW sorted list called b. a stays as it was." },
          { code: "a.sort()",      english: "Sort a itself, in place. The old order is gone." },
        ]} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
          <div className="bg-[#111827] text-[#e5e7eb] p-3 whitespace-pre">{`a = [3, 1, 2]
b = sorted(a)
# a → [3, 1, 2]  (unchanged)
# b → [1, 2, 3]`}</div>
          <div className="bg-[#111827] text-[#a3e635] p-3 whitespace-pre">{`a = [3, 1, 2]
a.sort()
# a → [1, 2, 3]  (changed!)`}</div>
        </div>

        <Note kind="warn">
          <span className="font-mono">a = a.sort()</span> is a common bug — <span className="font-mono">.sort()</span> gives back nothing (<span className="font-mono">None</span>), so <span className="font-mono">a</span> is lost. Use <span className="font-mono">a.sort()</span> on its own line.
        </Note>

        <PythonEditor defaultCode={`a = [3, 1, 2]
b = sorted(a)
print(a)  # [3, 1, 2]
print(b)  # [1, 2, 3]

a.sort()
print(a)  # [1, 2, 3]

print(sorted([5, 6, 2, 7, 4]))  # [2, 4, 5, 6, 7]`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: negative indexes and slicing",
    tag: "syntax",
    questions: [
      "If s[0] is the first item, what do you think s[-1] is?",
      "s[:2] takes the first two items. How would you take the last two?",
    ],
    activity: "Volunteer: draw the five boxes on the board with BOTH index numbers — 0 to 4 on top, -5 to -1 underneath. Then the class calls out a slice like s[1:4] and the volunteer circles the boxes.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Every item has <strong>two</strong> index numbers: one counting from the front (black, on top) and one counting from the back (pink, underneath).</p>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">s = [2, 4, 5, 6, 7]</p>
          <IndexBoxes values={[2, 4, 5, 6, 7]} />
        </div>

        <CodeToEnglish rows={[
          { code: "s[-1]",   english: "The last item.",                           result: "→ 7" },
          { code: "s[-2]",   english: "The second-to-last item.",                 result: "→ 6" },
          { code: "s[1:4]",  english: "Items from position 1 up to (not including) 4.", result: "→ [4, 5, 6]" },
          { code: "s[:2]",   english: "The first two items.",                     result: "→ [2, 4]" },
          { code: "s[-2:]",  english: "The last two items.",                      result: "→ [6, 7]" },
        ]} />

        <Note>
          Slicing works like <span className="font-mono">range</span>: it stops <strong>before</strong> the second number. Leave a number out to mean &quot;from the start&quot; or &quot;to the end&quot;.
        </Note>

        <PythonEditor defaultCode={`s = [2, 4, 5, 6, 7]

print(s[-1])    # 7
print(s[-2])    # 6
print(s[1:4])   # [4, 5, 6]
print(s[:2])    # [2, 4]
print(s[-2:])   # [6, 7]`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Trace it by hand",
    tag: "trace",
    method: [5],
    questions: [
      "Which index gives the biggest number? The smallest?",
      "Why does it not matter that 4 appears twice in Example 2?",
    ],
    activity: "In pairs: cover the table. Sort Example 2 on paper, pick a, b, c, d, and work out the answer. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <SimpleTable
          head={["", "Example 1", "Example 2"]}
          rows={[
            ["nums",           "[5, 6, 2, 7, 4]", "[4, 2, 5, 9, 7, 4, 8]"],
            ["s = sorted(nums)", "[2, 4, 5, 6, 7]", "[2, 4, 4, 5, 7, 8, 9]"],
            ["a = s[-1]",      "7",  "9"],
            ["b = s[-2]",      "6",  "8"],
            ["c = s[0]",       "2",  "2"],
            ["d = s[1]",       "4",  "4"],
            ["a×b − c×d",      "42 − 8 = 34", "72 − 8 = 64"],
          ]}
          highlight={(i) => i === 6}
        />
      </div>
    ),
  },
  {
    id: 6,
    title: "Put the code together",
    tag: "code",
    method: [6],
    questions: [
      "Why do we use sorted(nums) instead of nums.sort() here?",
      "Could you write the last line using slices instead of four indexes?",
    ],
    activity: "Cover the code. Write it from memory on paper. Swap with your neighbour and check each other's indexes carefully.",
    content: (
      <div className="space-y-4">
        <CodeStage n={1} title="Sort a copy"
          lines={[
            { text: "def max_product_difference(nums):" },
            { text: "    s = sorted(nums)", isNew: true },
          ]}
          note={<>A new list — the original <span className="font-mono font-bold">nums</span> isn&apos;t changed.</>}
        />
        <CodeStage n={2} title="Biggest two times each other"
          lines={[
            { text: "def max_product_difference(nums):" },
            { text: "    s = sorted(nums)" },
            { text: "    big = s[-1] * s[-2]", isNew: true },
          ]}
          note={<>Negative indexes count from the end.</>}
        />
        <CodeStage n={3} title="Smallest two, then the difference"
          lines={[
            { text: "def max_product_difference(nums):" },
            { text: "    s = sorted(nums)" },
            { text: "    big = s[-1] * s[-2]" },
            { text: "    small = s[0] * s[1]", isNew: true },
            { text: "    return big - small", isNew: true },
          ]}
          note={<>Short and readable — good variable names matter in interviews.</>}
        />

        <PythonEditor defaultCode={`def max_product_difference(nums):
    s = sorted(nums)
    big = s[-1] * s[-2]
    small = s[0] * s[1]
    return big - small

print(max_product_difference([5, 6, 2, 7, 4]))        # 34
print(max_product_difference([4, 2, 5, 9, 7, 4, 8]))  # 64`} />
      </div>
    ),
  },
  {
    id: 7,
    title: "Test it",
    tag: "trace",
    method: [7],
    questions: [
      "What should the answer be when every number is the same?",
      "What is the shortest list this problem can work on?",
    ],
    activity: "In pairs: each person writes one tricky list on paper. Swap, predict the answer, then add it to the tests and run.",
    content: (
      <div className="space-y-4">
        <SimpleTable
          head={["kind of test", "nums", "expected"]}
          rows={[
            ["normal",        "[5, 6, 2, 7, 4]",   "34"],
            ["all the same",  "[1, 1, 1, 1]",      "0"],
            ["shortest (4)",  "[10, 10, 1, 1]",    "99"],
            ["duplicates",    "[4, 2, 5, 9, 7, 4, 8]", "64"],
          ]}
          highlight={(i) => i > 0}
        />

        <Note kind="interview">
          The problem promises at least 4 numbers. With 3 or fewer, <span className="font-mono">s[1]</span> and <span className="font-mono">s[-2]</span> would be the same item — worth mentioning even when it can&apos;t happen.
        </Note>

        <PythonEditor defaultCode={`def max_product_difference(nums):
    s = sorted(nums)
    return s[-1] * s[-2] - s[0] * s[1]

tests = [[5, 6, 2, 7, 4], [1, 1, 1, 1], [10, 10, 1, 1], [4, 2, 5, 9, 7, 4, 8]]
for nums in tests:
    print(nums, "->", max_product_difference(nums))`} />
      </div>
    ),
  },
  {
    id: 8,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "In your problem, do you need the start of the sorted list, the end, or the middle?",
      "Which slice or index gets you there?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses <span className="font-mono font-bold">sorted()</span> and then an index like <span className="font-mono font-bold">s[-1]</span> or a slice like <span className="font-mono font-bold">s[:2]</span>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MaxProductDifferencePage() {
  return (
    <LessonShell
      week={13}
      slug="max-product-difference"
      title="Maximum Product Difference Between Two Pairs"
      subtitle="sorted() · .sort() · [-1] · slicing"
      objectives={[
        "Explain why brute force is slow here, and how sorting helps.",
        "Know the difference between sorted(a) and a.sort().",
        "Read items from the end with negative indexes like s[-1].",
        "Take part of a list with slices like s[:2] and s[-2:].",
        "Test odd inputs: all the same, shortest list, duplicates.",
      ]}
      cheatsheet={[
        { label: "Sort (new list)",   syntax: "s = sorted(nums)",   example: "# nums unchanged" },
        { label: "Sort (in place)",   syntax: "nums.sort()",        example: "# nums itself changes" },
        { label: "Negative index",    syntax: "s[-1]\ns[-2]",       example: "# last, second-to-last" },
        { label: "Slicing",           syntax: "s[1:4]\ns[:2]\ns[-2:]", example: "# middle, first 2, last 2" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans", label: "All lessons →" }}
    />
  );
}
