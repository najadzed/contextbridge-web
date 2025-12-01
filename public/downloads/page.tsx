"use client";
import Link from "next/link";

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-[#0e0f12] text-white px-6 py-16">
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-4xl font-bold mb-8">Download ContextBridge</h1>
        <p className="text-gray-400 mb-12 text-lg">
          Install the Chrome extension and backend to connect ChatGPT with your local projects securely.
        </p>

        {/* CHROME EXTENSION */}
        <div className="mb-12 p-6 bg-[#111317] rounded-xl border border-white/10">
          <h2 className="text-2xl font-semibold mb-3">Chrome Extension</h2>
          <p className="text-gray-400 mb-4">
            Download the extension ZIP and load it using Chrome’s Developer Mode.
          </p>

          <a
            href="/downloads/chrome-extension.zip"
            download
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
          >
            Download Extension
          </a>
        </div>

        {/* BACKEND DOWNLOADS */}
        <div className="p-6 bg-[#111317] rounded-xl border border-white/10">
          <h2 className="text-2xl font-semibold mb-4">Local Backend</h2>
          <p className="text-gray-400 mb-6">
            Select your operating system below and run the binary.
          </p>

          <div className="flex flex-col gap-4">

            <a
              href="/downloads/backend/contextbridge-win.exe"
              download
              className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              Windows (EXE)
            </a>

            <a
              href="/downloads/backend/contextbridge-mac"
              download
              className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              macOS (Intel)
            </a>

            <a
              href="/downloads/backend/contextbridge-mac-arm"
              download
              className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              macOS (ARM64)
            </a>

            <a
              href="/downloads/backend/contextbridge-linux"
              download
              className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              Linux (x64)
            </a>

          </div>
        </div>

      </div>
    </div>
  );
}
