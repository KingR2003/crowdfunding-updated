import React, { useState, useEffect } from 'react';
import { getCrowdfundingContract } from '../blockchain/contract';
import { ethers } from 'ethers';

const Donors = () => {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('campaigns'); // 'campaigns' or 'name'
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' or specific category

  useEffect(() => {
    fetchDonors();
  }, []);

  useEffect(() => {
    let filtered = donors;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(donor => 
        donor.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        donor.shortAddress.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort donors
    filtered.sort((a, b) => {
      if (sortBy === 'campaigns') {
        return b.campaigns - a.campaigns;
      } else {
        return a.address.localeCompare(b.address);
      }
    });
    
    setFilteredDonors(filtered);
  }, [donors, searchTerm, sortBy]);

  const fetchDonors = async () => {
    try {
      if (!refreshing) {
        setLoading(true);
      }
      setRefreshing(true);
      setError(null);
      const contract = getCrowdfundingContract();
      const campaignCount = await contract.campaignCount();
      
      const allDonors = new Map(); // Use Map to track donor details with categories

      // Fetch donors from all campaigns (start from 1, not 0)
      for (let i = 1; i <= campaignCount; i++) {
        try {
          const campaign = await contract.getCampaign(i);
          const owner = campaign[0];
          
          // Skip invalid/deleted campaigns
          if (!owner || owner === "0x0000000000000000000000000000000000000000") {
            continue;
          }

          const title = campaign[1];
          const description = campaign[2];
          const category = campaign[3]; // category is now at index 3
          const goal = campaign[4];
          const deadline = campaign[5];
          const amountCollected = campaign[6];
          const campaignDonors = campaign[7]; // donors array is now at index 7
          
          campaignDonors.forEach(donorAddress => {
            if (!allDonors.has(donorAddress)) {
              allDonors.set(donorAddress, {
                address: donorAddress,
                shortAddress: `${donorAddress.slice(0, 6)}...${donorAddress.slice(-4)}`,
                campaigns: 1,
                categories: [category],
                totalDonated: 0,
                campaignDetails: [{
                  id: i,
                  title,
                  category,
                  amountCollected: parseFloat(ethers.utils.formatEther(amountCollected))
                }]
              });
            } else {
              // Update existing donor's campaign count and categories
              const existingDonor = allDonors.get(donorAddress);
              existingDonor.campaigns += 1;
              if (!existingDonor.categories.includes(category)) {
                existingDonor.categories.push(category);
              }
              existingDonor.campaignDetails.push({
                id: i,
                title,
                category,
                amountCollected: parseFloat(ethers.utils.formatEther(amountCollected))
              });
            }
          });
        } catch (err) {
          console.warn(`Skipping campaign ${i}`, err);
        }
      }

      setDonors(Array.from(allDonors.values()));
      setFilteredDonors(Array.from(allDonors.values()));
    } catch (err) {
      console.error('Error fetching donors:', err);
      setError('Failed to fetch donors. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  if (loading) {
    return (
      <div className="relative z-10 max-w-7xl mx-auto mt-16 p-10 theme-text-primary">
        <div className="text-center py-20">
          <div className="text-6xl mb-4 animate-spin">🔄</div>
          <h3 className="text-2xl font-bold theme-text-primary mb-2">Loading Donors...</h3>
          <p className="theme-text-secondary">Fetching donor information from the blockchain</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative z-10 max-w-7xl mx-auto mt-16 p-10 theme-text-primary">
        <div className="text-center py-20">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-2xl font-bold theme-text-primary mb-2">Error Loading Donors</h3>
          <p className="theme-text-secondary mb-4">{error}</p>
          <button
            onClick={fetchDonors}
            className="bg-gradient-to-r from-blue-400 to-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:from-blue-300 hover:to-blue-500 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 max-w-7xl mx-auto mt-16 p-10 theme-text-primary">
      <div className="theme-bg-card backdrop-blur-md theme-border-secondary border rounded-3xl p-10 theme-shadow-primary">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-4 tracking-wide drop-shadow-lg">
            Our Generous Donors
          </h1>
          <p className="text-xl theme-text-secondary max-w-2xl mx-auto mb-6">
            Meet the amazing community members who are making a difference across all categories through blockchain-powered crowdfunding
          </p>
          <button
            onClick={fetchDonors}
            disabled={refreshing}
            className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-bold shadow-md transition flex items-center mx-auto space-x-2 text-white"
          >
            <span className={refreshing ? 'animate-spin' : ''}>🔄</span>
            <span>{refreshing ? 'Refreshing...' : 'Refresh Data'}</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <label className="block text-sm font-medium theme-text-secondary mb-2">Search Donors</label>
              <input
                type="text"
                placeholder="Search by wallet address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 theme-bg-tertiary theme-border-secondary border rounded-lg theme-text-primary placeholder-theme-text-muted focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
              />
            </div>
            <div className="flex items-center space-x-4">
              <label className="block text-sm font-medium theme-text-secondary">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 theme-bg-tertiary theme-border-secondary border rounded-lg theme-text-primary focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
              >
                <option value="campaigns">Most Active</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>
          <div className="mt-4 text-center">
            <span className="text-sm theme-text-muted">
              Showing {filteredDonors.length} of {donors.length} total donors
              {searchTerm && ` for "${searchTerm}"`}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">{filteredDonors.length}</div>
            <div className="theme-text-secondary">Total Donors</div>
          </div>
          <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
              {filteredDonors.reduce((sum, donor) => sum + donor.campaigns, 0)}
            </div>
            <div className="theme-text-secondary">Total Contributions</div>
          </div>
          <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
              {filteredDonors.length > 0 ? Math.round(filteredDonors.reduce((sum, donor) => sum + donor.campaigns, 0) / filteredDonors.length * 10) / 10 : 0}
            </div>
            <div className="theme-text-secondary">Avg. Campaigns per Donor</div>
          </div>
          <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
              {new Set(filteredDonors.flatMap(donor => donor.categories)).size}
            </div>
            <div className="theme-text-secondary">Categories Supported</div>
          </div>
        </div>

        {/* Donors Grid */}
        {filteredDonors.length === 0 ? (
          <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
              {donors.length === 0 ? 'No Donors Yet' : 'No Donors Found'}
            </h3>
            <p className="theme-text-secondary">
              {donors.length === 0 ? 'Be the first to make a difference!' : 'Try adjusting your search criteria.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map((donor, index) => (
              <div key={donor.address} className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                    {donor.shortAddress.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-right">
                    <div className="text-sm theme-text-muted">Campaigns</div>
                    <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">{donor.campaigns}</div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="text-sm theme-text-muted mb-1">Wallet Address</div>
                  <div className="font-mono text-sm theme-bg-tertiary p-2 rounded-lg break-all theme-text-primary">
                    {donor.address}
                  </div>
                </div>

                {/* Categories Supported */}
                <div className="mb-4">
                  <div className="text-sm theme-text-muted mb-2">Categories Supported</div>
                  <div className="flex flex-wrap gap-2">
                    {donor.categories.map((cat, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm theme-text-muted">
                    Donor #{index + 1}
                  </div>
                  <div className="flex space-x-2">
                    {donor.campaigns >= 3 && (
                      <span className="px-2 py-1 bg-gradient-to-r from-blue-400 to-blue-600 text-white text-xs font-bold rounded-full">
                        🏆 VIP
                      </span>
                    )}
                    {donor.campaigns >= 5 && (
                      <span className="px-2 py-1 bg-gradient-to-r from-purple-400 to-purple-600 text-white text-xs font-bold rounded-full">
                        💎 Diamond
                      </span>
                    )}
                    {donor.categories.length >= 3 && (
                      <span className="px-2 py-1 bg-gradient-to-r from-green-400 to-green-600 text-white text-xs font-bold rounded-full">
                        🌟 Multi-Category
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-16">
          <div className="theme-bg-secondary backdrop-blur-sm theme-border-secondary border rounded-2xl p-8">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-4">Join Our Community</h3>
            <p className="theme-text-secondary mb-6">
              Every donation makes a difference across all categories. Connect your wallet and start supporting amazing projects today!
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 px-8 py-3 rounded-xl font-bold shadow-md transition text-white">
                Connect Wallet
              </button>
              <a href="/" className="theme-bg-tertiary hover:theme-bg-secondary theme-border-secondary border px-8 py-3 rounded-xl font-bold shadow-md transition">
                Browse Categories
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donors;
