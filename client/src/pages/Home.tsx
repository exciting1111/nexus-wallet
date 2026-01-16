import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useLocation } from "wouter";
import { 
  ArrowRightLeft, 
  ArrowUpRight, 
  Download, 
  Gamepad2, 
  LayoutGrid, 
  Moon, 
  MoreHorizontal, 
  ScanLine, 
  Search, 
  ShoppingBag, 
  Sparkles, 
  Sun, 
  Wallet, 
  Zap 
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    } as any
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    } as any
  }
};

// 3D Card Component
function ParallaxCard({ children, className }: { children: React.ReactNode, className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function onMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - left - width / 2);
    y.set(event.clientY - top - height / 2);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const rotateX = useTransform(mouseY, [-200, 200], [5, -5]);
  const rotateY = useTransform(mouseX, [-200, 200], [-5, 5]);

  return (
    <motion.div
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 } as any}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 relative overflow-hidden font-sans selection:bg-primary/30 transition-colors duration-500">
      {/* Ambient Background Effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: theme === 'dark' ? [0.3, 0.5, 0.3] : [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" } as any}
          className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" } as any}
          className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-chart-3/20 rounded-full blur-[100px] opacity-30" 
        />
        <div className="absolute top-[20%] left-[10%] w-[200px] h-[200px] bg-chart-2/10 rounded-full blur-[80px] opacity-20" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container max-w-md mx-auto px-4 pt-6"
      >
        {/* Header */}
        <motion.header variants={itemVariants} className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 180 }}
              transition={{ duration: 0.5 } as any}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-chart-3 p-[2px] cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full" />
              </div>
            </motion.div>
            <div>
              <p className="text-xs text-muted-foreground">Welcome back</p>
              <h2 className="font-bold text-sm tracking-wide">Alex.eth</h2>
            </div>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              className="rounded-full bg-card/50 backdrop-blur-md border border-border/50 hover:bg-accent/50 text-foreground transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.2 } as any}
                >
                  {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </motion.div>
              </AnimatePresence>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-card/50 backdrop-blur-md border border-border/50 hover:bg-accent/50 text-foreground relative transition-colors">
              <div className="absolute top-2 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
              <Sparkles className="w-5 h-5" />
            </Button>
          </div>
        </motion.header>

        {/* Total Assets Card */}
        <motion.section variants={itemVariants} className="mb-8 relative group perspective-1000">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-chart-3 to-primary rounded-3xl opacity-30 blur group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <ParallaxCard className="relative border-0 bg-gradient-to-br from-primary/90 to-primary/60 dark:from-card/80 dark:to-card/40 backdrop-blur-xl overflow-hidden rounded-3xl shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/20 to-transparent dark:from-primary/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
            
            <CardContent className="p-6 relative z-10">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm text-primary-foreground/80 dark:text-muted-foreground font-medium tracking-wider uppercase">Total Assets</span>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-1 text-primary-foreground bg-white/20 dark:text-chart-2 dark:bg-chart-2/10 px-2 py-1 rounded-full text-xs font-bold cursor-pointer backdrop-blur-sm"
                >
                  <ArrowUpRight className="w-3 h-3" />
                  <span>+2.5%</span>
                </motion.div>
              </div>
              
              <div className="mb-8">
                <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-lg">
                  <span className="text-2xl align-top opacity-70 mr-1">¥</span>
                  128,450.00
                </h1>
                <p className="text-xs text-primary-foreground/80 dark:text-muted-foreground mt-1">≈ $17,840.28 USD</p>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[
                  { icon: Download, label: "Deposit" },
                  { icon: ArrowRightLeft, label: "Transfer" },
                  { icon: Zap, label: "Flash", link: "/market" },
                  { icon: Wallet, label: "Receive" }
                ].map((action, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => action.link && setLocation(action.link)}
                    className="flex flex-col items-center gap-2 group/btn cursor-pointer relative z-50"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 dark:bg-white/5 dark:border-white/10 flex items-center justify-center group-hover/btn:bg-white/20 dark:group-hover/btn:bg-primary/20 transition-all duration-300 shadow-lg shadow-black/10 relative overflow-hidden">
                      <motion.div 
                        className="absolute inset-0 bg-white/20"
                        initial={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.5, opacity: 1 }}
                        transition={{ duration: 0.4 } as any}
                      />
                      <action.icon className="w-5 h-5 text-white transition-colors relative z-10" />
                    </div>
                    <span className="text-[10px] font-medium text-primary-foreground/80 dark:text-muted-foreground group-hover/btn:text-white transition-colors">{action.label}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </ParallaxCard>
        </motion.section>

        {/* Recent Apps */}
        <motion.section variants={itemVariants} className="mb-8">
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="font-bold text-lg tracking-tight">Recent Apps</h3>
            <Button variant="link" className="text-xs text-primary h-auto p-0 hover:text-primary/80">View All</Button>
          </div>
          
          <ScrollArea className="w-full whitespace-nowrap pb-2">
            <div className="flex w-max space-x-4 px-1">
              {[
                { name: "Koco Mall", icon: ShoppingBag, color: "bg-blue-500" },
                { name: "Alpha Game", icon: Gamepad2, color: "bg-purple-500" },
                { name: "DeFi Helper", icon: Sparkles, color: "bg-emerald-500" },
                { name: "NFT Market", icon: LayoutGrid, color: "bg-pink-500" },
                { name: "More", icon: MoreHorizontal, color: "bg-zinc-700" },
              ].map((app, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className={`w-14 h-14 rounded-2xl ${app.color}/10 border border-border/50 flex items-center justify-center transition-transform duration-300 relative overflow-hidden bg-card/50 backdrop-blur-sm`}>
                    <div className={`absolute inset-0 ${app.color}/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    <app.icon className={`w-6 h-6 ${app.color.replace('bg-', 'text-')} relative z-10`} />
                  </div>
                  <span className="text-[10px] font-medium text-muted-foreground group-hover:text-foreground transition-colors">{app.name}</span>
                </motion.div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="hidden" />
          </ScrollArea>
        </motion.section>

        {/* Hot Recommendations */}
        <motion.section variants={itemVariants} className="mb-8">
          <h3 className="font-bold text-lg tracking-tight mb-4 px-1">Trending</h3>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full aspect-[2/1] rounded-3xl overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-indigo-900 z-0" />
            <img 
              src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop" 
              alt="Banner" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
            
            <div className="absolute bottom-0 left-0 p-5 z-20 w-full">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-md bg-primary/80 backdrop-blur-sm text-[10px] font-bold text-white uppercase tracking-wider">New</span>
                <span className="text-xs text-blue-200 font-medium">Koco E-commerce</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-1 leading-tight">Exclusive Benefits for New Users!</h4>
              <p className="text-xs text-gray-300 mb-3 line-clamp-1">Join now to claim your welcome package worth $50.</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full bg-white text-black hover:bg-white/90 font-bold text-xs h-8 px-4 shadow-lg shadow-white/10 flex items-center justify-center"
              >
                Join Now
              </motion.button>
            </div>
            
            {/* 3D Floating Element Decoration */}
            <motion.div 
              animate={{ 
                y: [0, -10, 0],
                rotate: [12, 15, 12]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" } as any}
              className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl rotate-12 shadow-2xl shadow-blue-500/30 z-10 flex items-center justify-center border border-white/20 backdrop-blur-md"
            >
              <span className="text-2xl font-black text-white italic">K</span>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Assets List */}
        <motion.section variants={itemVariants} className="mb-4">
          <h3 className="font-bold text-lg tracking-tight mb-4 px-1">My Assets</h3>
          <div className="space-y-3">
            {[
              { symbol: "USDT", name: "Tether", amount: "128,450.00", value: "¥ 128,450.00", icon: "https://cryptologos.cc/logos/tether-usdt-logo.png?v=029" },
              { symbol: "ETH", name: "Ethereum", amount: "12.5", value: "¥ 32,980.00", icon: "https://cryptologos.cc/logos/ethereum-eth-logo.png?v=029" },
              { symbol: "BTC", name: "Bitcoin", amount: "0.05", value: "¥ 15,420.00", icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=029" },
            ].map((asset, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-between p-4 rounded-2xl bg-card/40 border border-border/50 hover:bg-card/60 transition-colors cursor-pointer group backdrop-blur-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/50 p-1.5 flex items-center justify-center">
                    <img src={asset.icon} alt={asset.symbol} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{asset.symbol}</h4>
                    <p className="text-xs text-muted-foreground">{asset.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-sm">{asset.value}</h4>
                  <p className="text-xs text-muted-foreground">{asset.amount} {asset.symbol}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </motion.div>

      {/* Floating Bottom Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 20 } as any}
          className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-full p-1.5 shadow-2xl shadow-black/20 dark:shadow-black/50 flex justify-between items-center"
        >
          {[
            { id: "home", icon: LayoutGrid, label: "Home" },
            { id: "discover", icon: Search, label: "Discover" },
            { id: "swap", icon: ArrowRightLeft, label: "Swap", main: true },
            { id: "wallet", icon: Wallet, label: "Wallet" },
            { id: "profile", icon: ScanLine, label: "Me" },
          ].map((item) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              whileTap={{ scale: 0.9 }}
              className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                item.main 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/40 -translate-y-2" 
                  : activeTab === item.id 
                    ? "text-primary bg-primary/10" 
                    : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className={`w-5 h-5 ${item.main ? "w-6 h-6" : ""}`} />
              {activeTab === item.id && !item.main && (
                <motion.span 
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" 
                />
              )}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
