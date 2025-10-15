import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Lock,
  Shield,
  Info,
  LogOut,
  Save,
  Mail,
  Calendar,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { authAPI } from "../services/api";
import { toast } from "react-toastify";
import { ProfileSkeleton } from "../components/Skeleton";

const Profile = () => {
  const { user, isAuthenticated, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    username: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [pinData, setPinData] = useState({
    currentPin: "",
    newPin: "",
    confirmPin: "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (user) {
      setProfileData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        username: user.username || "",
      });
    }
  }, [isAuthenticated, user, navigate]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await authAPI.updateProfile(profileData);
      if (response.success) {
        updateUser(response.data.user);
        toast.success("Profile updated successfully!");
      } else {
        toast.error(response.message || "Failed to update profile");
      }
    } catch (error: any) {
      console.error("Profile update error:", error);
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long");
      return;
    }

    setIsLoading(true);

    try {
      const response = await authAPI.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      if (response.success) {
        toast.success("Password changed successfully!");
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        toast.error(response.message || "Failed to change password");
      }
    } catch (error: any) {
      console.error("Password change error:", error);
      toast.error(error.response?.data?.message || "Failed to change password");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePinChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (pinData.newPin !== pinData.confirmPin) {
      toast.error("New PINs do not match");
      return;
    }

    if (pinData.newPin.length !== 4 || !/^\d{4}$/.test(pinData.newPin)) {
      toast.error("New PIN must be exactly 4 digits");
      return;
    }

    setIsLoading(true);

    try {
      const response = await authAPI.changeWalletPin({
        currentPin: pinData.currentPin,
        newPin: pinData.newPin,
      });
      if (response.success) {
        toast.success("Wallet PIN changed successfully!");
        setPinData({
          currentPin: "",
          newPin: "",
          confirmPin: "",
        });
      } else {
        toast.error(response.message || "Failed to change wallet PIN");
      }
    } catch (error: any) {
      console.error("PIN change error:", error);
      toast.error(
        error.response?.data?.message || "Failed to change wallet PIN"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      logout();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      logout();
      navigate("/");
    }
  };

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center bg-white p-12 rounded-2xl shadow-xl">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Not Authenticated
          </h2>
          <p className="text-gray-600 mb-6">
            Please log in to view your profile.
          </p>
        </div>
      </div>
    );
  }

  // Show skeleton while loading or when user data is not ready
  if (isLoading || !user) {
    return <ProfileSkeleton />;
  }

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "password", label: "Security", icon: Lock },
    { id: "wallet-pin", label: "Wallet PIN", icon: Shield },
    { id: "account", label: "Account", icon: Info },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Account Settings
          </h1>
          <p className="text-lg text-gray-600">
            Manage your profile and security preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden sticky top-8">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-white">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl font-bold border-4 border-white/30">
                    {user.firstName?.charAt(0) || "U"}
                    {user.lastName?.charAt(0) || "S"}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">
                      {user.firstName} {user.lastName}
                    </h3>
                    <p className="text-indigo-100 text-sm">@{user.username}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{user.email}</span>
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
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all duration-200 font-medium hover:cursor-pointer"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                    <User className="w-7 h-7 text-indigo-600" />
                    <span>Profile Information</span>
                  </h2>
                  <p className="text-gray-600 mt-1">
                    Update your personal details
                  </p>
                </div>

                <div className="p-8">
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="firstName"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                          First Name
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                          value={profileData.firstName}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              firstName: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lastName"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                          value={profileData.lastName}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              lastName: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="username"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Username
                      </label>
                      <input
                        id="username"
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        value={profileData.username}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            username: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        disabled
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
                        value={user.email}
                      />
                      <p className="text-xs text-gray-500 mt-2 flex items-center space-x-1">
                        <Info className="w-3 h-3" />
                        <span>Email cannot be changed</span>
                      </p>
                    </div>

                    <div className="mt-8 flex justify-end">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-indigo-600/30 font-medium hover:cursor-pointer"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <Save className="w-5 h-5" />
                            <span>Save Changes</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {activeTab === "password" && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                    <Lock className="w-7 h-7 text-indigo-600" />
                    <span>Change Password</span>
                  </h2>
                  <p className="text-gray-600 mt-1">
                    Update your account password
                  </p>
                </div>

                <div className="p-8">
                  <form onSubmit={handlePasswordChange} className="space-y-6">
                    <div>
                      <label
                        htmlFor="currentPassword"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Current Password
                      </label>
                      <input
                        id="currentPassword"
                        type="password"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        value={passwordData.currentPassword}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            currentPassword: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                      <p className="text-sm text-indigo-800 font-medium">
                        Password Requirements:
                      </p>
                      <ul className="text-sm text-indigo-700 mt-2 space-y-1 list-disc list-inside">
                        <li>At least 6 characters long</li>
                        <li>Must match confirmation password</li>
                      </ul>
                    </div>

                    <div>
                      <label
                        htmlFor="newPassword"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        New Password
                      </label>
                      <input
                        id="newPassword"
                        type="password"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        value={passwordData.newPassword}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            newPassword: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="confirmPassword"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Confirm New Password
                      </label>
                      <input
                        id="confirmPassword"
                        type="password"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        value={passwordData.confirmPassword}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            confirmPassword: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="mt-8 flex justify-end">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-indigo-600/30 font-medium hover:cursor-pointer"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <Lock className="w-5 h-5" />
                            <span>Update Password</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {activeTab === "wallet-pin" && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                    <Shield className="w-7 h-7 text-indigo-600" />
                    <span>Wallet PIN</span>
                  </h2>
                  <p className="text-gray-600 mt-1">
                    Secure your wallet with a 4-digit PIN
                  </p>
                </div>

                <div className="p-8">
                  <form onSubmit={handlePinChange} className="space-y-6">
                    <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                      <div className="flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-amber-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-amber-900">
                            Security Notice
                          </p>
                          <p className="text-sm text-amber-800 mt-1">
                            Your PIN must be exactly 4 digits. Keep it secure
                            and never share it with anyone.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="currentPin"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Current PIN
                      </label>
                      <input
                        id="currentPin"
                        type="password"
                        maxLength={4}
                        required
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl text-center text-3xl tracking-[0.5em] font-bold focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        placeholder="••••"
                        value={pinData.currentPin}
                        onChange={(e) =>
                          setPinData({
                            ...pinData,
                            currentPin: e.target.value.replace(/\D/g, ""),
                          })
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="newPin"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        New PIN
                      </label>
                      <input
                        id="newPin"
                        type="password"
                        maxLength={4}
                        required
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl text-center text-3xl tracking-[0.5em] font-bold focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        placeholder="••••"
                        value={pinData.newPin}
                        onChange={(e) =>
                          setPinData({
                            ...pinData,
                            newPin: e.target.value.replace(/\D/g, ""),
                          })
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="confirmPin"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Confirm New PIN
                      </label>
                      <input
                        id="confirmPin"
                        type="password"
                        maxLength={4}
                        required
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl text-center text-3xl tracking-[0.5em] font-bold focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        placeholder="••••"
                        value={pinData.confirmPin}
                        onChange={(e) =>
                          setPinData({
                            ...pinData,
                            confirmPin: e.target.value.replace(/\D/g, ""),
                          })
                        }
                      />
                    </div>

                    <div className="mt-8 flex justify-end">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-indigo-600/30 font-medium hover:cursor-pointer"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <Shield className="w-5 h-5" />
                            <span>Update PIN</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {activeTab === "account" && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                    <Info className="w-7 h-7 text-indigo-600" />
                    <span>Account Information</span>
                  </h2>
                  <p className="text-gray-600 mt-1">
                    View your account details and status
                  </p>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        User ID
                      </label>
                      <code className="text-sm font-mono text-gray-800 break-all">
                        {user._id}
                      </code>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                      <label className="block text-sm font-semibold text-gray-600 mb-3">
                        Role
                      </label>
                      <span className="inline-flex items-center px-4 py-2 rounded-lg bg-indigo-100 text-indigo-800 font-medium text-sm">
                        {user.role?.toUpperCase() || "USER"}
                      </span>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                      <label className="block text-sm font-semibold text-gray-600 mb-3">
                        Email Status
                      </label>
                      <span
                        className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm ${
                          user.isEmailVerified
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.isEmailVerified ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <XCircle className="w-4 h-4" />
                        )}
                        <span>
                          {user.isEmailVerified ? "Verified" : "Not Verified"}
                        </span>
                      </span>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                      <label className="block text-sm font-semibold text-gray-600 mb-3">
                        Account Status
                      </label>
                      <span
                        className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm ${
                          user.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.isActive ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <XCircle className="w-4 h-4" />
                        )}
                        <span>{user.isActive ? "Active" : "Inactive"}</span>
                      </span>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                      <label className="text-sm font-semibold text-gray-600 mb-2 flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Created At</span>
                      </label>
                      <p className="text-sm text-gray-800 font-medium">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleString()
                          : "Unknown"}
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                      <label className="text-sm font-semibold text-gray-600 mb-2 flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Last Login</span>
                      </label>
                      <p className="text-sm text-gray-800 font-medium">
                        {user.lastLogin
                          ? new Date(user.lastLogin).toLocaleString()
                          : "Never"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
