import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  Clock,
  RefreshCw,
  Plus,
  User,
  Settings,
  HelpCircle,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Send,
  QrCode,
  History,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useWallet } from "../contexts/WalletContext";
import { DashboardSkeleton } from "../components/Skeleton";

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const { wallets, hasWallet, fetchWallets, isLoading } = useWallet();

  useEffect(() => {
    if (isAuthenticated && !hasWallet && !isLoading) {
      // Only fetch if we haven't fetched yet and we're not currently loading
      fetchWallets();
    }
  }, [isAuthenticated]); // Only depend on isAuthenticated to prevent infinite loop

  // Show skeleton while loading
  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center bg-white p-12 rounded-2xl shadow-xl max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Access Denied
          </h2>
          <p className="text-gray-600 mb-8">
            Please log in to access your dashboard.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-200 shadow-lg shadow-indigo-600/30 font-medium"
          >
            <span>Go to Login</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "Wallet Count",
      value: wallets.length.toString(),
      subtitle: "Active wallets",
      icon: Wallet,
      color: "indigo",
      bgGradient: "from-indigo-500 to-purple-500",
    },
    {
      title: "Account Status",
      value: user?.isEmailVerified ? "Verified" : "Unverified",
      subtitle: "Email verified",
      icon: CheckCircle,
      color: "green",
      bgGradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Last Login",
      value: user?.lastLogin
        ? new Date(user.lastLogin).toLocaleDateString()
        : "First time",
      subtitle: "Account activity",
      icon: Clock,
      color: "blue",
      bgGradient: "from-blue-500 to-cyan-500",
    },
  ];

  // Get the first wallet address for transaction links
  const walletAddress = wallets.length > 0 ? wallets[0].address : null;

  const quickActions = [
    {
      title: "Profile",
      icon: User,
      link: "/profile",
      color: "indigo" as const,
    },
    {
      title: "Create Wallet",
      icon: Plus,
      link: "/wallet/setup",
      color: "purple" as const,
    },
    {
      title: "Settings",
      icon: Settings,
      link: "/settings",
      color: "blue" as const,
    },
    {
      title: "Help",
      icon: HelpCircle,
      link: "/help",
      color: "teal" as const,
    },
    // Transaction actions (only show if wallet exists)
    ...(walletAddress ? [
      {
        title: "Send Crypto",
        icon: Send,
        link: `/wallet/${walletAddress}/send`,
        color: "green" as const,
      },
      {
        title: "Receive Crypto",
        icon: QrCode,
        link: `/wallet/${walletAddress}/receive`,
        color: "orange" as const,
      },
      {
        title: "Transaction History",
        icon: History,
        link: `/wallet/${walletAddress}/history`,
        color: "indigo" as const,
      },
    ] : []),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-lg text-gray-600">
            Manage your crypto wallets and transactions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="
          group relative bg-white/60 dark:bg-base-200/60
          backdrop-blur-md rounded-xl 
          border border-gray-200/70 dark:border-gray-700/60
          shadow-sm hover:shadow-lg 
          transition-all duration-500 ease-out
          hover:-translate-y-1
        "
              >
                <div
                  className={`
            bg-gradient-to-br ${stat.bgGradient}
            rounded-t-xl p-5 flex flex-col justify-between
            h-full transition-all duration-300
          `}
                >
                  <div className="flex items-center justify-between mb-3">
                    {/* Icon container */}
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    {/* Subtle trend icon */}
                    <TrendingUp className="w-4 h-4 text-white/50 group-hover:text-white/80 transition" />
                  </div>

                  {/* Text content */}
                  <div className="space-y-0.5">
                    <h3 className="text-white/90 text-xs uppercase tracking-wide font-medium">
                      {stat.title}
                    </h3>
                    <p className="text-2xl md:text-3xl font-bold text-white leading-tight">
                      {stat.value}
                    </p>
                    <p className="text-white/70 text-xs">{stat.subtitle}</p>
                  </div>
                </div>
                {/* Glow effect on hover */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 
          bg-gradient-to-r from-transparent via-white/10 to-transparent"
                ></div>
              </div>
            );
          })}
        </div>

        {/* Wallet Section */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-10">
          <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                  <Wallet className="w-7 h-7 text-indigo-600" />
                  <span>Your Wallets</span>
                </h2>
                <p className="text-gray-600 mt-1">
                  Manage and monitor your crypto assets
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => fetchWallets()}
                  disabled={isLoading}
                  className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:cursor-pointer"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                  <span className="font-medium">Refresh</span>
                </button>
                {!hasWallet && (
                  <Link
                    to="/wallet/setup"
                    className="flex items-center space-x-2 px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-200 shadow-lg shadow-indigo-600/30 font-medium"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Wallet</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="p-8">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                <p className="text-gray-600 font-medium">
                  Loading your wallets...
                </p>
              </div>
            ) : hasWallet ? (
              <div className="space-y-6">
                {wallets.map((wallet) => (
                  <div
                    key={wallet.walletId}
                    className="
        bg-gradient-to-br from-white/70 to-gray-50/60
        dark:from-gray-800/60 dark:to-gray-900/60
        backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50
        rounded-2xl p-5 md:p-6
        shadow-sm hover:shadow-xl
        hover:-translate-y-1 transition-all duration-500 ease-out
      "
                  >
                    {/* Top Section */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                      {/* Left - Wallet Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          {/* Icon */}
                          <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                            <Wallet className="w-6 h-6 text-white" />
                          </div>

                          {/* Wallet Title + Address */}
                          <div className="min-w-0">
                            <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white leading-tight">
                              {wallet.walletType.charAt(0).toUpperCase() +
                                wallet.walletType.slice(1)}{" "}
                              Wallet
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-mono break-all truncate max-w-xs sm:max-w-sm md:max-w-md">
                              {wallet.address}
                            </p>
                          </div>
                        </div>

                        {/* Compatible Networks */}
                        <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
                          {wallet.compatibleNetworks.map((network) => (
                            <span
                              key={network}
                              className="
                  px-3 py-1 rounded-full
                  text-xs font-medium
                  bg-gradient-to-r from-indigo-50 to-purple-50
                  text-indigo-700 border border-indigo-200
                  dark:bg-indigo-900/40 dark:text-indigo-300 dark:border-indigo-700
                  whitespace-nowrap
                "
                            >
                              {network}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right - Date & Action */}
                      <div className="text-right flex flex-col justify-between items-end min-w-fit">
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 flex items-center gap-1">
                          <Clock className="w-4 h-4 text-indigo-500" />
                          {new Date(wallet.createdAt).toLocaleDateString()}
                        </p>

                        <div className="flex flex-col gap-2">
                          <Link
                            to={`/wallet/${wallet.address}`}
                            className="
                inline-flex items-center gap-2
                px-4 py-2
                text-sm font-medium
                rounded-lg
                bg-gradient-to-r from-indigo-600 to-purple-600
                text-white hover:from-indigo-700 hover:to-purple-700
                transition-all duration-300
                shadow-md hover:shadow-lg
              "
                          >
                            <span>View Details</span>
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          
                          {/* Transaction Quick Actions */}
                          <div className="flex gap-1">
                            <Link
                              to={`/wallet/${wallet.address}/send`}
                              className="
                inline-flex items-center gap-1
                px-2 py-1
                text-xs font-medium
                rounded-md
                bg-gradient-to-r from-green-500 to-emerald-500
                text-white hover:from-green-600 hover:to-emerald-600
                transition-all duration-300
                shadow-sm hover:shadow-md
              "
                            >
                              <Send className="w-3 h-3" />
                              <span>Send</span>
                            </Link>
                            <Link
                              to={`/wallet/${wallet.address}/receive`}
                              className="
                inline-flex items-center gap-1
                px-2 py-1
                text-xs font-medium
                rounded-md
                bg-gradient-to-r from-orange-500 to-red-500
                text-white hover:from-orange-600 hover:to-red-600
                transition-all duration-300
                shadow-sm hover:shadow-md
              "
                            >
                              <QrCode className="w-3 h-3" />
                              <span>Receive</span>
                            </Link>
                            <Link
                              to={`/wallet/${wallet.address}/history`}
                              className="
                inline-flex items-center gap-1
                px-2 py-1
                text-xs font-medium
                rounded-md
                bg-gradient-to-r from-blue-500 to-cyan-500
                text-white hover:from-blue-600 hover:to-cyan-600
                transition-all duration-300
                shadow-sm hover:shadow-md
              "
                            >
                              <History className="w-3 h-3" />
                              <span>History</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wallet className="w-12 h-12 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  No Wallets Yet
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Create your first crypto wallet to start managing your digital
                  assets securely
                </p>
                <Link
                  to="/wallet/setup"
                  className="inline-flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-200 shadow-lg shadow-indigo-600/30 font-medium"
                >
                  <Plus className="w-5 h-5" />
                  <span>Create Your First Wallet</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              const colorClasses: Record<string, string> = {
                indigo: "from-indigo-500 to-purple-500",
                purple: "from-purple-500 to-pink-500",
                blue: "from-blue-500 to-cyan-500",
                teal: "from-teal-500 to-green-500",
                green: "from-green-500 to-emerald-500",
                orange: "from-orange-500 to-red-500",
              };

              return (
                <Link
                  key={index}
                  to={action.link}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  <div
                    className={`bg-gradient-to-br ${
                      colorClasses[action.color]
                    } p-6 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-10 h-10 text-white mx-auto mb-3" />
                    <h3 className="text-white font-bold text-center text-lg">
                      {action.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
