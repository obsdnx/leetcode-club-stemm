"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Trace data: nums = [11, 15, 2, 7], target = 9 ────────────────────────────

const TRACE = [
  { i: 0, num: 11, need: -2, found: false, before: "{}" },
  { i: 1, num: 15, need: -6, found: false, before: "{11: 0}" },
  { i: 2, num: 2,  need: 7,  found: false, before: "{11: 0, 15: 1}" },
  { i: 3, num: 7,  need: 2,  found: true,  before: "{11: 0, 15: 1, 2: 2}" },
];

// ─── LeetCode extras ─────────────────────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "217",
    title: "Contains Duplicate",
    url: "https://leetcode.com/problems/contains-duplicate/",
    task: <>Does any number appear more than once in the list? Use a dictionary to remember every number you have already seen.</>,
    example: "nums = [1, 2, 3, 1]  →  True",
    hints: [
      { q: "What do you start with?", hint: "seen = {}" },
      { q: "What do you check for each number?", hint: "if n in seen:" },
      { q: "If it's new, what do you do?", hint: "seen[n] = True" },
    ],
    starter: `nums = [1, 2, 3, 1]

seen = {}
found = False
# your code here — loop through nums

print(found)  # should print True`,
  },
  {
    num: "771",
    title: "Jewels and Stones (with a dictionary)",
    url: "https://leetcode.com/problems/jewels-and-stones/",
    task: <>You solved this in Week 4. Now put every jewel letter into a dictionary first, then count how many stones are in it.</>,
    example: 'jewels = "aA", stones = "aAAbbbb"  →  3',
    hints: [
      { q: "How do you store the jewels?", hint: "for c in jewels: is_jewel[c] = True" },
      { q: "How do you check a stone?", hint: "if c in is_jewel:" },
      { q: "What do you keep track of?", hint: "count = count + 1" },
    ],
    starter: `jewels = "aA"
stones = "aAAbbbb"

is_jewel = {}
count = 0
# your code here — first fill is_jewel, then loop through stones

print(count)  # should print 3`,
  },
  {
    num: "2351",
    title: "First Letter to Appear Twice",
    url: "https://leetcode.com/problems/first-letter-to-appear-twice/",
    task: <>Go through the word letter by letter. Which letter is the <strong>first</strong> one you see for a second time?</>,
    example: 's = "abccbaacz"  →  "c"',
    hints: [
      { q: "What do you need to remember?", hint: "every letter seen so far" },
      { q: "When have you found the answer?", hint: "if c in seen:" },
      { q: "How do you keep only the FIRST one?", hint: 'only set it if answer == ""' },
    ],
    starter: `s = "abccbaacz"

seen = {}
answer = ""
# your code here

print(answer)  # should print c`,
  },
];

// ─── Discipline problems ─────────────────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Name the port",
    task: <>Computers talk on numbered <strong>ports</strong>. Look up each port in the dictionary. If it isn&apos;t there, print <span className="font-mono font-bold">unknown</span>.</>,
    example: "requests = [80, 22, 8080]  →  http, ssh, unknown",
    hints: [
      { q: "What do you loop over?", hint: "for p in requests:" },
      { q: "How do you check it exists?", hint: "if p in ports:" },
      { q: "How do you get the name?", hint: "ports[p]" },
    ],
    starter: `ports = {80: "http", 443: "https", 22: "ssh"}
requests = [80, 22, 8080]

# your code here

# should print:
# http
# ssh
# unknown`,
  },
  {
    theme: "➗ Maths",
    title: "Roman numerals (adding only)",
    task: <>Each Roman letter has a value. Add up the value of every letter. (We only use numerals where you add — no IV or IX.)</>,
    example: 'numeral = "XVI"  →  16',
    hints: [
      { q: "What do you loop over?", hint: "for c in numeral:" },
      { q: "How do you get a letter's value?", hint: "values[c]" },
      { q: "What do you keep track of?", hint: "total += values[c]" },
    ],
    starter: `values = {"I": 1, "V": 5, "X": 10}
numeral = "XVI"

total = 0
# your code here

print(total)  # should print 16`,
  },
  {
    theme: "🧬 Bio",
    title: "Read the codons",
    task: <>Cells read RNA in groups of three letters called <strong>codons</strong>. Each codon stands for an amino acid. Translate each codon with the dictionary.</>,
    example: 'codons = ["AUG", "UUU", "UAA"]  →  Met, Phe, Stop',
    hints: [
      { q: "What do you loop over?", hint: "for c in codons:" },
      { q: "How do you translate one?", hint: "table[c]" },
      { q: "How do you show it?", hint: "print(table[c])" },
    ],
    starter: `table = {"AUG": "Met", "UUU": "Phe", "UAA": "Stop"}
codons = ["AUG", "UUU", "UAA"]

# your code here

# should print:
# Met
# Phe
# Stop`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Mass of a part",
    task: <>Mass = density × volume. Look up the density of the material, then work out the mass of a <span className="font-mono font-bold">2</span> m³ block.</>,
    example: 'material = "aluminium", volume = 2  →  5400 kg',
    hints: [
      { q: "How do you get the density?", hint: "density[material]" },
      { q: "What's the formula?", hint: "mass = density × volume" },
      { q: "Do you need a loop?", hint: "no — one lookup is enough" },
    ],
    starter: `density = {"steel": 7850, "aluminium": 2700, "titanium": 4500}  # kg per m³
material = "aluminium"
volume = 2

# your code here

print(mass)  # should print 5400`,
  },
  {
    theme: "💼 Business",
    title: "Total the order",
    task: <>A café keeps its prices in a dictionary. Add up the cost of the whole order.</>,
    example: 'order = ["tea", "cake", "cake"]  →  10',
    hints: [
      { q: "What do you loop over?", hint: "for item in order:" },
      { q: "How do you get a price?", hint: "prices[item]" },
      { q: "What do you keep track of?", hint: "total += prices[item]" },
    ],
    starter: `prices = {"tea": 2, "coffee": 3, "cake": 4}
order = ["tea", "cake", "cake"]

total = 0
# your code here

print(total)  # should print 10`,
  },
];

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    id: 1,
    title: "Remember Two Sum?",
    tag: "understand",
    method: [1],
    questions: [
      "What did Two Sum ask you to find in Week 3?",
      "What does the answer [0, 1] mean — numbers or positions?",
    ],
    activity: "In pairs: one person explains Two Sum to the other in one sentence, without using the word 'pair'.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 1</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem (same as Week 3)</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            You get a list <span className="font-mono font-bold bg-[#f3f4f6] px-1">nums</span> and a number <span className="font-mono font-bold bg-[#f3f4f6] px-1">target</span>.
            Find the <strong>positions</strong> of the two numbers that add up to <span className="font-mono font-bold">target</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]" },
            { label: "Example 2", input: "nums = [3, 2, 4], target = 6", output: "[1, 2]" },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
        </div>

        <Note kind="green">
          <strong>Today&apos;s question:</strong> our Week 3 answer works. Can we make it <strong>faster</strong>? To do that, we need a new tool — the <strong>dictionary</strong>.
        </Note>
      </div>
    ),
  },
  {
    id: 2,
    title: "Brute force: the Week 3 way",
    tag: "understand",
    method: [2, 3],
    questions: [
      "For a list of 4 numbers, how many pairs does the double loop check?",
      "For a list of 1,000 numbers, roughly how many? Guess before you look.",
    ],
    activity: "In pairs: write down every pair (i, j) for a list of 4 numbers on paper. Count them. Then check against the table.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">The simplest solution: check <strong>every pair</strong>. This is called <strong>brute force</strong> — it always works, but it can be slow.</p>

        <div className="bg-[#111827] text-[#e5e7eb] font-mono text-sm p-4 whitespace-pre">{`for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            print([i, j])`}</div>

        <SimpleTable
          head={["list length", "pairs checked"]}
          rows={[
            ["4",     "6"],
            ["1,000", "499,500"],
          ]}
          highlight={(i) => i === 1}
        />

        <Note kind="interview">
          In an interview, always say the brute force answer out loud first. Then ask: <em>&quot;Where am I doing repeated or unnecessary work?&quot;</em>
        </Note>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4 text-sm">
          <strong>The repeated work:</strong> for every number, we search the <em>whole rest of the list</em> for its partner. What if we could <strong>remember</strong> the numbers we&apos;ve already seen, and ask &quot;have I seen my partner?&quot; instantly?
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: the dictionary",
    tag: "syntax",
    questions: [
      "A list finds things by position (0, 1, 2…). What do you think a dictionary finds things by?",
      "Where in real life do you look something up by a word instead of a number?",
    ],
    activity: "Volunteer: draw three labelled boxes on the board — \"tea\", \"coffee\", \"cake\" — and write a price inside each. The class calls out a label; the volunteer reads the price. That's a dictionary.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">A <strong>dictionary</strong> stores <strong>key → value</strong> pairs. You give it a key, and it hands you the value <strong>straight away</strong> — no searching through the whole thing. (Under the hood this is called a <em>hash table</em>.)</p>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">prices = {"{"}&quot;tea&quot;: 2, &quot;coffee&quot;: 3, &quot;cake&quot;: 4{"}"}</p>
          <div className="flex gap-3 flex-wrap">
            {[["tea", 2], ["coffee", 3], ["cake", 4]].map(([k, v]) => (
              <div key={k as string} className="border-2 border-[#0a0a0a]">
                <div className="bg-[#dbeafe] px-3 py-1 font-mono text-xs font-bold border-b-2 border-[#0a0a0a]">key: &quot;{k}&quot;</div>
                <div className="px-3 py-2 font-mono text-lg font-black text-center bg-[#f7ffe8]">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <CodeToEnglish rows={[
          { code: "d = {}",               english: "Make an empty dictionary." },
          { code: 'd["tea"] = 2',         english: "Put the value 2 under the key tea." },
          { code: 'd["tea"]',             english: "Get the value stored under tea.",            result: "→ 2" },
          { code: '"cake" in d',          english: "Is cake one of the keys?",                    result: "True/False" },
          { code: "for key in d:",        english: "Go through every key, one at a time." },
        ]} />

        <Note kind="warn">
          Asking for a key that isn&apos;t there — like <span className="font-mono">d[&quot;juice&quot;]</span> — crashes with a <span className="font-mono">KeyError</span>. Check with <span className="font-mono">in</span> first.
        </Note>

        <PythonEditor defaultCode={`prices = {}
prices["tea"] = 2
prices["coffee"] = 3
prices["cake"] = 4

print(prices)           # {'tea': 2, 'coffee': 3, 'cake': 4}
print(prices["cake"])   # 4
print("juice" in prices) # False

for item in prices:
    print(item, prices[item])`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "The idea: remember what you've seen",
    tag: "build",
    method: [4],
    questions: [
      "If the target is 9 and you are looking at 7, which number do you need?",
      "What should the dictionary store — the number, its position, or both?",
    ],
    activity: "In pairs: one person reads the list out loud, one number at a time. The other keeps a 'seen' list on paper and shouts STOP when the partner of the current number is already written down.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Walk through the list <strong>once</strong>. For each number, work out the partner you need: <span className="font-mono font-bold">need = target - num</span>.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4 bg-[#f7ffe8]">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">If need is in the dictionary</p>
            <p className="text-sm">We found the pair! Its position is <span className="font-mono font-bold">seen[need]</span>.</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">If not</p>
            <p className="text-sm">Remember this number and where it was: <span className="font-mono font-bold">seen[num] = i</span>.</p>
          </div>
        </div>

        <div className="border-2 border-[#0a0a0a] p-4 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">The dictionary maps</p>
          <p className="font-mono text-sm"><span className="bg-[#dbeafe] px-1 font-bold">number</span> → <span className="bg-[#f7ffe8] px-1 font-bold">its position</span></p>
        </div>

        <Note kind="interview">
          This trick — swap a slow search for a dictionary lookup — is one of the most common speed-ups in interviews. If you&apos;re stuck, ask yourself: <em>&quot;Would a dictionary help?&quot;</em>
        </Note>
      </div>
    ),
  },
  {
    id: 5,
    title: "Trace it by hand",
    tag: "trace",
    method: [5],
    questions: [
      "Before you look at the table — at which i do we find the answer?",
      "How many times did we look at each number? Compare that with brute force.",
    ],
    activity: "In pairs: cover the table. On paper, write need and the dictionary for each turn. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">For <span className="font-mono font-bold">nums = [11, 15, 2, 7]</span> and <span className="font-mono font-bold">target = 9</span>:</p>

        <SimpleTable
          head={["i", "num", "need = 9 - num", "seen (before)", "need in seen?"]}
          rows={TRACE.map((r) => [
            String(r.i), String(r.num), String(r.need), r.before, r.found ? "True → return [2, 3]" : "False → store it",
          ])}
          highlight={(i) => TRACE[i].found}
        />

        <Note kind="green">
          Each number is looked at <strong>once</strong>. For 1,000 numbers that&apos;s about 1,000 steps instead of 499,500.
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
      "Why do we check the dictionary before we store the current number?",
      "What does the function return if no pair exists?",
    ],
    activity: "Cover the code. Write the solution from memory on paper. Swap with your neighbour and check each other's line by line.",
    content: (
      <div className="space-y-4">
        <CodeStage n={1} title="An empty dictionary"
          lines={[
            { text: "def two_sum(nums, target):" },
            { text: "    seen = {}", isNew: true },
          ]}
          note={<><span className="font-mono font-bold">seen</span> will map each number to its position.</>}
        />
        <CodeStage n={2} title="Loop and work out the partner"
          lines={[
            { text: "def two_sum(nums, target):" },
            { text: "    seen = {}" },
            { text: "    for i in range(len(nums)):", isNew: true },
            { text: "        need = target - nums[i]", isNew: true },
          ]}
          note={<>We use <span className="font-mono font-bold">range(len(nums))</span> because we need the position <span className="font-mono font-bold">i</span>, not only the number.</>}
        />
        <CodeStage n={3} title="Seen the partner? Return both positions"
          lines={[
            { text: "def two_sum(nums, target):" },
            { text: "    seen = {}" },
            { text: "    for i in range(len(nums)):" },
            { text: "        need = target - nums[i]" },
            { text: "        if need in seen:", isNew: true },
            { text: "            return [seen[need], i]", isNew: true },
          ]}
          note={<>The partner came <strong>earlier</strong>, so its position goes first.</>}
        />
        <CodeStage n={4} title="Otherwise, remember this number"
          lines={[
            { text: "def two_sum(nums, target):" },
            { text: "    seen = {}" },
            { text: "    for i in range(len(nums)):" },
            { text: "        need = target - nums[i]" },
            { text: "        if need in seen:" },
            { text: "            return [seen[need], i]" },
            { text: "        seen[nums[i]] = i", isNew: true },
            { text: "    return []", isNew: true },
          ]}
          note={<>Store <strong>after</strong> checking — so a number can&apos;t be paired with itself.</>}
        />

        <PythonEditor defaultCode={`def two_sum(nums, target):
    seen = {}
    for i in range(len(nums)):
        need = target - nums[i]
        if need in seen:
            return [seen[need], i]
        seen[nums[i]] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([11, 15, 2, 7], 9))  # [2, 3]`} />
      </div>
    ),
  },
  {
    id: 7,
    title: "Test it",
    tag: "trace",
    method: [7],
    questions: [
      "What happens with [3, 3] and target 6 — can the same 3 be used twice?",
      "Do negative numbers break our idea?",
    ],
    activity: "In pairs: each person writes one tricky list and target on paper. Swap, predict the answer, then add it to the tests and run.",
    content: (
      <div className="space-y-4">
        <SimpleTable
          head={["kind of test", "nums, target", "expected"]}
          rows={[
            ["normal",          "[3, 2, 4], 6",              "[1, 2]"],
            ["same number twice", "[3, 3], 6",               "[0, 1]"],
            ["negatives",       "[-1, -2, -3, -4, -5], -8", "[2, 4]"],
            ["no answer",       "[1, 2], 10",               "[]"],
          ]}
          highlight={(i) => i > 0}
        />

        <PythonEditor defaultCode={`def two_sum(nums, target):
    seen = {}
    for i in range(len(nums)):
        need = target - nums[i]
        if need in seen:
            return [seen[need], i]
        seen[nums[i]] = i
    return []

print(two_sum([3, 2, 4], 6))              # [1, 2]
print(two_sum([3, 3], 6))                 # [0, 1]
print(two_sum([-1, -2, -3, -4, -5], -8))  # [2, 4]
print(two_sum([1, 2], 10))                # []`} />
      </div>
    ),
  },
  {
    id: 8,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "In your problem, what are the keys and what are the values?",
      "Do you need to build the dictionary, or is it already given?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses a dictionary: <span className="font-mono font-bold">d[key]</span>, <span className="font-mono font-bold">key in d</span>, or <span className="font-mono font-bold">d[key] = value</span>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TwoSumDictPage() {
  return (
    <LessonShell
      week={11}
      slug="two-sum-dict"
      title="Two Sum, Faster"
      subtitle="dict · {} · key in d"
      objectives={[
        "Explain the brute force Two Sum and count how much work it does.",
        "Create a dictionary, add key → value pairs, and look values up.",
        "Check if a key exists with in before using it.",
        "Use a dictionary to remember what you've already seen.",
        "Test with odd inputs: duplicates, negatives, no answer.",
      ]}
      cheatsheet={[
        { label: "Make a dictionary",  syntax: 'd = {}\nd = {"tea": 2}',     example: "# key → value" },
        { label: "Add / change",       syntax: 'd["cake"] = 4',             example: "# stores 4 under cake" },
        { label: "Look up / check",    syntax: 'd["cake"]\n"cake" in d',    example: "# → 4\n# → True" },
        { label: "Loop over keys",     syntax: "for key in d:\n    print(key, d[key])", example: "# every key and value" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/max-balloons", label: "Week 12: Counting with dicts →" }}
    />
  );
}
