import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useWallet } from "../../contexts/WalletContext";
import { walletAPI } from "../../services/api";
import { toast } from "react-toastify";
import { WalletDetailsSkeleton } from "../../components/Skeleton";
import {
  Send,
  QrCode,
  History,
  Wallet,
  Eye,
  EyeOff,
  Copy,
  ArrowLeft,
  RefreshCw,
  Shield,
  Key,
  Lock,
  FileText,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Hash,
} from "lucide-react";

const WalletDetails: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [walletPin, setWalletPin] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [showSensitiveData, setShowSensitiveData] = useState(false);
  const [balance, setBalance] = useState<string>("0");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const { isAuthenticated } = useAuth();
  const {
    wallets,
    selectedWallet,
    retrieveWalletDetails,
    clearSelectedWallet,
    isLoading: walletsLoading,
    fetchWallets,
  } = useWallet();
  const navigate = useNavigate();

  const loadBalance = async () => {
    if (!address) return;

    try {
      const response = await walletAPI.getBalance(address, "sepolia");
      if (response.success && response.data) {
        setBalance(response.data.balance);
      }
    } catch (error) {
      console.error("Error loading balance:", error);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!address) {
      navigate("/dashboard");
      return;
    }

    if (!walletsLoading && wallets.length === 0) {
      fetchWallets();
      return;
    }

    if (walletsLoading) {
      return;
    }

    const wallet = wallets.find(
      (w) => w.address.toLowerCase() === address.toLowerCase()
    );
    if (!wallet) {
      toast.error("Wallet not found");
      navigate("/dashboard");
      return;
    }

    setIsInitializing(false);
    loadBalance();
  }, [isAuthenticated, address, wallets, walletsLoading, fetchWallets]);

  useEffect(() => {
    return () => {
      clearSelectedWallet();
    };
  }, [clearSelectedWallet]);

  const handleRetrieveDetails = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!address) return;

    if (walletPin.length !== 4 || !/^\d{4}$/.test(walletPin)) {
      toast.error("Please enter a valid 4-digit PIN");
      return;
    }

    setIsLoading(true);

    try {
      await retrieveWalletDetails(address, walletPin);
    } catch (error) {
      console.error("Error retrieving wallet details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  const maskText = (text: string, visibleChars: number = 6) => {
    if (text.length <= visibleChars * 2) return text;
    return `${text.slice(0, visibleChars)}...${text.slice(-visibleChars)}`;
  };

  if (!isAuthenticated) {
    return null;
  }

  if (isInitializing || isLoading || walletsLoading) {
    return <WalletDetailsSkeleton />;
  }

  const wallet = wallets.find(
    (w) => w.address.toLowerCase() === address?.toLowerCase()
  );

  if (!wallet) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/20">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Wallet Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            The requested wallet could not be found.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 font-medium rounded-xl hover:bg-white/50 transition-all duration-200 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="text-4xl font-bold text-base-content flex items-center">
            Wallet Details
          </h1>
          <p className="text-gray-600 flex items-center space-x-2">
            <Wallet className="w-4 h-4" />
            <span>
              {wallet.walletType.charAt(0).toUpperCase() +
                wallet.walletType.slice(1)}{" "}
              Wallet
            </span>
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Info (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Balance Card - Full Width */}
            <div className="bg-gradient-to-r from-indigo-700 to-purple-500 rounded-3xl shadow-2xl p-4 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Wallet className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Current Balance</h3>
                      <p className="text-sm text-white/80">Sepolia Testnet</p>
                    </div>
                  </div>
                  <button
                    onClick={loadBalance}
                    className="p-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-xl transition-all duration-200 group hover:cursor-pointer"
                  >
                    <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                  </button>
                </div>
                <div className="text-4xl font-bold mb-2">
                  {parseFloat(balance).toFixed(6)} ETH
                </div>
                <p className="text-white/80 text-sm">≈ $0.00 USD</p>
              </div>
            </div>

            {/* Wallet Information Card */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
              <div className="flex items-center justify-between mb-6">
                {/* Left side: Icon + Title */}
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Wallet Information
                  </h2>
                </div>

                {/* Right side: Created Date */}
                <div className="flex items-center gap-2 text-sm text-gray-900 bg-gray-50 px-3 py-1 rounded-lg border border-gray-200">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span>Created:</span>
                  <span className="font-medium">
                    {new Date(wallet.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {/* Compatible Networks */}
                <div>
                  <div className="flex flex-wrap gap-2">
                    {wallet.compatibleNetworks.map((network) => (
                      <span
                        key={network}
                        className="px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-lg shadow-sm"
                      >
                        {network}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Address */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                      <Hash className="w-4 h-4" />
                      <span>Wallet Address</span>
                    </label>
                    <button
                      onClick={() => copyToClipboard(wallet.address, "Address")}
                      className="p-2 hover:bg-white rounded-lg transition-colors group cursor-pointer"
                    >
                      <Copy className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
                    </button>
                  </div>
                  <code className="text-sm font-mono text-gray-900 break-all">
                    {wallet.address}
                  </code>
                </div>
              </div>
            </div>

            {/* PIN Entry or Sensitive Data */}
            {!selectedWallet && !isLoading && (
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                    <Lock className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Access Sensitive Data
                  </h2>
                </div>

                <p className="text-gray-600 mb-6">
                  Enter your wallet PIN to view sensitive information like
                  private key and mnemonic phrase.
                </p>

                <form onSubmit={handleRetrieveDetails} className="space-y-6">
                  <div>
                    <label
                      htmlFor="walletPin"
                      className="block text-sm font-semibold text-gray-700 mb-3"
                    >
                      Wallet PIN
                    </label>
                    <input
                      id="walletPin"
                      type="password"
                      maxLength={4}
                      required
                      className={`w-full px-4 py-4 bg-gray-50 border-2 rounded-xl focus:outline-none transition-all duration-200 text-center text-3xl tracking-[0.5em] font-bold ${
                        focusedField === "pin"
                          ? "border-blue-600 bg-white shadow-lg shadow-blue-100"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      placeholder="0000"
                      value={walletPin}
                      onChange={(e) =>
                        setWalletPin(e.target.value.replace(/\D/g, ""))
                      }
                      onFocus={() => setFocusedField("pin")}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || walletPin.length !== 4}
                    className="w-full flex items-center justify-center py-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none hover:cursor-pointer"
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Accessing...</span>
                      </div>
                    ) : (
                      <>
                        <Key className="w-5 h-5 mr-2" />
                        <span>Access Details</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* Sensitive Details */}
            {selectedWallet && !isLoading && (
              <div className="space-y-6">
                {/* Security Warning */}
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-2">
                        Security Warning
                      </h3>
                      <p className="text-sm text-gray-700 mb-4">
                        The information below is highly sensitive. Never share
                        your private key or mnemonic phrase with anyone.
                      </p>
                      <button
                        onClick={() => setShowSensitiveData(!showSensitiveData)}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                      >
                        {showSensitiveData ? (
                          <>
                            <EyeOff className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              Hide Details
                            </span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              Show Details
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {showSensitiveData && (
                  <>
                    {/* Private Key */}
                    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <Key className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Private Key
                        </h3>
                      </div>
                      <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <code className="text-sm font-mono text-gray-900 break-all flex-1">
                            {maskText(selectedWallet.privateKey)}
                          </code>
                          <button
                            onClick={() =>
                              copyToClipboard(
                                selectedWallet.privateKey,
                                "Private Key"
                              )
                            }
                            className="ml-4 p-2 hover:bg-white rounded-lg transition-colors group"
                          >
                            <Copy className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Mnemonic Phrase */}
                    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center">
                          <FileText className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Mnemonic Phrase
                        </h3>
                      </div>
                      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-4 mb-4">
                        <p className="text-sm font-mono text-gray-900 break-words leading-relaxed">
                          {selectedWallet.mnemonic}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          copyToClipboard(
                            selectedWallet.mnemonic,
                            "Mnemonic Phrase"
                          )
                        }
                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-xl hover:shadow-lg transition-all duration-200"
                      >
                        <Copy className="w-4 h-4" />
                        <span className="font-medium">Copy Mnemonic</span>
                      </button>
                    </div>

                    {/* Public Key */}
                    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                          <Shield className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Public Key
                        </h3>
                      </div>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                          <code className="text-sm font-mono text-gray-900 break-all flex-1">
                            {selectedWallet.publicKey}
                          </code>
                          <button
                            onClick={() =>
                              copyToClipboard(
                                selectedWallet.publicKey,
                                "Public Key"
                              )
                            }
                            className="ml-4 p-2 hover:bg-white rounded-lg transition-colors group"
                          >
                            <Copy className="w-4 h-4 text-gray-600 group-hover:text-green-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex justify-center">
                  <button
                    onClick={() => {
                      clearSelectedWallet();
                      setWalletPin("");
                      setShowSensitiveData(false);
                    }}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-200"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Lock Wallet</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Quick Actions (1/3 width) */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <button
                  onClick={() => navigate(`/wallet/${address}/send`)}
                  className="w-full flex items-center justify-center space-x-3 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:cursor-pointer"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Crypto</span>
                </button>
                <button
                  onClick={() => navigate(`/wallet/${address}/receive`)}
                  className="w-full flex items-center justify-center space-x-3 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:cursor-pointer"
                >
                  <QrCode className="w-5 h-5" />
                  <span>Receive Crypto</span>
                </button>
                <button
                  onClick={() => navigate(`/wallet/${address}/history`)}
                  className="w-full flex items-center justify-center space-x-3 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:cursor-pointer"
                >
                  <History className="w-5 h-5" />
                  <span>View History</span>
                </button>
              </div>
            </div>

            {/* Security Tips */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Security Tips
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Never share your private key or mnemonic phrase</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Always verify recipient addresses before sending</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Keep your wallet PIN secure and confidential</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Backup your mnemonic phrase in a safe location</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletDetails;
