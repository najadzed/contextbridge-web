import Navbar from "../../components/Navbar";
import { FiDownload, FiFolder, FiChrome, FiVideo, FiCpu, FiCheckCircle } from "react-icons/fi";

export default function InstallPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-8 md:px-20 py-14">
        <h1 className="text-4xl font-bold mb-10 tracking-tight">
          🚀 Install & Setup Guide
        </h1>

        <div className="space-y-10">
          <GuideStep
            number="1"
            icon={<FiDownload className="text-blue-400" size={24} />}
            title="Download the Extension ZIP"
            desc="Get the latest version of the ContextBridge Chrome extension."
          />

          <GuideStep
            number="2"
            icon={<FiChrome className="text-blue-400" size={24} />}
            title="Open chrome://extensions"
            desc="Paste it in your Chrome URL bar and press Enter."
          />

          <GuideStep
            number="3"
            icon={<FiCpu className="text-blue-400" size={24} />}
            title="Enable Developer Mode"
            desc="Top-right corner → toggle on 'Developer Mode'."
          />

          <GuideStep
            number="4"
            icon={<FiFolder className="text-blue-400" size={24} />}
            title="Click 'Load Unpacked'"
            desc="Choose the extracted extension folder from your computer."
          />

          <GuideStep
            number="5"
            icon={<FiCheckCircle className="text-blue-400" size={24} />}
            title="Run the backend on your machine"
            desc="Start the local Go backend to allow file fetching & search."
          />

          <GuideStep
            number="6"
            icon={<FiCheckCircle className="text-green-400" size={24} />}
            title="Done! Extension connects automatically"
            desc="You can now use Fetch, Search, and File Tabs inside ChatGPT."
          />
        </div>

        {/* Tutorial Video Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-semibold mb-4 flex items-center gap-3">
            <FiVideo size={28} className="text-red-400" /> Full Tutorial Video
          </h2>

          <p className="text-gray-400 mb-6">
            Watch how to install, setup, and use ContextBridge in under 60 seconds.
          </p>

          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-700">
            <iframe
              className="w-full h-[420px]"
              src="https://res.cloudinary.com/divbfrdtu/video/upload/v1764347752/Black_and_White_Simple_Drink_Restaurant_Promotion_Video_wfkpgr.mp4" // replace with your video URL
              title="ContextBridge Setup Tutorial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

type StepProps = {
  number: string;
  title: string;
  desc: string;
  icon: any;
};

function GuideStep({ number, title, desc, icon }: StepProps) {
  return (
    <div className="flex items-start gap-4">
      {/* Number + Icon */}
      <div className="flex flex-col items-center">
        <div className="text-blue-400 text-xl font-bold">{number}</div>
        <div className="mt-2">{icon}</div>
      </div>

      {/* Text */}
      <div>
        <div className="text-xl font-semibold">{title}</div>
        <div className="text-gray-400 mt-1 text-sm">{desc}</div>
      </div>
    </div>
  );
}
