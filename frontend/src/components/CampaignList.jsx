import React, { useEffect, useState, useCallback } from "react";
import { getCampaign } from "../blockchain/blockchain";
import CampaignCard from "./CampaignCard";
import imageStorage from "../utils/imageStorage";

function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchCampaigns = useCallback(async () => {
    setLoading(true);
    try {
      const fetched = [];
      for (let i = 0; i < 10; i++) { // Increased to 10 campaigns
        try {
          const data = await getCampaign(i);
          if (data.title) {
            fetched.push({ id: i, ...data });
          }
        } catch (e) {
          break;
        }
      }
      setCampaigns(fetched);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshCampaigns = () => {
    setRefreshKey(prev => prev + 1);
  };

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns, refreshKey]);

  // Listen for storage changes to refresh when new images are added
  useEffect(() => {
    const handleStorageChange = () => {
      refreshCampaigns();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-lux-gold mx-auto mb-4"></div>
          <p className="text-xl text-lux-gold">Loading campaigns...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-10">
      {/* Header with refresh button */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold lux-gold">Active Campaigns</h2>
        <button
          onClick={refreshCampaigns}
          className="lux-bg-gold hover:bg-yellow-300 px-6 py-2 rounded-xl font-bold shadow-md transition flex items-center space-x-2"
        >
          <span>🔄</span>
          <span>Refresh</span>
        </button>
      </div>

      {/* Campaigns Grid */}
      {campaigns.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🚀</div>
          <h3 className="text-2xl font-bold lux-gold mb-2">No Campaigns Yet</h3>
          <p className="text-gray-300">Be the first to create a campaign!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((c, index) => (
            <CampaignCard key={c.id} campaign={c} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CampaignList;
