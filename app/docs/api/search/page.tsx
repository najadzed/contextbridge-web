export default function APISearch() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">GET /search</h1>

      <p className="text-gray-300 mb-4">
        Searches all files under the current root folder for the given query.
      </p>

      <pre className="bg-black/40 p-4 rounded border border-white/10">
GET http://localhost:5050/search?q=database
      </pre>

      <h3 className="text-xl font-semibold mt-6 mb-2">Query Params</h3>
      <ul className="list-disc pl-6 text-gray-400 space-y-2">
        <li><b>q</b>: The search term to look for</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">Response Example</h3>
      <pre className="bg-black/40 p-4 rounded border border-white/10">
{`[
  {
    "file": "db/config.js",
    "matches": ["database_url", "connectToDatabase"]
  }
]`}
      </pre>
    </section>
  );
}
