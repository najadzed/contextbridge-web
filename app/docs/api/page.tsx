export default function APIIndex() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">API Reference</h1>
      <p className="text-gray-300">
        Below is the list of all available API endpoints exposed by the local backend.
      </p>

      <ul className="list-disc pl-6 text-gray-400 mt-5 space-y-2">
        <li>GET /project — Project tree</li>
        <li>GET /file — Read file contents</li>
        <li>POST /setroot — Set project root folder</li>
        <li>GET /search — Search inside project files</li>
      </ul>
    </section>
  );
}
