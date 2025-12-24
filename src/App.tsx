import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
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






































