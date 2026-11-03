const map = { Easy: "bg-easy", Medium: "bg-medium", Hard: "bg-hard" } as const;
export function Diff({ d }: { d: keyof typeof map }) {
  return <span className={`${map[d]} px-2 py-0.5 font-mono text-xs text-primary-foreground`}>{d}</span>;
}
