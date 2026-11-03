"use client";

import { useState } from "react";
import PythonEditor from "../components/PythonEditor";

const homework = [
  {
    id: "hw1",
    week: "Week 1",
    title: "Arrays & Hashing",
    due: "Due before next session",
    problems: [
      {
        name: "Contains Duplicate",
        difficulty: "Easy",
        url: "https://leetcode.com/problems/contains-duplicate/",
        hint: "Can you do it in O(n) with a set?",
      },
      {
        name: "Valid Anagram",
        difficulty: "Easy",
        url: "https://leetcode.com/problems/valid-anagram/",
        hint: "Count character frequencies using a hash map.",
      },
      {
        name: "Two Sum",
        difficulty: "Easy",
        url: "https://leetcode.com/problems/two-sum/",
        hint: "Store the complement in a hash map as you iterate.",
      },
    ],
    starterCode: `# Pick one problem and write your solution below

# Contains Duplicate
def contains_duplicate(nums):
    pass

# Valid Anagram
def is_anagram(s, t):
    pass

# Two Sum
def two_sum(nums, target):
    pass

# Test your solution:
print(contains_duplicate([1, 2, 3, 1]))  # True
print(is_anagram("anagram", "nagaram")) # True
print(two_sum([2, 7, 11, 15], 9))       # [0, 1]`,
  },
  {
    id: "hw2",
    week: "Week 2",
    title: "Two Pointers",
    due: "Due before next session",
    problems: [
      {
        name: "Valid Palindrome",
        difficulty: "Easy",
        url: "https://leetcode.com/problems/valid-palindrome/",
        hint: "Use two pointers from each end, skip non-alphanumeric.",
      },
      {
        name: "Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
        hint: "Track the minimum price seen so far.",
      },
      {
        name: "3Sum",
        difficulty: "Medium",
        url: "https://leetcode.com/problems/3sum/",
        hint: "Sort first, then fix one element and two-pointer the rest.",
      },
    ],
    starterCode: `# Pick one problem and write your solution below

# Valid Palindrome
def is_palindrome(s):
    pass

# Best Time to Buy and Sell Stock
def max_profit(prices):
    pass

# Test your solution:
print(is_palindrome("A man a plan a canal Panama"))  # True
print(max_profit([7, 1, 5, 3, 6, 4]))               # 5`,
  },
  {
    id: "hw3",
    week: "Week 3",
    title: "Sliding Window",
    due: "Due before next session",
    problems: [
      {
        name: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
        hint: "Expand right, shrink left when you see a duplicate.",
      },
      {
        name: "Permutation in String",
        difficulty: "Medium",
        url: "https://leetcode.com/problems/permutation-in-string/",
        hint: "Fixed-size window equal to len(s1). Compare frequency maps.",
      },
    ],
    starterCode: `# Longest Substring Without Repeating Characters
def length_of_longest_substring(s):
    pass

# Test:
print(length_of_longest_substring("abcabcbb"))  # 3
print(length_of_longest_substring("bbbbb"))     # 1
print(length_of_longest_substring("pwwkew"))    # 3`,
  },
];

const difficultyColor: Record<string, string> = {
  Easy: "text-[#5a8a3c]",
  Medium: "text-[#c97a1a]",
  Hard: "text-[#c93030]",
};

export default function HomeworkPage() {
  const [openHW, setOpenHW] = useState<string | null>("hw1");

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Weekly Homework</h1>
      <p className="text-[#555] text-sm mb-8">
        Attempt each problem on LeetCode first. Use the editor below to test your solution locally.
      </p>

      <div className="flex flex-col gap-4">
        {homework.map((hw) => {
          const isOpen = openHW === hw.id;
          return (
            <div key={hw.id} className="border-2 border-[#1a1a1a] rounded bg-white">
              <button
                onClick={() => setOpenHW(isOpen ? null : hw.id)}
                className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-[#f5f0e8] transition-colors"
              >
                <div>
                  <span className="text-xs font-medium text-[#888] uppercase tracking-wider">{hw.week}</span>
                  <h2 className="text-lg font-bold mt-0.5">{hw.title}</h2>
                  <p className="text-xs text-[#888] mt-0.5">{hw.due}</p>
                </div>
                <span className="text-xl text-[#888]">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 border-t-2 border-[#1a1a1a]">
                  <div className="mt-4 mb-6 flex flex-col gap-3">
                    {hw.problems.map((p) => (
                      <div key={p.name} className="flex items-start gap-3 p-3 border border-[#e0e0e0] rounded bg-[#fafaf8]">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-sm border-b border-[#5a8a3c] text-[#1a1a1a] hover:text-[#5a8a3c] transition-colors"
                            >
                              {p.name} ↗
                            </a>
                            <span className={`text-xs font-medium ${difficultyColor[p.difficulty]}`}>
                              {p.difficulty}
                            </span>
                          </div>
                          <p className="text-xs text-[#666] mt-1">Hint: {p.hint}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs font-medium text-[#888] uppercase tracking-wider mb-2">Try it here</p>
                  <PythonEditor defaultCode={hw.starterCode} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
