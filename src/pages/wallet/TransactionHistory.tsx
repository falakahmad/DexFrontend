import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useWallet } from "../../contexts/WalletContext";
import { walletAPI, type Transaction } from "../../services/api";
import { toast } from "react-toastify";
import {
  History,
  ArrowLeft,
  Wallet,
  ExternalLink,
  RefreshCw,
  Search,
  Copy,
  TrendingDown,
  TrendingUp,
  AlertCircle,
  Network,
  Filter,
  CheckCircle,
  Clock,
} from "lucide-react";

const TransactionHistory: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState("sepolia");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "sent" | "received">(
    "all"
  );
  const [balance, setBalance] = useState<string>("0");
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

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

    loadTransactions();
    loadBalance();
  }, [isAuthenticated, address, selectedNetwork]);

  const loadTransactions = async () => {
    if (!address) return;

    setIsLoading(true);
    try {
      const response = await walletAPI.getTransactionHistory(
        address,
        selectedNetwork,
        50
      );
      if (response.success && response.data) {
        setTransactions(response.data);
      } else {
        toast.error(response.message || "Failed to load transactions");
      }
    } catch (error: any) {
      console.error("Error loading transactions:", error);
      toast.error(
        error.response?.data?.message || "Failed to load transactions"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const loadBalance = async () => {
    if (!address) return;

    try {
      const response = await walletAPI.getBalance(address, selectedNetwork);
      if (response.success && response.data) {
        setBalance(response.data.balance);
      }
    } catch (error) {
      console.error("Error loading balance:", error);
    }
  };

  const formatAmount = (amount: string) => {
    const num = parseFloat(amount);
    return num.toFixed(6);
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTransactionType = (tx: Transaction) => {
    if (tx.from.toLowerCase() === address?.toLowerCase()) {
      return "sent";
    }
    return "received";
  };

  const getTransactionIcon = (tx: Transaction) => {
    const type = getTransactionType(tx);
    return type === "sent" ? TrendingDown : TrendingUp;
  };

  const getTransactionColor = (tx: Transaction) => {
    const type = getTransactionType(tx);
    return type === "sent"
      ? "from-red-500 to-pink-500"
      : "from-green-500 to-emerald-500";
  };

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.from.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterType === "all" || getTransactionType(tx) === filterType;

    return matchesSearch && matchesFilter;
  });

  const getExplorerUrl = (txHash: string) => {
    const explorerUrls = {
      sepolia: `https://sepolia.etherscan.io/tx/${txHash}`,
      ethereum: `https://etherscan.io/tx/${txHash}`,
      polygon: `https://polygonscan.com/tx/${txHash}`,
      bsc: `https://bscscan.com/tx/${txHash}`,
      arbitrum: `https://arbiscan.io/tx/${txHash}`,
      optimism: `https://optimistic.etherscan.io/tx/${txHash}`,
    };
    return (
      explorerUrls[selectedNetwork as keyof typeof explorerUrls] ||
      explorerUrls.sepolia
    );
  };

  const formatBalance = (balance: string) => {
    const num = parseFloat(balance);
    return num.toFixed(6);
  };

  const copyToClipboard = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    toast.success("Hash copied to clipboard");
    setTimeout(() => setCopiedHash(null), 2000);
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

  const currentNetwork = networks.find((n) => n.value === selectedNetwork);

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
              <History className="w-6 h-6 text-white" />
            </div>
            <span>Transaction History</span>
          </h1>
          <p className="text-gray-600">
            View all transactions for your {wallet.walletType} wallet
          </p>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-indigo-700 to-purple-500 rounded-3xl shadow-2xl p-6 text-white mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Wallet className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Current Balance</h3>
                  <p className="text-sm text-white/80">
                    {currentNetwork?.label} Network
                  </p>
                </div>
              </div>
              <div className="text-right">
                <button
                  onClick={() => {
                    loadBalance();
                    loadTransactions();
                  }}
                  className="mb-2 p-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg transition-all duration-200 group"
                >
                  <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                </button>
                <p className="text-3xl font-bold">
                  {formatBalance(balance)} ETH
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Network Selection */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6">
            <label className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider flex items-center space-x-2">
              <Network className="w-4 h-4 text-blue-600" />
              <span>Network</span>
            </label>
            <select
              value={selectedNetwork}
              onChange={(e) => setSelectedNetwork(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 transition-all duration-200 font-medium"
            >
              {networks.map((network) => (
                <option key={network.value} value={network.value}>
                  {network.label}
                </option>
              ))}
            </select>
          </div>

          {/* Search */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6">
            <label className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider flex items-center space-x-2">
              <Search className="w-4 h-4 text-blue-600" />
              <span>Search</span>
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Hash, address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-10 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 transition-all duration-200"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Filter */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6">
            <label className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider flex items-center space-x-2">
              <Filter className="w-4 h-4 text-blue-600" />
              <span>Filter</span>
            </label>
            <select
              value={filterType}
              onChange={(e) =>
                setFilterType(e.target.value as "all" | "sent" | "received")
              }
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 transition-all duration-200 font-medium"
            >
              <option value="all">All Transactions</option>
              <option value="sent">Sent Only</option>
              <option value="received">Received Only</option>
            </select>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <History className="w-4 h-4 text-white" />
              </div>
              <span>Transactions ({filteredTransactions.length})</span>
            </h2>
            {isLoading && (
              <div className="w-6 h-6 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
            )}
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 bg-white/80 backdrop-blur-xl rounded-3xl border border-white/20">
              <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600">Loading transactions...</p>
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="text-center bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-16">
              <History className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                No Transactions Found
              </h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || filterType !== "all"
                  ? "No transactions match your current filters."
                  : "You haven't made any transactions yet."}
              </p>
              {!searchTerm && filterType === "all" && (
                <button
                  onClick={() => navigate(`/wallet/${address}/send`)}
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  Make Your First Transaction
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {filteredTransactions
                  .slice(
                    (currentPage - 1) * itemsPerPage,
                    currentPage * itemsPerPage
                  )
                  .map((tx) => {
                    const Icon = getTransactionIcon(tx);
                    const type = getTransactionType(tx);
                    const gradient = getTransactionColor(tx);

                    return (
                      <div
                        key={tx.hash}
                        className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-200 group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          {/* Left - Icon & Info */}
                          <div className="flex items-start space-x-4 flex-1">
                            <div
                              className={`p-3 bg-gradient-to-br ${gradient} rounded-xl text-white flex-shrink-0 group-hover:scale-110 transition-transform`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <span className="font-bold text-gray-900">
                                  {type === "sent" ? "Sent" : "Received"}
                                </span>
                                <span
                                  className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                    tx.status === "success"
                                      ? "bg-green-100 text-green-700"
                                      : tx.status === "pending"
                                      ? "bg-yellow-100 text-yellow-700"
                                      : "bg-red-100 text-red-700"
                                  }`}
                                >
                                  {tx.status.charAt(0).toUpperCase() +
                                    tx.status.slice(1)}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{formatDate(tx.timestamp)}</span>
                              </p>
                              <p className="text-xs text-gray-500 font-mono">
                                Block #{tx.blockNumber}
                              </p>
                            </div>
                          </div>

                          {/* Right - Amount */}
                          <div className="text-right">
                            <p
                              className={`text-2xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
                            >
                              {type === "sent" ? "-" : "+"}
                              {formatAmount(tx.value)} ETH
                            </p>
                            {tx.gasUsed && (
                              <p className="text-xs text-gray-600 mt-1">
                                Gas: {tx.gasUsed}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Address Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                          <div>
                            <p className="text-xs text-gray-600 font-semibold mb-1">
                              From:
                            </p>
                            <p className="font-mono text-xs text-gray-900 break-all">
                              {tx.from}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600 font-semibold mb-1">
                              To:
                            </p>
                            <p className="font-mono text-xs text-gray-900 break-all">
                              {tx.to}
                            </p>
                          </div>
                        </div>

                        {/* Footer - Hash & Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                          <div className="text-xs font-mono text-gray-500">
                            {tx.hash.slice(0, 16)}...{tx.hash.slice(-16)}
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => copyToClipboard(tx.hash)}
                              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 hover:cursor-pointer ${
                                copiedHash === tx.hash
                                  ? "bg-green-100 text-green-600"
                                  : "bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600"
                              }`}
                            >
                              {copiedHash === tx.hash ? (
                                <>
                                  <CheckCircle className="w-4 h-4" />
                                  <span className="text-xs font-semibold">
                                    Copied
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-4 h-4" />
                                  <span className="text-xs font-semibold">
                                    Copy
                                  </span>
                                </>
                              )}
                            </button>
                            <a
                              href={getExplorerUrl(tx.hash)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 text-xs font-semibold"
                            >
                              <ExternalLink className="w-4 h-4" />
                              <span>View</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Pagination */}
              <div className="mt-8 flex items-center justify-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white/80 backdrop-blur-xl border border-white/20 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-sm hover:cursor-pointer"
                >
                  Previous
                </button>

                <div className="flex items-center space-x-1">
                  {Array.from({
                    length: Math.ceil(
                      filteredTransactions.length / itemsPerPage
                    ),
                  }).map((_, index) => {
                    const pageNum = index + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-2 rounded-lg transition-all duration-200 font-medium text-sm hover:cursor-pointer ${
                          currentPage === pageNum
                            ? "bg-indigo-600 text-white shadow-lg"
                            : "bg-white/80 backdrop-blur-xl border border-white/20 hover:bg-gray-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage(
                      Math.min(
                        Math.ceil(filteredTransactions.length / itemsPerPage),
                        currentPage + 1
                      )
                    )
                  }
                  disabled={
                    currentPage ===
                    Math.ceil(filteredTransactions.length / itemsPerPage)
                  }
                  className="px-4 py-2 bg-white/80 backdrop-blur-xl border border-white/20 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-sm hover:cursor-pointer"
                >
                  Next
                </button>
              </div>

              {/* Pagination Info */}
              <div className="mt-4 text-center text-sm text-gray-600">
                Page {currentPage} of{" "}
                {Math.ceil(filteredTransactions.length / itemsPerPage)} |
                Showing {(currentPage - 1) * itemsPerPage + 1}-
                {Math.min(
                  currentPage * itemsPerPage,
                  filteredTransactions.length
                )}{" "}
                of {filteredTransactions.length} transactions
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
