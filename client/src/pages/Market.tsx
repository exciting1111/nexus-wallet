import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Search, Star, TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

// Mock Data
const marketData = [
  { symbol: "BTC/USDT", price: "91,576.7", change: "-3.76%", isUp: false, favorite: true },
  { symbol: "ETH/USDT", price: "3,038.2", change: "-1.76%", isUp: false, favorite: true },
  { symbol: "SOL/USDT", price: "134.27", change: "+2.76%", isUp: true, favorite: true },
  { symbol: "BNB/USDT", price: "338.2", change: "-4.71%", isUp: false, favorite: true },
  { symbol: "XRP/USDT", price: "0.62", change: "+1.23%", isUp: true, favorite: false },
  { symbol: "ADA/USDT", price: "0.45", change: "+0.89%", isUp: true, favorite: false },
  { symbol: "DOGE/USDT", price: "0.12", change: "-2.15%", isUp: false, favorite: false },
];

const categories = ["Favorites", "New", "Perpetual", "Spot"];

export default function Market() {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState("Favorites");

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 relative overflow-hidden font-sans transition-colors duration-500">
      {/* Ambient Background */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ opacity: theme === 'dark' ? [0.2, 0.4, 0.2] : [0.1, 0.2, 0.1] }}
          transition={{ duration: 5, repeat: Infinity } as any}
          className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" 
        />
      </div>

      <div className="relative z-10 container max-w-md mx-auto px-4 pt-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/50">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-lg font-bold tracking-wide">Market</h1>
          <div className="w-10" /> {/* Spacer */}
        </header>

        {/* Search Bar */}
        <div className="relative mb-6 group">
          <div className="absolute inset-0 bg-primary/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative bg-card/50 backdrop-blur-md border border-border/50 rounded-xl flex items-center px-4 py-3 shadow-lg">
            <Search className="w-5 h-5 text-muted-foreground mr-3" />
            <Input 
              placeholder="Search assets" 
              className="border-0 bg-transparent p-0 h-auto focus-visible:ring-0 placeholder:text-muted-foreground/70"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm font-medium whitespace-nowrap transition-colors relative px-1 py-1 ${
                activeCategory === cat ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div 
                  layoutId="category-indicator"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Market List */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Top Assets</h2>
          
          <AnimatePresence mode="popLayout">
            {marketData.map((item, i) => (
              <Link key={item.symbol} href="/swap">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 } as any}
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-between p-4 rounded-2xl bg-card/40 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all cursor-pointer group mb-3 shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-chart-3/20 flex items-center justify-center text-xs font-bold">
                        {item.symbol.split('/')[0][0]}
                      </div>
                      {item.favorite && (
                        <div className="absolute -top-1 -right-1 bg-card rounded-full p-0.5 border border-border shadow-sm">
                          <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{item.symbol}</h3>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5">Vol 2.4B</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono font-bold text-sm mb-1">{item.price}</div>
                    <div className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${
                      item.isUp 
                        ? "bg-green-500/10 text-green-500" 
                        : "bg-red-500/10 text-red-500"
                    }`}>
                      {item.isUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {item.change}
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </AnimatePresence>
        </div>

        {/* Add Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-6 py-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
        >
          <span>Add Favorites</span>
        </motion.button>
      </div>
    </div>
  );
}
