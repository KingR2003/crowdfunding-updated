import React, { useState, useRef } from "react";
import { getCrowdfundingContract } from "../blockchain/contract";
import { ethers } from "ethers";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const CreateCampaign = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    goal: "",
    upiGoal: "",
    deadlineDate: null,
    deadlineTime: "",
  });

  const navigate = useNavigate();

  // Generate time options every 30 minutes
  const timeOptions = Array.from({ length: 48 }, (_, i) => {
    const h = String(Math.floor(i / 2)).padStart(2, '0');
    const m = i % 2 === 0 ? '00' : '30';
    return {
      value: `${h}:${m}`,
      label: `${h}:${m}`
    };
  });

  const categories = [
    { value: "food donations", label: "🍽️ Food Donations", description: "Help provide meals and food security" },
    { value: "schools", label: "🏫 Schools", description: "Support educational initiatives" },
    { value: "healthcare", label: "🏥 Healthcare", description: "Fund medical treatments and facilities" },
    { value: "startup", label: "🚀 Startup", description: "Invest in innovative business ideas" }
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDateChange = (date) => {
    setForm({ ...form, deadlineDate: date });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.category) {
      alert("Please select a category for your campaign!");
      return;
    }

    if (!form.goal && !form.upiGoal) {
      alert("Please set at least one funding goal (ETH or UPI)!");
      return;
    }

    try {
      const contract = getCrowdfundingContract();
      // Use ETH goal if provided, otherwise use 0
      const ethGoal = form.goal || "0";
      const goalInWei = ethers.utils.parseEther(ethGoal);

      // Combine date and time into a single timestamp
      let deadline = null;
      if (form.deadlineDate && form.deadlineTime) {
        const [hours, minutes] = form.deadlineTime.split(":");
        const date = new Date(form.deadlineDate);
        date.setHours(Number(hours), Number(minutes), 0, 0);
        deadline = Math.floor(date.getTime() / 1000);
      }

      const tx = await contract.createCampaign(
        form.title,
        form.description,
        form.category,
        goalInWei,
        deadline
      );

      await tx.wait();

      // Store UPI goal locally
      try {
        // Get the campaign ID from the transaction receipt
        const campaignId = await contract.campaignCount() - 1; // Newest campaign ID

        // Store UPI goal information
        if (form.upiGoal) {
          const campaignGoals = JSON.parse(localStorage.getItem('campaignGoals') || '{}');
          campaignGoals[campaignId] = {
            ethGoal: form.goal || "0",
            upiGoal: form.upiGoal,
            ethGoalInWei: goalInWei.toString()
          };
          localStorage.setItem('campaignGoals', JSON.stringify(campaignGoals));
          console.log('UPI goal stored for campaign:', campaignId);
        }

        // Remove old UPI donations for this campaignId
        let upiDonations = JSON.parse(localStorage.getItem('upiDonations') || '[]');
        upiDonations = upiDonations.filter(donation => donation.campaignId !== campaignId);
        localStorage.setItem('upiDonations', JSON.stringify(upiDonations));
        // Remove old campaignGoal for this campaignId
        const allGoals = JSON.parse(localStorage.getItem('campaignGoals') || '{}');
        if (allGoals[campaignId]) {
          delete allGoals[campaignId];
          localStorage.setItem('campaignGoals', JSON.stringify(allGoals));
        }
      } catch (error) {
        console.error('Error storing goals:', error);
        // Continue even if storage fails
      }
      setForm({
        title: "",
        description: "",
        category: "",
        goal: "",
        upiGoal: "",
        deadlineDate: null,
        deadlineTime: "",
      });
      setTimeout(() => {
        const categoryName = categories.find(cat => cat.value === form.category)?.label || form.category;
        alert(`✅ Campaign created successfully!\n\nRedirecting you to the ${categoryName} category to view your campaign...`);
        // Redirect to the category page to show the newly created campaign
        const categoryUrl = form.category.toLowerCase().replace(/\s+/g, '-');
        navigate(`/category/${categoryUrl}`);
      }, 500);

    } catch (error) {
      console.error("Error creating campaign:", error);
      alert("❌ Failed to create campaign. Please try again.");
    }
  };

  return (
    <div className="relative z-10 max-w-4xl mx-auto mt-16 p-10 theme-text-primary">
      <div className="theme-bg-card backdrop-blur-md theme-border-secondary border rounded-3xl p-10 theme-shadow-primary">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent drop-shadow-2xl text-center">🎯 Create Campaign</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Campaign Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-6">
              {["title", "description"].map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium theme-text-secondary mb-2 capitalize">
                    {field}
                  </label>
                  {field === "description" ? (
                    <textarea
                      name={field}
                      placeholder={`Enter ${field}...`}
                      className="w-full p-4 rounded-xl theme-bg-secondary theme-border-secondary border-2 placeholder-theme-text-muted text-lg focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400 transition-all duration-300 resize-none backdrop-blur-sm"
                      rows="4"
                      onChange={handleChange}
                      value={form[field]}
                      required
                    />
                  ) : (
                    <input
                      name={field}
                      type="text"
                      placeholder={`Enter ${field}...`}
                      className="w-full p-4 rounded-xl theme-bg-secondary theme-border-secondary border-2 placeholder-theme-text-muted text-lg focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400 transition-all duration-300 backdrop-blur-sm"
                      onChange={handleChange}
                      value={form[field]}
                      required
                    />
                  )}
                </div>
              ))}

              {/* Funding Goals */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold theme-text-primary">💰 Funding Goals</h3>

                {/* ETH Goal */}
                <div>
                  <label className="block text-sm font-medium theme-text-secondary mb-2">
                    ETH Funding Goal (Optional)
                  </label>
                  <input
                    name="goal"
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="0.1"
                    className="w-full p-4 rounded-xl theme-bg-secondary theme-border-secondary border-2 placeholder-theme-text-muted text-lg focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400 transition-all duration-300 backdrop-blur-sm"
                    onChange={handleChange}
                    value={form.goal}
                  />
                  <p className="text-xs theme-text-muted mt-1">
                    Leave empty if you only want UPI donations
                  </p>
                </div>

                {/* UPI Goal */}
                <div>
                  <label className="block text-sm font-medium theme-text-secondary mb-2">
                    UPI Funding Goal (₹) (Optional)
                  </label>
                  <input
                    name="upiGoal"
                    type="number"
                    min="1"
                    placeholder="10000"
                    className="w-full p-4 rounded-xl theme-bg-secondary theme-border-secondary border-2 placeholder-theme-text-muted text-lg focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-green-400 transition-all duration-300 backdrop-blur-sm"
                    onChange={handleChange}
                    value={form.upiGoal}
                  />
                  <p className="text-xs theme-text-muted mt-1">
                    Leave empty if you only want ETH donations
                  </p>
                </div>

                {/* Validation Message */}
                {!form.goal && !form.upiGoal && (
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 rounded-lg">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      ⚠️ Please set at least one funding goal (ETH or UPI)
                    </p>
                  </div>
                )}
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium theme-text-secondary mb-2">
                  Campaign Category *
                </label>
                <select
                  name="category"
                  className="w-full p-4 rounded-xl theme-bg-secondary border-2 border-gray-300 dark:border-gray-600 theme-text-primary focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-500 transition-all duration-300 backdrop-blur-sm"
                  onChange={handleChange}
                  value={form.category}
                  required
                >
                  <option value="" disabled>Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                {form.category && (
                  <p className="text-sm theme-text-muted mt-2">
                    {categories.find(cat => cat.value === form.category)?.description}
                  </p>
                )}
              </div>
            </div>

            {/* Image Upload Section */}


            {/* Deadline Selection */}
            <div>
              <label className="block text-sm font-medium theme-text-secondary mb-2">
                Campaign Deadline *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <DatePicker
                  selected={form.deadlineDate}
                  onChange={handleDateChange}
                  placeholderText="Select Date"
                  minDate={new Date()}
                  className="w-full p-3 rounded-lg theme-bg-secondary theme-border-secondary border-2 theme-text-primary placeholder-theme-text-muted focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400 transition-all duration-300 backdrop-blur-sm"
                  wrapperClassName="w-full"
                  calendarClassName="!bg-gray-800 !border-white/20 !text-white"
                  popperClassName="!bg-gray-800 !border-white/20"
                />
                <select
                  name="deadlineTime"
                  className="w-full p-3 rounded-lg theme-bg-secondary theme-border-secondary border-2 theme-text-primary focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400 transition-all duration-300 backdrop-blur-sm"
                  onChange={handleChange}
                  value={form.deadlineTime}
                  required
                >
                  <option value="">Select Time</option>
                  {timeOptions.map((time) => (
                    <option key={time.value} value={time.value}>
                      {time.value}
                    </option>
                  ))}
                </select>
              </div>
            </div>



          </div>

          {/* Submit Button */}
          <div className="text-center pt-6">
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 disabled:from-gray-400 disabled:to-gray-500 px-12 py-4 rounded-full text-xl font-bold shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed text-white"
            >
              🚀 Launch Campaign
            </button>
          </div>
        </form>
      </div >
    </div >
  );
};

export default CreateCampaign;
