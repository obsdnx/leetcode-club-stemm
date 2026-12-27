"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Search picture: L / M / R over a sorted list, greyed-out discarded half ─

function SearchRow({ nums, left, right, mid, caption }: { nums: number[]; left: number; right: number; mid?: number; caption: string }) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="flex gap-1">
        {nums.map((v, i) => {
          const live = i >= left && i <= right;
          const isMid = i === mid;
          return (
            <div key={i} className="flex flex-col items-center">
              <div className={`w-11 h-11 border-2 flex items-center justify-center font-mono text-sm font-black ${
                isMid ? "border-[#0a0a0a] bg-[#a3e635]" : live ? "border-[#0a0a0a] bg-white" : "border-[#e5e7eb] bg-[#f3f4f6] text-[#c5bfb5]"
              }`}>{v}</div>
              <span className="font-mono text-[10px] text-[#6b7280]">{i}</span>
              <span className="font-mono text-[10px] font-black h-4 whitespace-nowrap">
                {[i === left ? "L" : "", isMid ? "M" : "", i === right ? "R" : ""].filter(Boolean).join(" ")}
              </span>
            </div>
          );
        })}
      </div>
      <span className="text-sm text-[#374151]">{caption}</span>
    </div>
  );
}

const NUMS = [-1, 0, 3, 5, 9, 12];

// ─── Extra problems (easiest first) ──────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "374",
    title: "Guess Number Higher or Lower",
    url: "https://leetcode.com/problems/guess-number-higher-or-lower/",
    task: <>Someone picked a number from 1 to n. Call <span className="font-mono font-bold">guess(num)</span>: it returns <span className="font-mono font-bold">0</span> if you&apos;re right, <span className="font-mono font-bold">-1</span> if your guess is too high, <span className="font-mono font-bold">1</span> if it&apos;s too low. Find the number. (The starter code includes a pretend <span className="font-mono">guess()</span> so it runs here.)</>,
    example: "n = 10, picked number = 6  →  6",
    hints: [
      { q: "This is the guessing game from slide 2. Where do left and right start?", hint: "left = 1, right = n" },
      { q: "What do you do if guess(mid) is -1 (too high)?", hint: "right = mid - 1" },
      { q: "And if it's 1 (too low)?", hint: "left = mid + 1" },
    ],
    starter: `pick = 6   # pretend LeetCode picked this

def guess(num):
    if num > pick:
        return -1
    elif num < pick:
        return 1
    else:
        return 0

def guess_number(n):
    left = 1
    right = n
    # your code here — use guess(mid)
    return -1

print(guess_number(10))  # should print 6`,
  },
  {
    num: "35",
    title: "Search Insert Position",
    url: "https://leetcode.com/problems/search-insert-position/",
    task: <>Same as today&apos;s problem, with one change: if the target isn&apos;t in the list, return the index where it <strong>would go</strong> to keep the list sorted.</>,
    example: "nums = [1, 3, 5, 6]:  target 5 → 2,  target 2 → 1,  target 7 → 4",
    hints: [
      { q: "How much of today's code can you copy?", hint: "all of it" },
      { q: "What changes?", hint: "only the last line — the not-found return" },
      { q: "When the loop ends, which pointer is at the insert spot?", hint: "left — return left" },
    ],
    starter: `def search_insert(nums, target):
    left = 0
    right = len(nums) - 1
    # your code here
    return left

print(search_insert([1, 3, 5, 6], 5))  # should print 2
print(search_insert([1, 3, 5, 6], 2))  # should print 1
print(search_insert([1, 3, 5, 6], 7))  # should print 4`,
  },
  {
    num: "278",
    title: "First Bad Version",
    url: "https://leetcode.com/problems/first-bad-version/",
    task: <>Versions 1 to n of an app were released. Once one version is bad, every version after it is bad too. Call <span className="font-mono font-bold">isBadVersion(v)</span> to check a version. Find the <strong>first</strong> bad one. (The starter code includes a pretend <span className="font-mono">isBadVersion()</span>.)</>,
    example: "n = 5, first bad = 4  →  4",
    hints: [
      { q: "If mid is bad, could mid itself be the answer?", hint: "yes — so right = mid (not mid - 1)" },
      { q: "If mid is good?", hint: "the answer is after it: left = mid + 1" },
      { q: "When do you stop?", hint: "while left < right: — then return left" },
    ],
    starter: `first_bad = 4   # pretend LeetCode chose this

def isBadVersion(v):
    return v >= first_bad

def first_bad_version(n):
    left = 1
    right = n
    # your code here
    return left

print(first_bad_version(5))  # should print 4`,
  },
];

// ─── Discipline problems ─────────────────────────────────────────────────────

const SEARCH_STARTER = (name: string, list: string, target: string, expect: string) => `${name} = ${list}

def search(nums, target):
    left = 0
    right = len(nums) - 1
    # your code here — binary search
    return -1

print(search(${name}, ${target}))  # should print ${expect}`;

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Find a user ID",
    task: <>User IDs are stored in sorted order. Find the index of ID <span className="font-mono font-bold">42</span>.</>,
    example: "ids = [3, 8, 15, 23, 42, 57, 91], target 42  →  4",
    hints: [
      { q: "Is the list sorted?", hint: "yes — so binary search works" },
      { q: "What is the first mid?", hint: "(0 + 6) // 2 = 3 → ids[3] = 23" },
      { q: "23 is less than 42. Which half do you keep?", hint: "the right half: left = mid + 1" },
    ],
    starter: SEARCH_STARTER("ids", "[3, 8, 15, 23, 42, 57, 91]", "42", "4"),
  },
  {
    theme: "➗ Maths",
    title: "Square root by searching",
    task: <>The list holds the squares 1, 4, 9 … 100. Find where <span className="font-mono font-bold">64</span> is. Its square root is that index + 1.</>,
    example: "squares = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100], target 64  →  index 7, root 8",
    hints: [
      { q: "Why is the root index + 1?", hint: "squares[0] is 1×1, squares[1] is 2×2 …" },
      { q: "What's the first mid?", hint: "(0 + 9) // 2 = 4 → 25" },
      { q: "How do you print the root?", hint: "print(search(...) + 1)" },
    ],
    starter: SEARCH_STARTER("squares", "[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]", "64", "7  (so the root is 8)"),
  },
  {
    theme: "🧬 Bio",
    title: "Is the gene there?",
    task: <>A list holds the positions of genes along a chromosome, sorted. Find the index of position <span className="font-mono font-bold">560</span>.</>,
    example: "positions = [120, 340, 560, 780, 910], target 560  →  2",
    hints: [
      { q: "What is the first mid?", hint: "(0 + 4) // 2 = 2" },
      { q: "What is positions[2]?", hint: "560 — found on the first check!" },
      { q: "Try target 600. What should you get?", hint: "-1" },
    ],
    starter: SEARCH_STARTER("positions", "[120, 340, 560, 780, 910]", "560", "2"),
  },
  {
    theme: "⚙️ MechEng",
    title: "Do we stock that bolt?",
    task: <>A parts list holds bolt sizes in mm, sorted. Find size <span className="font-mono font-bold">8</span>. Then try size <span className="font-mono font-bold">7</span> — it isn&apos;t stocked.</>,
    example: "sizes = [3, 4, 5, 6, 8, 10, 12]:  8 → 4,  7 → -1",
    hints: [
      { q: "What does -1 mean?", hint: "not in the list" },
      { q: "When does the loop stop for 7?", hint: "when left > right" },
      { q: "Which line returns -1?", hint: "the last one, after the loop" },
    ],
    starter: SEARCH_STARTER("sizes", "[3, 4, 5, 6, 8, 10, 12]", "8", "4  (and search(sizes, 7) should print -1)"),
  },
  {
    theme: "💼 Business",
    title: "Find an invoice",
    task: <>Invoice numbers are stored in order. Find invoice <span className="font-mono font-bold">1050</span>. Then check that <span className="font-mono font-bold">1023</span> is missing.</>,
    example: "invoices = [1001, 1004, 1010, 1022, 1050, 1099]:  1050 → 4,  1023 → -1",
    hints: [
      { q: "What is the first mid?", hint: "(0 + 5) // 2 = 2 → 1010" },
      { q: "1010 is less than 1050. What moves?", hint: "left = mid + 1" },
      { q: "How would this help with a million invoices?", hint: "about 20 checks instead of a million" },
    ],
    starter: SEARCH_STARTER("invoices", "[1001, 1004, 1010, 1022, 1050, 1099]", "1050", "4  (and 1023 should give -1)"),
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
      "What does 'sorted in ascending order' tell you about the list?",
      "How would you find a word in a paper dictionary? Do you start at page 1?",
    ],
    activity: "In pairs: one person picks a secret number from 1 to 100. The other guesses; the picker only says 'higher' or 'lower'. Count the guesses. Swap roles. Who needed fewest?",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 704</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            You are given a list of numbers <span className="font-mono font-bold bg-[#f3f4f6] px-1">nums</span> that is <strong>sorted</strong> from smallest to largest, and a <span className="font-mono font-bold bg-[#f3f4f6] px-1">target</span>.
            Return the index of the target. If it isn&apos;t there, return <span className="font-mono font-bold bg-[#fce7f3] px-1">-1</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
            { label: "Example 2", input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
        </div>

        <Note kind="info"><strong>Listen for details:</strong> the word <strong>sorted</strong> is the most important word in this problem. Keep it in mind — we&apos;ll use it on slide 4.</Note>
      </div>
    ),
  },
  {
    id: 2,
    title: "Rephrase the problem",
    tag: "understand",
    method: [1, 2],
    questions: [
      "In your own words — what does the program need to do?",
      "In the guessing game, what was the best first guess? Why?",
    ],
    activity: "In pairs: make your own sorted list of 8 numbers and pick a target. Swap with your partner and find each other's target index.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Find where the target is in a sorted list. Give its index, or -1 if it&apos;s missing.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">nums = [-1,0,3,5,9,12]</p>
            <p className="font-mono text-sm font-bold">target = 9</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">4</p>
            <p className="font-mono text-xs text-[#6b7280]">(an index, or -1)</p>
          </div>
        </div>

        <Note kind="green">The guessing game is the whole idea: guess the <strong>middle</strong>, and each answer throws away <strong>half</strong> of what&apos;s left.</Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "Brute force: check every number",
    tag: "build",
    method: [3],
    questions: [
      "How many numbers does this check in the worst case for a list of 6?",
      "What about a list of 1,000,000?",
    ],
    activity: "Predict-then-run: before running, say how many checks the code will print for target 12 and for target 2. Then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Always start with the simplest solution that works. Here: look at every number from the start until you find the target.</p>

        <PythonEditor defaultCode={`def search(nums, target):
    checks = 0
    for i in range(len(nums)):
        checks += 1
        if nums[i] == target:
            print("checks:", checks)
            return i
    print("checks:", checks)
    return -1

print(search([-1, 0, 3, 5, 9, 12], 12))  # 5
print(search([-1, 0, 3, 5, 9, 12], 2))   # -1`} />

        <Note kind="info">This is correct — but for 1,000,000 numbers it could need 1,000,000 checks. It also <strong>ignores the word &quot;sorted&quot;</strong>. When a solution doesn&apos;t use a detail from the problem, there is usually a faster one.</Note>
      </div>
    ),
  },
  {
    id: 4,
    title: "Optimise: throw away half",
    tag: "build",
    method: [4],
    questions: [
      "If the middle number is 3 and the target is 9, can the target be on the left of 3?",
      "After one check, how much of the list is left to search?",
    ],
    activity: "Volunteer: write 8 sorted numbers on the board. The class picks a target. Cross out half the board after each check until you find it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">What work is <strong>unnecessary</strong>? Because the list is sorted, one look at the middle tells you which half the target is in. The other half can be thrown away — without checking it.</p>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white space-y-3">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider">Looking for 9 — grey boxes are thrown away</p>
          <SearchRow nums={NUMS} left={0} right={5} mid={2} caption="middle is 3. 3 < 9 → throw away the left half" />
          <SearchRow nums={NUMS} left={3} right={5} mid={4} caption="middle is 9 → found at index 4" />
        </div>

        <Note kind="interview">Each check halves the list. In Week 5 you saw 1024 halves to 1 in just <strong>10</strong> steps. So binary search on 1,000,000 numbers needs only about <strong>20</strong> checks, instead of 1,000,000. Say this in an interview: &quot;it&apos;s fast because it halves the search space every step.&quot;</Note>
      </div>
    ),
  },
  {
    id: 5,
    title: "New syntax: left, right and mid",
    tag: "syntax",
    questions: [
      "If left = 0 and right = 5, what is (left + right) // 2?",
      "Why do we write mid + 1 and not just mid when we move left?",
    ],
    activity: "In pairs: predict every printed line in the editor before running it. Then run it and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Binary search keeps two pointers, like Week 9 — but instead of stepping by one, they <strong>jump</strong> to the middle.</p>

        <CodeToEnglish rows={[
          { code: "left = 0",                      english: "The first index still in play." },
          { code: "right = len(nums) - 1",         english: "The last index still in play." },
          { code: "mid = (left + right) // 2",     english: "The middle index. // rounds down to a whole number.",   result: "(0+5)//2 → 2" },
          { code: "left = mid + 1",                english: "The target is bigger: keep only the right half." },
          { code: "right = mid - 1",               english: "The target is smaller: keep only the left half." },
          { code: "while left <= right:",          english: "Keep going while at least one number is still in play." },
        ]} />

        <Note kind="warn">Use <span className="font-mono font-bold">&lt;=</span>, not <span className="font-mono font-bold">&lt;</span>. When left == right there is still <strong>one</strong> number left to check. With <span className="font-mono">&lt;</span> you&apos;d skip it.</Note>

        <PythonEditor defaultCode={`left = 0
right = 5
mid = (left + right) // 2
print(mid)        # 2

# the target is bigger — keep the right half
left = mid + 1
mid = (left + right) // 2
print(left, right, mid)   # 3 5 4`} />
      </div>
    ),
  },
  {
    id: 6,
    title: "Trace it by hand",
    tag: "trace",
    method: [5],
    questions: [
      "For target 2, how many checks happen before we give up?",
      "When we give up, what are left and right? Why does the loop stop?",
    ],
    activity: "In pairs: cover the tables. One person does target 9, the other target 2, on paper. Then uncover and check each other.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">For <span className="font-mono font-bold">nums = [-1, 0, 3, 5, 9, 12]</span>:</p>

        <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider">target = 9 (found)</p>
        <SimpleTable
          head={["check", "left", "right", "mid", "nums[mid]", "what next"]}
          rows={[
            [1, 0, 5, 2, 3, "3 < 9 → left = 3"],
            [2, 3, 5, 4, 9, "found → return 4"],
          ]}
          highlight={(i) => i === 1}
        />

        <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider">target = 2 (not found)</p>
        <SimpleTable
          head={["check", "left", "right", "mid", "nums[mid]", "what next"]}
          rows={[
            [1, 0, 5, 2, 3, "3 > 2 → right = 1"],
            [2, 0, 1, 0, -1, "-1 < 2 → left = 1"],
            [3, 1, 1, 1, 0, "0 < 2 → left = 2"],
            ["—", 2, 1, "", "", "left > right → return -1"],
          ]}
          highlight={(i) => i === 3}
        />
      </div>
    ),
  },
  {
    id: 7,
    title: "Put the code together",
    tag: "code",
    method: [6],
    questions: [
      "Which line makes this stop when the target is missing?",
      "What would happen if you wrote left = mid instead of left = mid + 1?",
    ],
    activity: "Cover the code. Try to write the solution from memory on paper. Compare with your neighbour, then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time. We use a function (Week 6) so we can <span className="font-mono">return</span> as soon as we find it.</p>

        <CodeStage n={1} title="Set up the pointers"
          lines={[
            { text: "def search(nums, target):" },
            { text: "    left = 0", isNew: true },
            { text: "    right = len(nums) - 1", isNew: true },
          ]}
          note={<>At the start, the whole list is in play.</>}
        />
        <CodeStage n={2} title="Loop and find the middle"
          lines={[
            { text: "def search(nums, target):" },
            { text: "    left = 0" },
            { text: "    right = len(nums) - 1" },
            { text: "    while left <= right:", isNew: true },
            { text: "        mid = (left + right) // 2", isNew: true },
          ]}
          note={<>A new middle every turn.</>}
        />
        <CodeStage n={3} title="Found it, or throw away half"
          lines={[
            { text: "def search(nums, target):" },
            { text: "    left = 0" },
            { text: "    right = len(nums) - 1" },
            { text: "    while left <= right:" },
            { text: "        mid = (left + right) // 2" },
            { text: "        if nums[mid] == target:", isNew: true },
            { text: "            return mid", isNew: true },
            { text: "        elif nums[mid] < target:", isNew: true },
            { text: "            left = mid + 1", isNew: true },
            { text: "        else:", isNew: true },
            { text: "            right = mid - 1", isNew: true },
          ]}
          note={<>Three cases: right on, too small, too big.</>}
        />
        <CodeStage n={4} title="Not found"
          lines={[
            { text: "def search(nums, target):" },
            { text: "    left = 0" },
            { text: "    right = len(nums) - 1" },
            { text: "    while left <= right:" },
            { text: "        mid = (left + right) // 2" },
            { text: "        if nums[mid] == target:" },
            { text: "            return mid" },
            { text: "        elif nums[mid] < target:" },
            { text: "            left = mid + 1" },
            { text: "        else:" },
            { text: "            right = mid - 1" },
            { text: "    return -1", isNew: true },
          ]}
          note={<>We only reach this line if the loop ended without finding the target.</>}
        />

        <PythonEditor defaultCode={`def search(nums, target):
    left = 0
    right = len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(search([-1, 0, 3, 5, 9, 12], 9))  # 4
print(search([-1, 0, 3, 5, 9, 12], 2))  # -1`} />

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">On LeetCode it looks like this</p>
          <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-3 whitespace-pre">{`class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left = 0
        right = len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return -1`}</div>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: "Test it",
    tag: "trace",
    method: [7],
    questions: [
      "What should happen if the list has only one number?",
      "Does the code find the very first and very last numbers?",
    ],
    activity: "In pairs: each person writes one tricky test on paper (list + target). Swap, predict the answer, then add it to the tests and run.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Binary search bugs hide at the <strong>edges</strong>. Test them on purpose.</p>

        <SimpleTable
          head={["kind of test", "nums", "target", "expected"]}
          rows={[
            ["normal", "[-1,0,3,5,9,12]", 9, 4],
            ["not found", "[-1,0,3,5,9,12]", 2, -1],
            ["first number", "[-1,0,3,5,9,12]", -1, 0],
            ["last number", "[-1,0,3,5,9,12]", 12, 5],
            ["one number, found", "[5]", 5, 0],
            ["one number, missing", "[5]", 3, -1],
          ]}
          highlight={(i) => i > 0}
        />

        <PythonEditor defaultCode={`def search(nums, target):
    left = 0
    right = len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

nums = [-1, 0, 3, 5, 9, 12]
print(search(nums, 9))    # 4
print(search(nums, 2))    # -1
print(search(nums, -1))   # 0
print(search(nums, 12))   # 5
print(search([5], 5))     # 0
print(search([5], 3))     # -1

# Try changing <= to < in the while line. Which test breaks?`} />
      </div>
    ),
  },
  {
    id: 9,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "What is the first mid in your problem? Work it out before coding.",
      "Which pointer moves when nums[mid] is too small?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses <span className="font-mono font-bold">left</span>, <span className="font-mono font-bold">right</span>, <span className="font-mono font-bold">mid = (left + right) // 2</span> on a sorted list. LeetCode problems go from easiest to hardest. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BinarySearchPage() {
  return (
    <LessonShell
      week={10}
      slug="binary-search"
      title="Binary Search"
      subtitle="while left <= right · mid · halving"
      objectives={[
        "Write a brute-force search, then explain why it ignores the word 'sorted'.",
        "Find the middle index with mid = (left + right) // 2.",
        "Throw away half the list with left = mid + 1 or right = mid - 1.",
        "Explain why the loop is while left <= right.",
        "Test the edges: first, last, missing, one-item list.",
      ]}
      cheatsheet={[
        { label: "Start",           syntax: "left = 0\nright = len(nums) - 1",           example: "# whole list in play" },
        { label: "Middle",          syntax: "mid = (left + right) // 2",                  example: "# (0 + 5) // 2 → 2" },
        { label: "Throw away half", syntax: "if nums[mid] < target:\n    left = mid + 1\nelse:\n    right = mid - 1", example: "# keep the half that can hold target" },
        { label: "Loop condition",  syntax: "while left <= right:",                       example: "# <= so the last number is checked" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/two-sum-dict", label: "Week 11: Dictionaries →" }}
    />
  );
}
