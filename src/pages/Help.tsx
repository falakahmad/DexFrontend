import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  HelpCircle,
  Search,
  BookOpen,
  MessageCircle,
  Mail,
  Phone,
  ChevronRight,
  ChevronDown,
  Wallet,
  Shield,
  Key,
  Settings,
  Download,
  AlertCircle,
  CheckCircle,
  FileText,
  Video,
  Users,
  Globe,
} from "lucide-react";

const Help = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("getting-started");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const tabs = [
    { id: "getting-started", label: "Getting Started", icon: BookOpen },
    { id: "wallet-guide", label: "Wallet Guide", icon: Wallet },
    { id: "security", label: "Security", icon: Shield },
    { id: "faq", label: "FAQ", icon: HelpCircle },
    { id: "contact", label: "Contact", icon: MessageCircle },
  ];

  const faqs = [
    {
      question: "How do I create my first wallet?",
      answer:
        "To create your first wallet, go to the Dashboard and click 'Create Wallet'. You'll need to set up a 4-digit PIN for security, then choose your wallet type. The process is simple and takes just a few minutes.",
    },
    {
      question: "Is my wallet secure?",
      answer:
        "Yes! Your wallet uses bank-level AES-256-CBC encryption and is protected by your 4-digit PIN. Your private keys are encrypted and stored securely on our servers. We never have access to your PIN or private keys.",
    },
    {
      question: "Which blockchains are supported?",
      answer:
        "DEX supports Ethereum, Polygon, Binance Smart Chain (BSC), Arbitrum, and Optimism. You can use the same wallet across all these networks.",
    },
    {
      question: "How do I view my wallet details?",
      answer:
        "Click on any wallet in your Dashboard, then enter your 4-digit PIN to view sensitive details like your private key and seed phrase. Always keep this information secure.",
    },
    {
      question: "Can I change my wallet PIN?",
      answer:
        "Yes! Go to Profile > Wallet PIN tab to change your PIN. You'll need to enter your current PIN and set a new 4-digit PIN.",
    },
    {
      question: "What if I forget my PIN?",
      answer:
        "Unfortunately, PINs cannot be recovered for security reasons. However, you can reset your wallet by going through the account recovery process, which will require email verification.",
    },
    {
      question: "How do I backup my wallet?",
      answer:
        "We recommend writing down your seed phrase and storing it in a secure location. You can view your seed phrase by accessing your wallet details with your PIN.",
    },
    {
      question: "Are there any fees?",
      answer:
        "DEX is completely free to use! We don't charge any fees for creating wallets or viewing balances. You only pay network fees when making transactions.",
    },
  ];

  const gettingStartedSteps = [
    {
      title: "Create Your Account",
      description: "Sign up with your email address and verify your account",
      icon: Users,
      completed: true,
    },
    {
      title: "Set Up Your Wallet PIN",
      description: "Create a secure 4-digit PIN to protect your wallet",
      icon: Key,
      completed: true,
    },
    {
      title: "Generate Your Wallet",
      description: "Create your first cryptocurrency wallet",
      icon: Wallet,
      completed: false,
    },
    {
      title: "Secure Your Recovery Phrase",
      description: "Write down and store your seed phrase safely",
      icon: Shield,
      completed: false,
    },
  ];

  const walletFeatures = [
    {
      title: "Multi-Chain Support",
      description:
        "Use your wallet across Ethereum, Polygon, BSC, Arbitrum, and Optimism",
      icon: Globe,
    },
    {
      title: "PIN Protection",
      description: "Secure your wallet with a 4-digit PIN",
      icon: Key,
    },
    {
      title: "Easy Management",
      description: "View balances, addresses, and transaction history",
      icon: Settings,
    },
    {
      title: "Backup & Recovery",
      description: "Export your wallet data and restore from backup",
      icon: Download,
    },
  ];

  const securityTips = [
    {
      title: "Never Share Your PIN",
      description:
        "Your 4-digit PIN is your wallet's first line of defense. Never share it with anyone.",
      icon: Shield,
      type: "warning",
    },
    {
      title: "Store Your Seed Phrase Safely",
      description:
        "Write down your seed phrase and store it in a secure, offline location.",
      icon: FileText,
      type: "info",
    },
    {
      title: "Use Strong Passwords",
      description:
        "Create a strong password for your DEX account and enable two-factor authentication.",
      icon: Key,
      type: "success",
    },
    {
      title: "Verify Website URLs",
      description:
        "Always ensure you're on the official DEX website before entering sensitive information.",
      icon: AlertCircle,
      type: "warning",
    },
  ];

  const contactMethods = [
    {
      title: "Email Support",
      description: "Get help via email within 24 hours",
      icon: Mail,
      contact: "support@dex.com",
      availability: "24/7",
    },
    {
      title: "Live Chat",
      description: "Chat with our support team in real-time",
      icon: MessageCircle,
      contact: "Available 9 AM - 6 PM EST",
      availability: "Business Hours",
    },
    {
      title: "Phone Support",
      description: "Speak directly with our support team",
      icon: Phone,
      contact: "+1 (555) 123-4567",
      availability: "Business Hours",
    },
    {
      title: "Video Call",
      description: "Schedule a video call for complex issues",
      icon: Video,
      contact: "Book Appointment",
      availability: "By Appointment",
    },
  ];

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Help & Support
          </h1>
          <p className="text-lg text-gray-600">
            Find answers, get help, and learn how to use DEX effectively
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search help articles, FAQs, and guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden sticky top-8">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-white">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <HelpCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Help Center</h3>
                    <p className="text-indigo-100 text-sm">
                      We're here to help
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 hover:cursor-pointer ${
                          activeTab === tab.id
                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">
                      Need immediate help?
                    </p>
                    <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors hover:cursor-pointer">
                      Contact Support
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8">
            {/* Getting Started */}
            {activeTab === "getting-started" && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Getting Started with DEX
                  </h2>

                  <div className="space-y-6">
                    {gettingStartedSteps.map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <div
                          key={index}
                          className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl"
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              step.completed
                                ? "bg-green-100 text-green-600"
                                : "bg-gray-100 text-gray-400"
                            }`}
                          >
                            {step.completed ? (
                              <CheckCircle className="w-6 h-6" />
                            ) : (
                              <Icon className="w-6 h-6" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">
                              {step.title}
                            </h3>
                            <p className="text-gray-600">{step.description}</p>
                          </div>
                          {step.completed && (
                            <span className="text-green-600 text-sm font-medium">
                              Completed
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Quick Start Guide
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {walletFeatures.map((feature, index) => {
                      const Icon = feature.icon;
                      return (
                        <div
                          key={index}
                          className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl"
                        >
                          <Icon className="w-8 h-8 text-indigo-600 mb-4" />
                          <h3 className="font-semibold text-gray-900 mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {feature.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Wallet Guide */}
            {activeTab === "wallet-guide" && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Wallet Management Guide
                  </h2>

                  <div className="space-y-6">
                    <div className="border-l-4 border-indigo-500 pl-6">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Creating Your Wallet
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Follow these steps to create your first cryptocurrency
                        wallet:
                      </p>
                      <ol className="list-decimal list-inside space-y-2 text-gray-600">
                        <li>
                          Navigate to the Dashboard and click "Create Wallet"
                        </li>
                        <li>Set up a secure 4-digit PIN</li>
                        <li>
                          Choose your wallet type (Personal, Business, etc.)
                        </li>
                        <li>Confirm your wallet creation</li>
                        <li>Save your recovery phrase in a secure location</li>
                      </ol>
                    </div>

                    <div className="border-l-4 border-green-500 pl-6">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Viewing Wallet Details
                      </h3>
                      <p className="text-gray-600 mb-4">
                        To view sensitive wallet information:
                      </p>
                      <ol className="list-decimal list-inside space-y-2 text-gray-600">
                        <li>Click on any wallet in your Dashboard</li>
                        <li>Enter your 4-digit PIN when prompted</li>
                        <li>
                          View your wallet address, private key, and seed phrase
                        </li>
                        <li>Copy information as needed</li>
                        <li>Click "Hide Details" when finished</li>
                      </ol>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-6">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Managing Multiple Wallets
                      </h3>
                      <p className="text-gray-600 mb-4">
                        You can create and manage multiple wallets:
                      </p>
                      <ul className="list-disc list-inside space-y-2 text-gray-600">
                        <li>
                          Each wallet has its own unique address and private key
                        </li>
                        <li>Use different wallets for different purposes</li>
                        <li>All wallets are protected by the same PIN</li>
                        <li>View all wallets from your Dashboard</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === "security" && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Security Best Practices
                  </h2>

                  <div className="space-y-6">
                    {securityTips.map((tip, index) => {
                      const Icon = tip.icon;
                      const typeColors = {
                        warning: "border-yellow-500 bg-yellow-50",
                        info: "border-blue-500 bg-blue-50",
                        success: "border-green-500 bg-green-50",
                      };
                      const iconColors = {
                        warning: "text-yellow-600",
                        info: "text-blue-600",
                        success: "text-green-600",
                      };

                      return (
                        <div
                          key={index}
                          className={`border-l-4 pl-6 py-4 ${
                            typeColors[tip.type as keyof typeof typeColors]
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <Icon
                              className={`w-6 h-6 ${
                                iconColors[tip.type as keyof typeof iconColors]
                              } mt-1`}
                            />
                            <div>
                              <h3 className="font-semibold text-gray-900 mb-1">
                                {tip.title}
                              </h3>
                              <p className="text-gray-600">{tip.description}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Security Features
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-gray-50 rounded-xl">
                      <Shield className="w-8 h-8 text-indigo-600 mb-4" />
                      <h3 className="font-semibold text-gray-900 mb-2">
                        PIN Protection
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Your wallet is protected by a 4-digit PIN that you set
                        during creation.
                      </p>
                    </div>

                    <div className="p-6 bg-gray-50 rounded-xl">
                      <Key className="w-8 h-8 text-indigo-600 mb-4" />
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Encrypted Storage
                      </h3>
                      <p className="text-gray-600 text-sm">
                        All sensitive data is encrypted using AES-256-CBC
                        encryption.
                      </p>
                    </div>

                    <div className="p-6 bg-gray-50 rounded-xl">
                      <Settings className="w-8 h-8 text-indigo-600 mb-4" />
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Session Management
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Automatic logout and session timeout for enhanced
                        security.
                      </p>
                    </div>

                    <div className="p-6 bg-gray-50 rounded-xl">
                      <AlertCircle className="w-8 h-8 text-indigo-600 mb-4" />
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Security Alerts
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Get notified of any suspicious activity on your account.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ */}
            {activeTab === "faq" && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() =>
                          setExpandedFaq(expandedFaq === index ? null : index)
                        }
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors hover:cursor-pointer"
                      >
                        <span className="font-semibold text-gray-900">
                          {faq.question}
                        </span>
                        {expandedFaq === index ? (
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-gray-500" />
                        )}
                      </button>
                      {expandedFaq === index && (
                        <div className="px-6 pb-4 text-gray-600">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact */}
            {activeTab === "contact" && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Contact Support
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {contactMethods.map((method, index) => {
                      const Icon = method.icon;
                      return (
                        <div
                          key={index}
                          className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                          <Icon className="w-8 h-8 text-indigo-600 mb-4" />
                          <h3 className="font-semibold text-gray-900 mb-2">
                            {method.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-3">
                            {method.description}
                          </p>
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-900">
                              {method.contact}
                            </p>
                            <p className="text-xs text-gray-500">
                              {method.availability}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Submit a Support Ticket
                  </h2>

                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Subject
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="Brief description of your issue"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Priority
                        </label>
                        <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                          <option value="urgent">Urgent</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="Please describe your issue in detail..."
                      />
                    </div>

                    <div className="flex justify-end">
                      <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors hover:cursor-pointer">
                        Submit Ticket
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
