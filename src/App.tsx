import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollManager from "@/components/layout/ScrollManager";
import { DISCLOSURE_PATH } from "@/data/site";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Academics from "./pages/Academics.tsx";
import Admissions from "./pages/Admissions.tsx";
import CampusLife from "./pages/CampusLife.tsx";
import Infrastructure from "./pages/Infrastructure.tsx";
import Alumni from "./pages/Alumni.tsx";
import CbseDisclosure from "./pages/CbseDisclosure.tsx";
import Notices from "./pages/Notices.tsx";
import Gallery from "./pages/Gallery.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

// Admin screens are loaded on demand so they don't weigh down the public site.
const AdminLogin = lazy(() => import("./admin/AdminLogin.tsx"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/campus-life" element={<CampusLife />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path={DISCLOSURE_PATH} element={<CbseDisclosure />} />
          {/* Old URL for the disclosure page */}
          <Route path="/affiliations" element={<Navigate to={DISCLOSURE_PATH} replace />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/admin"
            element={
              <Suspense fallback={null}>
                <AdminLogin />
              </Suspense>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <Suspense fallback={null}>
                <AdminDashboard />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
