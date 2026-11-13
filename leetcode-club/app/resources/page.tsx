const resourceGroups = [
  {
    title: "Practice lists",
    resources: [
      { name: "NeetCode 150", url: "https://neetcode.io/practice", description: "The classic 150 problems, ordered by topic and difficulty." },
      { name: "Blind 75", url: "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions", description: "The original must-do list for interviews." },
      { name: "LeetCode Study Plans", url: "https://leetcode.com/studyplan/", description: "Official structured plans (Top Interview 150, LeetCode 75...)." },
    ],
  },
  {
    title: "Visualize & understand",
    resources: [
      { name: "VisuAlgo", url: "https://visualgo.net/en", description: "Watch sorting, trees, graphs and more animate step by step." },
      { name: "Algorithm Visualizer", url: "https://algorithm-visualizer.org", description: "Interactive visualizations, trace your own code." },
      { name: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com", description: "Time/space complexity of every common data structure and sort." },
    ],
  },
  {
    title: "Learn the patterns",
    resources: [
      { name: "NeetCode YouTube", url: "https://www.youtube.com/@NeetCode", description: "Clear video walkthroughs for almost every problem on the list." },
      { name: "Greg Hogg", url: "https://www.youtube.com/@GregHogg", description: "Short, pattern-focused explanations great for beginners." },
      { name: "Back To Back SWE", url: "https://www.youtube.com/@BackToBackSWE", description: "Deep-dive explanations with diagrams." },
    ],
  },
  {
    title: "Python references",
    resources: [
      { name: "Python Docs — Data Structures", url: "https://docs.python.org/3/tutorial/datastructures.html", description: "Lists, dicts, sets, heaps — the toolbox for most problems." },
      { name: "Python heapq", url: "https://docs.python.org/3/library/heapq.html", description: "Min-heap: heappush, heappop, nlargest, nsmallest." },
      { name: "Python collections", url: "https://docs.python.org/3/library/collections.html", description: "Counter, deque, defaultdict — indispensable for LeetCode." },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="font-mono text-sm text-[#6b7280] mb-2">// links</p>
        <h1 className="text-4xl font-black">Resources</h1>
        <p className="text-[#6b7280] mt-1">Curated links for practice, visualisation, and language references.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resourceGroups.map((group) => (
          <div key={group.title} className="card p-5">
            <h2 className="text-base font-black uppercase tracking-wide mb-4">{group.title}</h2>
            <div className="flex flex-col gap-4">
              {group.resources.map((r) => (
                <div key={r.name}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold underline underline-offset-2 decoration-[#a3e635] decoration-2 hover:text-[#374151] transition-colors"
                  >
                    {r.name} ↗
                  </a>
                  <p className="text-sm text-[#6b7280] mt-0.5 leading-snug">{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
