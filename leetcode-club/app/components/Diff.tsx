const styles = {
  Easy: "bg-[#22c55e] text-white",
  Medium: "bg-[#f97316] text-white",
  Hard: "bg-[#ef4444] text-white",
} as const;

export function Diff({ d }: { d: keyof typeof styles }) {
  return (
    <span className={`${styles[d]} text-xs font-bold px-2 py-0.5 rounded-sm shrink-0`}>
      {d}
    </span>
  );
}
