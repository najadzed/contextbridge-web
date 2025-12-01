export default function APIProject() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">GET /project</h1>

      <p className="text-gray-300 mb-4">
        Returns the full project directory tree based on the root folder set
        through the extension or API.
      </p>

      <pre className="bg-black/40 p-4 rounded border border-white/10">
GET http://localhost:5050/project
      </pre>

      <h3 className="text-xl font-semibold mt-6 mb-2">Response Example:</h3>
      <pre className="bg-black/40 p-4 rounded border border-white/10">
{`{
  "root": "C:/Projects/my-app",
  "files": [
    { "name": "main.go", "path": "/main.go" },
    { "name": "src", "children": [...] }
  ]
}`}
      </pre>
    </section>
  );
}
