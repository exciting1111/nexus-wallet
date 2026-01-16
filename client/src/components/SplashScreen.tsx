import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import NexusLogo from "./NexusLogo";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<"singularity" | "fusion" | "resonance" | "warp">("singularity");

  useEffect(() => {
    // Sequence timing
    const t1 = setTimeout(() => setStage("fusion"), 800);
    const t2 = setTimeout(() => setStage("resonance"), 2000);
    const t3 = setTimeout(() => setStage("warp"), 3500);
    const t4 = setTimeout(onComplete, 4000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Stage 1: Singularity (The Spark) */}
      <AnimatePresence>
        {stage === "singularity" && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 20, opacity: 0 }}
            transition={{ duration: 0.8, ease: "circIn" }}
            className="w-2 h-2 bg-white rounded-full shadow-[0_0_50px_20px_rgba(255,255,255,0.8)]"
          />
        )}
      </AnimatePresence>

      {/* Stage 2 & 3: Fusion & Resonance (The Logo Formation) */}
      {(stage === "fusion" || stage === "resonance" || stage === "warp") && (
        <div className="relative flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: 180 }}
            animate={{ 
              scale: stage === "warp" ? 50 : 1, 
              opacity: stage === "warp" ? 0 : 1,
              rotate: 0 
            }}
            transition={{ 
              duration: stage === "warp" ? 0.5 : 1.2, 
              ease: stage === "warp" ? "circIn" : "backOut" 
            }}
            className="relative z-10"
          >
            <NexusLogo className="w-32 h-32" animated={true} />
            
            {/* Resonance Rings */}
            {stage === "resonance" && (
              <>
                <motion.div 
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 rounded-full border border-primary/50"
                />
                <motion.div 
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 1.5, delay: 0.2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full border border-secondary/50"
                />
              </>
            )}
          </motion.div>

          {/* Text Reveal with Glitch Effect */}
          {stage === "resonance" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center"
            >
              <h1 className="text-4xl font-bold tracking-[0.5em] text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-pulse">
                NEXUS
              </h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.5 }}
                className="text-xs text-white/50 tracking-widest mt-2 uppercase"
              >
                System Initialized
              </motion.p>
            </motion.div>
          )}
        </div>
      )}

      {/* Stage 4: Warp (The Transition) */}
      {stage === "warp" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-white"
        />
      )}
    </motion.div>
  );
}
