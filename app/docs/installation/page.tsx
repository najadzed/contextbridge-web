export default function Installation() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Installation</h1>
      <ol className="list-decimal pl-6 text-gray-300 space-y-3">
        <li>Download the Chrome extension.</li>
        <li>Enable Developer Mode and load the unpacked folder.</li>
        <li>Run the backend on your local machine.</li>
        <li>
          The extension connects to <code>localhost:5050</code>.
        </li>
      </ol>
    </section>
  );
}
