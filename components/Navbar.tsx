"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full px-8 py-4 bg-[#111317]/70 backdrop-blur-xl border-b border-white/5 flex items-center justify-between sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-3">
        <img src="/logo.png" className="w-7 h-7 rounded-md" />
        <span className="font-semibold text-lg">ContextBridge</span>
      </Link>

      <div className="flex gap-8 text-sm">
        <Link href="/downloads" className="hover:text-white/80 transition">Download</Link>
        <Link href="/install" className="hover:text-white/80 transition">Install Guide</Link>
        <Link href="/docs" className="hover:text-white/80 transition">Docs</Link>
      </div>
    </nav>
  );
}
