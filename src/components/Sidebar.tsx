import { createContext, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useWallet } from "../contexts/WalletContext";
import {
  LayoutDashboard,
  User,
  Settings,
  HelpCircle,
  Wallet,
  Plus,
  ChevronLeft,
  ChevronRight,
  Home,
  LogOut,
  Send,
  QrCode,
  History,
} from "lucide-react";

// Create context for sidebar state
export const SidebarContext = createContext<{
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}>({
  isCollapsed: false,
  setIsCollapsed: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { wallets } = useWallet();
  const location = useLocation();
  const { isCollapsed, setIsCollapsed } = useSidebar();

  // Get the first wallet address for transaction links
  const walletAddress = wallets.length > 0 ? wallets[0].address : null;

  // Close sidebar on mobile when clicking outside
  const handleOverlayClick = () => {
    setIsCollapsed(true);
  };

  const navigationItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      current: location.pathname === "/dashboard",
    },
    ...(walletAddress
      ? [
          {
            name: "Send Balance",
            href: `/wallet/${walletAddress}/send`,
            icon: Send,
            current: location.pathname === `/wallet/${walletAddress}/send`,
          },
          {
            name: "Receive Balance",
            href: `/wallet/${walletAddress}/receive`,
            icon: QrCode,
            current: location.pathname === `/wallet/${walletAddress}/receive`,
          },
          {
            name: "Balance History",
            href: `/wallet/${walletAddress}/history`,
            icon: History,
            current: location.pathname === `/wallet/${walletAddress}/history`,
          },
        ]
      : []),
    {
      name: "Profile",
      href: "/profile",
      icon: User,
      current: location.pathname === "/profile",
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
      current: location.pathname === "/settings",
    },
    {
      name: "Help",
      href: "/help",
      icon: HelpCircle,
      current: location.pathname === "/help",
    },
  ];

  const quickActions = [
    {
      name: "Create Wallet",
      href: "/wallet/setup",
      icon: Plus,
      color: "bg-purple-500 hover:bg-purple-600",
    },
    {
      name: "View Wallets",
      href: "/dashboard",
      icon: Wallet,
      color: "bg-blue-500 hover:bg-blue-600",
    },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile Overlay - only on small screens */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={handleOverlayClick}
        />
      )}

      {/* Desktop Sidebar - only on large screens */}
      <div
        className={`hidden lg:block fixed left-0 top-0 h-full bg-white shadow-lg transition-all duration-300 z-40 ${
          isCollapsed ? "w-16" : "w-64"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center border-b border-gray-200 ${
            isCollapsed ? "justify-center p-2" : "justify-between p-4"
          }`}
        >
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-lg font-bold text-gray-900">DEX</span>
            </div>
          )}
          {isCollapsed && (
            <div className="flex flex-col items-center space-y-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-1 rounded-lg hover:bg-gray-100 transition-colors hover:cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          )}
          {!isCollapsed && (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors hover:cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>

        {/* User Info */}
        {!isCollapsed && (
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-semibold">
                {user?.firstName?.charAt(0)}
                {user?.lastName?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  @{user?.username}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* User Avatar in Collapsed State */}
        {isCollapsed && (
          <div className="flex justify-center p-2 border-b border-gray-200">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
              {user?.firstName?.charAt(0)}
              {user?.lastName?.charAt(0)}
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {!isCollapsed && "Navigation"}
            </div>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center rounded-lg transition-all duration-200 ${
                    isCollapsed
                      ? "justify-center px-2 py-2"
                      : "space-x-3 px-3 py-2"
                  } ${
                    item.current
                      ? "bg-indigo-100 text-indigo-700 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && <span className="text-sm">{item.name}</span>}
                </Link>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {!isCollapsed && "Quick Actions"}
            </div>
            <div className="space-y-2">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.name}
                    to={action.href}
                    className={`flex items-center rounded-lg text-white transition-all duration-200 ${
                      isCollapsed
                        ? "justify-center px-2 py-2"
                        : "space-x-3 px-3 py-2"
                    } ${action.color}`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && (
                      <span className="text-sm font-medium">{action.name}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Additional Quick Links */}
          <div className="mt-8">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {!isCollapsed && "Quick Links"}
            </div>
            <div className="space-y-2">
              <Link
                to="/"
                className={`flex items-center rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 ${
                  isCollapsed
                    ? "justify-center px-2 py-2"
                    : "space-x-3 px-3 py-2"
                }`}
              >
                <Home className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="text-sm">Home</span>}
              </Link>
            </div>
          </div>
        </nav>

        {/* Footer */}
        <div
          className={`border-t border-gray-200 ${isCollapsed ? "p-2" : "p-4"}`}
        >
          <button
            onClick={handleLogout}
            className={`flex items-center rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200 w-full hover:cursor-pointer ${
              isCollapsed ? "justify-center px-2 py-2" : "space-x-3 px-3 py-2"
            }`}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && (
              <span className="text-sm font-medium">Logout</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar - only on small screens */}
      <div
        className={`lg:hidden fixed left-0 top-0 h-full bg-white shadow-lg transition-all duration-300 z-40 ${
          isCollapsed ? "-translate-x-full" : "translate-x-0"
        } w-64`}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="text-lg font-bold text-gray-900">DEX</span>
          </div>
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors hover:cursor-pointer"
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Mobile User Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-semibold">
              {user?.firstName?.charAt(0)}
              {user?.lastName?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-gray-500 truncate">
                @{user?.username}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Navigation
            </div>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                    item.current
                      ? "bg-indigo-100 text-indigo-700 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setIsCollapsed(true)}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Quick Actions */}
          <div className="mt-8">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Quick Actions
            </div>
            <div className="space-y-2">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.name}
                    to={action.href}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-white transition-all duration-200 ${action.color}`}
                    onClick={() => setIsCollapsed(true)}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{action.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Mobile Quick Links */}
          <div className="mt-8">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Quick Links
            </div>
            <div className="space-y-2">
              <Link
                to="/"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200"
                onClick={() => setIsCollapsed(true)}
              >
                <Home className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">Home</span>
              </Link>
            </div>
          </div>
        </nav>

        {/* Mobile Footer */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200 w-full hover:cursor-pointer"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
