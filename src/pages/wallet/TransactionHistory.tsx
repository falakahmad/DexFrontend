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
  Filter,
  Search,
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
      if (response.success) {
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
      if (response.success) {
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
    return type === "sent" ? "↗️" : "↙️";
  };

  const getTransactionColor = (tx: Transaction) => {
    const type = getTransactionType(tx);
    return type === "sent" ? "text-error" : "text-success";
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

  const currentNetwork = networks.find((n) => n.value === selectedNetwork);

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <History className="w-8 h-8 mr-3 text-primary" />
            Balance History
          </h1>
          <p className="text-base-content/70 mt-2">
            View all transactions for your {wallet.walletType} wallet
          </p>
        </div>

        {/* Balance Card */}
        <div className="card bg-gradient-to-r from-indigo-700 to-purple-500 text-secondary-content shadow-xl mb-6">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Wallet className="w-6 h-6 mr-2" />
                <div>
                  <h3 className="text-lg font-semibold">Current Balance</h3>
                  <p className="text-sm opacity-90">
                    {currentNetwork?.label} Network
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">
                  {formatBalance(balance)} ETH
                </p>
                <button
                  onClick={() => {
                    loadBalance();
                    loadTransactions();
                  }}
                  className="btn btn-sm btn-outline btn-accent-content"
                >
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Network Selection */}
        <div className="card bg-base-100 shadow-xl mb-6">
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Network Selection */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">
                  Network
                </label>
                <select
                  value={selectedNetwork}
                  onChange={(e) => setSelectedNetwork(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {networks.map((network) => (
                    <option key={network.value} value={network.value}>
                      {network.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">
                  Search
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input input-bordered w-full pl-10"
                  />
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
                </div>
              </div>

              {/* Filter */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">
                  Filter
                </label>
                <select
                  value={filterType}
                  onChange={(e) =>
                    setFilterType(e.target.value as "all" | "sent" | "received")
                  }
                  className="select select-bordered w-full"
                >
                  <option value="all">All Transactions</option>
                  <option value="sent">Sent Only</option>
                  <option value="received">Received Only</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="flex items-center justify-between mb-6">
              <h2 className="card-title text-xl">
                <Filter className="w-5 h-5 mr-2" />
                Transactions ({filteredTransactions.length})
              </h2>
              {isLoading && (
                <span className="loading loading-spinner loading-sm"></span>
              )}
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center py-12">
                <span className="loading loading-spinner loading-lg mb-4"></span>
                <p className="text-base-content/70">Loading transactions...</p>
              </div>
            ) : filteredTransactions.length === 0 ? (
              <div className="text-center py-12">
                <History className="w-16 h-16 mx-auto text-base-content/30 mb-4" />
                <h3 className="text-lg font-semibold text-base-content mb-2">
                  No Transactions Found
                </h3>
                <p className="text-base-content/70 mb-6">
                  {searchTerm || filterType !== "all"
                    ? "No transactions match your current filters."
                    : "You haven't made any transactions yet."}
                </p>
                {!searchTerm && filterType === "all" && (
                  <button
                    onClick={() => navigate(`/wallet/${address}/send`)}
                    className="btn btn-primary"
                  >
                    Make Your First Transaction
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredTransactions.map((tx) => (
                  <div key={tx.hash} className="card bg-base-200 shadow-sm">
                    <div className="card-body p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-2xl">
                            {getTransactionIcon(tx)}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span
                                className={`font-semibold ${getTransactionColor(
                                  tx
                                )}`}
                              >
                                {getTransactionType(tx) === "sent"
                                  ? "Sent"
                                  : "Received"}
                              </span>
                              <span className="badge badge-sm badge-outline">
                                {tx.status}
                              </span>
                            </div>
                            <p className="text-sm text-base-content/70">
                              {formatDate(tx.timestamp)}
                            </p>
                            <p className="text-xs font-mono text-base-content/50">
                              Block #{tx.blockNumber}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <div
                            className={`text-lg font-bold ${getTransactionColor(
                              tx
                            )}`}
                          >
                            {getTransactionType(tx) === "sent" ? "-" : "+"}
                            {formatAmount(tx.value)} ETH
                          </div>
                          <div className="text-sm text-base-content/70">
                            {tx.gasUsed && `Gas: ${tx.gasUsed}`}
                          </div>
                        </div>
                      </div>

                      <div className="divider my-2"></div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-base-content/70">From:</span>
                          <p className="font-mono break-all">{tx.from}</p>
                        </div>
                        <div>
                          <span className="text-base-content/70">To:</span>
                          <p className="font-mono break-all">{tx.to}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="text-xs font-mono text-base-content/50">
                          {tx.hash.slice(0, 20)}...
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() =>
                              navigator.clipboard.writeText(tx.hash)
                            }
                            className="btn btn-xs btn-outline"
                          >
                            Copy Hash
                          </button>
                          <a
                            href={getExplorerUrl(tx.hash)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-xs btn-primary"
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            View
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
