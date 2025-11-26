import { Features } from "@/components/Feature";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/hero";
import { Navbar } from "@/components/Navbar/navbar";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import { useState } from "react";

import { Outlet } from "react-router-dom";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <Outlet />

      <Footer />
    </div>
  );
};

export default MainLayout;
