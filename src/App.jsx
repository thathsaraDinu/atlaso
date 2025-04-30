import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Layout from "./components/layouts";
import AppRoutes from "./Routes";
import { AuthProvider } from "./contexts/auth";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <AppRoutes />
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
