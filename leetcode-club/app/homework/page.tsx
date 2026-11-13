"use client";

import { useState } from "react";
import PythonEditor from "../components/PythonEditor";
import { Diff } from "../components/Diff";

const homework = [
  {
    id: "hw1",
    week: "Week 1",
    title: "Arrays & Hashing",
    due: "Oct 16",
    problems: [
      { name: "Contains Duplicate", difficulty: "Easy", url: "https://leetcode.com/problems/contains-duplicate/", hint: "Can you do it in O(n) with a set?" },
      { name: "Valid Anagram", difficulty: "Easy", url: "https://leetcode.com/problems/valid-anagram/", hint: "Count character frequencies using a hash map." },
      { name: "Two Sum", difficulty: "Easy", url: "https://leetcode.com/problems/two-sum/", hint: "Store the complement in a hash map as you iterate." },
    ],
    starterCode: `# Pick one problem and write your solution

def contains_duplicate(nums):
    pass

def is_anagram(s, t):
    pass

def two_sum(nums, target):
    pass

print(contains_duplicate([1, 2, 3, 1]))  # True
print(is_anagram("anagram", "nagaram"))  # True
print(two_sum([2, 7, 11, 15], 9))        # [0, 1]`,
  },
  {
    id: "hw2",
    week: "Week 2",
    title: "Two Pointers",
    due: "Oct 23",
    problems: [
      { name: "Valid Palindrome", difficulty: "Easy", url: "https://leetcode.com/problems/valid-palindrome/", hint: "Two pointers from each end, skip non-alphanumeric." },
      { name: "Best Time to Buy and Sell Stock", difficulty: "Easy", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", hint: "Track the minimum price seen so far." },
      { name: "3Sum", difficulty: "Medium", url: "https://leetcode.com/problems/3sum/", hint: "Sort first, then fix one element and two-pointer the rest." },
    ],
    starterCode: `def is_palindrome(s):
    pass

def max_profit(prices):
    pass

print(is_palindrome("A man a plan a canal Panama"))  # True
print(max_profit([7, 1, 5, 3, 6, 4]))               # 5`,
  },
  {
    id: "hw3",
    week: "Week 3",
    title: "Sliding Window",
    due: "Oct 30",
    problems: [
      { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", hint: "Expand right, shrink left when you see a duplicate." },
      { name: "Permutation in String", difficulty: "Medium", url: "https://leetcode.com/problems/permutation-in-string/", hint: "Fixed-size window equal to len(s1). Compare frequency maps." },
    ],
    starterCode: `def length_of_longest_substring(s):
    pass

print(length_of_longest_substring("abcabcbb"))  # 3
print(length_of_longest_substring("pwwkew"))    # 3`,
  },
];

export default function HomeworkPage() {
  const [openHW, setOpenHW] = useState<string | null>("hw1");

  return (
    <div>
      <div className="mb-8">
        <p className="font-mono text-sm text-[#6b7280] mb-2">// weekly</p>
        <h1 className="text-4xl font-black">Homework</h1>
        <p className="text-[#6b7280] mt-1">Attempt on LeetCode first. Use the editor to test locally.</p>
      </div>

      <div className="flex flex-col gap-4">
        {homework.map((hw) => {
          const isOpen = openHW === hw.id;
          return (
            <div key={hw.id} className={isOpen ? "card" : "card-inset"}>
              <button
                onClick={() => setOpenHW(isOpen ? null : hw.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-[#fafaf8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#a3e635] border border-[#0a0a0a]">
                    {hw.week}
                  </span>
                  <div>
                    <h2 className="text-lg font-black">{hw.title}</h2>
                    <p className="font-mono text-xs text-[#6b7280]">due {hw.due}</p>
                  </div>
                </div>
                <span className="text-xl font-bold text-[#6b7280]">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 border-t-2 border-[#0a0a0a]">
                  <div className="mt-4 mb-5 flex flex-col">
                    {hw.problems.map((p, i) => (
                      <div
                        key={p.name}
                        className={`flex items-start justify-between py-3 ${i < hw.problems.length - 1 ? "border-b border-dashed border-[#c5bfb5]" : ""}`}
                      >
                        <div>
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold underline underline-offset-2 hover:text-[#374151] transition-colors"
                          >
                            {p.name}
                          </a>
                          <p className="text-xs text-[#6b7280] mt-0.5 font-mono">💡 {p.hint}</p>
                        </div>
                        <Diff d={p.difficulty as "Easy" | "Medium" | "Hard"} />
                      </div>
                    ))}
                  </div>
                  <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Try it here</p>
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
