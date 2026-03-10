import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import About from "./components/About";
import Features from "./components/Features";
import Podcasts from "./components/Podcasts";
import Reports from "./components/Reports";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";
import "./App.css";
import "./styles/Features.css";

function AppLayout() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/dashboard";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <main className={hideNavbar ? "page page-no-nav" : "page"}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/podcasts" element={<Podcasts />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/login" element={<Auth type="login" />} />
          <Route path="/register" element={<Auth type="register" />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
