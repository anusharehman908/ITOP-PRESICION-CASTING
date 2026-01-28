import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Operations from "./pages/Operations";
import Sustainability from "./pages/Sustainability";
import PublicRelations from "./pages/PublicRelations";
import FAQs from "./pages/FAQs";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import InvestmentCast from "./pages/InvestmentCast";
import AirFram from "./pages/AirFram";
import Forged from "./pages/Forged";
import Metals from "./pages/Metals";
import Steel from "./pages/Steel";
import HeavyForging from "./pages/HeavyForging";
import { useEffect } from "react";

const queryClient = new QueryClient();
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      {/* ❌ onclick remove kar diya */}
      <BrowserRouter>

        {/* ✅ Scroll to top on every route change */}
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />

          <Route path="/operations" element={<Operations />} />
          <Route path="/operations/investment-cast" element={<InvestmentCast />} />
          <Route path="/operations/airframe" element={<AirFram />} />
          <Route path="/operations/forged" element={<Forged />} />
          <Route path="/operations/metals" element={<Metals />} />
          <Route path="/operations/steel" element={<Steel />} />
          <Route path="/operations/heavyforging" element={<HeavyForging />} />

          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/public-relations" element={<PublicRelations />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Routes>

      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;