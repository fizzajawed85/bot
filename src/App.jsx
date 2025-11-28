import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Objects from "./pages/Objects";
import Stories from "./pages/Stories";
import Favourites from "./pages/Favourites";
import ChatbotPopup from "./components/ChatbotPopup";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";

// ✅ PrivateRoute: strict protected route
function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

// PublicRoute: login/signup pages
function PublicRoute({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/" /> : children;
}

function AppLayout() {
  return (
    <div className="flex h-screen bg-es-bg dark:bg-es-bg-dark">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />

            {/* Objects */}
            <Route path="/objects" element={<Objects />} />
            <Route path="/objects/:objectName" element={<Objects />} />

            {/* Stories */}
            <Route path="/stories" element={<Stories />} />
            <Route path="/stories/:storyTitle" element={<Stories />} />

            {/* Favourites */}
            <Route path="/favourites" element={<Favourites />} />
          </Routes>
        </main>
      </div>
      <ChatbotPopup />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

          {/* Protected Routes */}
          <Route path="/*" element={<PrivateRoute><AppLayout /></PrivateRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
