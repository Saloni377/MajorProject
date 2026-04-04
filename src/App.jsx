import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Podcasts from "./components/Podcasts";
import SuccessStories from "./components/SuccessStories";
import Reports from "./components/Reports";
import Auth from "./components/Auth";
import AuthModal from "./components/AuthModal";
import UserDashboard from "./components/UserDashboard";
import AnalysisPage from "./components/AnalysisPage";
import HistoryTrendsPage from "./components/HistoryTrendsPage";
import SettingsPage from "./components/SettingsPage";
import { isAuthenticated } from "./services/authService";
import "./styles/Features.css";

function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  const location = useLocation();
  const state = location.state;
  const backgroundLocation = state?.backgroundLocation;
  const routeLocation = backgroundLocation || location;

  const hideNavbar = ["/dashboard", "/analysis", "/history-trends", "/settings"].includes(routeLocation.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes location={routeLocation}>
        <Route path="/" element={<HomePage />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/podcasts" element={<Podcasts />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/login" element={<Auth type="login" />} />
        <Route path="/register" element={<Auth type="register" />} />
        <Route
          path="/dashboard"
          element={(
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/analysis"
          element={(
            <ProtectedRoute>
              <AnalysisPage />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/history-trends"
          element={(
            <ProtectedRoute>
              <HistoryTrendsPage />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/settings"
          element={(
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          )}
        />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/login" element={<AuthModal type="login" />} />
          <Route path="/register" element={<AuthModal type="register" />} />
        </Routes>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
