import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { authAPI } from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "react-toastify";
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

const VerifyEmail: React.FC = () => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";
  const firstName = location.state?.firstName || "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);

    try {
      const response = await authAPI.verifyEmail({ email, otp });

      if (response.success) {
        login(response.data.user, response.data.token);
        toast.success("Email verified successfully! Welcome to DEX!");
        navigate("/dashboard");
      } else {
        toast.error(response.message || "Email verification failed");
      }
    } catch (error: any) {
      console.error("Email verification error:", error);
      toast.error(error.response?.data?.message || "Email verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!email) {
      toast.error("Email not found. Please register again.");
      navigate("/register");
      return;
    }

    setIsResending(true);

    try {
      toast.info("Please register again to receive a new OTP");
      navigate("/register");
    } catch (error: any) {
      console.error("Resend OTP error:", error);
      toast.error("Failed to resend OTP. Please try registering again.");
    } finally {
      setIsResending(false);
    }
  };

  if (!email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 text-center bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-12 max-w-md">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl mb-6 shadow-lg">
            <AlertCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Email Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            Please register again to receive verification OTP.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <span>Go to Registration</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-400/10 rounded-full blur-3xl animate-pulse delay-300"></div>
      </div>

      {/* Main Container */}
      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Glass Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            {/* Logo/Icon with Animation */}
            <div className="relative inline-block mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg transform hover:scale-110 transition-transform duration-300">
                <Mail className="w-10 h-10 text-white" />
              </div>
              {/* Pulsing Ring Animation */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 animate-ping opacity-20"></div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Verify Your Email
            </h2>
            {firstName && (
              <p className="text-lg text-gray-700 mb-2">
                Hi{" "}
                <span className="font-semibold text-blue-600">{firstName}</span>
                ! 👋
              </p>
            )}
            <p className="text-gray-600">
              We've sent a 6-digit verification code to
            </p>
            <p className="font-semibold text-blue-600 mt-1">{email}</p>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* OTP Input */}
            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-semibold text-gray-700 mb-3 text-center"
              >
                Enter Verification Code
              </label>
              <div className="relative">
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  maxLength={6}
                  required
                  className={`w-full px-4 py-4 bg-gray-50 border-2 rounded-xl focus:outline-none transition-all duration-200 text-center text-3xl tracking-[0.5em] font-bold ${
                    focusedField === "otp"
                      ? "border-blue-600 bg-white shadow-lg shadow-blue-100"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  onFocus={() => setFocusedField("otp")}
                  onBlur={() => setFocusedField(null)}
                />
                {/* Success Indicator */}
                {otp.length === 6 && (
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                    <div className="bg-green-100 rounded-full p-1">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                )}
              </div>
              <p className="mt-3 text-xs text-gray-500 text-center">
                📧 Check your email inbox and spam folder
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || otp.length !== 6}
              className="group relative w-full flex items-center justify-center py-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none hover:cursor-pointer"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Verifying...</span>
                </div>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  <span>Verify Email</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            {/* Resend OTP Section */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">
                  Didn't receive the code?
                </span>
              </div>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={isResending}
                className="inline-flex items-center space-x-2 text-gray-700 font-medium hover:text-blue-600 transition-colors group disabled:opacity-50 hover:cursor-pointer"
              >
                <RefreshCw
                  className={`w-4 h-4 ${
                    isResending ? "animate-spin" : "group-hover:rotate-180"
                  } transition-transform duration-500`}
                />
                <span>{isResending ? "Sending..." : "Resend Code"}</span>
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">
                  Check Your Email
                </h4>
                <p className="text-xs text-gray-600">
                  The verification code is valid for 10 minutes. If you don't
                  see it, check your spam or junk folder.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Badge */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-white/40 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span className="text-sm text-gray-600 font-medium">
              Secure verification process
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
