import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Link, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Homepage from "./pages/Homepage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import PatientRecord from "./pages/PatientRecord";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const quickLinks = [
  { path: "/", label: "الرئيسية" },
  { path: "/login", label: "تسجيل الدخول" },
  { path: "/register", label: "التسجيل" },
  { path: "/doctor", label: "لوحة الطبيب" },
  { path: "/admin", label: "لوحة المشرف" },
  { path: "/patient/1", label: "سجل المريض" },
];

const QuickNav = () => {
  const location = useLocation();
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex gap-2 bg-card border rounded-full px-4 py-2 shadow-lg">
      {quickLinks.map((l) => (
        <Link
          key={l.path}
          to={l.path}
          className={`text-xs px-3 py-1 rounded-full transition-colors ${
            location.pathname === l.path
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted"
          }`}
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <QuickNav />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/patient/:id" element={<PatientRecord />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
