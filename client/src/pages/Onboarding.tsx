import NexusLogo from "@/components/NexusLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, Eye, EyeOff, Fingerprint, Import, Plus, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const MnemonicWord = ({ word, index }: { word: string, index: number }) => (
  <div className="relative group">
    <span className="absolute -top-2 -left-2 text-[10px] text-muted-foreground font-mono opacity-50">{index + 1}</span>
    <div className="bg-card/50 border border-border/50 rounded-lg px-3 py-2 text-center font-mono text-sm font-medium backdrop-blur-sm group-hover:border-primary/50 transition-colors">
      {word}
    </div>
  </div>
);

export default function Onboarding() {
  const [step, setStep] = useState<"welcome" | "choice" | "create" | "import" | "secure" | "complete">("welcome");
  const [_, setLocation] = useLocation();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const mnemonic = ["witch", "collapse", "practice", "feed", "shame", "open", "despair", "creek", "road", "again", "ice", "least"];

  const handleComplete = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      localStorage.setItem("nexus_onboarded", "true");
      setLocation("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans flex flex-col">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity } as any}
          className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 } as any}
          className="absolute bottom-[-20%] right-[-20%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[150px]" 
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col container max-w-md mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {step === "welcome" && (
            <motion.div 
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="mb-8"
              >
                <NexusLogo className="w-32 h-32" animated />
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500"
              >
                Nexus
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-muted-foreground text-lg mb-12"
              >
                Your Gateway to the <br/> Web3 Superverse
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="w-full"
              >
                <Button 
                  size="lg" 
                  className="w-full rounded-2xl h-14 text-lg font-bold shadow-lg shadow-primary/25"
                  onClick={() => setStep("choice")}
                >
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>
          )}

          {step === "choice" && (
            <motion.div 
              key="choice"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col justify-center"
            >
              <h2 className="text-3xl font-bold mb-2">Setup Wallet</h2>
              <p className="text-muted-foreground mb-8">Create a new wallet or import an existing one to get started.</p>

              <div className="space-y-4">
                <button 
                  onClick={() => setStep("create")}
                  className="w-full p-6 rounded-3xl bg-card/50 border border-border/50 hover:bg-card/80 hover:border-primary/50 transition-all text-left group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                    <Plus className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-1">Create New Wallet</h3>
                  <p className="text-sm text-muted-foreground">Generate a new 12-word seed phrase</p>
                </button>

                <button 
                  onClick={() => setStep("import")}
                  className="w-full p-6 rounded-3xl bg-card/50 border border-border/50 hover:bg-card/80 hover:border-primary/50 transition-all text-left group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4 group-hover:scale-110 transition-transform">
                    <Import className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-1">Import Wallet</h3>
                  <p className="text-sm text-muted-foreground">Use Secret Recovery Phrase or Private Key</p>
                </button>
              </div>
            </motion.div>
          )}

          {step === "create" && (
            <motion.div 
              key="create"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <h2 className="text-2xl font-bold mb-2">Create Password</h2>
              <p className="text-muted-foreground mb-8">This password will unlock your Nexus wallet on this device only.</p>

              <div className="space-y-4 mb-8">
                <div className="relative">
                  <Input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="New Password" 
                    className="h-14 rounded-xl bg-card/50 border-border/50 pr-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="w-4 h-4 text-green-500" /> 8+ characters
                </div>
              </div>

              <div className="mt-auto">
                <Button 
                  size="lg" 
                  className="w-full rounded-2xl h-14 font-bold"
                  disabled={password.length < 8}
                  onClick={() => setStep("secure")}
                >
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === "secure" && (
            <motion.div 
              key="secure"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-6 h-6 text-green-500" />
                <h2 className="text-2xl font-bold">Secret Phrase</h2>
              </div>
              <p className="text-muted-foreground mb-6 text-sm">
                Write down these 12 words in order and keep them safe. 
                <span className="text-red-400 block mt-1 font-bold">Do not share them with anyone!</span>
              </p>

              <div className="bg-card/30 border border-border/50 rounded-2xl p-6 mb-8 backdrop-blur-sm relative overflow-hidden">
                <div className="grid grid-cols-3 gap-4 relative z-10">
                  {mnemonic.map((word, i) => (
                    <MnemonicWord key={i} word={word} index={i} />
                  ))}
                </div>
                
                <div className="mt-6 flex justify-center">
                  <Button variant="outline" size="sm" className="gap-2 rounded-full">
                    <Copy className="w-4 h-4" /> Copy to Clipboard
                  </Button>
                </div>
              </div>

              <div className="mt-auto">
                <Button 
                  size="lg" 
                  className="w-full rounded-2xl h-14 font-bold"
                  onClick={() => setStep("complete")}
                >
                  I Saved My Secret Phrase
                </Button>
              </div>
            </motion.div>
          )}

          {step === "complete" && (
            <motion.div 
              key="complete"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="relative mb-8">
                <div className={`w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary ${isScanning ? 'animate-pulse' : ''}`}>
                  <Fingerprint className="w-12 h-12" />
                </div>
                {isScanning && (
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: "100%" }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute top-0 left-0 w-full bg-gradient-to-b from-transparent to-primary/30 border-b-2 border-primary rounded-full opacity-50"
                  />
                )}
              </div>

              <h2 className="text-2xl font-bold mb-2">
                {isScanning ? "Verifying Identity..." : "Enable Biometrics"}
              </h2>
              <p className="text-muted-foreground mb-12 max-w-xs mx-auto">
                Use FaceID or TouchID to access your wallet quickly and securely.
              </p>

              <Button 
                size="lg" 
                className="w-full rounded-2xl h-14 font-bold mb-4"
                onClick={handleComplete}
                disabled={isScanning}
              >
                {isScanning ? "Creating Wallet..." : "Enable & Enter Nexus"}
              </Button>
              
              <button 
                onClick={handleComplete}
                className="text-sm text-muted-foreground hover:text-foreground"
                disabled={isScanning}
              >
                Skip for now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
