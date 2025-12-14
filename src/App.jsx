import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import About from "./components/About";
import Features from "./components/Features";
import Podcasts from "./components/Podcasts";
import Reports from "./components/Reports";
import Auth from "./components/Auth";
import "./styles/Features.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/podcasts" element={<Podcasts />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/login" element={<Auth type="login" />} />
        <Route path="/register" element={<Auth type="register" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
