import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface SkeletonProps {
  count?: number;
  width?: string | number;
  height?: string | number;
  circle?: boolean;
  className?: string;
}

const CustomSkeleton: React.FC<SkeletonProps> = ({ count = 1, ...props }) => {
  return <Skeleton count={count} {...props} />;
};

// Navbar Skeleton - matches the exact navbar layout
export const NavbarSkeleton: React.FC = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <CustomSkeleton circle height={40} width={40} />
          <CustomSkeleton height={32} width={60} />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-1">
          <CustomSkeleton height={20} width={60} className="mx-4" />
          <CustomSkeleton height={20} width={80} className="mx-4" />
          <CustomSkeleton height={20} width={100} className="mx-4" />
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <CustomSkeleton circle height={40} width={40} />
            <div className="hidden md:block">
              <CustomSkeleton height={16} width={80} className="mb-1" />
              <CustomSkeleton height={12} width={60} />
            </div>
            <CustomSkeleton height={16} width={16} />
          </div>
          <CustomSkeleton height={24} width={24} className="lg:hidden" />
        </div>
      </div>
    </div>
  </nav>
);

// Sidebar Skeleton - matches the sidebar (expanded state)
export const SidebarSkeleton: React.FC = () => (
  <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-40">
    {/* Header */}
    <div className="border-b border-gray-200 p-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <CustomSkeleton circle height={32} width={32} />
        <CustomSkeleton height={20} width={60} />
      </div>
      <CustomSkeleton circle height={24} width={24} />
    </div>

    {/* User */}
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-center space-x-3">
        <CustomSkeleton circle height={40} width={40} />
        <div className="flex-1">
          <CustomSkeleton height={16} width={120} className="mb-1" />
          <CustomSkeleton height={12} width={80} />
        </div>
      </div>
    </div>

    {/* Nav items */}
    <div className="p-4 space-y-2">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center space-x-3 px-3 py-2 rounded-lg">
          <CustomSkeleton circle height={20} width={20} />
          <CustomSkeleton height={14} width={90} />
        </div>
      ))}
    </div>

    {/* Quick actions */}
    <div className="px-4 space-y-2">
      {[...Array(2)].map((_, i) => (
        <div key={i} className="flex items-center space-x-3 px-3 py-2 rounded-lg">
          <CustomSkeleton circle height={20} width={20} />
          <CustomSkeleton height={14} width={110} />
        </div>
      ))}
    </div>

    {/* Footer */}
    <div className="mt-auto p-4 border-t border-gray-200">
      <div className="flex items-center space-x-3 px-3 py-2 rounded-lg">
        <CustomSkeleton circle height={20} width={20} />
        <CustomSkeleton height={14} width={70} />
      </div>
    </div>
  </div>
);

// Home Page Skeleton - matches the hero section and features
export const HomeSkeleton: React.FC = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
    {/* Hero Section */}
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        {/* Floating Badge */}
        <CustomSkeleton height={32} width={200} className="mx-auto mb-4" />
        
        {/* Main Headline */}
        <CustomSkeleton height={80} width="80%" className="mx-auto mb-6" />
        
        {/* Subheadline */}
        <CustomSkeleton height={24} width="70%" className="mx-auto mb-12" count={3} />
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <CustomSkeleton height={56} width={200} />
          <CustomSkeleton height={56} width={150} />
        </div>
        <CustomSkeleton height={16} width={300} className="mx-auto" />
      </div>
    </div>

    {/* Features Section */}
    <div className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <CustomSkeleton height={48} width="60%" className="mx-auto mb-4" />
          <CustomSkeleton height={20} width="50%" className="mx-auto" count={2} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-lg">
              <CustomSkeleton circle height={64} width={64} className="mb-6" />
              <CustomSkeleton height={24} width="80%" className="mb-3" />
              <CustomSkeleton height={16} width="100%" count={3} />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Stats Section */}
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="text-center">
              <CustomSkeleton circle height={64} width={64} className="mx-auto mb-4 bg-white/20" />
              <CustomSkeleton height={48} width={80} className="mx-auto mb-2 bg-white/20" />
              <CustomSkeleton height={16} width={100} className="mx-auto bg-white/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Dashboard Skeleton - matches the exact dashboard layout
export const DashboardSkeleton: React.FC = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <CustomSkeleton height={40} width="60%" className="mb-2" />
        <CustomSkeleton height={20} width="40%" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <CustomSkeleton circle height={40} width={40} />
              <CustomSkeleton height={20} width={60} />
            </div>
            <CustomSkeleton height={24} width="70%" className="mb-2" />
            <CustomSkeleton height={16} width="50%" />
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - User Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <CustomSkeleton height={30} width="50%" className="mb-6" />
            <div className="space-y-4">
              <div>
                <CustomSkeleton height={16} width="30%" className="mb-2" />
                <CustomSkeleton height={40} />
              </div>
              <div>
                <CustomSkeleton height={16} width="40%" className="mb-2" />
                <CustomSkeleton height={40} />
              </div>
              <div>
                <CustomSkeleton height={16} width="35%" className="mb-2" />
                <CustomSkeleton height={40} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Wallets */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <CustomSkeleton height={30} width="40%" />
              <CustomSkeleton height={40} width={120} />
            </div>
            
            {/* Wallet Cards */}
            <div className="space-y-4">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <CustomSkeleton height={20} width={120} className="mb-2" />
                      <CustomSkeleton height={16} width={200} />
                    </div>
                    <CustomSkeleton height={32} width={80} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <CustomSkeleton height={14} width="50%" className="mb-1" />
                      <CustomSkeleton height={20} width="100%" />
                    </div>
                    <div>
                      <CustomSkeleton height={14} width="60%" className="mb-1" />
                      <CustomSkeleton height={20} width="100%" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Profile Skeleton - matches the exact profile layout with tabs
export const ProfileSkeleton: React.FC = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <CustomSkeleton height={40} width="60%" className="mb-2" />
        <CustomSkeleton height={20} width="40%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden sticky top-8">
            {/* Profile Header */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-white">
              <div className="flex items-center space-x-4 mb-6">
                <CustomSkeleton circle height={80} width={80} className="bg-white/20" />
                <div>
                  <CustomSkeleton height={24} width={120} className="mb-2 bg-white/20" />
                  <CustomSkeleton height={16} width={80} className="bg-white/20" />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <CustomSkeleton circle height={16} width={16} className="bg-white/20" />
                <CustomSkeleton height={16} width="60%" className="bg-white/20" />
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="p-6">
              <div className="space-y-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-3 px-4 py-3 rounded-xl">
                    <CustomSkeleton circle height={20} width={20} />
                    <CustomSkeleton height={16} width={80} />
                  </div>
                ))}
              </div>
              
              {/* Logout Button */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-2 px-4 py-3 bg-red-50 rounded-xl">
                  <CustomSkeleton circle height={20} width={20} />
                  <CustomSkeleton height={16} width={60} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content - Tab Content */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Tab Header */}
            <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-6">
              <div className="flex items-center space-x-3">
                <CustomSkeleton circle height={28} width={28} />
                <CustomSkeleton height={24} width="40%" />
              </div>
              <CustomSkeleton height={16} width="60%" className="mt-1" />
            </div>

            {/* Tab Content - Profile Tab Layout */}
            <div className="p-8">
              <div className="space-y-6">
                {/* First row - 2 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <CustomSkeleton height={16} width="30%" className="mb-2" />
                    <CustomSkeleton height={48} />
                  </div>
                  <div>
                    <CustomSkeleton height={16} width="30%" className="mb-2" />
                    <CustomSkeleton height={48} />
                  </div>
                </div>
                
                {/* Second row - full width */}
                <div>
                  <CustomSkeleton height={16} width="25%" className="mb-2" />
                  <CustomSkeleton height={48} />
                </div>
                
                {/* Third row - full width with disabled styling */}
                <div>
                  <CustomSkeleton height={16} width="35%" className="mb-2" />
                  <CustomSkeleton height={48} className="bg-gray-100" />
                  <div className="flex items-center space-x-1 mt-2">
                    <CustomSkeleton circle height={12} width={12} />
                    <CustomSkeleton height={12} width="40%" />
                  </div>
                </div>
                
                {/* Save Button */}
                <div className="mt-8 flex justify-end">
                  <CustomSkeleton height={48} width={140} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Wallet Details Skeleton - matches the wallet details page
export const WalletDetailsSkeleton: React.FC = () => (
  <div className="min-h-screen bg-base-200 py-8 px-4">
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <CustomSkeleton height={30} width="30%" className="mb-8" />
      
      {/* Wallet Info Card */}
      <div className="card bg-base-100 shadow-xl mb-6">
        <div className="card-body">
          <CustomSkeleton height={25} width="40%" className="mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i}>
                <CustomSkeleton height={15} width="30%" className="mb-1" />
                <CustomSkeleton height={40} />
              </div>
            ))}
          </div>
          <CustomSkeleton height={20} width="25%" className="mt-4 mb-2" />
          <CustomSkeleton height={30} width="100%" />
        </div>
      </div>

      {/* PIN Form Card */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <CustomSkeleton height={25} width="50%" className="mb-4" />
          <CustomSkeleton height={20} width="80%" className="mb-6" />
          <CustomSkeleton height={40} width="100%" />
          <CustomSkeleton height={40} width="30%" className="ml-auto" />
        </div>
      </div>
    </div>
  </div>
);

// Wallet Setup Skeleton - matches the wallet setup page
export const WalletSetupSkeleton: React.FC = () => (
  <div className="min-h-screen bg-base-200 py-8 px-4">
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <CustomSkeleton height={30} width="50%" className="mb-8" />
      <CustomSkeleton height={20} width="30%" className="mb-6" />

      {/* Progress Steps */}
      <div className="flex justify-between items-center mb-8">
        <CustomSkeleton circle height={40} width={40} />
        <CustomSkeleton height={2} width="30%" />
        <CustomSkeleton circle height={40} width={40} />
      </div>

      {/* Form Card */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <CustomSkeleton height={25} width="60%" className="mb-4" />
          <CustomSkeleton height={20} width="80%" className="mb-6" />
          <div className="space-y-4">
            <div>
              <CustomSkeleton height={16} width="30%" className="mb-2" />
              <CustomSkeleton height={40} />
            </div>
            <div>
              <CustomSkeleton height={16} width="35%" className="mb-2" />
              <CustomSkeleton height={40} />
            </div>
            <div>
              <CustomSkeleton height={16} width="40%" className="mb-2" />
              <CustomSkeleton height={40} />
            </div>
          </div>
          <div className="mt-6">
            <CustomSkeleton height={40} width="40%" className="ml-auto" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Auth Skeleton - matches login/register forms
export const AuthSkeleton: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4">
    <div className="max-w-md w-full space-y-8">
      {/* Header */}
      <div className="text-center">
        <CustomSkeleton height={40} width="70%" className="mx-auto mb-4" />
        <CustomSkeleton height={20} width="50%" className="mx-auto mb-8" />
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div>
          <CustomSkeleton height={16} width="30%" className="mb-2" />
          <CustomSkeleton height={40} />
        </div>
        <div>
          <CustomSkeleton height={16} width="35%" className="mb-2" />
          <CustomSkeleton height={40} />
        </div>
        <div>
          <CustomSkeleton height={16} width="40%" className="mb-2" />
          <CustomSkeleton height={40} />
        </div>
      </div>

      {/* Links */}
      <div className="text-center">
        <CustomSkeleton height={16} width="40%" className="mx-auto mb-4" />
        <CustomSkeleton height={16} width="35%" className="mx-auto" />
      </div>

      {/* Submit Button */}
      <CustomSkeleton height={40} width="100%" />
    </div>
  </div>
);

// Footer Skeleton - matches the footer layout
export const FooterSkeleton: React.FC = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <CustomSkeleton height={24} width="60%" className="mb-4 bg-gray-700" />
            <div className="space-y-2">
              <CustomSkeleton height={16} width="80%" className="bg-gray-700" />
              <CustomSkeleton height={16} width="70%" className="bg-gray-700" />
              <CustomSkeleton height={16} width="90%" className="bg-gray-700" />
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-800 mt-8 pt-8 text-center">
        <CustomSkeleton height={16} width="40%" className="mx-auto bg-gray-700" />
      </div>
    </div>
  </footer>
);