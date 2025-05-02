import React from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import GradientBackground from "./GradientBackground";
import ParticlesComponent from "./Particles";

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Navbar />
      <ParticlesComponent id="particles" />
      <main className="main-content relative h-full min-h-screen p-4 overflow-hidden">
        <GradientBackground />

        {/* Page content */}
        <div className="relative z-10">{children}</div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
