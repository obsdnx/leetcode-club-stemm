"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/lesson-plans", label: "Lesson Plans" },
  { href: "/homework", label: "Homework" },
  { href: "/resources", label: "Resources" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b-2 border-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#a3e635] border-2 border-[#0a0a0a] flex items-center justify-center font-mono font-black text-xs text-[#0a0a0a]">
            {"</>"}
          </div>
          <span className="font-bold text-base text-[#0a0a0a] tracking-tight">leetcode.club</span>
        </Link>
        <nav className="flex items-center gap-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors pb-0.5 ${
                pathname === href
                  ? "border-b-2 border-[#a3e635] text-[#0a0a0a]"
                  : "text-[#6b7280] hover:text-[#0a0a0a]"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
