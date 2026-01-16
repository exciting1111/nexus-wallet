import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Gamepad2, Globe, Heart, LayoutGrid, Search, Sparkles, Wallet } from "lucide-react";
import { useState } from "react";

// Mock Data
const banners = [
  { id: 1, title: "Nexus Launchpad", subtitle: "Early access to top tier projects", color: "from-blue-600 to-purple-600" },
  { id: 2, title: "DeFi Summer 2.0", subtitle: "Yield farming made simple", color: "from-green-500 to-emerald-700" },
  { id: 3, title: "NFT Marketplace", subtitle: "Trade rare digital collectibles", color: "from-orange-500 to-red-600" },
];

const categories = [
  { id: "all", label: "All", icon: LayoutGrid },
  { id: "defi", label: "DeFi", icon: Wallet },
  { id: "gamefi", label: "GameFi", icon: Gamepad2 },
  { id: "social", label: "Social", icon: Globe },
];

const dapps = [
  { id: 1, name: "Uniswap", category: "DeFi", description: "Swap, earn, and build on the leading decentralized crypto trading protocol.", icon: "🦄", favorite: true, promoted: false },
  { id: 2, name: "Aave", category: "DeFi", description: "Open source liquidity protocol to earn interest on deposits and borrow assets.", icon: "👻", favorite: true, promoted: false },
  { id: 3, name: "OpenSea", category: "NFT", description: "The world's first and largest web3 marketplace for NFTs and crypto collectibles.", icon: "🌊", favorite: false, promoted: true },
  { id: 4, name: "Lens Protocol", category: "Social", description: "The social layer for Web3. Own your digital roots.", icon: "🌿", favorite: false, promoted: false },
  { id: 5, name: "Axie Infinity", category: "GameFi", description: "Battle, collect, and earn in this blockchain-based game universe.", icon: "👾", favorite: false, promoted: false },
  { id: 6, name: "Curve", category: "DeFi", description: "Deep on-chain liquidity using advanced bonding curves.", icon: "🌈", favorite: true, promoted: false },
];

export default function Discover() {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDapps = dapps.filter(dapp => 
    (activeCategory === "all" || dapp.category.toLowerCase() === activeCategory) &&
    (dapp.name.toLowerCase().includes(searchQuery.toLowerCase()) || dapp.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const favoriteDapps = dapps.filter(dapp => dapp.favorite);

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 relative overflow-hidden font-sans transition-colors duration-500">
      {/* Ambient Background */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ opacity: theme === 'dark' ? [0.1, 0.3, 0.1] : [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity } as any}
          className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ opacity: theme === 'dark' ? [0.1, 0.2, 0.1] : [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 } as any}
          className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]" 
        />
      </div>

      <div className="relative z-10 container max-w-md mx-auto px-4 pt-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
              <Compass className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-wide">Discover</h1>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/50">
            <Sparkles className="w-5 h-5 text-yellow-500" />
          </Button>
        </header>

        {/* Search Bar */}
        <div className="relative mb-6 group">
          <div className="absolute inset-0 bg-primary/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative bg-card/50 backdrop-blur-md border border-border/50 rounded-xl flex items-center px-4 py-3 shadow-lg focus-within:border-primary/50 transition-colors">
            <Search className="w-5 h-5 text-muted-foreground mr-3" />
            <Input 
              placeholder="Search DApps, tokens, NFTs..." 
              className="border-0 bg-transparent p-0 h-auto focus-visible:ring-0 placeholder:text-muted-foreground/70"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Banners Carousel */}
        <div className="mb-8 overflow-x-auto scrollbar-hide flex gap-4 snap-x snap-mandatory pb-4">
          {banners.map((banner) => (
            <motion.div
              key={banner.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`min-w-[280px] h-[140px] rounded-2xl bg-gradient-to-br ${banner.color} p-5 flex flex-col justify-between shadow-lg snap-center cursor-pointer relative overflow-hidden group`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:translate-x-5 transition-transform duration-500" />
              
              <div className="relative z-10">
                <div className="bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-md inline-block mb-2">
                  FEATURED
                </div>
                <h3 className="text-white font-bold text-lg leading-tight">{banner.title}</h3>
                <p className="text-white/80 text-xs mt-1 max-w-[80%]">{banner.subtitle}</p>
              </div>
              
              <div className="relative z-10 flex justify-end">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Favorites Section */}
        {favoriteDapps.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500 fill-red-500" /> Favorites
              </h2>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {favoriteDapps.map((dapp) => (
                <motion.div
                  key={dapp.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-card border border-border/50 shadow-sm flex items-center justify-center text-2xl group-hover:border-primary/50 group-hover:shadow-primary/20 transition-all">
                    {dapp.icon}
                  </div>
                  <span className="text-xs font-medium text-center truncate w-full">{dapp.name}</span>
                </motion.div>
              ))}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-2xl bg-card/50 border border-dashed border-border flex items-center justify-center text-muted-foreground group-hover:border-primary/50 group-hover:text-primary transition-all">
                  <span className="text-xl">+</span>
                </div>
                <span className="text-xs font-medium text-muted-foreground text-center">Add</span>
              </motion.div>
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                activeCategory === cat.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                  : "bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              <cat.icon className="w-3.5 h-3.5" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* DApp List */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Recommended</h2>
          
          {filteredDapps.map((dapp, i) => (
            <motion.div
              key={dapp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 } as any}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-card/40 border border-border/50 backdrop-blur-sm hover:bg-card/60 hover:border-primary/30 transition-all cursor-pointer group relative overflow-hidden"
            >
              {dapp.promoted && (
                <div className="absolute top-0 right-0 bg-yellow-500/20 text-yellow-500 text-[9px] font-bold px-2 py-0.5 rounded-bl-lg">
                  AD
                </div>
              )}
              
              <div className="w-12 h-12 rounded-xl bg-card border border-border/50 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                {dapp.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bold text-sm truncate">{dapp.name}</h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground font-medium">
                    {dapp.category}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1">{dapp.description}</p>
              </div>

              <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
