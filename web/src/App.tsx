import { Layout } from "./components/Layout";
import { Navigate, Route, Routes } from "react-router-dom";
import { Login } from "./pages/Auth/Login";
import { Signup } from "./pages/Auth/Signup";
import { useAuthStore } from "./stores/auth";
import { IdeasPage } from "./pages/Ideias";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return !isAuthenticated ? <>{children}</> : <Navigate to="/" replace />
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        <Route path="/signup" element={
          <ProtectedRoute>
            <Signup />
          </ProtectedRoute>
        } />

        <Route path="/" element={
          <ProtectedRoute>
            <IdeasPage />
          </ProtectedRoute>
        } />
      </Routes>
    </Layout>
  );
}

export default App;
