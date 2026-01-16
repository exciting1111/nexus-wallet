import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { Award, BookOpen, ChevronRight, Copy, CreditCard, Fuel, Globe, LogOut, Moon, Settings, Shield, Sun, Wallet, Zap } from "lucide-react";
import { useState } from "react";

// Mock Badges
const badges = [
  { id: 1, name: "Early Adopter", icon: "🚀", color: "from-blue-500 to-cyan-500" },
  { id: 2, name: "DeFi Whale", icon: "🐋", color: "from-purple-500 to-pink-500" },
  { id: 3, name: "NFT Collector", icon: "🎨", color: "from-orange-500 to-red-500" },
  { id: 4, name: "Governance", icon: "⚖️", color: "from-green-500 to-emerald-500" },
];

export default function Profile() {
  const { theme, setTheme } = useTheme();
  const [gaslessEnabled, setGaslessEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 relative overflow-hidden font-sans transition-colors duration-500">
      {/* Ambient Background */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ opacity: theme === 'dark' ? [0.1, 0.3, 0.1] : [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity } as any}
          className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" 
        />
      </div>

      <div className="relative z-10 container max-w-md mx-auto px-4 pt-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-bold tracking-wide">Profile</h1>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/50">
            <Settings className="w-5 h-5" />
          </Button>
        </header>

        {/* Soulbound ID Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="relative w-full aspect-[1.6/1] rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-white/10 shadow-2xl overflow-hidden mb-8 group perspective-1000"
        >
          {/* Holographic Effect */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-br from-transparent via-primary/20 to-transparent rotate-45 animate-shimmer pointer-events-none" />
          
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-600 p-[2px]">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" className="w-full h-full" />
                  </div>
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg">Alex.eth</h2>
                  <div className="flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded-full w-fit">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-white/80">0x12...34</span>
                    <Copy className="w-3 h-3 text-white/50 ml-1 cursor-pointer hover:text-white" />
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                <span className="text-[10px] text-white/60 block text-center">Reputation</span>
                <span className="text-lg font-bold text-primary font-mono">850</span>
              </div>
            </div>

            <div className="flex justify-between items-end">
              <div className="flex gap-2">
                <div className="w-8 h-5 rounded bg-white/10 border border-white/5" />
                <div className="w-12 h-5 rounded bg-white/10 border border-white/5" />
              </div>
              <div className="text-right">
                <div className="text-[10px] text-white/60 uppercase tracking-widest mb-1">Nexus ID</div>
                <div className="font-mono text-white/90 tracking-widest">8821 0092 1129</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Badges Wall */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4" /> Achievements
            </h3>
            <span className="text-xs text-primary cursor-pointer hover:underline">View All</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${badge.color} p-[1px] shadow-lg`}>
                  <div className="w-full h-full rounded-2xl bg-card/90 backdrop-blur-sm flex items-center justify-center text-2xl group-hover:bg-transparent transition-colors duration-300">
                    {badge.icon}
                  </div>
                </div>
                <span className="text-[10px] font-medium text-center leading-tight">{badge.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gas Station */}
        <div className="mb-8 bg-card/30 rounded-2xl p-5 border border-border/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Fuel className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Gas Station</h3>
              <p className="text-xs text-muted-foreground">Pay gas fees with any token</p>
            </div>
            <div className="ml-auto">
              <Switch checked={gaslessEnabled} onCheckedChange={setGaslessEnabled} />
            </div>
          </div>
          
          {gaslessEnabled && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="bg-background/50 rounded-xl p-3 flex items-center justify-between border border-border/30"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 text-xs font-bold">
                  $
                </div>
                <span className="text-xs font-medium">Paying with USDT</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </motion.div>
          )}
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[
            { icon: Shield, label: "Security", desc: "2FA & Recovery" },
            { icon: BookOpen, label: "Address Book", desc: "Manage contacts" },
            { icon: Globe, label: "Language", desc: "English" },
            { icon: Wallet, label: "WalletConnect", desc: "Connected apps" },
          ].map((item) => (
            <motion.button
              key={item.label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-start p-4 rounded-2xl bg-card/40 border border-border/50 hover:bg-card/60 hover:border-primary/30 transition-all text-left"
            >
              <item.icon className="w-5 h-5 text-muted-foreground mb-3" />
              <span className="font-bold text-sm">{item.label}</span>
              <span className="text-[10px] text-muted-foreground">{item.desc}</span>
            </motion.button>
          ))}
        </div>

        {/* Theme Toggle & Logout */}
        <div className="space-y-3">
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-card/20 border border-border/30 hover:bg-card/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <span className="font-medium text-sm">Appearance</span>
            </div>
            <span className="text-xs text-muted-foreground capitalize">{theme} Mode</span>
          </button>

          <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl text-red-500 hover:bg-red-500/10 transition-colors font-medium text-sm">
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
