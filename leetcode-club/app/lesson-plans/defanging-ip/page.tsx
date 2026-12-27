"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Trace data for "1.1.1.1" ─────────────────────────────────────────────────

const TRACE = (() => {
  const address = "1.1.1.1";
  let result = "";
  return address.split("").map((c, i) => {
    const isDot = c === ".";
    result += isDot ? "[.]" : c;
    return { i, c, isDot, added: isDot ? "[.]" : c, result };
  });
})();

// ─── Extra problems ──────────────────────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "771",
    title: "Jewels and Stones",
    url: "https://leetcode.com/problems/jewels-and-stones/",
    task: (
      <>
        <span className="font-mono font-bold">jewels</span> is a string of letters that are jewels. <span className="font-mono font-bold">stones</span> is a string of the stones you have. Count how many of your stones are jewels.
      </>
    ),
    example: 'jewels = "aA", stones = "aAAbbbb"  →  3',
    hints: [
      { q: "What do you loop over?", hint: "for c in stones:" },
      { q: "How do you check if c is a jewel?", hint: "if c in jewels:" },
      { q: "What do you need to keep track of?", hint: "a counter: count = count + 1" },
    ],
    starter: `jewels = "aA"
stones = "aAAbbbb"

count = 0
# your code here — loop through stones

print(count)  # should print 3`,
  },
  {
    num: "2011",
    title: "Final Value of Variable After Performing Operations",
    url: "https://leetcode.com/problems/final-value-of-variable-after-performing-operations/",
    task: (
      <>
        <span className="font-mono font-bold">X</span> starts at 0. You get a list of operations like <span className="font-mono font-bold">&quot;X++&quot;</span>, <span className="font-mono font-bold">&quot;++X&quot;</span>, <span className="font-mono font-bold">&quot;X--&quot;</span>, <span className="font-mono font-bold">&quot;--X&quot;</span>. Plus adds 1, minus takes away 1. What is X at the end?
      </>
    ),
    example: 'operations = ["--X", "X++", "X++"]  →  1',
    hints: [
      { q: "What do you loop over?", hint: "for op in operations:" },
      { q: "How can you tell if it's a plus?", hint: 'if "+" in op:' },
      { q: "What if it isn't a plus?", hint: "else: X = X - 1" },
    ],
    starter: `operations = ["--X", "X++", "X++"]

X = 0
# your code here — loop through operations

print(X)  # should print 1`,
  },
  {
    num: "1662",
    title: "Check If Two String Arrays are Equivalent",
    url: "https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/",
    task: (
      <>
        You get two lists of strings. Glue each list together into one string. Are the two glued strings the same?
      </>
    ),
    example: 'word1 = ["ab", "c"], word2 = ["a", "bc"]  →  True',
    hints: [
      { q: "How do you glue a list of strings together?", hint: "start with \"\" and += each word" },
      { q: "Do you need one loop or two?", hint: "two — one per list" },
      { q: "How do you compare at the end?", hint: "print(first == second)" },
    ],
    starter: `word1 = ["ab", "c"]
word2 = ["a", "bc"]

first = ""
second = ""
# your code here — build first and second

print(first == second)  # should print True`,
  },
];

// ─── Discipline problems (same pattern, different subjects) ─────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Count the 1s",
    task: <>Computers store everything as binary — a string of 0s and 1s. Count how many <span className="font-mono font-bold">1</span>s are in the binary string.</>,
    example: 'bits = "1011001"  →  4',
    hints: [
      { q: "What do you loop over?", hint: "for c in bits:" },
      { q: "What do you check?", hint: 'if c == "1":' },
      { q: "What do you keep track of?", hint: "count = count + 1" },
    ],
    starter: `bits = "1011001"

count = 0
# your code here

print(count)  # should print 4`,
  },
  {
    theme: "➗ Maths",
    title: "Fix the multiply sign",
    task: <>On paper we write <span className="font-mono font-bold">x</span> for multiply, but Python needs <span className="font-mono font-bold">*</span>. Build a new string where every <span className="font-mono font-bold">x</span> becomes <span className="font-mono font-bold">*</span>.</>,
    example: 'sum = "3x4x5"  →  "3*4*5"',
    hints: [
      { q: "What do you start with?", hint: 'result = ""' },
      { q: "What do you check?", hint: 'if c == "x":' },
      { q: "What if it isn't an x?", hint: "else: result += c" },
    ],
    starter: `sum_text = "3x4x5"

result = ""
# your code here

print(result)  # should print 3*4*5`,
  },
  {
    theme: "🧬 Bio",
    title: "DNA partner strand",
    task: <>DNA has two strands that pair up: <span className="font-mono font-bold">A</span> pairs with <span className="font-mono font-bold">T</span>, and <span className="font-mono font-bold">C</span> pairs with <span className="font-mono font-bold">G</span>. Build the partner strand.</>,
    example: 'dna = "ATGC"  →  "TACG"',
    hints: [
      { q: "How many letters can c be?", hint: "4 — A, T, C, G" },
      { q: "How do you check 4 options?", hint: "if / elif / elif / else" },
      { q: "What do you add when c is A?", hint: 'result += "T"' },
    ],
    starter: `dna = "ATGC"

result = ""
# your code here

print(result)  # should print TACG`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Sensor faults",
    task: <>A machine sensor writes one letter every second: <span className="font-mono font-bold">O</span> means OK, <span className="font-mono font-bold">X</span> means fault. Count how many faults there were.</>,
    example: 'log = "OOXOOXXO"  →  3',
    hints: [
      { q: "What do you loop over?", hint: "for c in log:" },
      { q: "What do you check?", hint: 'if c == "X":' },
      { q: "What do you keep track of?", hint: "faults = faults + 1" },
    ],
    starter: `log = "OOXOOXXO"

faults = 0
# your code here

print(faults)  # should print 3`,
  },
  {
    theme: "💼 Business",
    title: "Clean a price",
    task: <>A spreadsheet has prices like <span className="font-mono font-bold">&quot;$1,250,000&quot;</span>. Remove the <span className="font-mono font-bold">$</span> and the commas so it&apos;s just digits.</>,
    example: 'price = "$1,250,000"  →  "1250000"',
    hints: [
      { q: "What do you start with?", hint: 'result = ""' },
      { q: "Which characters do you skip?", hint: '"$" and ","' },
      { q: "How do you check both at once?", hint: 'if c not in "$,":' },
    ],
    starter: `price = "$1,250,000"

result = ""
# your code here

print(result)  # should print 1250000`,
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
      "Have you ever seen an IP address? Where?",
      "Looking at the example — what changed between the input and the output?",
    ],
    activity: "In pairs: one person reads the input out loud character by character, the other says what the output would be for each character.",
    content: (
      <div className="space-y-4">
        {/* What is an IP address? */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">First: what is an IP address?</p>
          <p className="text-sm text-[#374151] leading-relaxed mb-4">
            Every device on the internet — your phone, your laptop, a website&apos;s server — has an <strong>IP address</strong>.
            It works like a <strong>home address for a device</strong>: when you open a website, your device sends a message to that website&apos;s address, and the reply is sent back to yours.
          </p>

          {/* Picture: anatomy of an IP address */}
          <div className="border-2 border-dashed border-[#c5bfb5] bg-[#fafaf8] p-4 mb-4">
            <div className="flex items-end justify-center gap-1 font-mono">
              {["192", "168", "1", "25"].map((part, i) => (
                <div key={i} className="flex items-end gap-1">
                  <div className="flex flex-col items-center">
                    <div className="min-w-14 h-14 px-2 border-2 border-[#0a0a0a] bg-[#dbeafe] flex items-center justify-center text-xl font-black">{part}</div>
                    <span className="text-[10px] text-[#6b7280] mt-1">number {i + 1}</span>
                  </div>
                  {i < 3 && (
                    <div className="flex flex-col items-center pb-5">
                      <div className="w-7 h-14 border-2 border-[#9d174d] bg-[#fce7f3] flex items-center justify-center text-2xl font-black text-[#9d174d]">.</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6 mt-3 text-xs text-[#374151] flex-wrap">
              <span className="flex items-center gap-2"><span className="w-3 h-3 border-2 border-[#0a0a0a] bg-[#dbeafe] inline-block" /> 4 numbers, each from 0 to 255</span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 border-2 border-[#9d174d] bg-[#fce7f3] inline-block" /> 3 dots between them — these are what we&apos;ll change</span>
            </div>
          </div>

          {/* Picture: how it's used */}
          <div className="flex items-center justify-center gap-2 font-mono text-xs flex-wrap">
            <div className="border-2 border-[#0a0a0a] px-3 py-2 bg-[#f7ffe8] text-center">
              <div className="text-2xl">💻</div>
              <div className="font-bold">your laptop</div>
              <div className="text-[#6b7280]">192.168.1.25</div>
            </div>
            <div className="text-center text-[#6b7280]">
              <div>── &quot;send me the page&quot; ──▶</div>
              <div>◀── &quot;here it is&quot; ──</div>
            </div>
            <div className="border-2 border-[#0a0a0a] px-3 py-2 bg-[#f7ffe8] text-center">
              <div className="text-2xl">🖥️</div>
              <div className="font-bold">a website&apos;s server</div>
              <div className="text-[#6b7280]">1.1.1.1</div>
            </div>
          </div>
          <p className="text-xs text-[#6b7280] mt-3 text-center">Fun fact: <span className="font-mono">1.1.1.1</span> is a real IP address — it belongs to Cloudflare.</p>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 1108</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            You are given an IP address as a string, like <span className="font-mono font-bold bg-[#f3f4f6] px-1">&quot;1.1.1.1&quot;</span>.
            Return a new string where every <span className="font-mono font-bold bg-[#f3f4f6] px-1">.</span> is replaced with <span className="font-mono font-bold bg-[#fce7f3] px-1">[.]</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: '"1.1.1.1"', output: '"1[.]1[.]1[.]1"' },
            { label: "Example 2", input: '"255.100.50.0"', output: '"255[.]100[.]50[.]0"' },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
        </div>

        <div className="border-2 border-dashed border-[#c5bfb5] p-4 bg-[#fafaf8] text-sm text-[#374151]">
          <strong>Listen for details:</strong> LeetCode says the input is always a <em>valid</em> IP address. That means we don&apos;t have to check it — we only need to swap the dots.
        </div>

        <div className="border-2 border-dashed border-[#c5bfb5] p-4 bg-[#fafaf8] text-sm text-[#374151]">
          <strong>Why &quot;defang&quot;?</strong> Security teams write IP addresses like this in reports so nobody clicks on them by accident. The brackets &quot;take the fangs out&quot;.
        </div>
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
      "Make your own example, longer than 1.1.1.1. What should the output be?",
    ],
    activity: "In pairs: without looking at the slide, explain the problem to your partner in two sentences.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Go through the string one character at a time. If the character is a dot, add [.] to the answer. Otherwise, add the character itself.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">address = &quot;1.1.1.1&quot;</p>
            <p className="font-mono text-xs text-[#6b7280]">(a string)</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">&quot;1[.]1[.]1[.]1&quot;</p>
            <p className="font-mono text-xs text-[#6b7280]">(a new string)</p>
          </div>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4">
          <p className="text-sm font-medium">Two new things to learn: how to <strong>loop through a string</strong>, and how to <strong>build a new string</strong> piece by piece. Next two slides.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: strings are like lists of characters",
    tag: "syntax",
    questions: [
      'What do you think word[0] gives you if word = "salam"?',
      "How is a string similar to a list? How is it different?",
    ],
    activity: 'Volunteer: write "salam" on the board in boxes, one letter per box, and number each box starting from 0. Then in pairs: predict what word[2], word[4] and len(word) give — then run it to check.',
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">A <strong>string</strong> is text inside quotes. Python treats it like a <strong>list of characters</strong> — you can use an index, <span className="font-mono">len()</span>, and a <span className="font-mono">for</span> loop, just like with a list.</p>

        {/* Boxes */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">word = &quot;salam&quot;</p>
          <div className="flex gap-1">
            {"salam".split("").map((c, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-12 h-12 border-2 border-[#0a0a0a] flex items-center justify-center font-mono text-lg font-black bg-[#f7ffe8]">{c}</div>
                <span className="font-mono text-xs text-[#6b7280] mt-1">{i}</span>
              </div>
            ))}
          </div>
        </div>

        <CodeToEnglish rows={[
          { code: 'word = "salam"',     english: "Store the text salam in a variable called word.",       result: "" },
          { code: "word[0]",            english: "The character at position 0 — the first one.",           result: '→ "s"' },
          { code: "word[4]",            english: "The character at position 4 — the last one.",            result: '→ "m"' },
          { code: "len(word)",          english: "How many characters are in word.",                       result: "→ 5" },
          { code: "for c in word:",     english: "Go through word one character at a time. Call each one c.", result: "" },
        ]} />

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Two ways to loop — both work</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
            <div className="bg-[#111827] text-[#e5e7eb] p-3 whitespace-pre">{`# with an index (like Pre-Leet)
for i in range(len(word)):
    print(word[i])`}</div>
            <div className="bg-[#111827] text-[#a3e635] p-3 whitespace-pre">{`# directly — new and shorter
for c in word:
    print(c)`}</div>
          </div>
        </div>

        <PythonEditor defaultCode={`word = "salam"

print(word[0])    # s
print(word[4])    # m
print(len(word))  # 5

# loop through every character
for c in word:
    print(c)`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: building a string with +=",
    tag: "syntax",
    questions: [
      'What do you think "ab" + "cd" gives you?',
      'If result = "" and we do result += "x" three times, what is result?',
    ],
    activity: 'In pairs: one person says a word letter by letter, the other writes it down one letter at a time. That\'s exactly what += does. Then predict the output of the editor code before running it.',
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">We can&apos;t change a string in place. Instead we <strong>start with an empty string</strong> and <strong>add to the end</strong> one piece at a time.</p>

        <CodeToEnglish rows={[
          { code: 'result = ""',         english: "Make an empty string. Nothing inside the quotes yet.",   result: '→ ""' },
          { code: '"ab" + "cd"',         english: "Glue two strings together.",                              result: '→ "abcd"' },
          { code: 'result += "x"',       english: "Add x to the end of result. Same as result = result + \"x\".", result: "" },
          { code: 'c == "."',            english: "Is the character c a dot?",                               result: "True/False" },
          { code: 'c in "aeiou"',        english: "Is the character c one of a, e, i, o, u?",               result: "True/False" },
        ]} />

        {/* Building animation-style boxes */}
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">Watch result grow</p>
          <div className="space-y-2 font-mono text-sm">
            {[
              { line: 'result = ""',      value: '""' },
              { line: 'result += "s"',    value: '"s"' },
              { line: 'result += "a"',    value: '"sa"' },
              { line: 'result += "lam"',  value: '"salam"' },
            ].map(({ line, value }) => (
              <div key={line} className="flex items-center gap-4">
                <span className="bg-[#111827] text-[#a3e635] px-3 py-1 w-44 shrink-0">{line}</span>
                <span className="text-[#6b7280]">→ result is</span>
                <span className="font-bold border-2 border-[#0a0a0a] bg-[#f7ffe8] px-2 py-0.5">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-2 border-dashed border-[#9d174d] bg-[#fce7f3] p-4 text-sm">
          <strong>Watch out:</strong> <span className="font-mono">=</span> stores a value. <span className="font-mono">==</span> asks a question (&quot;are these equal?&quot;). Mixing them up is the most common bug.
        </div>

        <div className="border-2 border-dashed border-[#c5bfb5] bg-[#fafaf8] p-4 text-sm text-[#374151]">
          <strong>Interview note:</strong> each <span className="font-mono">+=</span> makes a brand-new string and copies the old letters across. In some languages (like Java) this gets slow for very long strings. Python is good at handling it, so it&apos;s fine for us — but it&apos;s a good thing to mention in an interview.
        </div>

        <PythonEditor defaultCode={`result = ""
result += "s"
result += "a"
result += "lam"
print(result)   # salam

# build a string from a loop
stars = ""
for i in range(5):
    stars += "*"
print(stars)    # *****`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Trace it by hand",
    tag: "trace",
    method: [5],
    questions: [
      "Before we look at the table — how many times will the loop run for \"1.1.1.1\"?",
      "If the address had 100 characters, how many times would the loop run? What about 1,000?",
    ],
    activity: "In pairs: cover the table. On paper, write c and result for each turn of the loop. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">For <span className="font-mono font-bold">address = &quot;1.1.1.1&quot;</span>, here is what happens on every turn of the loop.</p>

        <div className="border-2 border-[#0a0a0a] overflow-x-auto">
          <table className="w-full font-mono text-sm">
            <thead className="bg-[#0a0a0a] text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-3 py-2 text-left">turn</th>
                <th className="px-3 py-2 text-left">c</th>
                <th className="px-3 py-2 text-left">c == &quot;.&quot;?</th>
                <th className="px-3 py-2 text-left">add</th>
                <th className="px-3 py-2 text-left">result after</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-dashed divide-[#c5bfb5]">
              {TRACE.map((row) => (
                <tr key={row.i} className={row.isDot ? "bg-[#fce7f3]" : "bg-white"}>
                  <td className="px-3 py-2 text-[#6b7280]">{row.i + 1}</td>
                  <td className="px-3 py-2 font-bold">&quot;{row.c}&quot;</td>
                  <td className={`px-3 py-2 font-bold ${row.isDot ? "text-[#9d174d]" : "text-[#6b7280]"}`}>{row.isDot ? "True" : "False"}</td>
                  <td className="px-3 py-2">&quot;{row.added}&quot;</td>
                  <td className="px-3 py-2 font-bold">&quot;{row.result}&quot;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4 text-sm">
          The loop runs <strong>7 times</strong> (one per character). The if is True <strong>3 times</strong> (one per dot).
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Put the code together",
    tag: "code",
    method: [6],
    questions: [
      "Why do we start result as an empty string and not as address?",
      "What would happen if we forgot the else?",
    ],
    activity: "Cover the code. Try to write the solution from memory on paper. Compare with your neighbour, then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time — each stage adds one new idea.</p>

        <CodeStage n={1} title="Start with an empty answer"
          lines={[
            { text: 'address = "1.1.1.1"' },
            { text: 'result = ""', isNew: true },
          ]}
          note={<>We&apos;ll add to <span className="font-mono font-bold">result</span> as we go.</>}
        />

        <CodeStage n={2} title="Loop through every character"
          lines={[
            { text: 'address = "1.1.1.1"' },
            { text: 'result = ""' },
            { text: "for c in address:", isNew: true },
          ]}
          note={<><span className="font-mono font-bold">c</span> will be &quot;1&quot;, then &quot;.&quot;, then &quot;1&quot;… one character each turn.</>}
        />

        <CodeStage n={3} title="If it's a dot, add [.]"
          lines={[
            { text: 'address = "1.1.1.1"' },
            { text: 'result = ""' },
            { text: "for c in address:" },
            { text: '    if c == ".":', isNew: true },
            { text: '        result += "[.]"', isNew: true },
          ]}
          note={<>Use <span className="font-mono font-bold">==</span> to compare — not <span className="font-mono font-bold">=</span>.</>}
        />

        <CodeStage n={4} title="Otherwise, add the character itself"
          lines={[
            { text: 'address = "1.1.1.1"' },
            { text: 'result = ""' },
            { text: "for c in address:" },
            { text: '    if c == ".":' },
            { text: '        result += "[.]"' },
            { text: "    else:", isNew: true },
            { text: "        result += c", isNew: true },
          ]}
          note={<>Without the <span className="font-mono font-bold">else</span>, the numbers would disappear and we&apos;d get &quot;[.][.][.]&quot;.</>}
        />

        <CodeStage n={5} title="Print the answer (after the loop)"
          lines={[
            { text: 'address = "1.1.1.1"' },
            { text: 'result = ""' },
            { text: "for c in address:" },
            { text: '    if c == ".":' },
            { text: '        result += "[.]"' },
            { text: "    else:" },
            { text: "        result += c" },
            { text: "print(result)", isNew: true },
          ]}
          note={<><span className="font-mono font-bold">print</span> is <strong>not indented</strong> — it runs once, after the loop finishes. Try indenting it and see what changes!</>}
        />

        <PythonEditor defaultCode={`address = "1.1.1.1"
result = ""
for c in address:
    if c == ".":
        result += "[.]"
    else:
        result += c
print(result)  # 1[.]1[.]1[.]1

# Try changing address to "255.100.50.0"`} />

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">On LeetCode it looks like this</p>
          <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-3 whitespace-pre">{`class Solution:
    def defangIPaddr(self, address: str) -> str:
        result = ""
        for c in address:
            if c == ".":
                result += "[.]"
            else:
                result += c
        return result`}</div>
          <p className="text-xs text-[#6b7280] mt-2">Same code — just wrapped in a function, and <span className="font-mono">return</span> instead of <span className="font-mono">print</span>. We cover functions properly in Week 6.</p>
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
      "What is the strangest input you can think of for this problem?",
      "What should the answer be if the address has no dots at all?",
    ],
    activity: "In pairs: each person writes one tricky input on paper. Swap, predict the output for your partner's input, then run it to check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Working code isn&apos;t finished code. Check normal inputs first, then the <strong>odd ones</strong> — empty, all the same character, none of the thing you&apos;re looking for.</p>

        <div className="border-2 border-[#0a0a0a] overflow-x-auto">
          <table className="w-full font-mono text-sm">
            <thead className="bg-[#0a0a0a] text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-3 py-2 text-left">kind of test</th>
                <th className="px-3 py-2 text-left">address</th>
                <th className="px-3 py-2 text-left">expected</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-dashed divide-[#c5bfb5]">
              {[
                { kind: "normal",       input: '"255.100.50.0"', out: '"255[.]100[.]50[.]0"' },
                { kind: "empty",        input: '""',             out: '""' },
                { kind: "only dots",    input: '"..."',          out: '"[.][.][.]"' },
                { kind: "no dots",      input: '"123"',          out: '"123"' },
              ].map((r) => (
                <tr key={r.kind} className={r.kind === "normal" ? "bg-white" : "bg-[#fef9c3]"}>
                  <td className="px-3 py-2 text-[#6b7280]">{r.kind}</td>
                  <td className="px-3 py-2 font-bold">{r.input}</td>
                  <td className="px-3 py-2 font-bold">{r.out}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] p-4 text-sm">
          The code below runs our solution on <strong>every test</strong> in a list. It&apos;s a loop inside a loop — the outer loop picks an address, the inner loop builds its answer.
        </div>

        <PythonEditor defaultCode={`tests = ["255.100.50.0", "", "...", "123"]

for address in tests:
    result = ""
    for c in address:
        if c == ".":
            result += "[.]"
        else:
            result += c
    print(repr(address), "->", repr(result))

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
      "Which of today's new syntax does your problem need — a counter or +=?",
      "Which one looks easiest? Start there.",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses <span className="font-mono font-bold">for c in ...</span>, <span className="font-mono font-bold">if</span>, and either a counter or <span className="font-mono font-bold">+=</span>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DefangingIpPage() {
  return (
    <LessonShell
      week={4}
      slug="defanging-ip"
      title="Defanging an IP Address"
      subtitle="Strings · for c in · +="
      objectives={[
        "Read single characters from a string with an index: word[0].",
        "Loop through a string one character at a time with for c in word.",
        "Build a new string from nothing using \"\" and +=.",
        "Compare characters with == and check membership with in.",
        "Test your code on odd inputs: empty, all dots, no dots.",
      ]}
      cheatsheet={[
        { label: "Index a string",      syntax: 'word = "salam"\nword[0]',       example: '# → "s"' },
        { label: "Loop over a string",  syntax: "for c in word:\n    print(c)", example: "# s, a, l, a, m" },
        { label: "Build a string",      syntax: 'result = ""\nresult += "x"',    example: '# result is now "x"' },
        { label: "Compare / check",     syntax: 'c == "."\nc in "aeiou"',        example: "# True or False" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/steps-to-zero", label: "Week 5: while loops →" }}
    />
  );
}
