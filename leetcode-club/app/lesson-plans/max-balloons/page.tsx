"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── LeetCode extras ─────────────────────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "383",
    title: "Ransom Note",
    url: "https://leetcode.com/problems/ransom-note/",
    task: <>Can you build the <span className="font-mono font-bold">note</span> by cutting letters out of the <span className="font-mono font-bold">magazine</span>? Each magazine letter can only be used once.</>,
    example: 'note = "aa", magazine = "aab"  →  True',
    hints: [
      { q: "What do you count first?", hint: "the letters in magazine" },
      { q: "For each letter in note, what do you check?", hint: "if count.get(c, 0) == 0:" },
      { q: "After using a letter, what changes?", hint: "count[c] = count[c] - 1" },
    ],
    starter: `note = "aa"
magazine = "aab"

count = {}
answer = True
# your code here — count magazine, then go through note

print(answer)  # should print True`,
  },
  {
    num: "387",
    title: "First Unique Character in a String",
    url: "https://leetcode.com/problems/first-unique-character-in-a-string/",
    task: <>Find the <strong>position</strong> of the first letter that appears only once. If there isn&apos;t one, the answer is <span className="font-mono font-bold">-1</span>.</>,
    example: 's = "loveleetcode"  →  2   (the "v")',
    hints: [
      { q: "What do you do first?", hint: "count every letter" },
      { q: "Then what do you loop over?", hint: "for i in range(len(s)):" },
      { q: "What are you looking for?", hint: "count[s[i]] == 1" },
    ],
    starter: `s = "loveleetcode"

count = {}
answer = -1
# your code here — count first, then find the first letter with count 1

print(answer)  # should print 2`,
  },
  {
    num: "242",
    title: "Valid Anagram",
    url: "https://leetcode.com/problems/valid-anagram/",
    task: <>Two words are <strong>anagrams</strong> if they use exactly the same letters the same number of times. Count both words and compare.</>,
    example: 's = "anagram", t = "nagaram"  →  True',
    hints: [
      { q: "How many dictionaries do you need?", hint: "two — one per word" },
      { q: "How do you fill them?", hint: "count[c] = count.get(c, 0) + 1" },
      { q: "How do you compare them?", hint: "print(count_s == count_t)" },
    ],
    starter: `s = "anagram"
t = "nagaram"

count_s = {}
count_t = {}
# your code here

print(count_s == count_t)  # should print True`,
  },
];

// ─── Discipline problems ─────────────────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Count status codes",
    task: <>A web server logs a status code for every request (200 = OK, 404 = not found, 500 = server error). Count how many of each.</>,
    example: "codes = [200, 404, 200, 500, 200]  →  {200: 3, 404: 1, 500: 1}",
    hints: [
      { q: "What do you loop over?", hint: "for code in codes:" },
      { q: "What's the counting line?", hint: "count[code] = count.get(code, 0) + 1" },
      { q: "Where does print go?", hint: "after the loop" },
    ],
    starter: `codes = [200, 404, 200, 500, 200]

count = {}
# your code here

print(count)  # should print {200: 3, 404: 1, 500: 1}`,
  },
  {
    theme: "➗ Maths",
    title: "Dice frequencies",
    task: <>You rolled a dice six times. Count how many times each number came up.</>,
    example: "rolls = [3, 6, 3, 1, 6, 3]  →  {3: 3, 6: 2, 1: 1}",
    hints: [
      { q: "What do you loop over?", hint: "for r in rolls:" },
      { q: "What's the counting line?", hint: "count[r] = count.get(r, 0) + 1" },
      { q: "Why .get and not count[r]?", hint: "the first time, r isn't a key yet" },
    ],
    starter: `rolls = [3, 6, 3, 1, 6, 3]

count = {}
# your code here

print(count)  # should print {3: 3, 6: 2, 1: 1}`,
  },
  {
    theme: "🧬 Bio",
    title: "Count the bases",
    task: <>DNA is made of four bases: A, C, G and T. Count how many of each base are in the strand.</>,
    example: 'dna = "AGCTTAGA"  →  {"A": 3, "G": 2, "C": 1, "T": 2}',
    hints: [
      { q: "What do you loop over?", hint: "for c in dna:" },
      { q: "What's the counting line?", hint: "count[c] = count.get(c, 0) + 1" },
      { q: "Where does print go?", hint: "after the loop" },
    ],
    starter: `dna = "AGCTTAGA"

count = {}
# your code here

print(count)  # should print {'A': 3, 'G': 2, 'C': 1, 'T': 2}`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Most common fault",
    task: <>A machine logs an error code every time it stops. Count each code, then print how many times <span className="font-mono font-bold">E1</span> happened.</>,
    example: 'faults = ["E1", "E2", "E1", "E3", "E1"]  →  E1 happened 3 times',
    hints: [
      { q: "What do you loop over?", hint: "for f in faults:" },
      { q: "What's the counting line?", hint: "count[f] = count.get(f, 0) + 1" },
      { q: "How do you read one count?", hint: 'count["E1"]' },
    ],
    starter: `faults = ["E1", "E2", "E1", "E3", "E1"]

count = {}
# your code here

print(count["E1"])  # should print 3`,
  },
  {
    theme: "💼 Business",
    title: "Best seller",
    task: <>A café writes down every item it sells. Count how many of each item were sold.</>,
    example: 'sales = ["tea", "cake", "tea", "tea"]  →  {"tea": 3, "cake": 1}',
    hints: [
      { q: "What do you loop over?", hint: "for item in sales:" },
      { q: "What's the counting line?", hint: "count[item] = count.get(item, 0) + 1" },
      { q: "Where does print go?", hint: "after the loop" },
    ],
    starter: `sales = ["tea", "cake", "tea", "tea"]

count = {}
# your code here

print(count)  # should print {'tea': 3, 'cake': 1}`,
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
      "How many times does each letter appear in the word balloon?",
      "Which letters do you need two of?",
    ],
    activity: "In pairs: write the word balloon on paper, then tally how many of each letter it needs. Compare with your neighbour — did you both spot the double letters?",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 1189</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            You have a pile of letter tiles, given as a string <span className="font-mono font-bold bg-[#f3f4f6] px-1">text</span>.
            How many times can you spell the word <span className="font-mono font-bold bg-[#fce7f3] px-1">&quot;balloon&quot;</span>? Each tile can only be used once.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: '"nlaebolko"',        output: "1" },
            { label: "Example 2", input: '"loonbalxballpoon"', output: "2" },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
        </div>

        <Note>
          <strong>Listen for details:</strong> &quot;balloon&quot; has <strong>two l&apos;s</strong> and <strong>two o&apos;s</strong>. Every copy of the word uses up 2 of each. Easy to miss — and the most common bug in this problem.
        </Note>
      </div>
    ),
  },
  {
    id: 2,
    title: "Rephrase + a second example",
    tag: "understand",
    method: [1, 2],
    questions: [
      "In your own words — what decides how many balloons you can make?",
      "For the CAT tiles below, which letter runs out first?",
    ],
    activity: "In pairs: make your own pile of tiles on paper for a word of your choice. Swap with your partner and work out how many times they can spell your word.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Count every tile. For each letter in the word, see how many copies of the word that letter could make. The <u>smallest</u> of those is the answer — the letter that runs out first decides.&quot;
          </p>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Same idea, different word</p>
          <p className="text-sm text-[#374151] mb-3">
            The tile box contains <span className="font-mono font-bold">&quot;tacocatc&quot;</span>. How many times can you spell <span className="font-mono font-bold">CAT</span>?
          </p>
          <SimpleTable
            head={["letter", "tiles", "needed per CAT", "copies possible"]}
            rows={[
              ["c", "3", "1", "3"],
              ["a", "2", "1", "2"],
              ["t", "2", "1", "2"],
            ]}
          />
          <p className="text-sm text-[#374151] mt-3">Smallest is <strong>2</strong> — so you can spell CAT twice. The extra c is left over.</p>
        </div>

        <Note kind="green">
          New thing to learn: how to <strong>count</strong> every letter quickly. That&apos;s the counting pattern with a dictionary — next slide.
        </Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: counting with .get()",
    tag: "syntax",
    questions: [
      "What goes wrong if you write count[c] + 1 for a letter you haven't seen yet?",
      "What do you think count.get(\"z\", 0) gives if z was never counted?",
    ],
    activity: "Volunteer: tally the letters of \"banana\" on the board, one letter at a time, saying each step out loud. Then in pairs: predict the dictionary the code prints before running it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Last week we stored values in a dictionary. This week we use the dictionary as a <strong>tally chart</strong>: key = the thing, value = how many times we&apos;ve seen it.</p>

        <CodeToEnglish rows={[
          { code: "count = {}",                       english: "An empty tally chart." },
          { code: 'count.get("b", 0)',                english: "The count for b — or 0 if b isn't a key yet.", result: "→ 0" },
          { code: "count[c] = count.get(c, 0) + 1",   english: "Add one to the tally for c. Works the first time too." },
          { code: "for letter in count:",             english: "Go through every letter we counted." },
        ]} />

        <Note kind="warn">
          <span className="font-mono">count[c] = count[c] + 1</span> crashes with a <span className="font-mono">KeyError</span> the first time you see <span className="font-mono">c</span>. That&apos;s why we use <span className="font-mono">.get(c, 0)</span> — the <span className="font-mono">0</span> is the default when the key is missing.
        </Note>

        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Watch the tally grow for &quot;banana&quot;</p>
          <SimpleTable
            head={["c", "count after"]}
            rows={[
              ['"b"', "{'b': 1}"],
              ['"a"', "{'b': 1, 'a': 1}"],
              ['"n"', "{'b': 1, 'a': 1, 'n': 1}"],
              ['"a"', "{'b': 1, 'a': 2, 'n': 1}"],
              ['"n"', "{'b': 1, 'a': 2, 'n': 2}"],
              ['"a"', "{'b': 1, 'a': 3, 'n': 2}"],
            ]}
          />
        </div>

        <PythonEditor defaultCode={`word = "banana"

count = {}
for c in word:
    count[c] = count.get(c, 0) + 1

print(count)          # {'b': 1, 'a': 3, 'n': 2}
print(count.get("z", 0))  # 0 — z was never counted

for letter in count:
    print(letter, count[letter])`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "Trace it by hand",
    tag: "trace",
    method: [3, 5],
    questions: [
      "Why do we divide the l and o counts by 2 but not the others?",
      "Which letter decides the answer for this text?",
    ],
    activity: "In pairs: cover the table. On paper, count the tiles in \"loonbalxballpoon\" and fill in the last column. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">For <span className="font-mono font-bold">text = &quot;loonbalxballpoon&quot;</span>, the tally is <span className="font-mono">{"{'l': 4, 'o': 4, 'n': 2, 'b': 2, 'a': 2, 'x': 1, 'p': 1}"}</span>.</p>

        <SimpleTable
          head={["letter", "count in text", "needed per balloon", "count // needed"]}
          rows={[
            ["b", "2", "1", "2"],
            ["a", "2", "1", "2"],
            ["l", "4", "2", "2"],
            ["o", "4", "2", "2"],
            ["n", "2", "1", "2"],
          ]}
          highlight={(i) => i === 2 || i === 3}
        />

        <Note kind="green">
          Smallest value in the last column = <strong>2</strong>. We use <span className="font-mono">{"//"}</span> (whole-number division from Week 5) because half a balloon doesn&apos;t count.
        </Note>
      </div>
    ),
  },
  {
    id: 5,
    title: "Put the code together",
    tag: "code",
    method: [6],
    questions: [
      "Why do we count the word \"balloon\" too, instead of typing the numbers by hand?",
      "Why does answer start as len(text) and not 0?",
    ],
    activity: "Cover the code. Write it from memory on paper. Then change word to \"cat\" and text to \"tacocatc\" — does it print 2?",
    content: (
      <div className="space-y-4">
        <CodeStage n={1} title="Count the tiles"
          lines={[
            { text: 'text = "loonbalxballpoon"' },
            { text: "count = {}", isNew: true },
            { text: "for c in text:", isNew: true },
            { text: "    count[c] = count.get(c, 0) + 1", isNew: true },
          ]}
          note={<>The counting pattern from the syntax slide.</>}
        />
        <CodeStage n={2} title="Count the word too"
          lines={[
            { text: 'text = "loonbalxballpoon"' },
            { text: 'word = "balloon"', isNew: true },
            { text: "count = {}" },
            { text: "for c in text:" },
            { text: "    count[c] = count.get(c, 0) + 1" },
            { text: "needed = {}", isNew: true },
            { text: "for c in word:", isNew: true },
            { text: "    needed[c] = needed.get(c, 0) + 1", isNew: true },
          ]}
          note={<>Now <span className="font-mono font-bold">needed</span> knows l and o need 2 — no chance of forgetting.</>}
        />
        <CodeStage n={3} title="Find the letter that runs out first"
          lines={[
            { text: "answer = len(text)", isNew: true },
            { text: "for letter in needed:", isNew: true },
            { text: "    times = count.get(letter, 0) // needed[letter]", isNew: true },
            { text: "    if times < answer:", isNew: true },
            { text: "        answer = times", isNew: true },
            { text: "print(answer)", isNew: true },
          ]}
          note={<>Start <span className="font-mono font-bold">answer</span> big, then keep the smallest. <span className="font-mono font-bold">.get(letter, 0)</span> handles letters with no tiles at all.</>}
        />

        <PythonEditor defaultCode={`text = "loonbalxballpoon"
word = "balloon"

count = {}
for c in text:
    count[c] = count.get(c, 0) + 1

needed = {}
for c in word:
    needed[c] = needed.get(c, 0) + 1

answer = len(text)
for letter in needed:
    times = count.get(letter, 0) // needed[letter]
    if times < answer:
        answer = times

print(answer)  # 2

# Try: word = "cat", text = "tacocatc"  → 2`} />
      </div>
    ),
  },
  {
    id: 6,
    title: "Test it",
    tag: "trace",
    method: [7],
    questions: [
      "What should the answer be for \"balon\" — one l and one o?",
      "LeetCode says text is lowercase. What would our code do with \"BALLOON\"?",
    ],
    activity: "In pairs: each person writes one tricky tile pile on paper. Swap, predict the answer, then run it to check.",
    content: (
      <div className="space-y-4">
        <SimpleTable
          head={["kind of test", "text", "expected"]}
          rows={[
            ["normal",          '"nlaebolko"',      "1"],
            ["empty",           '""',               "0"],
            ["only one l and o", '"balon"',          "0"],
            ["exactly two",     '"balloonballoon"', "2"],
            ["capitals",        '"BALLOON"',        "0"],
          ]}
          highlight={(i) => i > 0}
        />

        <Note kind="interview">
          Ask about details like capital letters before you code. Here the problem promises lowercase, so <span className="font-mono">&quot;BALLOON&quot;</span> giving 0 is fine — but say it out loud.
        </Note>

        <PythonEditor defaultCode={`tests = ["nlaebolko", "", "balon", "balloonballoon", "BALLOON"]
word = "balloon"

needed = {}
for c in word:
    needed[c] = needed.get(c, 0) + 1

for text in tests:
    count = {}
    for c in text:
        count[c] = count.get(c, 0) + 1
    answer = len(text)
    for letter in needed:
        times = count.get(letter, 0) // needed[letter]
        if times < answer:
            answer = times
    print(repr(text), "->", answer)`} />
      </div>
    ),
  },
  {
    id: 7,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "In your problem, what are you counting — and what is the key?",
      "Do you need one tally chart or two?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses the counting line <span className="font-mono font-bold">count[x] = count.get(x, 0) + 1</span>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MaxBalloonsPage() {
  return (
    <LessonShell
      week={12}
      slug="max-balloons"
      title="Maximum Number of Balloons"
      subtitle="counting · .get() · dict loops"
      objectives={[
        "Count things with the pattern count[x] = count.get(x, 0) + 1.",
        "Explain why .get() needs a default value.",
        "Loop over a dictionary's keys and read each count.",
        "Use // and a running smallest value to find what runs out first.",
        "Test odd inputs: empty, missing letters, capitals.",
      ]}
      cheatsheet={[
        { label: "Count everything",  syntax: "count = {}\nfor c in text:\n    count[c] = count.get(c, 0) + 1", example: "# tally chart" },
        { label: ".get with default", syntax: 'count.get("z", 0)',  example: "# → 0 if z is missing" },
        { label: "Loop over counts",  syntax: "for k in count:\n    print(k, count[k])", example: "# every key and its count" },
        { label: "Keep the smallest", syntax: "if times < answer:\n    answer = times", example: "# the letter that runs out first" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/max-product-difference", label: "Week 13: Sorting & slicing →" }}
    />
  );
}
