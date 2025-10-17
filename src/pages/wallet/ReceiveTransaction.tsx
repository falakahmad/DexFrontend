import React, { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useWallet } from "../../contexts/WalletContext";
import { walletAPI } from "../../services/api";
import { toast } from "react-toastify";
import QRCode from "qrcode";
import {
  QrCode,
  ArrowLeft,
  Wallet,
  Copy,
  Download,
  Share2,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Network,
} from "lucide-react";

const ReceiveTransaction: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [selectedNetwork, setSelectedNetwork] = useState("sepolia");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [balance, setBalance] = useState<string>("0");
  const [isGeneratingQR, setIsGeneratingQR] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { isAuthenticated } = useAuth();
  const { wallets } = useWallet();
  const navigate = useNavigate();

  const networks = [
    {
      value: "sepolia",
      label: "Sepolia",
      color: "from-green-500 to-emerald-500",
      symbol: "ETH",
    },
    {
      value: "ethereum",
      label: "Ethereum",
      color: "from-blue-500 to-cyan-500",
      symbol: "ETH",
    },
    {
      value: "polygon",
      label: "Polygon",
      color: "from-purple-500 to-pink-500",
      symbol: "MATIC",
    },
    {
      value: "bsc",
      label: "BSC",
      color: "from-yellow-500 to-orange-500",
      symbol: "BNB",
    },
    {
      value: "arbitrum",
      label: "Arbitrum",
      color: "from-cyan-500 to-blue-500",
      symbol: "ETH",
    },
    {
      value: "optimism",
      label: "Optimism",
      color: "from-red-500 to-orange-500",
      symbol: "ETH",
    },
  ];

  const loadBalance = useCallback(async () => {
    if (!address) return;

    try {
      const response = await walletAPI.getBalance(address, selectedNetwork);
      if (response?.success && response.data) {
        setBalance(response.data.balance);
      }
    } catch (error) {
      console.error("Error loading balance:", error);
    }
  }, [address, selectedNetwork]);

  const generateQRCode = useCallback(async () => {
    if (!address) return;

    setIsGeneratingQR(true);
    try {
      const qrData = {
        address: address,
        network: selectedNetwork,
        timestamp: new Date().toISOString(),
      };

      const qrString = JSON.stringify(qrData);
      const dataUrl = await QRCode.toDataURL(qrString, {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });

      setQrCodeDataUrl(dataUrl);

      if (canvasRef.current) {
        await QRCode.toCanvas(canvasRef.current, qrString, {
          width: 300,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
        });
      }
    } catch (error) {
      console.error("Error generating QR code:", error);
      toast.error("Failed to generate QR code");
    } finally {
      setIsGeneratingQR(false);
    }
  }, [address, selectedNetwork]);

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
    generateQRCode();
  }, [
    isAuthenticated,
    address,
    selectedNetwork,
    navigate,
    loadBalance,
    generateQRCode,
  ]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const downloadQRCode = () => {
    if (canvasRef.current && address) {
      const link = document.createElement("a");
      link.download = `wallet-address-${address}-${selectedNetwork}.png`;
      link.href = canvasRef.current.toDataURL();
      link.click();
    }
  };

  const shareAddress = async () => {
    if (!address) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Wallet Address",
          text: `Send ${
            networks.find((n) => n.value === selectedNetwork)?.symbol
          } to:`,
          url: address,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      copyToClipboard(address, "address");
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
            className="inline-flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 font-medium rounded-xl hover:bg-white/50 transition-all duration-200 mb-4 hover:cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Wallet</span>
          </button>
          <h1 className="text-4xl font-bold mb-2 flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <span>Receive Crypto</span>
          </h1>
          <p className="text-gray-600">
            Share your wallet address to receive {currentNetwork?.symbol}
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - QR Code & Address (2/3 width) */}

          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <Network className="w-5 h-5 text-indigo-600" />
              <span>Select Network</span>
            </h3>
            <div className="grid grid-cols-6 gap-3">
              {networks.map((network) => (
                <label key={network.value} className="cursor-pointer group">
                  <input
                    type="radio"
                    name="network"
                    value={network.value}
                    checked={selectedNetwork === network.value}
                    onChange={(e) => setSelectedNetwork(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-full h-20 flex flex-col justify-center items-center text-center rounded-xl border-2 transition-all duration-200 ${
                      selectedNetwork === network.value
                        ? `border-transparent bg-gradient-to-r ${network.color} text-white shadow-lg`
                        : "border-gray-200 bg-white hover:border-gray-300 group-hover:bg-gray-50"
                    }`}
                  >
                    <p className="text-sm font-semibold">{network.label}</p>
                    <p className="text-xs opacity-75">{network.symbol}</p>
                  </div>
                </label>
              ))}
            </div>

            {/* QR Code Section */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-white" />
                </div>
                <span>QR Code</span>
              </h2>

              {isGeneratingQR ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-600">Generating QR Code...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Column - QR Code Display */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                      {qrCodeDataUrl && (
                        <img
                          src={qrCodeDataUrl}
                          alt="Wallet QR Code"
                          className="w-72 h-72"
                        />
                      )}
                    </div>
                    {/* Hidden canvas for download */}
                    <canvas ref={canvasRef} className="hidden" />
                  </div>

                  {/* Right Column - Address and Buttons */}
                  <div className="space-y-6 flex flex-col justify-center">
                    {/* Address Display */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        Wallet Address
                      </p>
                      <div className="flex items-center justify-between gap-3 bg-white p-4 rounded-xl">
                        <code className="text-xs font-mono text-gray-900 break-all flex-1">
                          {address}
                        </code>
                        <button
                          onClick={() =>
                            address && copyToClipboard(address, "address")
                          }
                          className={`p-2 rounded-lg transition-all duration-200 flex-shrink-0 hover:cursor-pointer ${
                            copiedField === "address"
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600"
                          }`}
                        >
                          {copiedField === "address" ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <Copy className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <button
                        onClick={downloadQRCode}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:cursor-pointer"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download QR</span>
                      </button>
                      <button
                        onClick={shareAddress}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:cursor-pointer"
                      >
                        <Share2 className="w-5 h-5" />
                        <span>Share Address</span>
                      </button>
                      <button
                        onClick={generateQRCode}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:cursor-pointer"
                      >
                        <RefreshCw className="w-5 h-5" />
                        <span>Regenerate</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Network, Instructions & Security (1/3 width) */}
          <div className="space-y-6">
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
                      <p className="text-sm text-white/80">
                        {currentNetwork?.label} Network
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={loadBalance}
                    className="p-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-xl transition-all duration-200 group hover:cursor-pointer"
                  >
                    <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                  </button>
                </div>
                <div className="text-3xl font-bold mb-2">
                  {formatBalance(balance)} {currentNetwork?.symbol}
                </div>
                <p className="text-white/80 text-sm">≈ $0.00 USD</p>
              </div>
            </div>
            {/* How to Receive */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                How to Receive
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      Share Address
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Share your address or QR code with the sender.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      Correct Network
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Ensure sender uses {currentNetwork?.label} network.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      Wait for Confirmation
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Balance updates automatically after confirmation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Warning */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-6">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">
                    Security Notice
                  </h4>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    Share this address only with trusted parties. Anyone can
                    send you crypto with this address, but they cannot access
                    your funds without your private key.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiveTransaction;
