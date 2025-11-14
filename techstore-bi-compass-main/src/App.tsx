import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import OverviewDashboard from "./pages/OverviewDashboard";
import RentabiliteDashboard from "./pages/RentabiliteDashboard";
import CroissanceDashboard from "./pages/CroissanceDashboard";
import SatisfactionDashboard from "./pages/SatisfactionDashboard";
import DigitalDashboard from "./pages/DigitalDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<OverviewDashboard />} />
            <Route path="/rentabilite" element={<RentabiliteDashboard />} />
            <Route path="/croissance" element={<CroissanceDashboard />} />
            <Route path="/satisfaction" element={<SatisfactionDashboard />} />
            <Route path="/digital" element={<DigitalDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
