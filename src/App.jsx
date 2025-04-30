import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Layout from "./components/Layout";
import AppRoutes from "./Routes";
import { AuthProvider } from "./contexts/auth";
import { ThemeProvider } from "./contexts/theme/ThemeProvider";
import { CountriesProvider } from "./contexts/CountriesContext";

function App() {
  return (
    <AuthProvider>
      <CountriesProvider>
        <ThemeProvider>
          <Router>
            <Layout>
              <AppRoutes />
            </Layout>
          </Router>
        </ThemeProvider>
      </CountriesProvider>
    </AuthProvider>
  );
}

export default App;
