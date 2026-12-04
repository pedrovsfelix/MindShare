import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Login } from "./pages/Auth/Login";
import { Signup } from "./pages/Auth/Signup";
import { IdeasPage } from "./pages/Ideias";
import { isTokenExpired, useAuthStore } from "./stores/auth";
import { Members } from "./pages/Members";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Ideias | MindShare",
  "/members": "Membros | MindShare",
  "/login": "Entrar | MindShare",
  "/signup": "Criar conta | MindShare",
};

function useHasValidSession() {
  const { isAuthenticated, token, logout } = useAuthStore();
  const expired = isAuthenticated && isTokenExpired(token);

  useEffect(() => {
    if (expired) {
      logout();
    }
  }, [expired, logout]);

  return isAuthenticated && !expired;
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const hasValidSession = useHasValidSession();
  return hasValidSession ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const hasValidSession = useHasValidSession();
  return !hasValidSession ? <>{children}</> : <Navigate to="/" replace />;
}

function CatchAllRoute() {
  const hasValidSession = useHasValidSession();
  return <Navigate to={hasValidSession ? "/" : "/login"} replace />;
}

function App() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      ROUTE_TITLES[location.pathname] ??
      "MindShare — Compartilhe e vote nas melhores ideias";
  }, [location.pathname]);

  return (
    <Layout>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <IdeasPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/members"
          element={
            <ProtectedRoute>
              <Members />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<CatchAllRoute />} />
      </Routes>
    </Layout>
  );
}

export default App;
