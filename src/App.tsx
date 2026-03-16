import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import CarDetail from "./pages/CarDetail";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Support from "./pages/Support";
import AdminLayout from "./pages/admin/AdminLayout";
import FleetManagement from "./pages/admin/FleetManagement";
import Discounts from "./pages/admin/Discounts";
import Orders from "./pages/admin/Orders";
import Users from "./pages/admin/Users";
import Reports from "./pages/admin/Reports";
import NotFound from "./pages/NotFound";
import SplashScreen from "@/components/customer/SplashScreen";
import { useState } from "react";

const queryClient = new QueryClient();

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/car/:id" element={<CarDetail />} />
              <Route path="/booking/:id" element={<Booking />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/support" element={<Support />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<FleetManagement />} />
                <Route path="fleet" element={<FleetManagement />} />
                <Route path="discounts" element={<Discounts />} />
                <Route path="orders" element={<Orders />} />
                <Route path="users" element={<Users />} />
                <Route path="reports" element={<Reports />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default App;
