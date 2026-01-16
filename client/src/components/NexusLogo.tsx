import { motion } from "framer-motion";

export default function NexusLogo({ className = "w-12 h-12", animated = false }: { className?: string, animated?: boolean }) {
  return (
    <div className={`${className} relative flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="nexus-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" /> {/* Electric Purple */}
            <stop offset="100%" stopColor="#10B981" /> {/* Aurora Green */}
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Path 1: Left Vertical */}
        <motion.path
          d="M25 20 L25 80 L45 80 L45 50 Z"
          fill="url(#nexus-gradient)"
          filter="url(#glow)"
          initial={animated ? { opacity: 0, pathLength: 0 } : undefined}
          animate={animated ? { opacity: 1, pathLength: 1 } : undefined}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
        {/* Path 2: Diagonal */}
        <motion.path
          d="M25 20 L75 80 L75 50 L25 20 Z"
          fill="url(#nexus-gradient)"
          opacity="0.8"
          initial={animated ? { opacity: 0, pathLength: 0 } : undefined}
          animate={animated ? { opacity: 0.8, pathLength: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
        />
        
        {/* Path 3: Right Vertical */}
        <motion.path
          d="M75 20 L75 80 L55 20 L75 20 Z"
          fill="url(#nexus-gradient)"
          filter="url(#glow)"
          initial={animated ? { opacity: 0, pathLength: 0 } : undefined}
          animate={animated ? { opacity: 1, pathLength: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
