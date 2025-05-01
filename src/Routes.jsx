import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import NotFound from "./pages/NotFound";
import { Home } from "./pages/home";
import { useAuth } from "./contexts/auth";
import AuthHome from "./pages/auth-home";
import FilterPage from "./pages/filter-page";
import CountrySearchByCodes from "./pages/codes";
import LanguagesPage from "./pages/languages-page";
import CurrencyPage from "./pages/currency-page";

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  return currentUser ? children : <Navigate to="/login" />;
};

const PublicOnlyRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? <Navigate to="/" /> : children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />

      {/* Auth Routes - only accessible when not logged in */}
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <Login />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <Register />
          </PublicOnlyRoute>
        }
      />

      {/* Protected Routes - only accessible when logged in */}
      <Route
        path="/filters"
        element={
          <ProtectedRoute>
            <FilterPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/codes"
        element={
          <ProtectedRoute>
            <CountrySearchByCodes />
          </ProtectedRoute>
        }
      />

      <Route
        path="/languages"
        element={
          <ProtectedRoute>
            <LanguagesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/currencies"
        element={
          <ProtectedRoute>
            <CurrencyPage />
          </ProtectedRoute>
        }
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
