export default function APISetroot() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">POST /setroot</h1>

      <p className="text-gray-300 mb-4">
        Sets the root folder that ContextBridge will use to read your local project files.
      </p>

      <pre className="bg-black/40 p-4 rounded border border-white/10 whitespace-pre-wrap">
{`POST http://localhost:5050/setroot

Body:
{
  "root": "C:/Users/Me/Projects/my-app"
}`}
      </pre>

      <h3 className="text-xl font-semibold mt-6 mb-2">Response Example</h3>

      <pre className="bg-black/40 p-4 rounded border border-white/10 whitespace-pre-wrap">
{`{
  "message": "Root updated",
  "root": "C:/Users/Me/Projects/my-app"
}`}
      </pre>
    </section>
  );
}
