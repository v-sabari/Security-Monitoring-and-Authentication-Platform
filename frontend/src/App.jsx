import { Routes, Route, Navigate } from "react-router-dom";
import "./styles/App.css";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import AuditLogs from "./pages/activity/AuditLogs";
import Analytics from "./pages/dashboard/Analytics";
import Profile from "./pages/users/Profile";
import Users from "./pages/users/Users";
import SecurityDashboard from "./pages/dashboard/SecurityDashboard";
import MyActivity from "./pages/activity/MyActivity";
import ActiveSessions from "./pages/activity/ActiveSessions";
import SecurityAudit from "./pages/security/SecurityAudit";
import RiskAssessment from "./pages/security/RiskAssessment";
import SecurityAlerts from "./pages/alerts/SecurityAlerts";
import AdminAlerts from "./pages/alerts/AdminAlerts";
import CriticalAlerts from "./pages/alerts/CriticalAlerts";
import AlertHistory from "./pages/alerts/AlertHistory";
// Import 2FA setup component
import TwoFactorSetup from "./pages/auth/TwoFactorSetup";
import LoginHistory from "./pages/activity/LoginHistory";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/audit-logs"
        element={
          <ProtectedRoute>
            <AuditLogs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <Users />
          </ProtectedRoute>
        }
      />

      <Route
        path="/security-dashboard"
        element={
          <ProtectedRoute>
            <SecurityDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-activity"
        element={
          <ProtectedRoute>
            <MyActivity />
          </ProtectedRoute>
        }
      />

      <Route
        path="/active-sessions"
        element={
          <ProtectedRoute>
            <ActiveSessions />
          </ProtectedRoute>
        }
      />

      <Route
        path="/security-audit"
        element={
          <ProtectedRoute>
            <SecurityAudit />
          </ProtectedRoute>
        }
      />

      <Route
        path="/risk-assessment"
        element={
          <ProtectedRoute>
            <RiskAssessment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/security-alerts"
        element={
          <ProtectedRoute>
            <SecurityAlerts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/alerts"
        element={
          <ProtectedRoute>
            <AdminAlerts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/alerts/critical"
        element={
          <ProtectedRoute>
            <CriticalAlerts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/security-alerts/history"
        element={
          <ProtectedRoute>
            <AlertHistory />
          </ProtectedRoute>
        }
      />

      {/* Two-Factor Authentication Setup */}
      <Route
        path="/2fa-setup"
        element={
          <ProtectedRoute>
            <TwoFactorSetup />
          </ProtectedRoute>
        }
      />
      <Route
        path="/login-history"
        element={
          <ProtectedRoute>
            <LoginHistory />
          </ProtectedRoute>
        }
      />
    </Routes>
    
  );
}

export default App;