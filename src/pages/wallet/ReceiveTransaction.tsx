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
} from "lucide-react";

const ReceiveTransaction: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [selectedNetwork, setSelectedNetwork] = useState("sepolia");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [balance, setBalance] = useState<string>("0");
  const [isGeneratingQR, setIsGeneratingQR] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { isAuthenticated } = useAuth();
  const { wallets } = useWallet();
  const navigate = useNavigate();

  const networks = [
    {
      value: "sepolia",
      label: "Sepolia Testnet",
      color: "bg-green-500",
      symbol: "ETH",
    },
    {
      value: "ethereum",
      label: "Ethereum",
      color: "bg-blue-500",
      symbol: "ETH",
    },
    {
      value: "polygon",
      label: "Polygon",
      color: "bg-purple-500",
      symbol: "MATIC",
    },
    { value: "bsc", label: "BSC", color: "bg-yellow-500", symbol: "BNB" },
    {
      value: "arbitrum",
      label: "Arbitrum",
      color: "bg-cyan-500",
      symbol: "ETH",
    },
    {
      value: "optimism",
      label: "Optimism",
      color: "bg-red-500",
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

      // Also generate canvas QR code for download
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

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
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
      copyToClipboard(address, "Address");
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

  const currentNetwork = networks.find((n) => n.value === selectedNetwork);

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
            <QrCode className="w-8 h-8 mr-3 text-primary" />
            Receive Balance
          </h1>
          <p className="text-base-content/70 mt-2">
            Share your wallet address to receive {currentNetwork?.symbol}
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
                  {formatBalance(balance)} {currentNetwork?.symbol}
                </p>
                <button
                  onClick={loadBalance}
                  className="btn btn-sm btn-outline btn-secondary-content"
                >
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Network Selection */}
        <div className="card bg-base-100 shadow-xl mb-6">
          <div className="card-body">
            <h2 className="card-title text-lg mb-4">Select Network</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {networks.map((network) => (
                <label key={network.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="network"
                    value={network.value}
                    checked={selectedNetwork === network.value}
                    onChange={(e) => setSelectedNetwork(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedNetwork === network.value
                        ? "border-primary bg-primary/10"
                        : "border-base-300 hover:border-primary/50"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full ${network.color} mx-auto mb-2`}
                    ></div>
                    <p className="text-sm font-medium text-center">
                      {network.label}
                    </p>
                    <p className="text-xs text-center text-base-content/70">
                      {network.symbol}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="card bg-base-100 shadow-xl mb-6">
          <div className="card-body text-center">
            <h2 className="card-title text-xl mb-6 justify-center">
              <QrCode className="w-6 h-6 mr-2" />
              QR Code
            </h2>

            {isGeneratingQR ? (
              <div className="flex flex-col items-center py-8">
                <span className="loading loading-spinner loading-lg mb-4"></span>
                <p className="text-base-content/70">Generating QR Code...</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* QR Code Display */}
                <div className="flex justify-center">
                  <div className="bg-white p-4 rounded-lg shadow-lg">
                    {qrCodeDataUrl && (
                      <img
                        src={qrCodeDataUrl}
                        alt="Wallet QR Code"
                        className="w-64 h-64"
                      />
                    )}
                  </div>
                </div>

                {/* Hidden canvas for download */}
                <canvas ref={canvasRef} className="hidden" />

                {/* Address Display */}
                <div className="bg-base-200 p-4 rounded-lg">
                  <p className="text-sm text-base-content/70 mb-2">
                    Your {currentNetwork?.label} Address:
                  </p>
                  <div className="flex items-center justify-center space-x-2">
                    <code className="text-sm font-mono break-all flex-1">
                      {address}
                    </code>
                    <button
                      onClick={() =>
                        address && copyToClipboard(address, "Address")
                      }
                      className="btn btn-sm btn-outline"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={downloadQRCode}
                    className="btn btn-outline btn-primary"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download QR
                  </button>
                  <button
                    onClick={shareAddress}
                    className="btn btn-outline btn-secondary"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Address
                  </button>
                  <button onClick={generateQRCode} className="btn btn-outline">
                    <QrCode className="w-4 h-4 mr-2" />
                    Regenerate
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-lg mb-4">How to Receive</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-primary text-primary-content rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h3 className="font-semibold">Share Your Address</h3>
                  <p className="text-sm text-base-content/70">
                    Share your wallet address or QR code with the sender. They
                    can scan the QR code or copy the address.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-primary text-primary-content rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h3 className="font-semibold">Select Correct Network</h3>
                  <p className="text-sm text-base-content/70">
                    Make sure the sender is using the same network (
                    {currentNetwork?.label}) to avoid loss of funds.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-primary text-primary-content rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h3 className="font-semibold">Wait for Confirmation</h3>
                  <p className="text-sm text-base-content/70">
                    Once the transaction is confirmed on the blockchain, your
                    balance will be updated automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Warning */}
        <div className="alert alert-warning mt-6">
          <AlertCircle className="w-6 h-6" />
          <div>
            <h3 className="font-bold">Security Notice</h3>
            <p className="text-sm">
              Only share this address with trusted parties. Anyone with this
              address can send you cryptocurrency, but they cannot access your
              funds without your private key.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiveTransaction;
