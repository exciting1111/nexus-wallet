import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronDown, Clock, Info, Settings, Sliders } from "lucide-react";
import { useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link } from "wouter";

// Mock Chart Data
const data = Array.from({ length: 40 }, (_, i) => ({
  time: i,
  value: 50000 + Math.random() * 5000 + (i * 100),
}));

export default function Swap() {
  const { theme } = useTheme();
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [orderType, setOrderType] = useState("Limit");

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 relative overflow-hidden font-sans transition-colors duration-500">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 border-b border-border/30 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Link href="/market">
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-full bg-[#F7931A] flex items-center justify-center text-white font-bold text-xs">
              ₿
            </div>
            <div>
              <div className="flex items-center gap-1 font-bold text-sm leading-none">
                BTC/USDT <ChevronDown className="w-3 h-3 text-muted-foreground" />
              </div>
              <div className="text-xs text-red-500 font-mono mt-0.5">-5.34%</div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <Clock className="w-4 h-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>
      </header>

      <div className="container max-w-md mx-auto px-0">
        {/* Chart Area */}
        <div className="h-[240px] w-full bg-card/20 relative group">
          <div className="absolute top-4 left-4 z-10">
            <div className="text-2xl font-mono font-bold">91,576.70</div>
            <div className="text-xs text-muted-foreground">≈ $91,576.70</div>
          </div>
          
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" hide />
              <YAxis domain={['auto', 'auto']} hide />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                  borderColor: 'transparent',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                itemStyle={{ color: theme === 'dark' ? '#F8FAFC' : '#1A202C' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="var(--primary)" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
          
          {/* Timeframe Selector */}
          <div className="absolute bottom-2 left-0 w-full flex justify-between px-4 text-[10px] text-muted-foreground font-medium">
            <span className="text-primary">15m</span>
            <span>1h</span>
            <span>4h</span>
            <span>1d</span>
            <span>1w</span>
            <span className="flex items-center gap-0.5">More <ChevronDown className="w-2 h-2" /></span>
          </div>
        </div>

        {/* Trading Interface */}
        <div className="p-4 grid grid-cols-12 gap-4">
          {/* Order Form (Left) */}
          <div className="col-span-7 space-y-4">
            {/* Buy/Sell Toggle */}
            <div className="flex bg-card/50 p-1 rounded-xl border border-border/50">
              <button 
                onClick={() => setSide("buy")}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                  side === "buy" 
                    ? "bg-green-500 text-white shadow-lg shadow-green-500/20" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Buy
              </button>
              <button 
                onClick={() => setSide("sell")}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                  side === "sell" 
                    ? "bg-red-500 text-white shadow-lg shadow-red-500/20" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Sell
              </button>
            </div>

            {/* Order Type */}
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1 text-sm font-medium cursor-pointer">
                {orderType} <ChevronDown className="w-3 h-3" />
              </div>
              <Info className="w-3 h-3 text-muted-foreground" />
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <div className="relative">
                <input 
                  type="text" 
                  defaultValue="91576.70"
                  className="w-full bg-card/50 border border-border/50 rounded-xl px-3 py-3 text-sm font-mono font-bold focus:outline-none focus:border-primary/50 transition-colors"
                />
                <span className="absolute right-3 top-3.5 text-xs text-muted-foreground font-medium">USDT</span>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Amount"
                  className="w-full bg-card/50 border border-border/50 rounded-xl px-3 py-3 text-sm font-mono font-bold focus:outline-none focus:border-primary/50 transition-colors"
                />
                <span className="absolute right-3 top-3.5 text-xs text-muted-foreground font-medium">BTC</span>
              </div>
            </div>

            {/* Slider */}
            <div className="px-1 py-2">
              <div className="h-1 bg-border rounded-full relative">
                <div className="absolute left-0 top-0 h-full w-1/3 bg-primary rounded-full" />
                <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-primary rounded-full shadow-sm" />
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-mono">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Available Balance */}
            <div className="flex justify-between text-xs text-muted-foreground font-medium px-1">
              <span>Avail</span>
              <span className="text-foreground">1,240.50 USDT</span>
            </div>

            {/* Action Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg transition-all ${
                side === "buy" 
                  ? "bg-green-500 shadow-green-500/25" 
                  : "bg-red-500 shadow-red-500/25"
              }`}
            >
              {side === "buy" ? "Buy BTC" : "Sell BTC"}
            </motion.button>
          </div>

          {/* Order Book (Right) */}
          <div className="col-span-5 space-y-1">
            <div className="flex justify-between text-[10px] text-muted-foreground mb-2 px-1">
              <span>Price</span>
              <span>Amount</span>
            </div>
            
            {/* Sells */}
            <div className="space-y-0.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={`sell-${i}`} className="flex justify-between text-[10px] font-mono relative h-5 items-center px-1 cursor-pointer hover:bg-card/50 rounded">
                  <div className="absolute right-0 top-0 h-full bg-red-500/10" style={{ width: `${Math.random() * 80}%` }} />
                  <span className="text-red-500 relative z-10">91,5{80 + i}</span>
                  <span className="text-muted-foreground relative z-10">0.4{i}</span>
                </div>
              ))}
            </div>

            {/* Current Price */}
            <div className="py-3 text-center">
              <div className="text-lg font-bold font-mono text-green-500">91,576.70</div>
              <div className="text-[10px] text-muted-foreground">≈ $91,576.70</div>
            </div>

            {/* Buys */}
            <div className="space-y-0.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={`buy-${i}`} className="flex justify-between text-[10px] font-mono relative h-5 items-center px-1 cursor-pointer hover:bg-card/50 rounded">
                  <div className="absolute right-0 top-0 h-full bg-green-500/10" style={{ width: `${Math.random() * 80}%` }} />
                  <span className="text-green-500 relative z-10">91,5{70 - i}</span>
                  <span className="text-muted-foreground relative z-10">0.8{i}</span>
                </div>
              ))}
            </div>
            
            {/* Depth Select */}
            <div className="flex justify-end mt-2">
               <div className="flex items-center gap-1 text-[10px] text-muted-foreground bg-card/50 px-2 py-1 rounded border border-border/50">
                 0.01 <ChevronDown className="w-2 h-2" />
               </div>
            </div>
          </div>
        </div>

        {/* Open Orders */}
        <div className="mt-2 px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm">Open Orders (0)</h3>
            <Sliders className="w-4 h-4 text-muted-foreground" />
          </div>
          
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground/50 space-y-3 bg-card/20 rounded-2xl border border-border/30 border-dashed">
            <div className="w-12 h-12 rounded-full bg-card/50 flex items-center justify-center">
              <Info className="w-6 h-6" />
            </div>
            <p className="text-xs font-medium">No open orders</p>
          </div>
        </div>
      </div>
    </div>
  );
}
