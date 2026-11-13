import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-12">
        <p className="font-mono text-sm text-[#6b7280] mb-6">
          // est. 2026 · meets wednesdays
        </p>
        <h1 className="text-7xl font-black leading-none tracking-tight mb-2">
          Grind less.
        </h1>
        <h1 className="text-7xl font-black leading-none tracking-tight mb-6 inline-block bg-[#a3e635] px-2">
          Think more.
        </h1>
        <p className="text-lg text-[#374151] max-w-md mb-8 leading-relaxed">
          A club for learning LeetCode the right way — patterns over memorization, together.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/lesson-plans" className="btn-primary text-sm">
            View lesson plans →
          </Link>
          <Link href="/homework" className="btn-outline text-sm">
            Do homework
          </Link>
        </div>
      </section>

      {/* Preview cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
        {/* This week */}
        <div className="card p-5">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">
            THIS WEEK · Week 1
          </p>
          <h2 className="text-2xl font-black mb-2">Contains Duplicate</h2>
          <span className="inline-block bg-[#22c55e] text-white border border-[#0a0a0a] text-xs font-bold px-2 py-0.5 mb-3">
            Easy
          </span>
          <p className="text-sm text-[#374151] leading-relaxed">
            Given a list of integers, return True if any value appears more than once. The key insight: keep track of what you&apos;ve seen and stop as soon as you spot a repeat.
          </p>
          <Link href="/lesson-plans/contains-duplicate" className="inline-block mt-4 text-sm font-bold underline underline-offset-2">
            Open lesson →
          </Link>
        </div>

        {/* Homework */}
        <div className="card p-5">
          <p className="font-mono text-xs text-[#6b7280] uppercase tracking-wider mb-3">
            HOMEWORK
          </p>
          <div className="flex flex-col gap-0">
            {[
              { name: "Two Sum", due: "due Oct 16", diff: "Easy" },
              { name: "Valid Parentheses", due: "due Oct 16", diff: "Easy" },
              { name: "Maximum Subarray", due: "due Oct 23", diff: "Medium" },
            ].map((p, i) => (
              <div
                key={p.name}
                className={`flex items-center justify-between py-3 ${i < 2 ? "border-b border-dashed border-[#c5bfb5]" : ""}`}
              >
                <span className="text-sm font-semibold">{p.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#6b7280] font-mono">{p.due}</span>
                  <DiffBadge d={p.diff as "Easy" | "Medium" | "Hard"} />
                </div>
              </div>
            ))}
          </div>
          <Link href="/homework" className="inline-block mt-4 text-sm font-bold underline underline-offset-2">
            See all homework →
          </Link>
        </div>
      </section>

      {/* Green banner */}
      <div className="mt-5 p-4 border-2 border-dashed border-[#a3e635] bg-[#f7ffe8]">
        <p className="text-sm font-medium text-[#0a0a0a]">
          🗓️ We go over problems together every Wednesday — bring your approach, even if it&apos;s half-baked.
        </p>
      </div>
    </div>
  );
}

function DiffBadge({ d }: { d: "Easy" | "Medium" | "Hard" }) {
  const styles = {
    Easy: "bg-[#22c55e] text-white",
    Medium: "bg-[#f97316] text-white",
    Hard: "bg-[#ef4444] text-white",
  };
  return (
    <span className={`${styles[d]} text-xs font-bold px-2 py-0.5 rounded-sm`}>{d}</span>
  );
}
