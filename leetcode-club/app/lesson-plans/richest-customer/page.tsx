"use client";

import {
  CodeToEnglish, CodeStage, LessonShell, PracticeSlide, SimpleTable, Note,
  type Step, type Problem,
} from "../../components/lesson/LessonKit";
import PythonEditor from "../../components/PythonEditor";

// ─── Grid picture ────────────────────────────────────────────────────────────

function GridBoxes({ grid, label, highlight }: { grid: number[][]; label: string; highlight?: [number, number] }) {
  return (
    <div className="border-2 border-[#0a0a0a] p-5 bg-white">
      <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">{label}</p>
      <div className="inline-block">
        <div className="flex gap-1 ml-16 mb-1">
          {grid[0].map((_, c) => (
            <div key={c} className="w-14 text-center font-mono text-xs text-[#6b7280]">col {c}</div>
          ))}
        </div>
        {grid.map((row, r) => (
          <div key={r} className="flex gap-1 mb-1 items-center">
            <div className="w-16 font-mono text-xs text-[#6b7280]">row {r}</div>
            {row.map((v, c) => {
              const on = highlight && highlight[0] === r && highlight[1] === c;
              return (
                <div key={c} className={`w-14 h-12 border-2 border-[#0a0a0a] flex items-center justify-center font-mono font-black ${on ? "bg-[#a3e635]" : "bg-[#f7ffe8]"}`}>{v}</div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Extra problems ──────────────────────────────────────────────────────────

const EXTRAS: Problem[] = [
  {
    num: "1351",
    title: "Count Negative Numbers in a Sorted Matrix",
    url: "https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/",
    task: <>Count how many numbers in the grid are less than 0.</>,
    example: "grid = [[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]  →  8",
    hints: [
      { q: "How do you visit every box?", hint: "a for loop inside a for loop" },
      { q: "What do you check?", hint: "if grid[r][c] < 0:" },
      { q: "What do you keep track of?", hint: "count = count + 1" },
    ],
    starter: `grid = [[4, 3, 2, -1],
        [3, 2, 1, -1],
        [1, 1, -1, -2],
        [-1, -1, -2, -3]]

count = 0
# your code here

print(count)  # should print 8`,
  },
  {
    num: "2643",
    title: "Row With Maximum Ones",
    url: "https://leetcode.com/problems/row-with-maximum-ones/",
    task: <>Each row is made of 0s and 1s. Find the row with the most 1s. Return <span className="font-mono font-bold">[row number, how many 1s]</span>. If two rows tie, pick the smaller row number.</>,
    example: "mat = [[0,0,0],[0,1,1]]  →  [1, 2]",
    hints: [
      { q: "This is like today's problem — what is the 'total' of a row?", hint: "how many 1s it has" },
      { q: "What two things do you need to remember?", hint: "best_row and best_count" },
      { q: "How do you make ties pick the smaller row?", hint: "use > not >=" },
    ],
    starter: `mat = [[0, 0, 0],
       [0, 1, 1]]

best_row = 0
best_count = -1
# your code here

print([best_row, best_count])  # should print [1, 2]`,
  },
  {
    num: "1572",
    title: "Matrix Diagonal Sum",
    url: "https://leetcode.com/problems/matrix-diagonal-sum/",
    task: <>The grid is square. Add up the numbers on both diagonals: top-left to bottom-right, and top-right to bottom-left.</>,
    example: "mat = [[1,2,3],[4,5,6],[7,8,9]]  →  25   (1+5+9 + 3+7)",
    hints: [
      { q: "When is grid[r][c] on the first diagonal?", hint: "when r == c" },
      { q: "When is it on the second diagonal?", hint: "when r + c == n - 1" },
      { q: "The centre box is on both. How do you count it once?", hint: "if r == c or r + c == n - 1:" },
    ],
    starter: `mat = [[1, 2, 3],
       [4, 5, 6],
       [7, 8, 9]]
n = len(mat)

total = 0
# your code here

print(total)  # should print 25`,
  },
];

// ─── Discipline problems ─────────────────────────────────────────────────────

const DISCIPLINE: Problem[] = [
  {
    theme: "💻 CS",
    title: "Count the black pixels",
    task: <>A black-and-white image is a grid: <span className="font-mono font-bold">1</span> is a black pixel, <span className="font-mono font-bold">0</span> is white. Count the black pixels.</>,
    example: "image = [[0,1,1,0],[1,1,1,1],[0,1,1,0]]  →  8",
    hints: [
      { q: "How do you visit every pixel?", hint: "nested for loops" },
      { q: "What do you check?", hint: "if image[r][c] == 1:" },
      { q: "What do you keep track of?", hint: "a counter" },
    ],
    starter: `image = [[0, 1, 1, 0],
         [1, 1, 1, 1],
         [0, 1, 1, 0]]

black = 0
# your code here

print(black)  # should print 8`,
  },
  {
    theme: "➗ Maths",
    title: "Add up a matrix",
    task: <>Add up every number in the matrix.</>,
    example: "m = [[1,2,3],[4,5,6]]  →  21",
    hints: [
      { q: "How many rows? How many columns?", hint: "len(m) and len(m[0])" },
      { q: "What do you do with each number?", hint: "total += m[r][c]" },
      { q: "Where does total = 0 go?", hint: "before both loops" },
    ],
    starter: `m = [[1, 2, 3],
     [4, 5, 6]]

total = 0
# your code here

print(total)  # should print 21`,
  },
  {
    theme: "🧬 Bio",
    title: "Busy wells",
    task: <>A lab plate is a grid of wells. Each number is how many cells grew in that well. Count the wells with <strong>more than 50</strong> cells.</>,
    example: "plate = [[12,60,75],[48,51,90]]  →  4",
    hints: [
      { q: "How do you visit every well?", hint: "nested for loops" },
      { q: "What do you check?", hint: "if plate[r][c] > 50:" },
      { q: "Is 50 itself counted?", hint: "no — more than 50" },
    ],
    starter: `plate = [[12, 60, 75],
         [48, 51, 90]]

busy = 0
# your code here

print(busy)  # should print 4`,
  },
  {
    theme: "⚙️ MechEng",
    title: "Hottest point on a plate",
    task: <>Temperature sensors are laid out in a grid on a metal plate. Find the hottest reading.</>,
    example: "temps = [[40,42,39],[45,61,44],[41,43,40]]  →  61",
    hints: [
      { q: "What do you start hottest at?", hint: "temps[0][0]" },
      { q: "What do you check for each reading?", hint: "if temps[r][c] > hottest:" },
      { q: "What do you do then?", hint: "hottest = temps[r][c]" },
    ],
    starter: `temps = [[40, 42, 39],
         [45, 61, 44],
         [41, 43, 40]]

hottest = temps[0][0]
# your code here

print(hottest)  # should print 61`,
  },
  {
    theme: "💼 Business",
    title: "Total sales per shop",
    task: <>Each row is one shop. Each column is one day&apos;s sales. Print the total for each shop.</>,
    example: "sales = [[100,200,150],[80,90,120]]  →  450 then 290",
    hints: [
      { q: "Where does total = 0 go this time?", hint: "inside the row loop, before the column loop" },
      { q: "What do you add each day?", hint: "total += sales[r][c]" },
      { q: "Where does print go?", hint: "after the column loop, inside the row loop" },
    ],
    starter: `sales = [[100, 200, 150],
         [80, 90, 120]]

for r in range(len(sales)):
    # your code here
    pass

# should print 450 then 290`,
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
      "How many numbers do you need to add up for one customer?",
      "Looking at the table — how would you find the customer with the most money?",
    ],
    activity: "In pairs: add up each customer's row on paper. Who finishes first? Check each other's sums.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] p-5 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The idea</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            A bank has three customers. Each customer has three accounts. Who is the richest customer — the one whose accounts add up to the most?
          </p>
        </div>

        <div className="border-2 border-[#0a0a0a] overflow-x-auto">
          <table className="w-full font-mono text-sm">
            <thead className="bg-[#0a0a0a] text-white text-xs uppercase tracking-wider">
              <tr><th className="px-3 py-2 text-left">customer</th><th className="px-3 py-2 text-left">account 1</th><th className="px-3 py-2 text-left">account 2</th><th className="px-3 py-2 text-left">account 3</th></tr>
            </thead>
            <tbody className="divide-y-2 divide-dashed divide-[#c5bfb5]">
              {[["Customer 0", 1200, 3000, 800], ["Customer 1", 2500, 1500, 4000], ["Customer 2", 900, 600, 1500]].map((row) => (
                <tr key={row[0]} className="bg-white">{row.map((v, i) => <td key={i} className={`px-3 py-2 ${i === 0 ? "text-[#6b7280]" : "font-bold"}`}>{i === 0 ? v : `£${v}`}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-2 border-[#0a0a0a] p-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">LeetCode 1672</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#dcfce7] border border-[#0a0a0a]">Easy</span>
          </div>
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">The problem</p>
          <p className="text-sm text-[#374151] leading-relaxed">
            You are given a grid <span className="font-mono font-bold bg-[#f3f4f6] px-1">accounts</span>. Each row is one customer, and each number is the money in one of their bank accounts.
            A customer&apos;s <strong>wealth</strong> is the total of their row. Return the wealth of the <strong>richest</strong> customer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "Example 1", input: "[[1,2,3],[3,2,1]]", output: "6" },
            { label: "Example 2", input: "[[1,5],[7,3],[3,5]]", output: "10" },
          ].map((ex) => (
            <div key={ex.label} className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
              <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">{ex.label}</p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">in: </span><span className="font-bold">{ex.input}</span></p>
              <p className="font-mono text-sm"><span className="text-[#6b7280]">out: </span><span className="font-bold">{ex.output}</span></p>
            </div>
          ))}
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
      "Make your own grid with 3 customers. Who is richest? Make sure it's not the first customer.",
    ],
    activity: "In pairs: write your own grid on paper and swap with your partner. Find the richest customer in each other's grid.",
    content: (
      <div className="space-y-4">
        <div className="border-2 border-[#0a0a0a] bg-[#f7ffe8] p-5">
          <p className="font-mono text-sm font-bold text-[#0a0a0a] leading-relaxed">
            &quot;Go through the grid one row at a time. Add up the row. If that total is bigger than the biggest so far, remember it.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What goes in</p>
            <p className="font-mono text-sm font-bold">accounts = [[1,5],[7,3],[3,5]]</p>
            <p className="font-mono text-xs text-[#6b7280]">(a list of lists)</p>
          </div>
          <div className="border-2 border-[#0a0a0a] p-4">
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">What comes out</p>
            <p className="font-mono text-sm font-bold">10</p>
            <p className="font-mono text-xs text-[#6b7280]">(one number)</p>
          </div>
        </div>

        <Note kind="info">
          <strong>Why not just use the first example?</strong> In <span className="font-mono">[[1,2,3],[3,2,1]]</span> both customers have 6 — a special case. A good example has a clear winner that isn&apos;t in the first row.
        </Note>

        <Note kind="green">New thing to learn: a <strong>list inside a list</strong> (a grid), and how to loop through all of it. Next two slides.</Note>
      </div>
    ),
  },
  {
    id: 3,
    title: "New syntax: a list of lists",
    tag: "syntax",
    questions: [
      "If grid = [[1, 2, 3], [4, 5, 6]], what do you think grid[0] gives you?",
      "What's the difference between len(grid) and len(grid[0])?",
    ],
    activity: "Volunteer: draw the grid on the board as boxes, label rows and columns from 0. Then in pairs: predict grid[1][2] and grid[0][1] — then run it to check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">A <strong>2D list</strong> is a list where every item is itself a list. Think of it as a <strong>grid</strong>: the first index picks the <strong>row</strong>, the second picks the <strong>column</strong>.</p>

        <GridBoxes grid={[[1, 2, 3], [4, 5, 6]]} label="grid = [[1, 2, 3], [4, 5, 6]]   — grid[1][2] highlighted" highlight={[1, 2]} />

        <CodeToEnglish rows={[
          { code: "grid[0]",       english: "The whole first row.",                         result: "→ [1, 2, 3]" },
          { code: "grid[1][2]",    english: "Row 1, then column 2 of that row.",            result: "→ 6" },
          { code: "len(grid)",     english: "How many rows.",                               result: "→ 2" },
          { code: "len(grid[0])",  english: "How many columns (items in the first row).",   result: "→ 3" },
        ]} />

        <Note kind="warn">The order is always <span className="font-mono font-bold">grid[row][column]</span> — row first. Mixing them up is the most common grid bug.</Note>

        <PythonEditor defaultCode={`grid = [[1, 2, 3],
        [4, 5, 6]]

print(grid[0])       # [1, 2, 3]
print(grid[1][2])    # 6
print(len(grid))     # 2 rows
print(len(grid[0]))  # 3 columns`} />
      </div>
    ),
  },
  {
    id: 4,
    title: "New syntax: a loop inside a loop",
    tag: "syntax",
    questions: [
      "For a grid with 2 rows and 3 columns, how many times will the inner line run?",
      "Which variable changes faster — r or c?",
    ],
    activity: "In pairs: predict the exact order the numbers will print before you press Run. Then run it and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">To visit every box, put one <span className="font-mono">for</span> loop inside another. The <strong>outer</strong> loop picks a row. The <strong>inner</strong> loop goes across that row.</p>

        <CodeToEnglish rows={[
          { code: "for r in range(len(grid)):",       english: "For each row number r…" },
          { code: "    for c in range(len(grid[r])):", english: "…go through each column number c in that row." },
          { code: "        grid[r][c]",                english: "The box at row r, column c." },
        ]} />

        <SimpleTable
          head={["order", "r", "c", "grid[r][c]"]}
          rows={[[1, 0, 0, 1], [2, 0, 1, 2], [3, 0, 2, 3], [4, 1, 0, 4], [5, 1, 1, 5], [6, 1, 2, 6]]}
          highlight={(i) => i === 3}
        />
        <p className="text-xs text-[#6b7280]">Pink row: the outer loop moves to row 1, and c starts again from 0.</p>

        <PythonEditor defaultCode={`grid = [[1, 2, 3],
        [4, 5, 6]]

for r in range(len(grid)):
    for c in range(len(grid[r])):
        print("row", r, "col", c, "->", grid[r][c])`} />
      </div>
    ),
  },
  {
    id: 5,
    title: "Trace it by hand",
    tag: "trace",
    method: [3, 5],
    questions: [
      "Before you look — after the first row, what is richest?",
      "Does richest ever go down? Why not?",
    ],
    activity: "In pairs: cover the table. On paper, write total and richest after each row. Then uncover and check.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">The simple approach (brute force) is already the best one here: every account has to be added up once. For <span className="font-mono font-bold">accounts = [[1,5],[7,3],[3,5]]</span>:</p>

        <SimpleTable
          head={["row r", "accounts[r]", "total", "total > richest?", "richest after"]}
          rows={[
            [0, "[1, 5]", 6, "6 > 0 → yes", 6],
            [1, "[7, 3]", 10, "10 > 6 → yes", 10],
            [2, "[3, 5]", 8, "8 > 10 → no", 10],
          ]}
          highlight={(i) => i === 1}
        />

        <Note kind="green">Answer: <strong>10</strong>. Notice <span className="font-mono">total</span> goes back to 0 at the start of every row, but <span className="font-mono">richest</span> keeps its value.</Note>
      </div>
    ),
  },
  {
    id: 6,
    title: "Put the code together",
    tag: "code",
    method: [6],
    questions: [
      "Why does total = 0 go inside the row loop, not at the very top?",
      "Why is the if statement outside the column loop?",
    ],
    activity: "Cover the code. Try to write the solution from memory on paper. Compare with your neighbour, then run it.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Build it one piece at a time. Watch the indentation — it decides which loop each line belongs to.</p>

        <CodeStage n={1} title="Start with richest = 0"
          lines={[
            { text: "accounts = [[1, 5], [7, 3], [3, 5]]" },
            { text: "richest = 0", isNew: true },
          ]}
          note={<>Nobody can have less than 0, so 0 is a safe start.</>}
        />
        <CodeStage n={2} title="Loop through the rows, reset total"
          lines={[
            { text: "accounts = [[1, 5], [7, 3], [3, 5]]" },
            { text: "richest = 0" },
            { text: "for r in range(len(accounts)):", isNew: true },
            { text: "    total = 0", isNew: true },
          ]}
          note={<>Each customer starts from 0.</>}
        />
        <CodeStage n={3} title="Add up the row"
          lines={[
            { text: "accounts = [[1, 5], [7, 3], [3, 5]]" },
            { text: "richest = 0" },
            { text: "for r in range(len(accounts)):" },
            { text: "    total = 0" },
            { text: "    for c in range(len(accounts[r])):", isNew: true },
            { text: "        total += accounts[r][c]", isNew: true },
          ]}
          note={<>The inner loop goes across one customer&apos;s accounts.</>}
        />
        <CodeStage n={4} title="Keep the biggest, then print"
          lines={[
            { text: "accounts = [[1, 5], [7, 3], [3, 5]]" },
            { text: "richest = 0" },
            { text: "for r in range(len(accounts)):" },
            { text: "    total = 0" },
            { text: "    for c in range(len(accounts[r])):" },
            { text: "        total += accounts[r][c]" },
            { text: "    if total > richest:", isNew: true },
            { text: "        richest = total", isNew: true },
            { text: "print(richest)", isNew: true },
          ]}
          note={<>The <span className="font-mono font-bold">if</span> lines up with <span className="font-mono font-bold">for c</span> — it runs once per customer, after their row is added up.</>}
        />

        <PythonEditor defaultCode={`accounts = [[1, 5], [7, 3], [3, 5]]
richest = 0
for r in range(len(accounts)):
    total = 0
    for c in range(len(accounts[r])):
        total += accounts[r][c]
    if total > richest:
        richest = total
print(richest)  # 10`} />

        <div className="border-2 border-[#0a0a0a] p-4 bg-white">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Bonus: the bank example</p>
          <p className="text-sm text-[#374151] mb-3">Same code on the bank table from slide 1. It also prints each customer&apos;s total so you can check your paper sums.</p>
          <PythonEditor defaultCode={`savings = [[1200, 3000, 800],
           [2500, 1500, 4000],
           [900, 600, 1500]]

richest = 0
for r in range(len(savings)):
    total = 0
    for c in range(len(savings[r])):
        total += savings[r][c]
    print("Customer", r, "total:", total)
    if total > richest:
        richest = total

print("Richest customer:", richest)  # 8000`} />
        </div>

        <div className="border-2 border-[#0a0a0a] p-4 bg-[#fafaf8]">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">On LeetCode it looks like this</p>
          <div className="bg-[#111827] text-[#e5e7eb] font-mono text-xs p-3 whitespace-pre">{`class Solution:
    def maximumWealth(self, accounts: List[List[int]]) -> int:
        richest = 0
        for r in range(len(accounts)):
            total = 0
            for c in range(len(accounts[r])):
                total += accounts[r][c]
            if total > richest:
                richest = total
        return richest`}</div>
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
      "What is the smallest grid you can think of?",
      "What should happen if every customer has the same wealth?",
    ],
    activity: "In pairs: each person writes one tricky grid on paper. Swap, predict the answer for your partner's grid, then add it to the tests and run.",
    content: (
      <div className="space-y-4">
        <p className="text-[#374151]">Check a normal grid first, then the <strong>odd ones</strong>.</p>

        <SimpleTable
          head={["kind of test", "accounts", "expected"]}
          rows={[
            ["normal", "[[2,8,7],[7,1,3],[1,9,5]]", 17],
            ["one box", "[[5]]", 5],
            ["all the same", "[[2,2],[2,2]]", 4],
            ["one customer", "[[1,2,3]]", 6],
          ]}
          highlight={(i) => i > 0}
        />

        <PythonEditor defaultCode={`tests = [
    [[2, 8, 7], [7, 1, 3], [1, 9, 5]],
    [[5]],
    [[2, 2], [2, 2]],
    [[1, 2, 3]],
]

for accounts in tests:
    richest = 0
    for r in range(len(accounts)):
        total = 0
        for c in range(len(accounts[r])):
            total += accounts[r][c]
        if total > richest:
            richest = total
    print(accounts, "->", richest)

# expected: 17, 5, 4, 6`} />
      </div>
    ),
  },
  {
    id: 8,
    title: "Now try it yourself",
    tag: "practice",
    method: [1, 2, 3, 4, 5, 6, 7],
    questions: [
      "Does your problem need a counter, a total, or a biggest-so-far?",
      "Where does your starting value go — before both loops, or inside the row loop?",
    ],
    activity: "Pair up with someone doing the same discipline problem and solve it together. Then each pair explains their solution to a pair from a different discipline. Finished early? Try a LeetCode problem.",
    content: (
      <PracticeSlide
        intro={<>Every problem uses <span className="font-mono font-bold">grid[r][c]</span> and a <strong>loop inside a loop</strong>. Pick from either category.</>}
        leetcode={EXTRAS}
        discipline={DISCIPLINE}
      />
    ),
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RichestCustomerPage() {
  return (
    <LessonShell
      week={8}
      slug="richest-customer"
      title="Richest Customer Wealth"
      subtitle="2D lists · grid[r][c] · nested loops"
      objectives={[
        "Store a grid as a list of lists.",
        "Read one box with grid[row][column].",
        "Use len(grid) for rows and len(grid[0]) for columns.",
        "Visit every box with a for loop inside a for loop.",
        "Decide whether a starting value goes before both loops or inside the row loop.",
      ]}
      cheatsheet={[
        { label: "Make a grid",         syntax: "grid = [[1, 2, 3],\n        [4, 5, 6]]",               example: "# 2 rows, 3 columns" },
        { label: "Read one box",        syntax: "grid[1][2]",                                        example: "# row 1, column 2 → 6" },
        { label: "Rows and columns",    syntax: "len(grid)\nlen(grid[0])",                           example: "# → 2\n# → 3" },
        { label: "Visit every box",     syntax: "for r in range(len(grid)):\n    for c in range(len(grid[r])):\n        print(grid[r][c])", example: "# 1 2 3 4 5 6" },
      ]}
      steps={STEPS}
      next={{ href: "/lesson-plans/reverse-string", label: "Week 9: Two pointers →" }}
    />
  );
}
