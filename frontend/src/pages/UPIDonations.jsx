import React, { useState, useEffect } from 'react';

const UPIDonations = () => {
  const [upiDonations, setUpiDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'today', 'this-week', 'this-month'

  useEffect(() => {
    loadUPIDonations();
  }, []);

  const loadUPIDonations = () => {
    try {
      const savedDonations = JSON.parse(localStorage.getItem('upiDonations') || '[]');
      setUpiDonations(savedDonations);
    } catch (error) {
      console.error('Error loading UPI donations:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredDonations = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    return upiDonations.filter(donation => {
      const donationDate = new Date(donation.timestamp);
      
      switch (filter) {
        case 'today':
          return donationDate >= today;
        case 'this-week':
          return donationDate >= thisWeek;
        case 'this-month':
          return donationDate >= thisMonth;
        default:
          return true;
      }
    });
  };

  const getTotalAmount = () => {
    return getFilteredDonations().reduce((total, donation) => {
      return total + parseFloat(donation.amount);
    }, 0);
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const clearAllDonations = () => {
    if (window.confirm('Are you sure you want to clear all UPI donation records?')) {
      localStorage.removeItem('upiDonations');
      setUpiDonations([]);
    }
  };

  if (loading) {
    return (
      <div className="relative z-10 max-w-7xl mx-auto mt-16 p-10 theme-text-primary">
        <div className="text-center py-20">
          <div className="text-6xl mb-4 animate-spin">🔄</div>
          <h3 className="text-2xl font-bold theme-text-primary mb-2">Loading UPI Donations...</h3>
          <p className="theme-text-secondary">Fetching donation records</p>
        </div>
      </div>
    );
  }

  const filteredDonations = getFilteredDonations();
  const totalAmount = getTotalAmount();

  return (
    <div className="relative z-10 max-w-7xl mx-auto mt-16 p-10 theme-text-primary">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
          UPI Donations
        </h1>
        <p className="text-lg theme-text-secondary">
          Track and manage your UPI donation records
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm theme-text-secondary">Total Donations</p>
              <p className="text-2xl font-bold theme-text-primary">{upiDonations.length}</p>
            </div>
            <div className="text-3xl">💰</div>
          </div>
        </div>

        <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm theme-text-secondary">Total Amount</p>
              <p className="text-2xl font-bold text-green-400">₹{totalAmount.toFixed(2)}</p>
            </div>
            <div className="text-3xl">💵</div>
          </div>
        </div>

        <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm theme-text-secondary">This Month</p>
              <p className="text-2xl font-bold theme-text-primary">
                {upiDonations.filter(d => {
                  const donationDate = new Date(d.timestamp);
                  const thisMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
                  return donationDate >= thisMonth;
                }).length}
              </p>
            </div>
            <div className="text-3xl">📅</div>
          </div>
        </div>

        <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm theme-text-secondary">Active Campaigns</p>
              <p className="text-2xl font-bold theme-text-primary">
                {new Set(upiDonations.map(d => d.campaignId)).size}
              </p>
            </div>
            <div className="text-3xl">🎯</div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 theme-bg-secondary theme-text-primary border theme-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="this-week">This Week</option>
            <option value="this-month">This Month</option>
          </select>
        </div>

        <button
          onClick={clearAllDonations}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
        >
          Clear All Records
        </button>
      </div>

      {/* Donations List */}
      {filteredDonations.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📱</div>
          <h3 className="text-2xl font-bold theme-text-primary mb-2">No UPI Donations Found</h3>
          <p className="theme-text-secondary">
            {filter === 'all' 
              ? "No UPI donations have been recorded yet." 
              : `No UPI donations found for ${filter.replace('-', ' ')}.`
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDonations.map((donation, index) => (
            <div key={index} className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-2xl p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-2xl">🎯</div>
                    <h3 className="text-xl font-bold theme-text-primary">
                      {donation.campaignTitle}
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="theme-text-secondary">Donor</p>
                      <p className="font-medium theme-text-primary">{donation.donorName}</p>
                      {donation.donorEmail && (
                        <p className="text-xs theme-text-secondary">{donation.donorEmail}</p>
                      )}
                    </div>
                    
                    <div>
                      <p className="theme-text-secondary">Amount</p>
                      <p className="font-bold text-green-400 text-lg">₹{donation.amount}</p>
                    </div>
                    
                    <div>
                      <p className="theme-text-secondary">Date & Time</p>
                      <p className="font-medium theme-text-primary">{formatDate(donation.timestamp)}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    {donation.status}
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    UPI
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="text-center mt-16">
        <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-8">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent mb-4">
            Need Help?
          </h3>
          <p className="theme-text-secondary mb-6">
            If you have any questions about UPI donations or need assistance, please contact our support team.
          </p>
          <div className="flex justify-center space-x-4">
            <a href="/faq" className="theme-bg-tertiary hover:theme-bg-secondary theme-border-secondary border px-8 py-3 rounded-xl font-bold shadow-md transition">
              FAQ
            </a>
            <a href="/" className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-300 hover:to-green-500 px-8 py-3 rounded-xl font-bold shadow-md transition text-white">
              Browse Campaigns
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UPIDonations;
