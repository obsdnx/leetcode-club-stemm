"use client";

import { useState } from "react";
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
    id: "defanging-ip",
    week: "Week 4",
    title: "Defanging an IP Address",
    description: "Strings are lists of characters. Loop through a string with for c in word, compare characters with ==, and build a new string from nothing with +=.",
    topics: ["Defanging an IP Address", "Jewels and Stones", "Final Value of Variable", "String Arrays Equivalent"],
    lessonLink: "/lesson-plans/defanging-ip",
    defaultCode: `# Defanging an IP Address
address = "1.1.1.1"
result = ""
for c in address:
    if c == ".":
        result += "[.]"
    else:
        result += c
print(result)  # 1[.]1[.]1[.]1`,
  },
  {
    id: "steps-to-zero",
    week: "Week 5",
    title: "Steps to Reduce a Number to Zero",
    description: "Use a while loop when you don't know how many times to repeat. Halve if even, subtract 1 if odd, and count the steps — with // and % for even/odd.",
    topics: ["Steps to Reduce a Number to Zero", "Power of Two", "Power of Three", "Count of Matches in Tournament"],
    lessonLink: "/lesson-plans/steps-to-zero",
    defaultCode: `# Steps to Reduce a Number to Zero
num = 14
steps = 0
while num > 0:
    if num % 2 == 0:
        num = num // 2
    else:
        num = num - 1
    steps = steps + 1
print(steps)  # 6`,
  },
  {
    id: "employees-target",
    week: "Week 6",
    title: "Number of Employees Who Met the Target",
    description: "Package your code as a function: def, parameters, and return. Learn why LeetCode checks return, not print, and how to read the class Solution wrapper.",
    topics: ["Number of Employees Who Met the Target", "Add Two Integers", "Convert the Temperature", "Steps to Zero (as a function)"],
    lessonLink: "/lesson-plans/employees-target",
    defaultCode: `# Number of Employees Who Met the Target
def count_met(hours, target):
    count = 0
    for h in hours:
        if h >= target:
            count = count + 1
    return count

print(count_met([0, 1, 2, 3, 4], 2))  # 3
print(count_met([5, 1, 4, 2, 2], 6))  # 0`,
  },
  {
    id: "kids-candies",
    week: "Week 7",
    title: "Kids With the Greatest Number of Candies",
    description: "Build a new list with [] and .append(), find the biggest with max(), and optimise by working out the max once instead of for every child.",
    topics: ["Kids With the Greatest Number of Candies", "Concatenation of Array", "Shuffle the Array", "Running Sum of 1d Array"],
    lessonLink: "/lesson-plans/kids-candies",
    defaultCode: `# Kids With the Greatest Number of Candies
def kids_with_most(dates, extra):
    most = max(dates)
    answers = []
    for d in dates:
        answers.append(d + extra >= most)
    return answers

print(kids_with_most([2, 3, 5, 1, 3], 3))
# [True, True, True, False, True]`,
  },
  {
    id: "richest-customer",
    week: "Week 8",
    title: "Richest Customer Wealth",
    description: "Grids are lists of lists. Read one box with grid[r][c], visit every box with a loop inside a loop, and find each customer's total wealth.",
    topics: ["Richest Customer Wealth", "Count Negative Numbers in a Sorted Matrix", "Row With Maximum Ones", "Matrix Diagonal Sum"],
    lessonLink: "/lesson-plans/richest-customer",
    defaultCode: `# Richest Customer Wealth
accounts = [[1, 5], [7, 3], [3, 5]]
richest = 0
for r in range(len(accounts)):
    total = 0
    for c in range(len(accounts[r])):
        total += accounts[r][c]
    if total > richest:
        richest = total
print(richest)  # 10`,
  },
  {
    id: "reverse-string",
    week: "Week 9",
    title: "Reverse String",
    description: "Two pointers: left and right move towards each other with while left < right. Swap values the long way with temp, then with a, b = b, a.",
    topics: ["Reverse String", "Merge Strings Alternately", "Sort Array By Parity", "Find First Palindromic String"],
    lessonLink: "/lesson-plans/reverse-string",
    defaultCode: `# Reverse String — two pointers
s = ["h", "e", "l", "l", "o"]
left = 0
right = len(s) - 1
while left < right:
    s[left], s[right] = s[right], s[left]
    left += 1
    right -= 1
print(s)  # ['o', 'l', 'l', 'e', 'h']`,
  },
  {
    id: "binary-search",
    week: "Week 10",
    title: "Binary Search",
    description: "Start with a brute-force scan, then use the word 'sorted' to throw away half the list every check, with mid = (left + right) // 2 and while left <= right.",
    topics: ["Binary Search", "Guess Number Higher or Lower", "Search Insert Position", "First Bad Version"],
    lessonLink: "/lesson-plans/binary-search",
    defaultCode: `# Binary Search
def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
print(search([-1, 0, 3, 5, 9, 12], 9))  # 4`,
  },
  {
    id: "two-sum-dict",
    week: "Week 11",
    title: "Two Sum, Faster",
    description: "Revisit Two Sum: count the work brute force does, then make it fast by remembering the numbers you've seen in a dictionary. Introduces {}, d[key] = value, d[key] and key in d.",
    topics: ["Two Sum", "Contains Duplicate", "Jewels and Stones", "First Letter to Appear Twice"],
    lessonLink: "/lesson-plans/two-sum-dict",
    defaultCode: `# Two Sum — one pass with a dictionary
def two_sum(nums, target):
    seen = {}
    for i in range(len(nums)):
        need = target - nums[i]
        if need in seen:
            return [seen[need], i]
        seen[nums[i]] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))       # [1, 2]`,
  },
  {
    id: "max-balloons",
    week: "Week 12",
    title: "Maximum Number of Balloons",
    description: "Count every letter with count[c] = count.get(c, 0) + 1, then find the letter that runs out first.",
    topics: ["Maximum Number of Balloons", "Ransom Note", "First Unique Character", "Valid Anagram"],
    lessonLink: "/lesson-plans/max-balloons",
    defaultCode: `# Maximum Number of Balloons — count, then find what runs out first
text = "loonbalxballpoon"
count = {}
for c in text:
    count[c] = count.get(c, 0) + 1
needed = {}
for c in "balloon":
    needed[c] = needed.get(c, 0) + 1
answer = len(text)
for letter in needed:
    times = count.get(letter, 0) // needed[letter]
    if times < answer:
        answer = times
print(answer)  # 2`,
  },
  {
    id: "max-product-difference",
    week: "Week 13",
    title: "Maximum Product Difference Between Two Pairs",
    description: "Brute force tries every choice of four numbers; sorting finds the answer at once. Introduces sorted() vs .sort(), negative indexes like s[-1], and slicing like s[:2] and s[-2:].",
    topics: ["Maximum Product Difference", "Max Product of Two Elements", "Buy Two Chocolates", "Contains Duplicate"],
    lessonLink: "/lesson-plans/max-product-difference",
    defaultCode: `# Max Product Difference — sort, then use both ends
def max_product_difference(nums):
    s = sorted(nums)
    return s[-1] * s[-2] - s[0] * s[1]

print(max_product_difference([5, 6, 2, 7, 4]))        # 34
print(max_product_difference([4, 2, 5, 9, 7, 4, 8]))  # 64`,
  },
];

export default function LessonPlansPage() {
  const [openLesson, setOpenLesson] = useState<string | null>(null);

  return (
    <div>
      <div className="mb-8">
        <p className="font-mono text-sm text-[#6b7280] mb-2">// tutorials</p>
        <h1 className="text-4xl font-black">Lesson Plans</h1>
        <p className="text-[#6b7280] mt-1">Click a week to open the tutorial. Run Python right in the page.</p>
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

                  <div>
                    <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-2">Try it</p>
                    <PythonEditor defaultCode={lesson.defaultCode} />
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
