export default function APIFile() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">GET /file</h1>

      <p className="text-gray-300 mb-4">
        Reads and returns the content of a specific file inside the project.
      </p>

      <pre className="bg-black/40 p-4 rounded border border-white/10">
GET http://localhost:5050/file?path=src/index.js
      </pre>

      <h3 className="text-xl font-semibold mt-6 mb-2">Query Params</h3>

      <ul className="list-disc pl-6 text-gray-400 space-y-2">
        <li><b>path</b>: Relative path of the file</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">Response Example</h3>
      <pre className="bg-black/40 p-4 rounded border border-white/10">
{`{
  "path": "src/index.js",
  "content": "console.log('Hello World')"
}`}
      </pre>
    </section>
  );
}
