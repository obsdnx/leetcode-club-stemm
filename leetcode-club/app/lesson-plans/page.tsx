"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PythonEditor from "../components/PythonEditor";

const lessons = [
  {
    id: "pre-leet",
    week: "Week 0",
    title: "Pre-LeetCode: Python Basics",
    description: "Before solving problems, learn the two tools you'll use in almost every solution: arrays (storing data) and for loops (going through it). Each is introduced through a concrete problem.",
    topics: ["Arrays", "For Loops"],
    lessonLink: "/lesson-plans/pre-leet",
    defaultCode: `# Arrays and for loops
scores = [72, 85, 91, 68, 79]

# read by index
print(scores[0])  # 72

# loop and calculate average
total = 0
for i in range(len(scores)):
    total = total + scores[i]
print(total / len(scores))  # 79.0`,
  },
  {
    id: "arrays-hashing",
    week: "Week 1",
    title: "Contains Duplicate",
    description: "Learn to detect repeated numbers in a list using a set. Introduces the core pattern behind most hashing problems.",
    topics: ["Contains Duplicate"],
    lessonLink: "/lesson-plans/contains-duplicate",
    defaultCode: `# Contains Duplicate — set pattern
def contains_duplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False

print(contains_duplicate([1, 2, 3, 3]))  # True
print(contains_duplicate([1, 2, 3, 4]))  # False`,
  },
  {
    id: "fizzbuzz",
    week: "Week 2",
    title: "FizzBuzz",
    description: "The classic interview warm-up. Loop through numbers 1 to n — print Fizz for multiples of 3, Buzz for multiples of 5, FizzBuzz for both. Introduces the modulo operator and elif.",
    topics: ["FizzBuzz"],
    lessonLink: "/lesson-plans/fizzbuzz",
    defaultCode: `# FizzBuzz
for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
  },
  {
    id: "two-sum",
    week: "Week 3",
    title: "Two Sum",
    description: "Find two numbers that add up to a target. Brute force: check every pair using two for loops and an if statement — arrays, loops, and if are all you need.",
    topics: ["Two Sum"],
    lessonLink: "/lesson-plans/two-sum",
    defaultCode: `# Two Sum — brute force
def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))       # [1, 2]
print(two_sum([3, 3], 6))          # [0, 1]`,
  },
  {
    id: "valid-anagram",
    week: "Week 4",
    title: "Valid Anagram",
    description: "Count character frequencies with a hash map to check whether two strings are rearrangements of each other.",
    topics: ["Valid Anagram"],
    defaultCode: `# Valid Anagram — frequency count pattern
def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for c in t:
        count[c] = count.get(c, 0) - 1
        if count[c] < 0:
            return False
    return True

print(is_anagram("anagram", "nagaram"))  # True
print(is_anagram("rat", "car"))          # False`,
  },
  {
    id: "top-k-frequent",
    week: "Week 5",
    title: "Top K Frequent Elements",
    description: "Count frequencies with a hash map, then find the k highest — introduces sorting by value and bucket sort.",
    topics: ["Top K Frequent Elements"],
    defaultCode: `# Top K Frequent Elements — count then sort
def top_k_frequent(nums, k):
    count = {}
    for n in nums:
        count[n] = count.get(n, 0) + 1
    # Sort by frequency descending, take first k keys
    return sorted(count, key=lambda x: count[x], reverse=True)[:k]

print(top_k_frequent([1, 1, 1, 2, 2, 3], 2))  # [1, 2]
print(top_k_frequent([1], 1))                   # [1]`,
  },
  {
    id: "binary-search",
    week: "Week 6",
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
