import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Market from "./pages/Market";
import Swap from "./pages/Swap";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import Onboarding from "./pages/Onboarding";
import Layout from "@/components/Layout";
import SplashScreen from "@/components/SplashScreen";
import { useEffect, useState } from "react";


function Router() {
  const [location, setLocation] = useLocation();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const hasOnboarded = localStorage.getItem("nexus_onboarded");
    if (!hasOnboarded && location !== "/onboarding") {
      setLocation("/onboarding");
    }
  }, [location, setLocation]);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  if (location === "/onboarding") {
    return <Onboarding />;
  }

  return (
    <Layout>
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/market"} component={Market} />
        <Route path={"/swap"} component={Swap} />
        <Route path={"/discover"} component={Discover} />
        <Route path={"/profile"} component={Profile} />
        <Route path={"/onboarding"} component={Onboarding} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
