"use client";

import { useState, useEffect } from "react";
import PythonEditor from "./components/PythonEditor";

const lessons = [
  {
    id: "arrays-hashing",
    week: "Week 1",
    title: "Arrays & Hashing",
    description: "Foundation patterns: hash maps, frequency counts, and array traversal. Most easy LeetCode problems reduce to one of these.",
    topics: ["Contains Duplicate", "Valid Anagram", "Two Sum", "Group Anagrams"],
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
    topics: ["Best Time to Buy & Sell Stock", "Longest Substring Without Repeating Characters", "Minimum Window Substring"],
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
print(is_valid("(]"))      # False
print(is_valid("([)]"))    # False`,
  },
  {
    id: "binary-search",
    week: "Week 5",
    title: "Binary Search",
    description: "Any time the input is sorted (or has a monotonic property), binary search cuts the search space in half each step.",
    topics: ["Binary Search", "Search a 2D Matrix", "Koko Eating Bananas", "Find Minimum in Rotated Sorted Array"],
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
    const updated = { ...notes };
    localStorage.setItem("lc-club-notes", JSON.stringify(updated));
    setSaved((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => setSaved((prev) => ({ ...prev, [id]: false })), 2000);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Lesson Plans</h1>
      <p className="text-[#555] text-sm mb-8">Click a week to open the tutorial. Run Python in the editor and save your notes.</p>

      <div className="flex flex-col gap-4">
        {lessons.map((lesson) => {
          const isOpen = openLesson === lesson.id;
          return (
            <div key={lesson.id} className="border-2 border-[#1a1a1a] rounded bg-white">
              <button
                onClick={() => setOpenLesson(isOpen ? null : lesson.id)}
                className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-[#f5f0e8] transition-colors"
              >
                <div>
                  <span className="text-xs font-medium text-[#888] uppercase tracking-wider">{lesson.week}</span>
                  <h2 className="text-lg font-bold mt-0.5">{lesson.title}</h2>
                </div>
                <span className="text-xl text-[#888]">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 border-t-2 border-[#1a1a1a]">
                  <p className="text-sm text-[#444] mt-4 mb-4">{lesson.description}</p>

                  <div className="mb-4">
                    <p className="text-xs font-medium text-[#888] uppercase tracking-wider mb-2">Problems covered</p>
                    <div className="flex flex-wrap gap-2">
                      {lesson.topics.map((t) => (
                        <span key={t} className="text-xs px-2 py-1 border border-[#ccc] rounded bg-[#f5f0e8] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-xs font-medium text-[#888] uppercase tracking-wider mb-2">Try it</p>
                    <PythonEditor defaultCode={lesson.defaultCode} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#888] uppercase tracking-wider mb-2">Your notes</p>
                    <textarea
                      value={notes[lesson.id] ?? ""}
                      onChange={(e) =>
                        setNotes((prev) => ({ ...prev, [lesson.id]: e.target.value }))
                      }
                      placeholder="Write your notes, key takeaways, or solution approach..."
                      className="w-full h-28 p-3 text-sm border-2 border-[#ccc] rounded outline-none focus:border-[#1a1a1a] resize-y bg-white"
                    />
                    <button
                      onClick={() => saveNotes(lesson.id)}
                      className="mt-2 text-sm px-4 py-1.5 bg-[#1a1a1a] text-white rounded font-medium hover:bg-[#333] transition-colors"
                    >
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
