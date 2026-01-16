import { useLocation } from "wouter";
import { Home, BarChart2, ArrowRightLeft, User } from "lucide-react";
import { motion } from "framer-motion";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: BarChart2, label: "Market", path: "/market" },
    { icon: ArrowRightLeft, label: "Swap", path: "/swap" },
    { icon: User, label: "Profile", path: "/profile" }, // Placeholder for now
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans selection:bg-primary/30 transition-colors duration-500 pb-20">
      {children}

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 bg-gradient-to-t from-background via-background/95 to-transparent">
        <nav className="mx-auto max-w-md bg-card/80 backdrop-blur-xl border border-white/10 dark:border-white/5 rounded-2xl shadow-2xl shadow-black/20 flex justify-around items-center p-2 relative overflow-hidden">
          {/* Glass shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
          
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className={`relative flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-300 ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-xl"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={`w-6 h-6 relative z-10 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
                <span className="text-[10px] font-medium mt-1 relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
