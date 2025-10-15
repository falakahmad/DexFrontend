import "./App.css";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./layout/navbar";
import Footer from "./layout/footer";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { WalletProvider, useWallet } from "./contexts/WalletContext";
import React, { useEffect } from "react";
import {
  NavbarSkeleton,
  HomeSkeleton,
  DashboardSkeleton,
  ProfileSkeleton,
  AuthSkeleton,
  SidebarSkeleton,
} from "./components/Skeleton";
import ScrollToTop from "./components/ScrollToTop";
import Sidebar, { useSidebar, SidebarContext } from "./components/Sidebar";

// Component to show loading while checking authentication
const AppLoader = () => {
  const { isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    // Show appropriate skeleton based on current route
    let PageSkeleton = HomeSkeleton;
    const isSidebarRoute =
      location.pathname.startsWith("/dashboard") ||
      location.pathname.startsWith("/profile") ||
      location.pathname.startsWith("/settings") ||
      location.pathname.startsWith("/help") ||
      location.pathname.startsWith("/wallet");

    if (location.pathname.startsWith("/dashboard")) {
      PageSkeleton = DashboardSkeleton;
    } else if (location.pathname.startsWith("/profile")) {
      PageSkeleton = ProfileSkeleton;
    } else if (
      location.pathname.startsWith("/login") ||
      location.pathname.startsWith("/register") ||
      location.pathname.startsWith("/verify-email") ||
      location.pathname.startsWith("/forgot-password")
    ) {
      PageSkeleton = AuthSkeleton;
    } else if (location.pathname.startsWith("/wallet")) {
      PageSkeleton = DashboardSkeleton; // Use dashboard skeleton for wallet pages
    }

    if (isSidebarRoute) {
      return (
        <div className="min-h-screen">
          <NavbarSkeleton />
          <div className="pt-16 flex">
            <SidebarSkeleton />
            <div className="flex-1" style={{ marginLeft: "16rem" }}>
              <PageSkeleton />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen">
        <NavbarSkeleton />
        <div className="pt-16">
          <PageSkeleton />
        </div>
      </div>
    );
  }

  return null;
};

// Component for main content area that adjusts based on sidebar state
const MainContent = () => {
  const { isCollapsed, setIsCollapsed } = useSidebar();

  return (
    <div
      className={`transition-all duration-300 lg:flex-1 ${
        isCollapsed ? "lg:ml-16" : "lg:ml-64"
      }`}
      style={{
        minHeight: "100vh",
      }}
    >
      <div className="flex flex-col min-h-screen">
        {/* Mobile Menu Button - only on small screens and when sidebar is closed */}
        {isCollapsed && (
          <div className="lg:hidden fixed top-2 left-2 z-5">
            <button
              onClick={() => setIsCollapsed(false)}
              className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-100 transition-colors hover:cursor-pointer"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Main content area */}
        <main className="flex-grow">
          <AppRoutes />
        </main>
        {/* No footer on sidebar pages */}
      </div>
    </div>
  );
};

// Component to handle layout with sidebar for authenticated pages
const AppLayout = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  // Show sidebar only for authenticated users on main app pages
  const showSidebar =
    isAuthenticated &&
    (location.pathname.startsWith("/dashboard") ||
      location.pathname.startsWith("/profile") ||
      location.pathname.startsWith("/settings") ||
      location.pathname.startsWith("/help") ||
      location.pathname.startsWith("/wallet"));

  if (showSidebar) {
    return (
      <SidebarContext.Provider value={{ isCollapsed, setIsCollapsed }}>
        <div className="lg:flex">
          <Sidebar />
          <MainContent />
        </div>
      </SidebarContext.Provider>
    );
  }

  // Default layout without sidebar
  // Show footer only on public pages (Home, About, Contact) - not on auth pages
  const showFooter =
    !location.pathname.startsWith("/login") &&
    !location.pathname.startsWith("/register") &&
    !location.pathname.startsWith("/verify-email") &&
    !location.pathname.startsWith("/forgot-password");

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar at top */}
      <Navbar />
      <div className="h-16"></div>
      {/* Main content area that grows to fill space */}
      <main className="flex-grow">
        <AppRoutes />
      </main>
      {/* Footer at bottom - only show on public pages */}
      {showFooter && <Footer />}
    </div>
  );
};

// Component to handle wallet data clearing on auth changes
const WalletAuthHandler = () => {
  const { isAuthenticated, user } = useAuth();
  const { clearAllWalletData } = useWallet();

  useEffect(() => {
    // Clear wallet data when user logs out
    if (!isAuthenticated) {
      clearAllWalletData();
    }
  }, [isAuthenticated, clearAllWalletData]);

  // Also clear wallet data when user changes (different user logs in)
  useEffect(() => {
    if (isAuthenticated && user) {
      // Clear any existing wallet data when a new user logs in
      clearAllWalletData();
    }
  }, [user?.email, clearAllWalletData]); // Clear when user email changes

  return null; // This component doesn't render anything
};

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <AuthProvider>
          <WalletProvider>
            <AppLoader />
            <WalletAuthHandler />
            <AppLayout />
            {/* Toast notifications */}
            <ToastContainer
              position="top-right"
              autoClose={4000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
              style={{
                fontSize: "14px",
                zIndex: 9999,
              }}
            />
          </WalletProvider>
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;
