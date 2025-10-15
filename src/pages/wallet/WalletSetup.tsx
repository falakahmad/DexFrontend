import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useWallet } from '../../contexts/WalletContext';
import { authAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { WalletSetupSkeleton } from '../../components/Skeleton';

const WalletSetup: React.FC = () => {
  const [step, setStep] = useState(1); // 1: PIN setup, 2: Wallet creation
  const [walletPin, setWalletPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [walletType, setWalletType] = useState('personal');
  const [isLoading, setIsLoading] = useState(false);
  const [hasWalletPin, setHasWalletPin] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true); // Add initialization state
  const hasCheckedWalletRef = useRef(false);
  
  const { user, isAuthenticated } = useAuth();
  const { generateWallet, hasWallet, fetchWallets, wallets } = useWallet();
  const navigate = useNavigate();

  useEffect(() => {
    console.log('WalletSetup useEffect running', { isAuthenticated, walletsLength: wallets.length, hasChecked: hasCheckedWalletRef.current });
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Prevent multiple checks
    if (hasCheckedWalletRef.current) {
      return;
    }

    // First fetch wallets to check if user already has one
    fetchWallets().then(() => {
      console.log('After fetchWallets', { walletsLength: wallets.length, hasChecked: hasCheckedWalletRef.current });
      
      // After fetching, check if user already has a wallet using wallets array
      if (wallets.length > 0 && !hasCheckedWalletRef.current) {
        console.log('Showing notification and redirecting');
        hasCheckedWalletRef.current = true;
        toast.info('You already have a wallet!');
        navigate('/dashboard');
        return;
      }

      // Check if user has wallet PIN
      checkWalletPinStatus();
      setIsInitializing(false); // Mark initialization as complete
      hasCheckedWalletRef.current = true;
    });
  }, [isAuthenticated, navigate]);

  const checkWalletPinStatus = async () => {
    try {
      // This would need to be implemented in the backend
      // For now, we'll assume user doesn't have a PIN
      setHasWalletPin(false);
    } catch (error) {
      console.error('Error checking wallet PIN status:', error);
    }
  };

  const handlePinSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (walletPin !== confirmPin) {
      toast.error('PINs do not match');
      return;
    }

    if (walletPin.length !== 4 || !/^\d{4}$/.test(walletPin)) {
      toast.error('PIN must be exactly 4 digits');
      return;
    }

    setIsLoading(true);

    try {
      const response = await authAPI.setupWalletPin({ walletPin });
      
      if (response.success) {
        setHasWalletPin(true);
        setStep(2);
        toast.success('Wallet PIN set successfully!');
      } else {
        toast.error(response.message || 'Failed to set wallet PIN');
      }
    } catch (error: any) {
      console.error('PIN setup error:', error);
      toast.error(error.response?.data?.message || 'Failed to set wallet PIN');
    } finally {
      setIsLoading(false);
    }
  };

  const handleWalletCreation = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hasWalletPin) {
      toast.error('Please set up your wallet PIN first');
      return;
    }

    setIsLoading(true);

    try {
      await generateWallet(walletType, walletPin);
      navigate('/dashboard');
    } catch (error) {
      console.error('Wallet creation error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  // Show loading screen while initializing
  if (isInitializing) {
    return <WalletSetupSkeleton />;
  }

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center ${step >= 1 ? 'text-primary' : 'text-base-content/30'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 1 ? 'bg-primary text-primary-content' : 'bg-base-300 text-base-content/50'
              }`}>
                1
              </div>
              <span className="ml-2 text-sm font-medium">Setup PIN</span>
            </div>
            <div className={`w-8 h-0.5 ${step >= 2 ? 'bg-primary' : 'bg-base-300'}`}></div>
            <div className={`flex items-center ${step >= 2 ? 'text-primary' : 'text-base-content/30'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 2 ? 'bg-primary text-primary-content' : 'bg-base-300 text-base-content/50'
              }`}>
                2
              </div>
              <span className="ml-2 text-sm font-medium">Create Wallet</span>
            </div>
          </div>
        </div>

        {/* Step 1: PIN Setup */}
        {step === 1 && (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Setup Wallet PIN</h2>
              <p className="text-base-content/70 mb-6">
                Create a 4-digit PIN to secure your wallet. This PIN will be required for all wallet operations.
              </p>
              
              <form onSubmit={handlePinSetup} className="space-y-6">
                <div>
                  <label htmlFor="walletPin" className="block text-sm font-medium text-base-content mb-2">
                    Wallet PIN
                  </label>
                  <input
                    id="walletPin"
                    type="password"
                    maxLength={4}
                    required
                    className="input input-bordered w-full text-center text-2xl tracking-widest"
                    placeholder="0000"
                    value={walletPin}
                    onChange={(e) => setWalletPin(e.target.value.replace(/\D/g, ''))}
                  />
                  <p className="text-xs text-base-content/60 mt-1">
                    Enter a 4-digit PIN
                  </p>
                </div>

                <div>
                  <label htmlFor="confirmPin" className="block text-sm font-medium text-base-content mb-2">
                    Confirm PIN
                  </label>
                  <input
                    id="confirmPin"
                    type="password"
                    maxLength={4}
                    required
                    className="input input-bordered w-full text-center text-2xl tracking-widest"
                    placeholder="0000"
                    value={confirmPin}
                    onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
                  />
                </div>

                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    disabled={isLoading || walletPin.length !== 4 || confirmPin.length !== 4}
                    className="btn btn-primary"
                  >
                    {isLoading ? (
                      <span className="loading loading-spinner loading-sm"></span>
                    ) : (
                      'Setup PIN'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Step 2: Wallet Creation */}
        {step === 2 && (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create Your Wallet</h2>
              <p className="text-base-content/70 mb-6">
                Choose the type of wallet you want to create. This wallet will work across multiple blockchain networks.
              </p>
              
              <form onSubmit={handleWalletCreation} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-base-content mb-3">
                    Wallet Type
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { value: 'personal', label: 'Personal', description: 'For personal use' },
                      { value: 'business', label: 'Business', description: 'For business transactions' },
                      { value: 'cold_storage', label: 'Cold Storage', description: 'For long-term storage' },
                      { value: 'hot_wallet', label: 'Hot Wallet', description: 'For frequent transactions' },
                    ].map((type) => (
                      <label key={type.value} className="cursor-pointer">
                        <input
                          type="radio"
                          name="walletType"
                          value={type.value}
                          checked={walletType === type.value}
                          onChange={(e) => setWalletType(e.target.value)}
                          className="radio radio-primary"
                        />
                        <div className="ml-3">
                          <div className="font-medium">{type.label}</div>
                          <div className="text-sm text-base-content/70">{type.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="alert alert-info">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="font-bold">Important Security Notice</h3>
                    <div className="text-xs">
                      <p>• Your wallet will be encrypted and stored securely</p>
                      <p>• You can only create one wallet per account</p>
                      <p>• This wallet works on Ethereum, Polygon, BSC, Arbitrum, and Optimism</p>
                      <p>• Keep your PIN safe - it cannot be recovered if lost</p>
                    </div>
                  </div>
                </div>

                <div className="card-actions justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn btn-outline"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary"
                  >
                    {isLoading ? (
                      <span className="loading loading-spinner loading-sm"></span>
                    ) : (
                      'Create Wallet'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletSetup;
