import { Route, Routes } from "react-router-dom";
import Home from "../pages/home";
import About from "../pages/about";
import Contact from "../pages/contact";
import NotFound from "../pages/notFound";

// Auth pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyEmail from "../pages/auth/VerifyEmail";
import ForgotPassword from "../pages/auth/ForgotPassword";

// Main app pages
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";
import Help from "../pages/Help";

// Wallet pages
import WalletSetup from "../pages/wallet/WalletSetup";
import WalletDetails from "../pages/wallet/WalletDetails";
import SendTransaction from "../pages/wallet/SendTransaction";
import ReceiveTransaction from "../pages/wallet/ReceiveTransaction";
import TransactionHistory from "../pages/wallet/TransactionHistory";

// Components
import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Protected routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        } />
        <Route path="/help" element={
          <ProtectedRoute>
            <Help />
          </ProtectedRoute>
        } />
        
        {/* Wallet routes */}
        <Route path="/wallet/setup" element={
          <ProtectedRoute>
            <WalletSetup />
          </ProtectedRoute>
        } />
        <Route path="/wallet/:address" element={
          <ProtectedRoute>
            <WalletDetails />
          </ProtectedRoute>
        } />
        <Route path="/wallet/:address/send" element={
          <ProtectedRoute>
            <SendTransaction />
          </ProtectedRoute>
        } />
        <Route path="/wallet/:address/receive" element={
          <ProtectedRoute>
            <ReceiveTransaction />
          </ProtectedRoute>
        } />
        <Route path="/wallet/:address/history" element={
          <ProtectedRoute>
            <TransactionHistory />
          </ProtectedRoute>
        } />
        
        {/* Catch all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
