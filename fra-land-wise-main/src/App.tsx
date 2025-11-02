import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import BeneficiaryUpload from "./pages/BeneficiaryUpload";
import ShapefileUpload from "./pages/ShapefileUpload";
import WebGIS from "./pages/WebGIS";
import DSS from "./pages/DSS";
import NotificationCenter from "./pages/NotificationCenter";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner /> {/* ✅ only this one */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/beneficiary-upload" element={<BeneficiaryUpload />} />
          <Route path="/shapefile-upload" element={<ShapefileUpload />} />
          <Route path="/webgis" element={<WebGIS />} />
          <Route path="/dss/:beneficiaryId" element={<DSS />} />
          <Route path="/notifications" element={<NotificationCenter />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

