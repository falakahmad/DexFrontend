import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useWallet } from "../../contexts/WalletContext";
import { walletAPI, type SendTransactionData } from "../../services/api";
import { toast } from "react-toastify";
import {
  Send,
  ArrowLeft,
  Wallet,
  AlertCircle,
  CheckCircle,
  Copy,
  ArrowRight,
  Network,
  Lock,
  Zap,
  Eye,
  EyeOff,
} from "lucide-react";

const SendTransaction: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [formData, setFormData] = useState({
    to: "",
    amount: "",
    walletPin: "",
    network: "sepolia",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [balance, setBalance] = useState<string>("0");
  const [isValidatingAddress, setIsValidatingAddress] = useState(false);
  const [addressValid, setAddressValid] = useState<boolean | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showPin, setShowPin] = useState(false);

  const { isAuthenticated } = useAuth();
  const { wallets } = useWallet();
  const navigate = useNavigate();

  const networks = [
    {
      value: "sepolia",
      label: "Sepolia Testnet",
      color: "from-green-500 to-emerald-500",
    },
    {
      value: "ethereum",
      label: "Ethereum",
      color: "from-blue-500 to-cyan-500",
    },
    {
      value: "polygon",
      label: "Polygon",
      color: "from-purple-500 to-pink-500",
    },
    { value: "bsc", label: "BSC", color: "from-yellow-500 to-orange-500" },
    {
      value: "arbitrum",
      label: "Arbitrum",
      color: "from-cyan-500 to-blue-500",
    },
    {
      value: "optimism",
      label: "Optimism",
      color: "from-red-500 to-orange-500",
    },
  ];

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!address) {
      navigate("/dashboard");
      return;
    }

    loadBalance();
  }, [isAuthenticated, address, formData.network]);

  const loadBalance = async () => {
    if (!address) return;

    try {
      const response = await walletAPI.getBalance(address, formData.network);
      if (response.success && response.data) {
        setBalance(response.data.balance);
      }
    } catch (error) {
      console.error("Error loading balance:", error);
    }
  };

  const validateAddress = async (address: string) => {
    if (!address) {
      setAddressValid(null);
      return;
    }

    setIsValidatingAddress(true);

    try {
      const isValid = /^0x[a-fA-F0-9]{40}$/.test(address);
      setAddressValid(isValid);
    } catch (error) {
      setAddressValid(false);
    } finally {
      setIsValidatingAddress(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "to") {
      validateAddress(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!address) return;

    if (!formData.to || !formData.amount || !formData.walletPin) {
      toast.error("Please fill in all fields");
      return;
    }

    if (
      formData.walletPin.length !== 4 ||
      !/^\d{4}$/.test(formData.walletPin)
    ) {
      toast.error("Please enter a valid 4-digit PIN");
      return;
    }

    if (addressValid === false) {
      toast.error("Please enter a valid recipient address");
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    if (amount > parseFloat(balance)) {
      toast.error("Insufficient balance");
      return;
    }

    setIsLoading(true);

    try {
      const transactionData: SendTransactionData = {
        to: formData.to,
        amount: formData.amount,
        walletPin: formData.walletPin,
        network: formData.network,
      };

      const response = await walletAPI.sendTransaction(transactionData);

      if (response.success) {
        toast.success("Transaction sent successfully!");
        navigate(`/wallet/${address}/history`);
      } else {
        toast.error(response.message || "Transaction failed");
      }
    } catch (error: any) {
      console.error("Transaction error:", error);
      toast.error(error.response?.data?.message || "Transaction failed");
    } finally {
      setIsLoading(false);
    }
  };

  const formatBalance = (balance: string) => {
    const num = parseFloat(balance);
    return num.toFixed(6);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Address copied to clipboard");
  };

  if (!isAuthenticated) {
    return null;
  }

  const wallet = wallets.find(
    (w) => w.address.toLowerCase() === address?.toLowerCase()
  );

  if (!wallet) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/20">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Wallet Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            The requested wallet could not be found.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const selectedNetwork = networks.find((n) => n.value === formData.network);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(`/wallet/${address}`)}
            className="inline-flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 font-medium rounded-xl hover:bg-white/50 transition-all duration-200 mb-4  hover:cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Wallet</span>
          </button>
          <h1 className="text-4xl font-bold mb-2 flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Send className="w-6 h-6 text-white" />
            </div>
            <span>Send Crypto</span>
          </h1>
          <p className="text-gray-600">
            Send cryptocurrency from your {wallet.walletType} wallet
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Form (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Transaction Form */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <span>Transaction Details</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Network Selection */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">
                    Select Network
                  </label>
                  <div className="grid grid-cols-3 lg:grid-cols-6 md:grid-cols-3 gap-3">
                    {networks.map((network) => (
                      <label
                        key={network.value}
                        className="cursor-pointer group"
                      >
                        <input
                          type="radio"
                          name="network"
                          value={network.value}
                          checked={formData.network === network.value}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                            formData.network === network.value
                              ? `border-transparent bg-gradient-to-r ${network.color} text-white shadow-lg`
                              : "border-gray-200 bg-white hover:border-gray-300 group-hover:bg-gray-50"
                          }`}
                        >
                          <p className="text-xs font-semibold text-center">
                            {network.label.split(" ")[0]}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Recipient Address */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">
                    Recipient Address
                  </label>
                  <div className="relative">
                    <div
                      className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-200 ${
                        focusedField === "to"
                          ? "text-blue-600"
                          : "text-gray-400"
                      }`}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      name="to"
                      value={formData.to}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField("to")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"
                      className={`w-full pl-12 pr-12 py-4 bg-gray-50 border-2 rounded-xl focus:outline-none transition-all duration-200 font-mono text-sm ${
                        focusedField === "to"
                          ? "border-blue-600 bg-white shadow-lg shadow-blue-100"
                          : addressValid === true
                          ? "border-green-500 bg-white"
                          : addressValid === false
                          ? "border-red-500 bg-white"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      required
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                      {isValidatingAddress && (
                        <div className="w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                      )}
                      {!isValidatingAddress && addressValid === true && (
                        <div className="text-green-500">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                      )}
                      {!isValidatingAddress && addressValid === false && (
                        <div className="text-red-500">
                          <AlertCircle className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  </div>
                  {addressValid === false && (
                    <p className="text-red-600 text-sm mt-2">
                      Invalid address format
                    </p>
                  )}
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">
                    Amount to Send
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField("amount")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="0.1"
                      step="0.000001"
                      min="0"
                      max={balance}
                      className={`w-full px-4 py-4 bg-gray-50 border-2 rounded-xl focus:outline-none transition-all duration-200 text-lg font-semibold pr-16 ${
                        focusedField === "amount"
                          ? "border-blue-600 bg-white shadow-lg shadow-blue-100"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      required
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-600 font-semibold">
                      ETH
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-xs text-gray-600">
                      Available:{" "}
                      <span className="font-semibold">
                        {formatBalance(balance)} ETH
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, amount: balance }))
                      }
                      className="px-3 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      Use Max
                    </button>
                  </div>
                </div>

                {/* Wallet PIN */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">
                    Security PIN
                  </label>
                  <div className="relative">
                    <div
                      className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-200 ${
                        focusedField === "pin"
                          ? "text-blue-600"
                          : "text-gray-400"
                      }`}
                    >
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      type={showPin ? "text" : "password"}
                      name="walletPin"
                      value={formData.walletPin}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField("pin")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="0000"
                      maxLength={4}
                      className={`w-full pl-12 pr-12 py-4 bg-gray-50 border-2 rounded-xl focus:outline-none transition-all duration-200 text-center text-2xl tracking-[0.5em] font-bold ${
                        focusedField === "pin"
                          ? "border-blue-600 bg-white shadow-lg shadow-blue-100"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPin(!showPin)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPin ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={
                    isLoading ||
                    !formData.to ||
                    !formData.amount ||
                    !formData.walletPin ||
                    addressValid !== true
                  }
                  className="w-full flex items-center justify-center py-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-lg hover:cursor-pointer"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </div>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      <span>Send Transaction</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Summary & Info (1/3 width) */}
          <div className="space-y-6">
            {/* Transaction Summary */}
            {formData.to && formData.amount && addressValid === true && (
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span>Transaction Preview</span>
                </h3>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                    <p className="text-xs text-gray-600 mb-1">From</p>
                    <p className="text-xs font-mono text-gray-900 break-all">
                      {address}
                    </p>
                  </div>

                  <div className="flex justify-center py-2">
                    <div className="bg-indigo-600 rounded-full p-2">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                    <p className="text-xs text-gray-600 mb-1">To</p>
                    <p className="text-xs font-mono text-gray-900 break-all">
                      {formData.to}
                    </p>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="text-lg font-bold text-gray-900">
                        {formData.amount} ETH
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600">Network</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedNetwork?.label}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {/* Balance Card */}
            <div className="bg-gradient-to-r from-indigo-700 to-purple-500 rounded-3xl shadow-2xl p-4 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Wallet className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Available Balance</h3>
                      <p className="text-sm text-white/80">
                        {selectedNetwork?.label} Network
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={loadBalance}
                    className="p-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-xl transition-all duration-200 group"
                  >
                    <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
                <div className="text-4xl font-bold mb-2">
                  {formatBalance(balance)} ETH
                </div>
                <p className="text-white/80 text-sm">≈ $0.00 USD</p>
              </div>
            </div>
            {/* Security Tips */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
                <span>Important</span>
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Double-check the recipient address before sending</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Transactions cannot be reversed once sent</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Your PIN is required for security</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Network fees may apply to this transaction</span>
                </li>
              </ul>
            </div>

            {/* Supported Networks */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Network className="w-5 h-5 text-blue-600" />
                <span>Supported Networks</span>
              </h3>
              <div className="space-y-2">
                {networks.map((network) => (
                  <div
                    key={network.value}
                    className={`p-3 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      formData.network === network.value
                        ? `bg-gradient-to-r ${network.color} text-white`
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {network.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SendTransaction;
