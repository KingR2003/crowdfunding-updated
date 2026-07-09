import { ethers } from "ethers";
import Crowdfunding from "../artifacts/contracts/Crowdfunding.sol/Crowdfunding.json";

// Use your local or deployed address
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

let provider;
let signer;
let contract;

export const initBlockchain = async () => {
  if (window.ethereum) {
    provider = new ethers.providers.Web3Provider(window.ethereum);
    signer = provider.getSigner();
    contract = new ethers.Contract(CONTRACT_ADDRESS, Crowdfunding.abi, signer);
    return true;
  } else {
    alert("Please install MetaMask");
    return false;
  }
};

export const createCampaign = async (title, desc, goal, deadline) => {
  const tx = await contract.createCampaign(title, desc, goal, deadline);
  await tx.wait();
};

export const donateToCampaign = async (id, amountEth) => {
  const tx = await contract.donateToCampaign(id, {
    value: ethers.utils.parseEther(amountEth.toString())
  });
  await tx.wait();
};

export const getCampaign = async (id) => {
  return await contract.getCampaign(id);
};

export const getDonors = async (id) => {
  return await contract.getDonors(id);
};
