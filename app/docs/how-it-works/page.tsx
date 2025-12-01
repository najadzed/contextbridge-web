export default function HowItWorks() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">How It Works</h1>
      <p className="text-gray-300 mb-3">
        The flow:
      </p>
      <pre className="bg-black/40 p-4 rounded border border-white/10">
Chrome Extension → Local Backend → Your Files
      </pre>
      <p className="text-gray-300 mt-4">
        No files are uploaded or synced anywhere.
      </p>
    </section>
  );
}
