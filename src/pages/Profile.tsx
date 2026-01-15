import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, Wallet, Edit2, Save, X, Camera, Menu } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Sidebar } from '../components/ui/layout/Sidebar';
import { WalletButton } from '../components/wallet/WalletButton';
import { useWallet } from '../hooks/useWallet';
import { authApi } from '../services/api';

export const Profile: React.FC = () => {
  const { wallet } = useWallet();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState({
    name: '',
    email: '',
    createdAt: '',
    profileImage: ''
  });

  useEffect(() => {
    // Load user data from API first, then fallback to localStorage
    const loadUserData = async () => {
      const token = localStorage.getItem('auth_token');
      
      if (token) {
        try {
          // Try to fetch profile from API
          const response = await authApi.getProfile();
          if (response.success && response.data) {
            setUser({
              name: response.data.name || 'User',
              email: response.data.email || '',
              createdAt: response.data.createdAt || new Date().toISOString(),
              profileImage: response.data.profileImage || ''
            });
            // Update localStorage with fresh data
            localStorage.setItem('demo_user', JSON.stringify({
              id: response.data.id,
              name: response.data.name,
              email: response.data.email,
              profileImage: response.data.profileImage,
              createdAt: response.data.createdAt
            }));
            return;
          }
        } catch (error) {
          console.log('Failed to fetch profile from API, using localStorage:', error);
        }
      }
      
      // Fallback to localStorage
      const demoUser = localStorage.getItem('demo_user');
      if (demoUser) {
        try {
          const userData = JSON.parse(demoUser);
          setUser({
            name: userData.name || 'User',
            email: userData.email || '',
            createdAt: userData.createdAt || new Date().toISOString(),
            profileImage: userData.profileImage || ''
          });
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    };
    
    loadUserData();
  }, []);

  const handleSave = async () => {
    try {
      setIsLoading(true);
      console.log('handleSave called!');
      
      // Save to backend if token exists
      const token = localStorage.getItem('auth_token');
      console.log('Token exists:', !!token);
      
      if (token) {
        console.log('Saving profile to backend...', {
          name: user.name,
          email: user.email,
          hasImage: !!user.profileImage,
          imageLength: user.profileImage?.length || 0
        });
        
        try {
          const response = await authApi.updateProfile({
            name: user.name,
            email: user.email,
            profileImage: user.profileImage
          });
          
          console.log('Backend response:', response);
          
          if (response.success) {
            console.log('Profile updated successfully on backend');
            // Update local state with response data if available
            if (response.user) {
              const updatedUser = response.user;
              setUser(prev => ({
                ...prev,
                name: updatedUser.name || prev.name,
                email: updatedUser.email || prev.email,
                profileImage: updatedUser.profileImage || prev.profileImage
              }));
            }
            // Update localStorage with latest data
            const updatedUser = { ...user, updatedAt: new Date().toISOString() };
            localStorage.setItem('demo_user', JSON.stringify(updatedUser));
            alert('Profile updated successfully!');
            setIsEditing(false);
          } else {
            console.error('Failed to update profile on backend:', response);
            alert('Error: ' + (response.error || 'Failed to save profile'));
          }
        } catch (apiError: any) {
          console.error('API Error:', apiError);
          // If API is not available, fallback to localStorage only
          if (apiError.isNetworkError || !apiError.response) {
            console.log('Backend not available, saving only to localStorage');
            const updatedUser = { ...user, updatedAt: new Date().toISOString() };
            localStorage.setItem('demo_user', JSON.stringify(updatedUser));
            alert('Profile saved locally (backend unavailable)');
            setIsEditing(false);
          } else {
            const errorMessage = apiError.response?.data?.error || apiError.message || 'Failed to save profile';
            alert('Error: ' + errorMessage);
          }
        }
      } else {
        console.log('No token found, saving only to localStorage');
        // Save to localStorage for demo
        const updatedUser = { ...user, updatedAt: new Date().toISOString() };
        localStorage.setItem('demo_user', JSON.stringify(updatedUser));
        alert('Profile saved locally');
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error: ' + (error instanceof Error ? error.message : 'Unknown error'));
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        setUser({ ...user, profileImage: imageData });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        user={user || undefined}
        wallet={wallet}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        {/* Header */}
        <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-base sm:text-lg">F</span>
                  </div>
                  <div>
                    <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">FinChain</h1>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <WalletButton
                  wallet={wallet}
                  onConnect={() => {}}
                  onDisconnect={() => {}}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Profile
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Manage your account information and settings
            </p>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Profile Card */}
          <Card className="lg:col-span-2">
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-6">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  Personal Information
                </h2>
                {!isEditing ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(false)}
                      className="flex items-center justify-center gap-2 w-full sm:w-auto"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleSave}
                      disabled={isLoading}
                      isLoading={isLoading}
                      className="flex items-center justify-center gap-2 w-full sm:w-auto"
                    >
                      <Save className="w-4 h-4" />
                      {isLoading ? 'Saving...' : 'Save'}
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-4 sm:space-y-6">
                {/* Profile Image */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Profile Picture
                  </label>
                  <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center overflow-hidden border-2 border-gray-200 dark:border-gray-700 flex-shrink-0">
                      {user.profileImage ? (
                        <img 
                          src={user.profileImage} 
                          alt="Profile" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                      )}
                    </div>
                    {isEditing && (
                      <div className="relative">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                          onClick={() => document.getElementById('imageInput')?.click()}
                        >
                          <Camera className="w-4 h-4" />
                          Upload
                        </Button>
                        <input
                          id="imageInput"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </label>
                  {isEditing ? (
                    <Input
                      value={user.name}
                      onChange={(e) => setUser({ ...user, name: e.target.value })}
                      placeholder="Enter your name"
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <User className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-900 dark:text-white">{user.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  {isEditing ? (
                    <Input
                      type="email"
                      value={user.email}
                      onChange={(e) => setUser({ ...user, email: e.target.value })}
                      placeholder="Enter your email"
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-900 dark:text-white">{user.email}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Member Since
                  </label>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-900 dark:text-white">
                      {formatDate(user.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Wallet Info Card */}
          <Card>
            <div className="p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">
                Wallet Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Wallet Address
                  </label>
                  <div className="flex items-start gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Wallet className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span className="text-xs font-mono text-gray-900 dark:text-white break-all flex-1 min-w-0">
                      {wallet?.address || 'Not connected'}
                    </span>
                    {wallet?.address && (
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(wallet.address);
                          // You could add a toast notification here
                        }}
                        className="text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors shrink-0 p-1"
                        title="Copy address"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Network
                  </label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="text-sm text-gray-900 dark:text-white">
                      {wallet?.network || 'N/A'}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Status
                  </label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className={`text-sm font-medium ${
                      wallet?.isConnected 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {wallet?.isConnected ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
        </main>
      </div>
    </div>
  );
};
