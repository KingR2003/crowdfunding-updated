import React, { useState } from "react";
import { createCampaign } from "../blockchain/blockchain";

function CampaignForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goal, setGoal] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCampaign(title, description, goal, Math.floor(new Date(deadline).getTime() / 1000));
      alert("Campaign created successfully!");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="bg-gray-900 text-white p-6 rounded-lg shadow-md max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Create Campaign</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Campaign Title"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Campaign Description"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Goal Amount (ETH)"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          required
        />
        <input
          type="date"
          className="w-full mb-4 p-2 rounded bg-gray-800"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          required
        />
        <button type="submit" className="bg-purple-600 hover:bg-purple-800 px-4 py-2 rounded">
          Create Campaign
        </button>
      </form>
    </div>
  );
}

export default CampaignForm;
