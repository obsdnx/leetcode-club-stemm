"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Lesson Plans" },
  { href: "/homework", label: "Homework" },
  { href: "/resources", label: "Resources" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b-2 border-[#1a1a1a] bg-[#f5f0e8]">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-10">
        <span className="font-bold text-base tracking-tight">LeetCode Club</span>
        <div className="flex gap-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium pb-0.5 border-b-2 transition-colors ${
                pathname === href
                  ? "border-[#5a8a3c] text-[#1a1a1a]"
                  : "border-transparent text-[#555] hover:text-[#1a1a1a] hover:border-[#5a8a3c]"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
