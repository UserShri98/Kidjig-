import { Zap, ChevronRight, Check } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="text-center max-w-5xl px-4">
        <div className="inline-flex items-center space-x-2 bg-white/5 rounded-full px-4 py-2 mb-8">
          <Zap className="text-yellow-400 w-4 h-4" />
          <span className="text-sm text-gray-300">
            Unified API for 100+ AI Models
          </span>
        </div>

        <h1 className="text-6xl font-bold mb-6">
          <span className="block">Enterprise</span>
          <span className="text-purple-400">AI Gateway</span>
        </h1>

        <p className="text-gray-400 mb-10">
          Unify, secure, and scale AI infrastructure with a single API.
        </p>

        <div className="flex justify-center gap-4">
          <button className="px-8 py-4 bg-white text-black rounded-full flex items-center gap-2">
            Get Started <ChevronRight />
          </button>
          <button className="px-8 py-4 border rounded-full">
            Schedule Demo
          </button>
        </div>

        <div className="mt-12 flex justify-center gap-6 text-sm">
          {["Internal", "OpenAI", "Meta AI"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="text-green-400 w-4 h-4" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
