import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import imageStorage from "../utils/imageStorage";

function CampaignCard({ campaign, index }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [campaignImages, setCampaignImages] = useState([]);
  const [upiGoal, setUpiGoal] = useState(null);
  
  // Load campaign images from storage
  useEffect(() => {
    const loadCampaignImages = async () => {
      try {
        // Try to get stored images first
        const storedImages = imageStorage.getCampaignImages(campaign.id.toString());
        console.log(`Campaign ${campaign.id} stored images:`, storedImages);
        
        if (storedImages && storedImages.length > 0) {
          const imageUrls = storedImages.map(img => img.data);
          console.log(`Setting ${imageUrls.length} custom images for campaign ${campaign.id}`);
          setCampaignImages(imageUrls);
        } else {
          // Fallback to placeholder images if no stored images
          const placeholderImages = [
            "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
          ];
          console.log(`Using placeholder images for campaign ${campaign.id}`);
          setCampaignImages(placeholderImages);
        }
      } catch (error) {
        console.error('Error loading campaign images:', error);
        // Set default placeholder
        setCampaignImages(["https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop"]);
      }
    };

    loadCampaignImages();
  }, [campaign.id]);

  // Load upiGoal from campaignGoals localStorage
  useEffect(() => {
    const goals = JSON.parse(localStorage.getItem('campaignGoals') || '{}');
    if (goals[campaign.id] && goals[campaign.id].upiGoal) {
      setUpiGoal(goals[campaign.id].upiGoal);
    }
  }, [campaign.id]);

  const currentImage = campaignImages[currentImageIndex] || campaignImages[0];

  const formatDate = (timestamp) => {
    const date = new Date(Number(timestamp) * 1000);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return "Campaign ended";
    } else if (diffDays === 0) {
      return "Ends today";
    } else if (diffDays === 1) {
      return "Ends tomorrow";
    } else {
      return `${diffDays} days left`;
    }
  };

  const formatGoal = (goalWei) => {
    const goalEth = ethers.utils.formatEther(goalWei);
    return parseFloat(goalEth).toFixed(2);
  };

  const getProgressPercentage = () => {
    // Mock progress for now - in real app, this would be actual raised amount
    const raised = campaign.raised || 0;
    const goal = parseFloat(formatGoal(campaign.goal));
    return Math.min((raised / goal) * 100, 100);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === campaignImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? campaignImages.length - 1 : prev - 1
    );
  };

  return (
    <div className="lux-card p-0 overflow-hidden hover:lux-card-hover transition-all duration-300 cursor-pointer group">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={currentImage}
          alt={`${campaign.title} - Image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Image Navigation */}
        {campaignImages.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
            >
              ›
            </button>
            
            {/* Image Indicators */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {campaignImages.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === currentImageIndex 
                      ? 'bg-lux-gold' 
                      : 'bg-white bg-opacity-50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Campaign Status Badge */}
        <div className="absolute top-3 right-3 flex flex-col gap-1">
          <span className="bg-lux-gold text-gray-900 px-2 py-1 rounded-full text-xs font-bold">
            #{index + 1}
          </span>
          {campaignImages.length > 0 && campaignImages[0] !== "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop" && (
            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              📸 Custom
            </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Title and Description */}
        <h3 className="text-xl font-bold mb-3 text-lux-gold group-hover:text-yellow-300 transition-colors">
          {campaign.title}
        </h3>
        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {campaign.description}
        </p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>{getProgressPercentage().toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-lux-gold to-yellow-400 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Campaign Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-lux-gold">
              Ξ {formatGoal(campaign.goal)}
            </div>
            <div className="text-xs text-gray-400">Goal (ETH)</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-lux-gold">
              {upiGoal ? <>₹ {upiGoal}</> : <span className="text-gray-500">N/A</span>}
            </div>
            <div className="text-xs text-gray-400">Goal (UPI)</div>
          </div>
        </div>

        {/* Deadline */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Deadline:</span>
          <span className={`font-semibold ${
            formatDate(campaign.deadline).includes('Ends today') || 
            formatDate(campaign.deadline).includes('Ends tomorrow')
              ? 'text-red-400'
              : 'text-lux-gold'
          }`}>
            {formatDate(campaign.deadline)}
          </span>
        </div>

        {/* Action Button */}
        <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
          💝 Support Campaign
        </button>
      </div>
    </div>
  );
}

export default CampaignCard;
