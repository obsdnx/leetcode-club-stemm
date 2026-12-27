"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Pointer picture: boxes with L and R arrows ─────────────────────────────

function PointerRow({ items, left, right, caption, done }: { items: string[]; left: number; right: number; caption: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="flex gap-1">
        {items.map((v, i) => {
          const isL = i === left;
          const isR = i === right;
          return (
            <div key={i} className="flex flex-col items-center">
              <div className={`w-11 h-11 border-2 border-[#0a0a0a] flex items-center justify-center font-mono text-lg font-black ${
                isL || isR ? (done ? "bg-[#f3f4f6]" : "bg-[#a3e635]") : "bg-white"
              }`}>{v}</div>
              <span className="font-mono text-[10px] text-[#6b7280]">{i}</span>
              <span className="font-mono text-xs font-black h-4">
                {isL && isR ? "L R" : isL ? <span className="text-[#1d4ed8]">↑L</span> : isR ? <span className="text-[#9d174d]">↑R</span> : ""}
              </span>
            </div>
          );
        })}
      </div>
      <span className="text-sm text-[#374151]">{caption}</span>
    </div>
  );
}

// ─── Extra problems ──────────────────────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "1768",
    title: "Merge Strings Alternately",
    url: "https://leetcode.com/problems/merge-strings-alternately/",
    task: <>Take one letter from <span className="font-mono font-bold">word1</span>, then one from <span className="font-mono font-bold">word2</span>, then word1 again… If one word runs out, add the rest of the other.</>,
    example: 'word1 = "abc", word2 = "pqr"  →  "apbqcr"',
    hints: [
      { q: "How many pointers do you need?", hint: "two: i for word1, j for word2" },
      { q: "When do you keep going?", hint: "while i < len(word1) or j < len(word2):" },
      { q: "How do you avoid going past the end?", hint: "if i < len(word1): before using word1[i]" },
    ],
    starter: `word1 = "abc"
word2 = "pqr"

result = ""
i = 0
j = 0
# your code here

print(result)  # should print apbqcr`,
  },
  {
    num: "905",
    title: "Sort Array By Parity",
    url: "https://leetcode.com/problems/sort-array-by-parity/",
    task: <>Move all the <strong>even</strong> numbers to the front and the <strong>odd</strong> numbers to the back. Any order inside each group is fine.</>,
    example: "nums = [3, 1, 2, 4]  →  [4, 2, 1, 3]   (or any evens-first order)",
    hints: [
      { q: "If nums[left] is already even, what do you do?", hint: "left += 1" },
      { q: "If nums[right] is already odd, what do you do?", hint: "right -= 1" },
      { q: "Otherwise?", hint: "swap them: nums[left], nums[right] = nums[right], nums[left]" },
    ],
    starter: `nums = [3, 1, 2, 4]

left = 0
right = len(nums) - 1
# your code here

print(nums)  # should print [4, 2, 1, 3]`,
  },
  {
    num: "2108",
    title: "Find First Palindromic String in the Array",
    url: "https://leetcode.com/problems/find-first-palindromic-string-in-the-array/",
    task: <>A palindrome reads the same forwards and backwards, like <span className="font-mono font-bold">&quot;ada&quot;</span>. Print the first word in the list that is a palindrome. If there isn&apos;t one, print an empty string.</>,
    example: 'words = ["abc", "car", "ada", "racecar", "cool"]  →  "ada"',
    hints: [
      { q: "How do you check one word?", hint: "left and right pointers — compare word[left] and word[right]" },
      { q: "What do you do if they're different?", hint: "it's not a palindrome — set is_pal = False" },
      { q: "How do you stop after the first one?", hint: "only set answer if answer is still \"\"" },
    ],
    starter: `words = ["abc", "car", "ada", "racecar", "cool"]

answer = ""
for word in words:
    is_pal = True
    left = 0
    right = len(word) - 1
    # your code here — check word with two pointers

    if is_pal and answer == "":
        answer = word

print(repr(answer))  # should print 'ada'`,
  },
];

// ─── Discipline problems ─────────────────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Reverse the bits",
    task: <>A list of bits came over the network in the wrong order. Reverse it in place.</>,
    example: "bits = [1, 0, 0, 1, 1]  →  [1, 1, 0, 0, 1]",
    hints: [
      { q: "Where do left and right start?", hint: "0 and len(bits) - 1" },
      { q: "When do you stop?", hint: "while left < right:" },
      { q: "What happens each turn?", hint: "swap, then left += 1 and right -= 1" },
    ],
    starter: `bits = [1, 0, 0, 1, 1]

left = 0
right = len(bits) - 1
# your code here

print(bits)  # should print [1, 1, 0, 0, 1]`,
  },
  {
    theme: "➗ Maths",
    title: "Is the sequence symmetric?",
    task: <>A sequence is symmetric if it reads the same from both ends. Print <span className="font-mono font-bold">True</span> or <span className="font-mono font-bold">False</span>.</>,
    example: "[1, 2, 3, 2, 1]  →  True        [1, 2, 3]  →  False",
    hints: [
      { q: "What do you compare each turn?", hint: "nums[left] and nums[right]" },
      { q: "What if they're different?", hint: "symmetric = False" },
      { q: "Do you need to swap?", hint: "no — just compare and move" },
    ],
    starter: `nums = [1, 2, 3, 2, 1]

symmetric = True
left = 0
right = len(nums) - 1
# your code here

print(symmetric)  # should print True`,
  },
  {
    theme: "🧬 Bio",
    title: "Read the strand backwards",
    task: <>DNA is often read from the other end. Reverse the list of bases in place.</>,
    example: 'dna = ["A", "T", "G", "C", "C"]  →  ["C", "C", "G", "T", "A"]',
    hints: [
      { q: "Is this the same as today's problem?", hint: "yes — exactly the same steps" },
      { q: "How many swaps for 5 bases?", hint: "2 — the middle one stays put" },
      { q: "How do you swap in one line?", hint: "dna[left], dna[right] = dna[right], dna[left]" },
    ],
    starter: `dna = ["A", "T", "G", "C", "C"]

left = 0
right = len(dna) - 1
# your code here

print(dna)  # should print ['C', 'C', 'G', 'T', 'A']`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Pair the loads",
    task: <>Weights hang along a beam. Pair the outside weights first, then move inwards. Print the total of each pair.</>,
    example: "weights = [2, 5, 7, 4, 6, 3]  →  5, 11, 11",
    hints: [
      { q: "What is the first pair?", hint: "weights[0] and weights[5]" },
      { q: "What do you print each turn?", hint: "weights[left] + weights[right]" },
      { q: "Do you swap anything?", hint: "no — just add and move inwards" },
    ],
    starter: `weights = [2, 5, 7, 4, 6, 3]

left = 0
right = len(weights) - 1
# your code here

# should print 5, then 11, then 11`,
  },
  {
    theme: "💼 Business",
    title: "Bundle deals",
    task: <>Prices are sorted from cheapest to most expensive. Make bundles by pairing the cheapest item with the most expensive, then moving inwards. Count how many bundles cost <strong>less than £25</strong>.</>,
    example: "prices = [5, 8, 10, 12, 15, 20]  →  bundles 25, 23, 22  →  2",
    hints: [
      { q: "What is one bundle's price?", hint: "prices[left] + prices[right]" },
      { q: "What do you check?", hint: "if bundle < 25:" },
      { q: "Is £25 itself counted?", hint: "no — less than 25" },
    ],
    starter: `prices = [5, 8, 10, 12, 15, 20]

cheap_bundles = 0
left = 0
right = len(prices) - 1
# your code here

print(cheap_bundles)  # should print 2`,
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
      "The problem says 'in place'. What do you think that means?",
      "Which letter ends up first? Which ends up last?",
    ],
    activity: "In pairs: write h e l l o on 5 scraps of paper. Reverse them by only ever swapping two scraps at a time. How few swaps can you do it in?",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 344</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            You are given a list of characters <span className="font-mono font-bold bg-[#f3f4f6] px-1">s</span>. Reverse it.
            You must do it <strong>in place</strong> — change the list you were given, without making a second list.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
            { label: "Example 2", input: '["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
        </div>

        <Note kind="info"><strong>Listen for details:</strong> &quot;in place&quot; rules out the easy way — building a new reversed list. Every word in a problem is there for a reason.</Note>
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
      "Make your own example with an even number of letters. What happens in the middle?",
    ],
    activity: "In pairs: without looking at the slide, explain the problem to your partner in two sentences. Then compare your even-length examples.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Swap the first and last letters. Then the second and second-to-last. Keep moving inwards until you meet in the middle.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">s = [&quot;h&quot;,&quot;e&quot;,&quot;l&quot;,&quot;l&quot;,&quot;o&quot;]</p>
            <p className="font-mono text-xs text-[#6b7280]">(a list of characters)</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">the same list, reversed</p>
            <p className="font-mono text-xs text-[#6b7280]">(nothing new is made)</p>
          </div>
        </div>

        <Note kind="green">Two new things to learn: <strong>two pointers</strong> (two index variables moving towards each other) and how to <strong>swap</strong> two values. Next two slides.</Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: two pointers",
    tag: "syntax",
    questions: [
      "If left starts at 0 and right starts at len(s) - 1, which boxes do they point at?",
      "Why do we stop when left is no longer less than right?",
    ],
    activity: "Volunteer: stand at one end of a row of 5 chairs, another volunteer at the other end. Each turn, both step one chair inwards. The class says 'stop' when you should stop.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">A <strong>pointer</strong> here is just a variable holding an index. With <strong>two pointers</strong>, one starts at the left end and one at the right end. Each turn, both move one step inwards.</p>

        <CodeToEnglish rows={[
          { code: "left = 0",              english: "Point at the first box." },
          { code: "right = len(s) - 1",    english: "Point at the last box." },
          { code: "while left < right:",   english: "Keep going while the pointers haven't met." },
          { code: "left += 1",             english: "Move left one step to the right." },
          { code: "right -= 1",            english: "Move right one step to the left." },
        ]} />

        <div className="border-2 border-[#0a0a0a] p-5 bg-white space-y-3">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider">Watch the pointers move (nothing swapped yet)</p>
          <PointerRow items={["h", "e", "l", "l", "o"]} left={0} right={4} caption="turn 1: left = 0, right = 4" />
          <PointerRow items={["h", "e", "l", "l", "o"]} left={1} right={3} caption="turn 2: left = 1, right = 3" />
          <PointerRow items={["h", "e", "l", "l", "o"]} left={2} right={2} caption="left = 2, right = 2 → not left < right → stop" done />
        </div>

        <PythonEditor defaultCode={`s = ["h", "e", "l", "l", "o"]

left = 0
right = len(s) - 1
while left < right:
    print("left points at", s[left], "| right points at", s[right])
    left += 1
    right -= 1`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: swapping two values",
    tag: "syntax",
    questions: [
      "If you do a = b and then b = a, what goes wrong?",
      "Why do we need a third variable in the long way?",
    ],
    activity: "Volunteer: hold a pen in each hand. Swap them — but you're only allowed to hold one thing per hand. You'll need a table (the 'temp' variable)! Then in pairs: predict the editor output before running it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">To swap two values you can&apos;t just copy one over the other — the first one is lost. The long way uses a <strong>temporary</strong> variable. Python also has a one-line shortcut.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
          <div className="border-2 border-[#0a0a0a]">
            <div className="bg-[#0a0a0a] text-white px-3 py-1.5 font-bold uppercase tracking-wider">The long way</div>
            <div className="bg-[#111827] text-[#e5e7eb] p-3 whitespace-pre">{`temp = a   # put a on the table
a = b      # a gets b
b = temp   # b gets the old a`}</div>
          </div>
          <div className="border-2 border-[#0a0a0a]">
            <div className="bg-[#0a0a0a] text-white px-3 py-1.5 font-bold uppercase tracking-wider">The Python shortcut</div>
            <div className="bg-[#111827] text-[#a3e635] p-3 whitespace-pre">{`a, b = b, a
# both sides are read first,
# then both are stored`}</div>
          </div>
        </div>

        <CodeToEnglish rows={[
          { code: "a, b = b, a",                             english: "Swap a and b in one line." },
          { code: "s[left], s[right] = s[right], s[left]",   english: "Swap the boxes at left and right." },
        ]} />

        <Note kind="warn">Writing <span className="font-mono">a = b</span> then <span className="font-mono">b = a</span> gives you two copies of b. The old a is gone.</Note>

        <PythonEditor defaultCode={`a = "x"
b = "y"

# the long way
temp = a
a = b
b = temp
print(a, b)   # y x

# the shortcut — swaps back
a, b = b, a
print(a, b)   # x y`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Trace it by hand",
    tag: "trace",
    method: [3, 5],
    questions: [
      "How many swaps does a 5-letter list need? What about 6 letters?",
      "Why doesn't the middle letter of 'hello' ever move?",
    ],
    activity: "In pairs: cover the pictures. Use your paper scraps from slide 1 and do each swap by hand. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <Note kind="info"><strong>Brute force first:</strong> the simplest idea is to build a new list by reading <span className="font-mono">s</span> from the end. It works — but it makes a second list, which the problem doesn&apos;t allow. Two pointers do the same job inside the one list.</Note>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white space-y-3">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider">s = [&quot;h&quot;,&quot;e&quot;,&quot;l&quot;,&quot;l&quot;,&quot;o&quot;]</p>
          <PointerRow items={["h", "e", "l", "l", "o"]} left={0} right={4} caption="start: swap h and o" />
          <PointerRow items={["o", "e", "l", "l", "h"]} left={1} right={3} caption="after swap 1 → now swap e and l" />
          <PointerRow items={["o", "l", "l", "e", "h"]} left={2} right={2} caption="after swap 2 → left == right → stop" done />
        </div>

        <SimpleTable
          head={["turn", "left", "right", "swap", "s after"]}
          rows={[
            [1, 0, 4, "h ↔ o", '["o","e","l","l","h"]'],
            [2, 1, 3, "e ↔ l", '["o","l","l","e","h"]'],
            ["—", 2, 2, "stop", '["o","l","l","e","h"]'],
          ]}
        />

        <Note kind="green">5 letters → <strong>2 swaps</strong>. 6 letters → <strong>3 swaps</strong>. Always about half the length.</Note>
      </div>
    ),
  },
  {
    id: 6,
    title: "Put the code together",
    tag: "code",
    method: [6],
    questions: [
      "What would happen if you forgot left += 1 and right -= 1?",
      "Why is it while left < right and not while left <= right?",
    ],
    activity: "Cover the code. Try to write the solution from memory on paper. Compare with your neighbour, then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time.</p>

        <CodeStage n={1} title="Set up the two pointers"
          lines={[
            { text: 's = ["h", "e", "l", "l", "o"]' },
            { text: "left = 0", isNew: true },
            { text: "right = len(s) - 1", isNew: true },
          ]}
          note={<>The last index is <span className="font-mono font-bold">len(s) - 1</span>, not len(s).</>}
        />
        <CodeStage n={2} title="Loop until they meet"
          lines={[
            { text: 's = ["h", "e", "l", "l", "o"]' },
            { text: "left = 0" },
            { text: "right = len(s) - 1" },
            { text: "while left < right:", isNew: true },
          ]}
          note={<>When they meet (or cross), every pair has been swapped.</>}
        />
        <CodeStage n={3} title="Swap"
          lines={[
            { text: 's = ["h", "e", "l", "l", "o"]' },
            { text: "left = 0" },
            { text: "right = len(s) - 1" },
            { text: "while left < right:" },
            { text: "    s[left], s[right] = s[right], s[left]", isNew: true },
          ]}
          note={<>The one-line swap from slide 4.</>}
        />
        <CodeStage n={4} title="Move both pointers inwards, then print"
          lines={[
            { text: 's = ["h", "e", "l", "l", "o"]' },
            { text: "left = 0" },
            { text: "right = len(s) - 1" },
            { text: "while left < right:" },
            { text: "    s[left], s[right] = s[right], s[left]" },
            { text: "    left += 1", isNew: true },
            { text: "    right -= 1", isNew: true },
            { text: "print(s)", isNew: true },
          ]}
          note={<>Forget these two lines and the loop runs forever — the pointers never meet.</>}
        />

        <PythonEditor defaultCode={`s = ["h", "e", "l", "l", "o"]
left = 0
right = len(s) - 1
while left < right:
    s[left], s[right] = s[right], s[left]
    left += 1
    right -= 1
print(s)  # ['o', 'l', 'l', 'e', 'h']`} />

        <Note kind="interview">This uses no extra list, no matter how long <span className="font-mono">s</span> is. Interviewers like to hear you say that: &quot;it works in place, with only two extra variables.&quot;</Note>

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">On LeetCode it looks like this</p>
          <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-3 whitespace-pre">{`class Solution:
    def reverseString(self, s: List[str]) -> None:
        left = 0
        right = len(s) - 1
        while left < right:
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1`}</div>
          <p className="text-xs text-[#6b7280] mt-2">No <span className="font-mono">return</span> — the list itself is changed.</p>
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
      "What should happen to a list with only one letter?",
      "Does the code still work when the length is even?",
    ],
    activity: "In pairs: each person writes one tricky list on paper. Swap, predict the output for your partner's list, then add it to the tests and run.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Check a normal list first, then the <strong>odd ones</strong>.</p>

        <SimpleTable
          head={["kind of test", "s", "expected"]}
          rows={[
            ["normal (odd length)", '["h","e","l","l","o"]', '["o","l","l","e","h"]'],
            ["even length", '["H","a","n","n","a","h"]', '["h","a","n","n","a","H"]'],
            ["one letter", '["a"]', '["a"]'],
            ["two letters", '["a","b"]', '["b","a"]'],
          ]}
          highlight={(i) => i > 1}
        />

        <PythonEditor defaultCode={`tests = [
    ["h", "e", "l", "l", "o"],
    ["H", "a", "n", "n", "a", "h"],
    ["a"],
    ["a", "b"],
]

for s in tests:
    left = 0
    right = len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1
    print(s)`} />
      </div>
    ),
  },
  {
    id: 8,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "Does your problem need a swap, or just a compare?",
      "Where do your two pointers start?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses <span className="font-mono font-bold">left</span> and <span className="font-mono font-bold">right</span> pointers and a <span className="font-mono font-bold">while</span> loop. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ReverseStringPage() {
  return (
    <LessonShell
      week={9}
      slug="reverse-string"
      title="Reverse String"
      subtitle="two pointers · left / right · swap"
      objectives={[
        "Use two index variables, left and right, that move towards each other.",
        "Stop a loop when the pointers meet with while left < right.",
        "Swap two values the long way (temp) and the Python way (a, b = b, a).",
        "Change a list in place without making a second list.",
        "Test even-length, odd-length and one-item lists.",
      ]}
      cheatsheet={[
        { label: "Two pointers",   syntax: "left = 0\nright = len(s) - 1",                    example: "# first and last index" },
        { label: "Move inwards",   syntax: "while left < right:\n    ...\n    left += 1\n    right -= 1", example: "# stop when they meet" },
        { label: "Swap (long)",    syntax: "temp = a\na = b\nb = temp",                       example: "# needs a third variable" },
        { label: "Swap (short)",   syntax: "s[left], s[right] = s[right], s[left]",           example: "# one line" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/binary-search", label: "Week 10: Binary search →" }}
    />
  );
}
