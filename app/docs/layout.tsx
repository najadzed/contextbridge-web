"use client";

import DocsSidebar from "../../components/DocsSidebar";
import "../../app/globals.css";

export default function DocsLayout({ children }: any) {
  return (
    <div className="flex bg-[#0e0f12] text-white min-h-screen">

      {/* LEFT SIDEBAR */}
      <aside className="w-64 border-r border-white/10 p-6 h-screen sticky top-0">
        <DocsSidebar />
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-10 overflow-y-auto">
        {children}
      </main>

    </div>
  );
}
