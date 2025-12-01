import Navbar from "../components/Navbar";
import GradientCard from "../components/GradientCard";
import FeedbackSection from "../components/FeedbackSection";

export default function HomePage() {
  return (
    <div className="relative">
      <Navbar />

      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 -z-10">
        <div className="bg-gradient-to-b from-[#111317] to-[#0d0f12] w-full h-full" />
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[650px] h-[330px] bg-blue-600/20 blur-[150px] rounded-full" />
      </div>

      {/* HERO SECTION */}
      <section className="px-6 pt-28 pb-20 text-center">
        {/* BRAND BADGE */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
          <img src="/logo.png" className="w-5 h-5" />
          <span className="text-sm text-gray-300">ContextBridge</span>
        </div>

        {/* ANIMATED HEADING */}
        <h1 className="text-6xl font-extrabold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-300 bg-clip-text text-transparent animate-text">
            Connect ChatGPT to Your Local Codebase
          </span>
        </h1>

        {/* SUBTITLE */}
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
          Securely bridge ChatGPT with your local files. Read, search, navigate,
          and understand entire codebases — without uploading anything to the cloud.
        </p>

        {/* CTA BUTTON */}
        <a
          href="/downloads"
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold shadow-lg shadow-blue-700/20 transition-all"
        >
          Download Now
        </a>
      </section>

      {/* WHAT IS CONTEXTBRIDGE */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-10 shadow-xl">
          <h2 className="text-3xl font-bold mb-4">What is ChatGPT ContextBridge?</h2>

          <p className="text-gray-300 leading-relaxed mb-4">
            ContextBridge is a browser extension that allows ChatGPT to read your local
            project files — completely securely and privately. It enhances ChatGPT by
            giving it access to your real codebase, enabling debugging, refactoring,  
            file navigation, and understanding of large projects.
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            When ChatGPT mentions a filename, the extension automatically detects it,
            fetches the file from your machine, and shows it in a beautiful floating
            editor inside ChatGPT. No uploads. No external servers. Everything stays local.
          </p>

          <h3 className="font-semibold text-xl mt-6 mb-3">Key Benefits</h3>
          <ul className="space-y-2 text-gray-400">
            <li>• Your code never leaves your device — 100% private</li>
            <li>• Fetch and preview files instantly with one click</li>
            <li>• Real-time understanding of your project structure</li>
            <li>• Multi-file tabs, syntax highlight, and quick navigation</li>
            <li>• Built-in Command Palette (Ctrl+P) to search your project</li>
          </ul>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="px-6 pb-24">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          Why ContextBridge?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          <GradientCard>
            <h3 className="text-lg font-semibold mb-2">100% Private</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your code stays on your machine. No servers. No cloud uploads.
            </p>
          </GradientCard>

          <GradientCard>
            <h3 className="text-lg font-semibold mb-2">Instant Access</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Open any file in your project instantly — directly inside ChatGPT.
            </p>
          </GradientCard>

          <GradientCard>
            <h3 className="text-lg font-semibold mb-2">Real-Time Understanding</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              ChatGPT gains actual project context for accurate debugging and editing.
            </p>
          </GradientCard>

        </div>
      </section>

      {/* DEMO VIDEO SECTION */}
      <section className="px-6 py-24">
        <h2 className="text-3xl font-semibold text-center mb-6">
          See ContextBridge in Action
        </h2>

        <p className="text-gray-400 text-center mb-10">
          Quick preview of how the extension connects ChatGPT with local files.
        </p>

        <div className="max-w-4xl mx-auto bg-[#14171c] rounded-xl shadow-2xl border border-white/5 overflow-hidden">
          <video
            src="https://res.cloudinary.com/divbfrdtu/video/upload/v1764356104/Untitled_design_fm4x44.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full"
          />
        </div>
      </section>

      {/* FEEDBACK SECTION */}
      <FeedbackSection />
    </div>
  );
}
