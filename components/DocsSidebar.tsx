"use client";

import Link from "next/link";

export default function DocsSidebar() {
  return (
    <div className="space-y-6 text-gray-300">

      {/* Getting Started */}
      <div>
        <h3 className="text-sm font-bold uppercase text-gray-500 mb-2">
          Getting Started
        </h3>
        <SidebarItem href="/docs/introduction" label="Introduction" />
        <SidebarItem href="/docs/installation" label="Installation" />
        <SidebarItem href="/docs/how-it-works" label="How It Works" />
      </div>

      {/* API */}
      <div>
        <h3 className="text-sm font-bold uppercase text-gray-500 mb-2">
          API Reference
        </h3>
        <SidebarItem href="/docs/api/project" label="GET /project" />
        <SidebarItem href="/docs/api/file" label="GET /file" />
        <SidebarItem href="/docs/api/setroot" label="POST /setroot" />
        <SidebarItem href="/docs/api/search" label="GET /search" />
      </div>
    </div>
  );
}

function SidebarItem({ href, label }: any) {
  return (
    <Link
      href={href}
      className="block px-2 py-1 rounded hover:bg-white/5 hover:text-white transition"
    >
      {label}
    </Link>
  );
}
