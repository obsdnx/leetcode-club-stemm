"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PythonEditor from "../components/PythonEditor";

const lessons = [
  {
    id: "arrays-hashing",
    week: "Week 1",
    title: "Arrays & Hashing",
    description: "Foundation patterns: hash maps, frequency counts, and array traversal. Most easy LeetCode problems reduce to one of these.",
    topics: ["Contains Duplicate", "Valid Anagram", "Two Sum", "Group Anagrams"],
    lessonLink: "/lesson-plans/contains-duplicate",
    defaultCode: `# Two Sum — classic hash map pattern
def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        diff = target - n
        if diff in seen:
            return [seen[diff], i]
        seen[n] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))        # [1, 2]`,
  },
  {
    id: "two-pointers",
    week: "Week 2",
    title: "Two Pointers",
    description: "Reduce O(n²) brute-force solutions to O(n) by moving two indices toward each other.",
    topics: ["Valid Palindrome", "Two Sum II", "3Sum", "Container with Most Water"],
    defaultCode: `# Valid Palindrome — two pointer approach
def is_palindrome(s):
    s = [c.lower() for c in s if c.isalnum()]
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l += 1
        r -= 1
    return True

print(is_palindrome("A man a plan a canal Panama"))  # True
print(is_palindrome("race a car"))                   # False`,
  },
  {
    id: "sliding-window",
    week: "Week 3",
    title: "Sliding Window",
    description: "Maintain a window of elements and expand/shrink it as you slide through the input.",
    topics: ["Best Time to Buy & Sell Stock", "Longest Substring Without Repeating Characters"],
    defaultCode: `# Best Time to Buy and Sell Stock
def max_profit(prices):
    min_price = float('inf')
    max_profit = 0
    for price in prices:
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)
    return max_profit

print(max_profit([7, 1, 5, 3, 6, 4]))  # 5
print(max_profit([7, 6, 4, 3, 1]))     # 0`,
  },
  {
    id: "stack",
    week: "Week 4",
    title: "Stack",
    description: "Use a stack when you need to process elements in LIFO order or track matching pairs.",
    topics: ["Valid Parentheses", "Min Stack", "Evaluate Reverse Polish Notation"],
    defaultCode: `# Valid Parentheses — stack pattern
def is_valid(s):
    stack = []
    pairs = {')': '(', '}': '{', ']': '['}
    for c in s:
        if c in '({[':
            stack.append(c)
        elif not stack or stack[-1] != pairs[c]:
            return False
        else:
            stack.pop()
    return len(stack) == 0

print(is_valid("()[]{}"))  # True
print(is_valid("(]"))      # False`,
  },
  {
    id: "binary-search",
    week: "Week 5",
    title: "Binary Search",
    description: "Any time the input is sorted, binary search cuts the search space in half each step.",
    topics: ["Binary Search", "Search a 2D Matrix", "Find Minimum in Rotated Sorted Array"],
    defaultCode: `# Binary Search — classic template
def search(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            l = mid + 1
        else:
            r = mid - 1
    return -1

print(search([-1, 0, 3, 5, 9, 12], 9))   # 4
print(search([-1, 0, 3, 5, 9, 12], 2))   # -1`,
  },
];

export default function LessonPlansPage() {
  const [openLesson, setOpenLesson] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const stored = localStorage.getItem("lc-club-notes");
    if (stored) setNotes(JSON.parse(stored));
  }, []);

  const saveNotes = (id: string) => {
    localStorage.setItem("lc-club-notes", JSON.stringify(notes));
    setSaved((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => setSaved((prev) => ({ ...prev, [id]: false })), 2000);
  };

  return (
    <div>
      <div className="mb-8">
        <p className="font-mono text-sm text-[#6b7280] mb-2">// tutorials</p>
        <h1 className="text-4xl font-black">Lesson Plans</h1>
        <p className="text-[#6b7280] mt-1">Click a week to open the tutorial. Run Python and save your notes.</p>
      </div>

      <div className="flex flex-col gap-4">
        {lessons.map((lesson) => {
          const isOpen = openLesson === lesson.id;
          return (
            <div key={lesson.id} className={isOpen ? "card" : "card-inset"}>
              <button
                onClick={() => setOpenLesson(isOpen ? null : lesson.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-[#fafaf8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">
                    {lesson.week}
                  </span>
                  <h2 className="text-lg font-black">{lesson.title}</h2>
                </div>
                <span className="text-xl font-bold text-[#6b7280]">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 border-t-2 border-[#0a0a0a]">
                  <p className="text-sm text-[#374151] mt-4 mb-4">{lesson.description}</p>

                  <div className="mb-5">
                    <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Topics</p>
                    <div className="flex flex-wrap gap-2">
                      {lesson.topics.map((t) => (
                        <span key={t} className="text-xs px-2.5 py-1 border border-[#0a0a0a] bg-white font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {"lessonLink" in lesson && lesson.lessonLink && (
                    <div className="mb-5 p-4 border-2 border-dashed border-[#a3e635] bg-[#f7ffe8] flex items-center justify-between">
                      <p className="text-sm font-medium">Full step-by-step lesson available for this week.</p>
                      <Link href={lesson.lessonLink as string} className="btn-primary text-sm whitespace-nowrap">
                        Open lesson →
                      </Link>
                    </div>
                  )}

                  <div className="mb-5">
                    <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Try it</p>
                    <PythonEditor defaultCode={lesson.defaultCode} />
                  </div>

                  <div>
                    <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Your notes</p>
                    <textarea
                      value={notes[lesson.id] ?? ""}
                      onChange={(e) => setNotes((prev) => ({ ...prev, [lesson.id]: e.target.value }))}
                      placeholder="Key takeaways, patterns to remember, your approach..."
                      className="w-full h-24 px-3 py-2.5 text-sm border-2 border-[#0a0a0a] outline-none focus:border-[#a3e635] resize-none bg-white placeholder:text-[#9ca3af] transition-colors font-mono"
                    />
                    <button onClick={() => saveNotes(lesson.id)} className="btn-primary mt-2 text-sm">
                      {saved[lesson.id] ? "Saved ✓" : "Save notes"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
