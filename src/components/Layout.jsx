import React from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content min-h-screen">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
