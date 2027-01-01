import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function NavigationProgress() {
  const location = useLocation();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const finish = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(finish);
  }, [location.pathname, location.search, location.hash]);

  return (
    <>
      <div
        aria-hidden="true"
        className={`navigation-progress ${visible ? "navigation-progress--active" : ""}`}
      />
      {visible && (
        <div className="chapel-loading-screen" role="status" aria-label="Loading Chapel of Transformation">
          <div className="chapel-loading-logo-wrap">
            <img src="/favicon.png" alt="" className="chapel-loading-logo" />
          </div>
          <span className="chapel-loading-caption">Chapel of Transformation</span>
        </div>
      )}
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Analytics />
        <NavigationProgress />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
