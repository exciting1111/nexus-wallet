import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronDown, Clock, Info, Settings, Sliders } from "lucide-react";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link } from "wouter";

// Generate more realistic chart data
const generateChartData = (points = 60) => {
  const data = [];
  let value = 91500;
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * 200;
    value += change;
    data.push({
      time: i,
      value: value,
      date: new Date(Date.now() - (points - i) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  }
  return data;
};

const timeframes = ["15m", "1h", "4h", "1d", "1w"];

export default function Swap() {
  const { theme } = useTheme();
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [orderType, setOrderType] = useState("Limit");
  const [activeTimeframe, setActiveTimeframe] = useState("1h");
  const [chartData, setChartData] = useState(generateChartData());
  const [hoverData, setHoverData] = useState<any>(null);

  const handleTimeframeChange = (tf: string) => {
    setActiveTimeframe(tf);
    // Simulate data refresh
    setChartData(generateChartData(tf === "1d" || tf === "1w" ? 30 : 60));
  };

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
            <div className="w-8 h-8 rounded-full bg-[#F7931A] flex items-center justify-center text-white font-bold text-xs shadow-md shadow-orange-500/20">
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
        <div className="h-[280px] w-full bg-card/20 relative group border-b border-border/30">
          {/* Chart Header Info */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none">
            <div className="text-2xl font-mono font-bold tracking-tight">
              {hoverData ? hoverData.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "91,576.70"}
            </div>
            <div className="text-xs text-muted-foreground flex gap-2">
              <span>≈ ${hoverData ? hoverData.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "91,576.70"}</span>
              {hoverData && <span className="text-primary">{hoverData.date}</span>}
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
              data={chartData}
              onMouseMove={(e) => {
                if (e.activePayload) {
                  setHoverData(e.activePayload[0].payload);
                }
              }}
              onMouseLeave={() => setHoverData(null)}
            >
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.3} />
              <XAxis dataKey="time" hide />
              <YAxis domain={['auto', 'auto']} hide />
              <Tooltip 
                content={<></>} // Custom tooltip handled by state
                cursor={{ stroke: 'var(--primary)', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="var(--primary)" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
          
          {/* Timeframe Selector */}
          <div className="absolute bottom-0 left-0 w-full flex justify-between px-4 py-2 bg-background/50 backdrop-blur-sm border-t border-border/10">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => handleTimeframeChange(tf)}
                className={`text-[10px] font-medium px-2 py-1 rounded-md transition-all ${
                  activeTimeframe === tf 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tf}
              </button>
            ))}
            <button className="text-[10px] text-muted-foreground font-medium px-2 py-1 flex items-center gap-0.5 hover:text-foreground">
              More <ChevronDown className="w-2 h-2" />
            </button>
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
              <div className="flex items-center gap-1 text-sm font-medium cursor-pointer hover:text-primary transition-colors">
                {orderType} <ChevronDown className="w-3 h-3" />
              </div>
              <Info className="w-3 h-3 text-muted-foreground" />
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <div className="relative group">
                <input 
                  type="text" 
                  defaultValue="91576.70"
                  className="w-full bg-card/50 border border-border/50 rounded-xl px-3 py-3 text-sm font-mono font-bold focus:outline-none focus:border-primary/50 focus:bg-card transition-all"
                />
                <span className="absolute right-3 top-3.5 text-xs text-muted-foreground font-medium group-focus-within:text-primary transition-colors">USDT</span>
              </div>
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Amount"
                  className="w-full bg-card/50 border border-border/50 rounded-xl px-3 py-3 text-sm font-mono font-bold focus:outline-none focus:border-primary/50 focus:bg-card transition-all"
                />
                <span className="absolute right-3 top-3.5 text-xs text-muted-foreground font-medium group-focus-within:text-primary transition-colors">BTC</span>
              </div>
            </div>

            {/* Slider */}
            <div className="px-1 py-2">
              <div className="h-1 bg-border/50 rounded-full relative cursor-pointer group">
                <div className="absolute left-0 top-0 h-full w-1/3 bg-primary rounded-full group-hover:bg-primary/80 transition-colors" />
                <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-background border-2 border-primary rounded-full shadow-sm scale-100 group-hover:scale-125 transition-transform" />
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-mono">
                <span className="cursor-pointer hover:text-primary">0%</span>
                <span className="cursor-pointer hover:text-primary">25%</span>
                <span className="cursor-pointer hover:text-primary">50%</span>
                <span className="cursor-pointer hover:text-primary">75%</span>
                <span className="cursor-pointer hover:text-primary">100%</span>
              </div>
            </div>

            {/* Available Balance */}
            <div className="flex justify-between text-xs text-muted-foreground font-medium px-1">
              <span>Avail</span>
              <span className="text-foreground font-mono">1,240.50 USDT</span>
            </div>

            {/* Action Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg transition-all ${
                side === "buy" 
                  ? "bg-green-500 shadow-green-500/25 hover:bg-green-600" 
                  : "bg-red-500 shadow-red-500/25 hover:bg-red-600"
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
                <div key={`sell-${i}`} className="flex justify-between text-[10px] font-mono relative h-5 items-center px-1 cursor-pointer hover:bg-card/50 rounded transition-colors">
                  <div className="absolute right-0 top-0 h-full bg-red-500/10 rounded-sm" style={{ width: `${Math.random() * 80}%` }} />
                  <span className="text-red-500 relative z-10">91,5{80 + i}</span>
                  <span className="text-muted-foreground relative z-10">0.4{i}</span>
                </div>
              ))}
            </div>

            {/* Current Price */}
            <div className="py-3 text-center border-y border-border/30 my-1 bg-card/20 rounded-sm">
              <div className="text-lg font-bold font-mono text-green-500">91,576.70</div>
              <div className="text-[10px] text-muted-foreground">≈ $91,576.70</div>
            </div>

            {/* Buys */}
            <div className="space-y-0.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={`buy-${i}`} className="flex justify-between text-[10px] font-mono relative h-5 items-center px-1 cursor-pointer hover:bg-card/50 rounded transition-colors">
                  <div className="absolute right-0 top-0 h-full bg-green-500/10 rounded-sm" style={{ width: `${Math.random() * 80}%` }} />
                  <span className="text-green-500 relative z-10">91,5{70 - i}</span>
                  <span className="text-muted-foreground relative z-10">0.8{i}</span>
                </div>
              ))}
            </div>
            
            {/* Depth Select */}
            <div className="flex justify-end mt-2">
               <div className="flex items-center gap-1 text-[10px] text-muted-foreground bg-card/50 px-2 py-1 rounded border border-border/50 cursor-pointer hover:border-primary/50 transition-colors">
                 0.01 <ChevronDown className="w-2 h-2" />
               </div>
            </div>
          </div>
        </div>

        {/* Open Orders */}
        <div className="mt-2 px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm">Open Orders (0)</h3>
            <Sliders className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
          </div>
          
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground/50 space-y-3 bg-card/20 rounded-2xl border border-border/30 border-dashed hover:border-primary/30 transition-colors">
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
