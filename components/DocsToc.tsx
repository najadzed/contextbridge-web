"use client";

import { useState, useEffect } from "react";

export default function DocsToc() {
  const [headings, setHeadings] = useState<any[]>([]);

  useEffect(() => {
    const selector = "h2, h3";
    const nodes = Array.from(document.querySelectorAll(selector));

    setHeadings(
      nodes.map((node: any) => ({
        id: node.id,
        text: node.innerText,
        level: node.tagName === "H2" ? 2 : 3,
      }))
    );
  }, []);

  return (
    <div className="sticky top-24">
      <h3 className="text-sm text-gray-400 font-semibold uppercase mb-4">
        On this page
      </h3>

      <div className="space-y-2">
        {headings.map((h) => (
          <a
            key={h.id}
            href={`#${h.id}`}
            className="block text-gray-400 hover:text-white text-sm transition ml-2"
            style={{ marginLeft: h.level === 3 ? 12 : 0 }}
          >
            {h.text}
          </a>
        ))}
      </div>
    </div>
  );
}
