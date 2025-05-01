import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Layout from "./components/Layout";
import AppRoutes from "./Routes";
import { AuthProvider } from "./contexts/auth";
import ScrollToTop from "./components/SmoothScroll";
import { ThemeProvider } from "./contexts/theme";

function App() {
  return (
    <AuthProvider>
        <ThemeProvider>
          <Router>
            <ScrollToTop />
            <Layout>
              <AppRoutes />
            </Layout>
          </Router>
        </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
