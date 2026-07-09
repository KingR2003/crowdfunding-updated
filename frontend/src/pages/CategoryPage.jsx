import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCrowdfundingContract } from "../blockchain/contract";
import { ethers } from "ethers";
import UPIDonation from "../components/UPIDonation";

const CategoryPage = () => {
  const { category } = useParams();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [donationAmounts, setDonationAmounts] = useState({});
  const [connectedWallet, setConnectedWallet] = useState("");
  const [upiDonations, setUpiDonations] = useState([]);
  const [campaignGoals, setCampaignGoals] = useState({});
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Decode category from URL and map to display name
  const getCategoryDisplayName = (urlCategory) => {
    const categoryMap = {
      'food-donations': 'Food Donations',
      'schools': 'Schools',
      'healthcare': 'Healthcare',
      'startup': 'Startup'
    };
    return categoryMap[urlCategory] || urlCategory.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const displayCategory = getCategoryDisplayName(category);

  // Connect wallet & track changes
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setConnectedWallet(accounts[0].toLowerCase());
      } catch (err) {
        console.error("Wallet connection failed", err);
      }
    } else {
      alert("Please install MetaMask");
    }
  };

  useEffect(() => {
    if (window.ethereum?.selectedAddress) {
      setConnectedWallet(window.ethereum.selectedAddress.toLowerCase());
    }

    // Listen to account change
    window.ethereum?.on("accountsChanged", (accounts) => {
      if (accounts.length > 0) {
        setConnectedWallet(accounts[0].toLowerCase());
      } else {
        setConnectedWallet("");
      }
    });
  }, []);

  // Fetch campaigns by category
  const fetchCampaignsByCategory = async () => {
    try {
      const contract = getCrowdfundingContract();
      const count = await contract.campaignCount();
      const campaignList = [];

      // Map URL category to contract category
      const categoryMap = {
        'food-donations': 'food donations',
        'schools': 'schools',
        'healthcare': 'healthcare',
        'startup': 'startup'
      };
      
      const contractCategory = categoryMap[category] || category.replace(/-/g, ' ');

      for (let i = 1; i <= count; i++) {
        try {
          const campaign = await contract.getCampaign(i);
          const owner = campaign[0];

          // Filter out invalid/deleted campaigns and filter by category
          if (
            !owner ||
            owner === "0x0000000000000000000000000000000000000000" ||
            campaign[3].toLowerCase() !== contractCategory.toLowerCase() // category is now at index 3
          ) {
            continue;
          }

          campaignList.push({
            id: i,
            owner: campaign[0],
            title: campaign[1],
            description: campaign[2],
            category: campaign[3],
            goal: parseFloat(ethers.utils.formatEther(campaign[4])),
            deadline: parseInt(campaign[5]),
            amountCollected: parseFloat(ethers.utils.formatEther(campaign[6])),
            donors: campaign[7],
          });
        } catch (err) {
          console.warn(`Skipping campaign ${i}`, err);
        }
      }

      setCampaigns(campaignList.reverse());
    } catch (err) {
      console.error("Error fetching campaigns:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDonate = async (id) => {
    try {
      const amount = donationAmounts[id];
      if (!amount || parseFloat(amount) <= 0) {
        return alert("Please enter a valid ETH amount");
      }

      const contract = getCrowdfundingContract();
      const tx = await contract.donateToCampaign(id, {
        value: ethers.utils.parseEther(amount),
      });
      await tx.wait();
      alert("✅ Donation successful!");
      setDonationAmounts({ ...donationAmounts, [id]: "" });
      fetchCampaignsByCategory();
    } catch (err) {
      console.error("❌ Donation failed:", err);
      alert("❌ Donation failed. See console for details.");
    }
  };

  const handleViewDonors = async (id) => {
    try {
      const contract = getCrowdfundingContract();
      const donors = await contract.getDonors(id);
      alert(`🧑‍🤝‍🧑 Donors:\n${donors.join("\n")}`);
    } catch (err) {
      console.error("Failed to fetch donors", err);
      alert("❌ Could not fetch donors.");
    }
  };

  const handleUPIDonationRecorded = (donationRecord) => {
    // Update local state immediately for instant UI update
    setUpiDonations(prev => [...prev, donationRecord]);
    // Force component re-render to update progress bars
    setRefreshTrigger(prev => prev + 1);
    // Also refresh from localStorage to ensure consistency
    setTimeout(() => {
      loadUPIDonations();
    }, 100);
  };

  const loadUPIDonations = () => {
    const savedDonations = JSON.parse(localStorage.getItem('upiDonations') || '[]');
    setUpiDonations(savedDonations);
  };

  const loadCampaignGoals = () => {
    const savedGoals = JSON.parse(localStorage.getItem('campaignGoals') || '{}');
    setCampaignGoals(savedGoals);
  };

  // Get UPI donations for a specific campaign
  const getUPIDonationsForCampaign = (campaignId) => {
    return upiDonations.filter(donation => donation.campaignId === campaignId);
  };

  // Get total UPI amount for a campaign
  const getUPITotalForCampaign = (campaignId) => {
    const upiDonationsForCampaign = getUPIDonationsForCampaign(campaignId);
    const total = upiDonationsForCampaign.reduce((total, donation) => {
      return total + parseFloat(donation.amount);
    }, 0);
    console.log(`Campaign ${campaignId} UPI total:`, total, 'from donations:', upiDonationsForCampaign);
    return total;
  };

  // Calculate combined progress (ETH + UPI) as simple addition
  const getCombinedProgress = (campaign) => {
    const campaignGoal = campaignGoals[campaign.id];
    const upiTotal = getUPITotalForCampaign(campaign.id) || 0; // ensure 0 if no local donation
    const ethTotal = campaign.amountCollected || 0; // ensure 0 if no ETH collected

    let totalGoal = 0;
    let totalCollected = 0;

    // ETH goal and collected
    if (campaignGoal && campaignGoal.ethGoal !== "0") {
      totalGoal += parseFloat(campaignGoal.ethGoal || 0);
      totalCollected += ethTotal;
    }
    // UPI goal and collected
    if (campaignGoal && campaignGoal.upiGoal) {
      totalGoal += parseFloat(campaignGoal.upiGoal || 0);
      totalCollected += upiTotal;
    }

    // If no goals set, use ETH goal from blockchain
    if (totalGoal === 0) {
      totalGoal = campaign.goal || 0;
      totalCollected = ethTotal;
    }

    // Always display at least 0 for all values (never undefined, stale, or NaN)
    const safeNum = v => (isNaN(v) ? 0 : v);
    const result = {
      totalGoal: safeNum(totalGoal),
      totalCollected: safeNum(totalCollected),
      progressPercentage: safeNum(totalGoal) > 0 ? Math.min(safeNum(totalCollected) / safeNum(totalGoal) * 100, 100) : 0,
      ethTotal: safeNum(ethTotal),
      upiTotal: safeNum(upiTotal)
    };
    return result;
  };

  useEffect(() => {
    fetchCampaignsByCategory();
    loadUPIDonations();
    loadCampaignGoals();
  }, [category]);

  const getCategoryIcon = (cat) => {
    const icons = {
      'food donations': '🍽️',
      'schools': '🏫',
      'healthcare': '🏥',
      'startup': '🚀'
    };
    return icons[cat.toLowerCase()] || '📋';
  };

  const getCategoryColor = (cat) => {
    const colors = {
      'food donations': 'from-orange-500 to-red-500',
      'schools': 'from-blue-500 to-indigo-500',
      'healthcare': 'from-green-500 to-teal-500',
      'startup': 'from-purple-500 to-pink-500'
    };
    return colors[cat.toLowerCase()] || 'from-gray-500 to-gray-600';
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto mt-10 px-4 text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-yellow-400 mx-auto"></div>
          <p className="mt-4 text-xl">Loading {displayCategory} campaigns...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 max-w-7xl mx-auto mt-10 px-4 theme-text-primary">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-3xl p-12 mb-8">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent drop-shadow-2xl">
            {displayCategory}
          </h1>
          <p className="text-xl md:text-2xl theme-text-secondary max-w-3xl mx-auto leading-relaxed">
            Discover and support amazing {displayCategory.toLowerCase()} initiatives on the blockchain
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <Link
              to="/home"
              className="inline-block theme-bg-secondary hover:theme-bg-tertiary theme-border-secondary border px-6 py-3 rounded-full font-bold shadow-xl text-lg transition-all duration-300 transform hover:scale-105"
            >
              ← Back to Categories
            </Link>
            <Link
              to="/create"
              className="inline-block bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 font-bold px-6 py-3 rounded-full shadow-xl text-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 text-white"
            >
              🚀 Create Campaign
            </Link>
          </div>
        </div>
      </div>

      {/* Success Message for New Campaigns */}
      {campaigns.length > 0 && (
        <div className="bg-green-500/20 border border-green-500/30 rounded-2xl p-6 mb-8 text-center backdrop-blur-sm">
          <div className="text-4xl mb-3">🎉</div>
          <h3 className="text-xl font-bold text-green-400 mb-2">Campaigns Available!</h3>
          <p className="theme-text-secondary">
            Discover and support amazing {displayCategory.toLowerCase()} initiatives. 
            {campaigns.length === 1 ? ' There\'s 1 campaign' : ` There are ${campaigns.length} campaigns`} waiting for your support!
          </p>
        </div>
      )}

      {/* Campaigns Count */}
      <div className="text-center mb-8">
        <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-2xl p-6 inline-block">
          <p className="text-xl theme-text-secondary">
            Found <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent font-bold">{campaigns.length}</span> campaign{campaigns.length !== 1 ? 's' : ''} in {displayCategory}
          </p>
        </div>
      </div>

      {/* Campaigns Grid */}
      {campaigns.length === 0 ? (
        <div className="text-center py-16">
          <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-3xl p-12 max-w-2xl mx-auto">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-2xl font-bold mb-4 theme-text-primary">No campaigns found yet</h3>
            <p className="theme-text-secondary mb-8">Be the first to create a campaign in this category!</p>
            <Link
              to="/create"
              className="inline-block bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 font-bold px-8 py-4 rounded-full shadow-xl text-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 text-white"
            >
              🚀 Create First Campaign
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {campaigns.map((c, idx) => (
            <div key={idx} className="theme-bg-card backdrop-blur-md theme-border-secondary border p-8 rounded-3xl flex flex-col gap-4 hover:scale-105 transition-all duration-300 hover:theme-bg-secondary">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{getCategoryIcon(c.category)}</span>
                <span className="text-sm bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full font-medium backdrop-blur-sm">
                  {c.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">{c.title}</h3>
              <p className="theme-text-secondary mb-2">{c.description}</p>
               {/* Funding Goals Display */}
               <div className="space-y-2 mb-4">
                 {(() => {
                   const campaignGoal = campaignGoals[c.id];
                   const progress = getCombinedProgress(c);
                   
                   return (
                     <>
                       {/* Goals */}
                       <div className="space-y-1">
                         {campaignGoal && campaignGoal.ethGoal !== "0" && (
                           <div className="flex justify-between items-center text-sm">
                             <span className="font-semibold theme-text-secondary">ETH Goal:</span>
                             <span className="text-blue-400 font-bold">Ξ {campaignGoal.ethGoal}</span>
                           </div>
                         )}
                         {campaignGoal && campaignGoal.upiGoal && (
                           <div className="flex justify-between items-center text-sm">
                             <span className="font-semibold theme-text-secondary">UPI Goal:</span>
                             <span className="text-green-400 font-bold">₹{campaignGoal.upiGoal}</span>
                           </div>
                         )}
                         {!campaignGoal && (
                           <div className="flex justify-between items-center text-sm">
                             <span className="font-semibold theme-text-secondary">Goal:</span>
                             <span className="text-blue-400 font-bold">Ξ {c.goal}</span>
                           </div>
                         )}
                       </div>

                       {/* Deadline */}
                       <div className="flex justify-between items-center text-sm">
                         <span className="font-semibold theme-text-secondary">Deadline:</span>
                         <span className="theme-text-secondary">{new Date(Number(c.deadline) * 1000).toLocaleDateString()}</span>
                       </div>

                       {/* Raised Amounts */}
                       <div className="space-y-1">
                         <div className="flex justify-between items-center text-sm">
                           <span className="font-semibold theme-text-secondary">ETH Raised:</span>
                           <span className="text-blue-400 font-bold">Ξ {progress.ethTotal.toFixed(4)}</span>
                         </div>
                         {progress.upiTotal > 0 && (
                           <div className="flex justify-between items-center text-sm">
                             <span className="font-semibold theme-text-secondary">UPI Raised:</span>
                             <span className="text-green-400 font-bold">₹{progress.upiTotal.toFixed(2)}</span>
                           </div>
                         )}
                         <div className="flex justify-between items-center text-sm border-t border-gray-600 pt-1">
                           <span className="font-semibold theme-text-primary">Total Raised:</span>
                           <span className="text-yellow-400 font-bold">
                             {progress.totalCollected.toFixed(2)} units
                           </span>
                         </div>
                       </div>
                       
                       {/* Combined Progress Bar */}
                       <div className="w-full theme-bg-tertiary rounded-full h-2 mt-3">
                         <div 
                           className="bg-gradient-to-r from-blue-400 to-green-400 h-2 rounded-full transition-all duration-300"
                           style={{ width: `${progress.progressPercentage}%` }}
                         ></div>
                       </div>
                       <div className="text-xs text-center theme-text-secondary">
                         {progress.progressPercentage.toFixed(1)}% funded
                       </div>
                     </>
                   );
                 })()}
               </div>
              
               {/* Donate Options */}
               <div className="space-y-3 mb-4">
                 {/* ETH Donation */}
                 <div className="flex gap-2">
                   <input
                     type="number"
                     min="0.0001"
                     step="0.0001"
                     placeholder="ETH Amount"
                     className="flex-1 px-3 py-3 rounded-lg theme-bg-secondary theme-text-primary border theme-border-secondary focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                     value={donationAmounts[c.id] || ""}
                     onChange={e => setDonationAmounts({ ...donationAmounts, [c.id]: e.target.value })}
                     disabled={loading}
                   />
                   <button
                     onClick={() => handleDonate(c.id)}
                     className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 px-4 py-3 rounded-lg font-bold shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 text-white"
                     disabled={loading}
                   >
                     💎 Donate ETH
                   </button>
                 </div>
                 
                 {/* UPI Donation */}
                 <div className="flex justify-center">
                   <UPIDonation
                     campaignId={c.id}
                     campaignTitle={c.title}
                     onDonationRecorded={handleUPIDonationRecorded}
                   />
                 </div>
               </div>
              
              <button
                onClick={() => handleViewDonors(c.id)}
                className="theme-bg-secondary hover:theme-bg-tertiary backdrop-blur-sm theme-border-secondary border px-4 py-3 rounded-lg font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                View Donors
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="text-center mt-16 py-8">
        <div className="theme-bg-card backdrop-blur-sm theme-border-secondary border rounded-3xl p-8">
          <p className="theme-text-muted mb-4 text-lg">Explore other categories</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['food-donations', 'schools', 'healthcare', 'startup'].map((cat) => (
              cat !== category && (
                <Link
                  key={cat}
                  to={`/category/${cat}`}
                  className="inline-block theme-bg-secondary hover:theme-bg-tertiary backdrop-blur-sm theme-border-secondary border font-medium px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  {getCategoryDisplayName(cat)}
                </Link>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
