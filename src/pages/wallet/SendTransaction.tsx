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

  const { isAuthenticated } = useAuth();
  const { wallets } = useWallet();
  const navigate = useNavigate();

  const networks = [
    { value: "sepolia", label: "Sepolia Testnet", color: "bg-green-500" },
    { value: "ethereum", label: "Ethereum", color: "bg-blue-500" },
    { value: "polygon", label: "Polygon", color: "bg-purple-500" },
    { value: "bsc", label: "BSC", color: "bg-yellow-500" },
    { value: "arbitrum", label: "Arbitrum", color: "bg-cyan-500" },
    { value: "optimism", label: "Optimism", color: "bg-red-500" },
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

    // Load wallet balance
    loadBalance();
  }, [isAuthenticated, address, formData.network]);

  const loadBalance = async () => {
    if (!address) return;

    try {
      const response = await walletAPI.getBalance(address, formData.network);
      if (response.success) {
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
      // Basic Ethereum address validation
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

    // Validation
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

  if (!isAuthenticated) {
    return null;
  }

  const wallet = wallets.find(
    (w) => w.address.toLowerCase() === address?.toLowerCase()
  );

  if (!wallet) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-base-content mb-4">
            Wallet Not Found
          </h2>
          <p className="text-base-content/70 mb-6">
            The requested wallet could not be found.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="btn btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(`/wallet/${address}`)}
            className="btn btn-outline btn-sm mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Wallet
          </button>
          <h1 className="text-3xl font-bold text-base-content flex items-center">
            <Send className="w-8 h-8 mr-3 text-primary" />
            Send Balance
          </h1>
          <p className="text-base-content/70 mt-2">
            Send cryptocurrency from your {wallet.walletType} wallet
          </p>
        </div>

        {/* Balance Card */}
        <div className="card bg-gradient-to-r from-indigo-700 to-purple-500 text-primary-content shadow-xl mb-6">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Wallet className="w-6 h-6 mr-2" />
                <div>
                  <h3 className="text-lg font-semibold">Available Balance</h3>
                  <p className="text-sm opacity-90">
                    {formData.network.charAt(0).toUpperCase() +
                      formData.network.slice(1)}{" "}
                    Network
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">
                  {formatBalance(balance)} ETH
                </p>
                <button
                  onClick={loadBalance}
                  className="btn btn-sm btn-outline btn-primary-content"
                >
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Send Form */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-xl mb-6">Transaction Details</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Network Selection */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">
                  Network
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                  {networks.map((network) => (
                    <label key={network.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="network"
                        value={network.value}
                        checked={formData.network === network.value}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div
                        className={`p-3 rounded-lg border-2 transition-all ${
                          formData.network === network.value
                            ? "border-primary bg-primary/10"
                            : "border-base-300 hover:border-primary/50"
                        }`}
                      >
                        <div
                          className={`w-3 h-3 rounded-full ${network.color} mx-auto mb-1`}
                        ></div>
                        <p className="text-sm font-medium text-center">
                          {network.label}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Recipient Address */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">
                  Recipient Address
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="to"
                    value={formData.to}
                    onChange={handleInputChange}
                    placeholder="0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"
                    className={`input input-bordered w-full ${
                      addressValid === false
                        ? "input-error"
                        : addressValid === true
                        ? "input-success"
                        : ""
                    }`}
                    required
                  />
                  {isValidatingAddress && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <span className="loading loading-spinner loading-sm"></span>
                    </div>
                  )}
                  {addressValid === true && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <CheckCircle className="w-5 h-5 text-success" />
                    </div>
                  )}
                  {addressValid === false && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <AlertCircle className="w-5 h-5 text-error" />
                    </div>
                  )}
                </div>
                {addressValid === false && (
                  <p className="text-error text-sm mt-1">
                    Invalid address format
                  </p>
                )}
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">
                  Amount (ETH)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="0.1"
                    step="0.000001"
                    min="0"
                    max={balance}
                    className="input input-bordered w-full pr-16"
                    required
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-base-content/70 text-sm">ETH</span>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-base-content/70 mt-1">
                  <span>Max: {formatBalance(balance)} ETH</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, amount: balance }))
                    }
                    className="btn btn-xs btn-outline"
                  >
                    Max
                  </button>
                </div>
              </div>

              {/* Wallet PIN */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">
                  Wallet PIN
                </label>
                <input
                  type="password"
                  name="walletPin"
                  value={formData.walletPin}
                  onChange={handleInputChange}
                  placeholder="0000"
                  maxLength={4}
                  className="input input-bordered w-full text-center text-2xl tracking-widest"
                  required
                />
              </div>

              {/* Transaction Summary */}
              {formData.to && formData.amount && addressValid === true && (
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Transaction Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-base-content/70">From:</span>
                      <span className="font-mono">{address}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/70">To:</span>
                      <span className="font-mono">{formData.to}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Amount:</span>
                      <span className="font-semibold">
                        {formData.amount} ETH
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Network:</span>
                      <span className="font-semibold">
                        {formData.network.charAt(0).toUpperCase() +
                          formData.network.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="card-actions justify-end">
                <button
                  type="submit"
                  disabled={
                    isLoading ||
                    !formData.to ||
                    !formData.amount ||
                    !formData.walletPin ||
                    addressValid !== true
                  }
                  className="btn btn-primary btn-lg"
                >
                  {isLoading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Transaction
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SendTransaction;
