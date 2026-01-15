import { useEffect } from "react";
import { Loader2, Code } from "lucide-react";

export const LoadingScreen = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2600);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#120022] to-[#001a2c] animate-gradient"></div>

      {/* Glass Card */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-10 py-12 rounded-2xl 
        bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_60px_rgba(168,85,247,0.35)]">

        {/* Icon */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-purple-500 blur-xl opacity-60 animate-pulse"></div>
          <div className="relative w-20 h-20 rounded-full flex items-center justify-center
            bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 shadow-xl">
            <Code className="text-white w-9 h-9" />
          </div>
        </div>

        {/* Text */}
        <h1 className="text-lg md:text-xl font-mono text-white tracking-widest">
          MY PORTFOLIO
        </h1>

        {/* Loader */}
        <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
      </div>

      {/* Animations */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-gradient {
          background-size: 300% 300%;
          animation: gradient 8s ease infinite;
        }
      `}</style>
    </div>
  );
};
