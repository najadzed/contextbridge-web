export default function DocsHome() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Documentation</h1>
      <p className="text-gray-300 mb-4">
        Welcome to the ContextBridge documentation.
      </p>

      <p className="text-gray-400">
        Use the sidebar to navigate between topics like:
      </p>

      <ul className="list-disc pl-5 text-gray-400 mt-3 space-y-2">
        <li>Getting Started</li>
        <li>Installation Guide</li>
        <li>How It Works</li>
        <li>API Reference</li>
      </ul>
    </div>
  );
}
