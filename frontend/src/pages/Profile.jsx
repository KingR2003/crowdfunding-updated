import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { useWallet } from '../context/WalletContext';
import Chatbot from '../components/Chatbot';

const Profile = () => {
  const { user, updateProfile } = useUser();
  const { account, network, chainId, isConnected } = useWallet();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    bio: '',
    address: ''
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Initialize form data when user loads
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        age: user.age || '',
        bio: user.bio || '',
        address: user.address || ''
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setMessage({ type: '', text: '' });

    try {
      updateProfile(formData);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      age: user?.age || '',
      bio: user?.bio || '',
      address: user?.address || ''
    });
    setIsEditing(false);
    setMessage({ type: '', text: '' });
  };

  if (!user) {
    return (
      <div className="relative z-10 max-w-7xl mx-auto mt-16 p-10 theme-text-primary">
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔒</div>
          <h3 className="text-2xl font-bold theme-text-primary mb-2">Authentication Required</h3>
          <p className="theme-text-secondary">Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 max-w-7xl mx-auto mt-16 p-10 theme-text-primary">
      <div className="theme-bg-card backdrop-blur-md theme-border-secondary border-2 rounded-3xl p-10 theme-shadow-primary">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-2">Profile</h1>
          <p className="theme-text-secondary">Manage your account and preferences</p>
        </div>

        {/* Message */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success' 
              ? 'bg-green-500/20 border border-green-500/30 text-green-400' 
              : 'bg-red-500/20 border border-red-500/30 text-red-400'
          }`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2">
            <div className="theme-bg-secondary backdrop-blur-md theme-border-secondary border-2 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold theme-text-primary">Personal Information</h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 border border-blue-500/30 px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-4 rounded-lg border border-blue-200/20">
                    <label className="block text-sm font-medium theme-text-secondary mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 theme-bg-tertiary theme-border-secondary border-2 rounded-lg theme-text-primary placeholder-theme-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 shadow-sm"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-4 rounded-lg border border-blue-200/20">
                    <label className="block text-sm font-medium theme-text-secondary mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      min="13"
                      max="120"
                      className="w-full px-4 py-3 theme-bg-tertiary theme-border-secondary border-2 rounded-lg theme-text-primary placeholder-theme-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 shadow-sm"
                      placeholder="Enter your age"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-4 rounded-lg border border-blue-200/20">
                  <label className="block text-sm font-medium theme-text-secondary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 theme-bg-tertiary theme-border-secondary border-2 rounded-lg theme-text-primary placeholder-theme-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 shadow-sm"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Bio */}
                <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-4 rounded-lg border border-blue-200/20">
                  <label className="block text-sm font-medium theme-text-secondary mb-2">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    rows={4}
                    className="w-full px-4 py-3 theme-bg-tertiary theme-border-secondary border-2 rounded-lg theme-text-primary placeholder-theme-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 resize-none shadow-sm"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                {/* Address */}
                <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-4 rounded-lg border border-blue-200/20">
                  <label className="block text-sm font-medium theme-text-secondary mb-2">
                    Address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    rows={3}
                    className="w-full px-4 py-3 theme-bg-tertiary theme-border-secondary border-2 rounded-lg theme-text-primary placeholder-theme-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 resize-none shadow-sm"
                    placeholder="Enter your address"
                  />
                </div>

                {/* Action Buttons */}
                {isEditing && (
                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      disabled={isUpdating}
                      className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    >
                      {isUpdating ? 'Updating...' : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="theme-bg-tertiary hover:theme-bg-secondary theme-border-secondary border px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-sm"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Right Column - Account Info & Stats */}
          <div className="space-y-6">
            {/* Account Information */}
            <div className="theme-bg-secondary backdrop-blur-md theme-border-secondary border-2 rounded-2xl p-6">
              <h3 className="text-xl font-bold theme-text-primary mb-4 flex items-center">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                Account Information
              </h3>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-3 rounded-lg border border-blue-200/20">
                  <span className="text-sm theme-text-muted block mb-1">User ID:</span>
                  <p className="theme-text-primary font-medium font-mono">{user.id}</p>
                </div>
                <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-3 rounded-lg border border-blue-200/20">
                  <span className="text-sm theme-text-muted block mb-1">Member Since:</span>
                  <p className="theme-text-primary font-medium">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-3 rounded-lg border border-blue-200/20">
                  <span className="text-sm theme-text-muted block mb-1">Last Login:</span>
                  <p className="theme-text-primary font-medium">
                    {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                {user.updatedAt && (
                  <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-3 rounded-lg border border-blue-200/20">
                    <span className="text-sm theme-text-muted block mb-1">Last Updated:</span>
                    <p className="theme-text-primary font-medium">
                      {new Date(user.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Wallet Information */}
            <div className="theme-bg-secondary backdrop-blur-md theme-border-secondary border-2 rounded-2xl p-6">
              <h3 className="text-xl font-bold theme-text-primary mb-4 flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Wallet Information
              </h3>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-50/10 to-green-100/10 p-3 rounded-lg border border-green-200/20">
                  <span className="text-sm theme-text-muted block mb-1">Status:</span>
                  <div className="flex items-center mt-1">
                    <div className={`w-2 h-2 rounded-full mr-2 ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
                    <span className={`text-sm font-medium ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                      {isConnected ? 'Connected' : 'Not Connected'}
                    </span>
                  </div>
                </div>
                {isConnected && account && (
                  <>
                    <div className="bg-gradient-to-r from-green-50/10 to-green-100/10 p-3 rounded-lg border border-green-200/20">
                      <span className="text-sm theme-text-muted block mb-1">Address:</span>
                      <p className="theme-text-primary font-mono text-sm break-all">
                        {account.slice(0, 6)}...{account.slice(-4)}
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-green-50/10 to-green-100/10 p-3 rounded-lg border border-green-200/20">
                      <span className="text-sm theme-text-muted block mb-1">Network:</span>
                      <p className="theme-text-primary font-medium">{network || 'Unknown'}</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-50/10 to-green-100/10 p-3 rounded-lg border border-green-200/20">
                      <span className="text-sm theme-text-muted block mb-1">Chain ID:</span>
                      <p className="theme-text-primary font-medium">{chainId || 'Unknown'}</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Profile Stats */}
            <div className="theme-bg-secondary backdrop-blur-md theme-border-secondary border-2 rounded-2xl p-6">
              <h3 className="text-xl font-bold theme-text-primary mb-4 flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                Profile Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-gradient-to-r from-purple-50/10 to-purple-100/10 p-3 rounded-lg border border-purple-200/20">
                  <span className="theme-text-muted">Name:</span>
                  <span className="theme-text-primary font-medium px-2 py-1 bg-blue-100/20 rounded text-sm">
                    {user?.name ? 'Set' : 'Not Set'}
                  </span>
                </div>
                <div className="flex justify-between items-center bg-gradient-to-r from-purple-50/10 to-purple-100/10 p-3 rounded-lg border border-purple-200/20">
                  <span className="theme-text-muted">Age:</span>
                  <span className="theme-text-primary font-medium px-2 py-1 bg-blue-100/20 rounded text-sm">
                    {user?.age ? 'Set' : 'Not Set'}
                  </span>
                </div>
                <div className="flex justify-between items-center bg-gradient-to-r from-purple-50/10 to-purple-100/10 p-3 rounded-lg border border-purple-200/20">
                  <span className="theme-text-muted">Bio:</span>
                  <span className="theme-text-primary font-medium px-2 py-1 bg-blue-100/20 rounded text-sm">
                    {user?.bio ? 'Set' : 'Not Set'}
                  </span>
                </div>
                <div className="flex justify-between items-center bg-gradient-to-r from-purple-50/10 to-purple-100/10 p-3 rounded-lg border border-purple-200/20">
                  <span className="theme-text-muted">Address:</span>
                  <span className="theme-text-primary font-medium px-2 py-1 bg-blue-100/20 rounded text-sm">
                    {user?.address ? 'Set' : 'Not Set'}
                  </span>
                </div>
                <div className="flex justify-between items-center bg-gradient-to-r from-purple-50/10 to-purple-100/10 p-3 rounded-lg border border-purple-200/20">
                  <span className="theme-text-muted">Email:</span>
                  <span className="theme-text-primary font-medium px-2 py-1 bg-blue-100/20 rounded text-sm">
                    {user?.email ? 'Set' : 'Not Set'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Chatbot />
    </div>
  );
};

export default Profile;
