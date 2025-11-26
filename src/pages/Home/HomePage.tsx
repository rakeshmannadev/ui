import { Features } from "@/components/Feature";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/hero";
import { Navbar } from "@/components/Navbar/navbar";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import React, { useState } from "react";

const HomePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <main>
        <Hero />
        <Features />
      </main>
    </div>
  );
};

export default HomePage;
