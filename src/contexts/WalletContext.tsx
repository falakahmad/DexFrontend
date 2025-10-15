import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
  useRef,
  useCallback,
} from "react";
import { type Wallet, type WalletDetails } from "../services/api";
import { walletAPI } from "../services/api";
import { toast } from "react-toastify";

// Types
interface WalletState {
  wallets: Wallet[];
  selectedWallet: WalletDetails | null;
  isLoading: boolean;
  hasWallet: boolean;
  hasFetched: boolean; // Add flag to prevent multiple fetches
}

interface WalletContextType extends WalletState {
  fetchWallets: () => Promise<void>;
  generateWallet: (walletType: string, walletPin: string) => Promise<void>;
  retrieveWalletDetails: (address: string, walletPin: string) => Promise<void>;
  clearSelectedWallet: () => void;
  clearAllWalletData: () => void; // Add function to clear all wallet data
}

// Initial state
const initialState: WalletState = {
  wallets: [],
  selectedWallet: null,
  isLoading: false,
  hasWallet: false,
  hasFetched: false, // Initialize as false
};

// Action types
type WalletAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_WALLETS"; payload: Wallet[] }
  | { type: "SET_SELECTED_WALLET"; payload: WalletDetails | null }
  | { type: "ADD_WALLET"; payload: Wallet }
  | { type: "CLEAR_SELECTED_WALLET" }
  | { type: "SET_FETCHED"; payload: boolean }
  | { type: "CLEAR_ALL" }; // Add action to clear all wallet data

// Reducer
const walletReducer = (
  state: WalletState,
  action: WalletAction
): WalletState => {
  switch (action.type) {
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };
    case "SET_WALLETS":
      return {
        ...state,
        wallets: action.payload,
        hasWallet: action.payload.length > 0,
        hasFetched: true, // Mark as fetched when wallets are set
      };
    case "SET_SELECTED_WALLET":
      return {
        ...state,
        selectedWallet: action.payload,
      };
    case "ADD_WALLET":
      return {
        ...state,
        wallets: [...state.wallets, action.payload],
        hasWallet: true,
      };
    case "CLEAR_SELECTED_WALLET":
      return {
        ...state,
        selectedWallet: null,
      };
    case "SET_FETCHED":
      return {
        ...state,
        hasFetched: action.payload,
      };
    case "CLEAR_ALL":
      return {
        ...initialState, // Reset to initial state
      };
    default:
      return state;
  }
};

// Create context
const WalletContext = createContext<WalletContextType | undefined>(undefined);

// Wallet provider component
export const WalletProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(walletReducer, initialState);
  const fetchTimeoutRef = useRef<number | null>(null);

  // Fetch user's wallets with rate limiting protection
  const fetchWallets = async () => {
    // Prevent multiple simultaneous fetches
    if (state.isLoading || state.hasFetched) {
      return;
    }

    // Clear any existing timeout
    if (fetchTimeoutRef.current) {
      clearTimeout(fetchTimeoutRef.current);
    }

    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const response = await walletAPI.getWalletList();

      if (response.success) {
        dispatch({ type: "SET_WALLETS", payload: response.data || [] });
      } else {
        // Don't show error toast for rate limiting - just log it
        if (response.message?.includes("Too many requests")) {
          console.warn("Rate limited - will retry later");
          // Set a timeout to retry after a delay
          fetchTimeoutRef.current = setTimeout(() => {
            dispatch({ type: "SET_FETCHED", payload: false });
          }, 30000); // Retry after 30 seconds
        } else {
          toast.error(response.message || "Failed to fetch wallets");
        }
      }
    } catch (error: any) {
      console.error("Error fetching wallets:", error);

      // Handle rate limiting specifically
      if (error.response?.status === 429) {
        console.warn("Rate limited - will retry later");
        // Set a timeout to retry after a delay
        fetchTimeoutRef.current = setTimeout(() => {
          dispatch({ type: "SET_FETCHED", payload: false });
        }, 30000); // Retry after 30 seconds
      } else {
        toast.error(error.response?.data?.message || "Failed to fetch wallets");
      }
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  // Generate new wallet
  const generateWallet = async (walletType: string, walletPin: string) => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const response = await walletAPI.generateWallet({
        walletType,
        walletPin,
      });

      if (response.success) {
        const newWallet: Wallet = {
          walletId: response.data.walletId,
          address: response.data.address,
          publicKey: response.data.publicKey,
          checksumAddress: response.data.checksumAddress,
          derivationPath: response.data.derivationPath,
          walletType: response.data.walletType,
          standard: response.data.standard,
          compatibleNetworks: response.data.compatibleNetworks,
          createdAt: response.data.createdAt,
          isActive: true,
        };

        dispatch({ type: "ADD_WALLET", payload: newWallet });
        toast.success("Wallet generated successfully!");
      } else {
        toast.error(response.message || "Failed to generate wallet");
      }
    } catch (error: any) {
      console.error("Error generating wallet:", error);
      toast.error(error.response?.data?.message || "Failed to generate wallet");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  // Retrieve wallet details
  const retrieveWalletDetails = async (address: string, walletPin: string) => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const response = await walletAPI.retrieveWallet(address, walletPin);

      if (response.success) {
        // Create wallet details with the actual backend response structure
        const walletDetails: WalletDetails = {
          walletId: response.data.walletId || "",
          address: response.data.address,
          publicKey: response.data.publicKey,
          checksumAddress: response.data.address, // Use address as checksum if not provided
          derivationPath: response.data.derivationPath || "m/44'/60'/0'/0/0",
          walletType: response.data.walletType || "personal",
          standard: "evm", // Default to EVM
          compatibleNetworks: [
            "ethereum",
            "polygon",
            "bsc",
            "arbitrum",
            "optimism",
          ], // Default networks
          createdAt: new Date().toISOString(), // Use current time if not provided
          isActive: true, // Default to active
          privateKey: response.data.privateKey,
          mnemonic: response.data.mnemonic,
        };

        dispatch({ type: "SET_SELECTED_WALLET", payload: walletDetails });
        toast.success("Wallet details retrieved successfully!");
      } else {
        toast.error(response.message || "Failed to retrieve wallet details");
      }
    } catch (error: any) {
      console.error("Error retrieving wallet details:", error);
      toast.error(
        error.response?.data?.message || "Failed to retrieve wallet details"
      );
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  // Clear selected wallet
  const clearSelectedWallet = useCallback(() => {
    dispatch({ type: "CLEAR_SELECTED_WALLET" });
  }, []);

  // Clear all wallet data (for logout)
  const clearAllWalletData = useCallback(() => {
    dispatch({ type: "CLEAR_ALL" });
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (fetchTimeoutRef.current) {
        clearTimeout(fetchTimeoutRef.current);
      }
    };
  }, []);

  const value: WalletContextType = {
    ...state,
    fetchWallets,
    generateWallet,
    retrieveWalletDetails,
    clearSelectedWallet,
    clearAllWalletData,
  };

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
};

// Custom hook to use wallet context
export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};
