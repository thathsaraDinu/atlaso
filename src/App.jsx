import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Layout from "./components/Layout";
import AppRoutes from "./Routes";
import { AuthProvider } from "./contexts/auth";
import ScrollToTop from "./components/SmoothScroll";
import { ThemeProvider } from "./contexts/theme";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Analytics />
        <Toaster richColors position="bottom-right" />
        <Router>
          <ScrollToTop />
          <Layout>
            <AppRoutes />
          </Layout>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
