import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/contexts/ThemeContext";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowLeft, ArrowRightLeft, ArrowUpFromLine, Copy, Eye, EyeOff, PieChart, Search, Star, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { useState } from "react";
import { Area, AreaChart, Cell, Pie, ResponsiveContainer, Tooltip } from "recharts";
import { Link } from "wouter";

// Generate random sparkline data
const generateSparklineData = (isUp: boolean) => {
  const data = [];
  let value = 50;
  for (let i = 0; i < 20; i++) {
    const change = (Math.random() - 0.5) * 10;
    value += isUp ? change + 2 : change - 2; // Trend up or down
    data.push({ value });
  }
  return data;
};

// Mock Data with Sparkline
const marketData = [
  { symbol: "BTC/USDT", price: "91,576.7", change: "-3.76%", isUp: false, favorite: true, data: generateSparklineData(false) },
  { symbol: "ETH/USDT", price: "3,038.2", change: "-1.76%", isUp: false, favorite: true, data: generateSparklineData(false) },
  { symbol: "SOL/USDT", price: "134.27", change: "+2.76%", isUp: true, favorite: true, data: generateSparklineData(true) },
  { symbol: "BNB/USDT", price: "338.2", change: "-4.71%", isUp: false, favorite: true, data: generateSparklineData(false) },
  { symbol: "XRP/USDT", price: "0.62", change: "+1.23%", isUp: true, favorite: false, data: generateSparklineData(true) },
  { symbol: "ADA/USDT", price: "0.45", change: "+0.89%", isUp: true, favorite: false, data: generateSparklineData(true) },
  { symbol: "DOGE/USDT", price: "0.12", change: "-2.15%", isUp: false, favorite: false, data: generateSparklineData(false) },
];

const assetData = [
  { name: "USDT", value: 45230.00, color: "#22c55e" },
  { name: "BTC", value: 32100.50, color: "#F7931A" },
  { name: "ETH", value: 28450.20, color: "#627EEA" },
  { name: "SOL", value: 12500.80, color: "#14F195" },
  { name: "Others", value: 10168.50, color: "#888888" },
];

const categories = ["Favorites", "New", "Perpetual", "Spot"];

export default function Market() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<"market" | "assets">("market");
  const [activeCategory, setActiveCategory] = useState("Favorites");
  const [showBalance, setShowBalance] = useState(true);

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
        {/* Header with Enhanced Wallet Profile */}
        <header className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/50">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          
          <div className="flex items-center gap-3 px-2 py-1.5 pr-4 rounded-full bg-card/60 border border-border/50 backdrop-blur-md shadow-lg cursor-pointer hover:bg-card/80 transition-all group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 p-[2px]">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" className="w-full h-full" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold leading-none group-hover:text-primary transition-colors">Alex.eth</span>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-muted-foreground leading-none">0x12...34</span>
              </div>
            </div>
          </div>

          <div className="w-10" /> {/* Spacer */}
        </header>

        {/* CEX Action Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { icon: ArrowDownToLine, label: "Deposit", color: "text-green-500" },
            { icon: ArrowUpFromLine, label: "Withdraw", color: "text-red-500" },
            { icon: ArrowRightLeft, label: "Transfer", color: "text-blue-500" },
          ].map((action) => (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center justify-center gap-2 py-3 rounded-2xl bg-card/40 border border-border/50 backdrop-blur-sm hover:bg-card/60 hover:border-primary/30 transition-all"
            >
              <div className={`w-10 h-10 rounded-full bg-card flex items-center justify-center shadow-sm ${action.color}`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{action.label}</span>
            </motion.button>
          ))}
        </div>

        {/* View Tabs */}
        <div className="flex p-1 bg-card/30 rounded-xl mb-6 backdrop-blur-sm border border-border/30">
          <button
            onClick={() => setActiveTab("market")}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === "market" 
                ? "bg-background shadow-sm text-foreground" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Market
          </button>
          <button
            onClick={() => setActiveTab("assets")}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === "assets" 
                ? "bg-background shadow-sm text-foreground" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            My Assets
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "market" ? (
            <motion.div
              key="market"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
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
                <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-4">
                  <span>Asset</span>
                  <span className="text-right">Price / 24h</span>
                </div>
                
                {marketData.map((item, i) => (
                  <Link key={item.symbol} href="/swap">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 } as any}
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      whileTap={{ scale: 0.98 }}
                      className="grid grid-cols-12 items-center p-4 rounded-2xl bg-card/40 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all cursor-pointer group mb-3 shadow-sm hover:shadow-md"
                    >
                      {/* Asset Info */}
                      <div className="col-span-4 flex items-center gap-3">
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-chart-3/20 flex items-center justify-center text-xs font-bold shadow-inner border border-white/5">
                            {item.symbol.split('/')[0][0]}
                          </div>
                          {item.favorite && (
                            <div className="absolute -top-1 -right-1 bg-card rounded-full p-0.5 border border-border shadow-sm">
                              <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" />
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-sm">{item.symbol.split('/')[0]}</h3>
                          <p className="text-[10px] text-muted-foreground font-mono mt-0.5">/USDT</p>
                        </div>
                      </div>

                      {/* Sparkline Chart */}
                      <div className="col-span-4 h-8 px-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={item.data}>
                            <defs>
                              <linearGradient id={`gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={item.isUp ? "#22c55e" : "#ef4444"} stopOpacity={0.3}/>
                                <stop offset="95%" stopColor={item.isUp ? "#22c55e" : "#ef4444"} stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <Area 
                              type="monotone" 
                              dataKey="value" 
                              stroke={item.isUp ? "#22c55e" : "#ef4444"} 
                              strokeWidth={1.5}
                              fill={`url(#gradient-${i})`}
                              fillOpacity={1}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Price Info */}
                      <div className="col-span-4 text-right">
                        <div className="font-mono font-bold text-sm mb-1">{item.price}</div>
                        <div className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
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
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="assets"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Total Balance Card */}
              <div className="mb-6 p-6 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 border border-white/10 backdrop-blur-xl shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/30 transition-colors duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium uppercase tracking-wider">
                      <Wallet className="w-3.5 h-3.5" />
                      Total Balance
                    </div>
                    <button onClick={() => setShowBalance(!showBalance)} className="text-muted-foreground hover:text-foreground transition-colors">
                      {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                  
                  <div className="flex items-baseline gap-2 mb-4">
                    <h2 className="text-3xl font-bold font-mono tracking-tight">
                      {showBalance ? "$128,450.00" : "*******"}
                    </h2>
                    {showBalance && (
                      <span className="text-sm font-bold text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded-md">
                        +2.5%
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-background/30 rounded-xl p-3 border border-white/5">
                      <div className="text-[10px] text-muted-foreground mb-1">Spot</div>
                      <div className="font-mono font-bold text-sm">{showBalance ? "$45,230.00" : "****"}</div>
                    </div>
                    <div className="bg-background/30 rounded-xl p-3 border border-white/5">
                      <div className="text-[10px] text-muted-foreground mb-1">Futures</div>
                      <div className="font-mono font-bold text-sm">{showBalance ? "$83,220.00" : "****"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Asset Allocation Chart */}
              <div className="mb-6 bg-card/30 rounded-2xl p-4 border border-border/30">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-primary" /> Allocation
                </h3>
                <div className="h-[180px] w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={assetData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {assetData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.1)" />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: '8px', border: 'none' }}
                        itemStyle={{ color: '#fff', fontSize: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 ml-4">
                    {assetData.slice(0, 3).map((item) => (
                      <div key={item.name} className="flex items-center gap-2 text-xs">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-muted-foreground">{item.name}</span>
                        <span className="font-mono font-bold">{Math.round(item.value / 128450 * 100)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Asset List */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold mb-2">Your Assets</h3>
                {assetData.map((asset, i) => (
                  <motion.div
                    key={asset.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 } as any}
                    className="flex items-center justify-between p-4 rounded-2xl bg-card/40 border border-border/50 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm" style={{ backgroundColor: asset.color }}>
                        {asset.name[0]}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm">{asset.name}</h3>
                        <p className="text-[10px] text-muted-foreground">Available</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-sm">
                        {showBalance ? asset.value.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : "****"}
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {showBalance ? (asset.value / (asset.name === "USDT" ? 1 : 91500)).toFixed(4) : "****"} {asset.name}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
