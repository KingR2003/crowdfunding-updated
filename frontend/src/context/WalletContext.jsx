import React, { createContext, useContext, useEffect, useState } from "react";
import { ethers } from "ethers";

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);
  const [network, setNetwork] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionTime, setConnectionTime] = useState(null);
  const [walletType, setWalletType] = useState(null);
  const [error, setError] = useState(null);

  const getWalletDetails = async (accountAddress) => {
    if (!accountAddress || !window.ethereum) return;
    
    try {
      console.log("Getting wallet details for:", accountAddress);
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      
      // Get balance
      const balanceWei = await provider.getBalance(accountAddress);
      const balanceEth = ethers.utils.formatEther(balanceWei);
      setBalance(balanceEth);
      console.log("Balance:", balanceEth, "ETH");
      
      // Get network details
      const network = await provider.getNetwork();
      setNetwork(network.name);
      setChainId(network.chainId);
      console.log("Network:", network.name, "Chain ID:", network.chainId);
      
      // Set connection time
      setConnectionTime(new Date().toLocaleTimeString());
      
      // Detect wallet type
      if (window.ethereum.isMetaMask) {
        setWalletType("MetaMask");
      } else if (window.ethereum.isWalletConnect) {
        setWalletType("WalletConnect");
      } else {
        setWalletType("Unknown");
      }
      
      setIsConnected(true);
      setError(null);
    } catch (error) {
      console.error("Error getting wallet details:", error);
      setError(`Failed to get wallet details: ${error.message}`);
    }
  };

  const switchToLocalNetwork = async () => {
    try {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      const localChainId = '0x7a69'; // 31337 in hex
      
      if (chainId !== localChainId) {
        console.log('Switching to local network...');
        try {
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: localChainId }],
          });
        } catch (switchError) {
          // If the network doesn't exist, add it
          if (switchError.code === 4902) {
            await window.ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [{
                chainId: localChainId,
                chainName: 'Local Hardhat',
                nativeCurrency: {
                  name: 'ETH',
                  symbol: 'ETH',
                  decimals: 18
                },
                rpcUrls: ['http://127.0.0.1:8545'],
                blockExplorerUrls: []
              }],
            });
          } else {
            throw switchError;
          }
        }
      }
    } catch (error) {
      console.error('Failed to switch network:', error);
      // Don't throw error here, just log it
    }
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      const errorMsg = "Please install MetaMask";
      console.error(errorMsg);
      setError(errorMsg);
      return alert(errorMsg);
    }
    
    try {
      console.log("Attempting to connect wallet...");
      setError(null);
      
      // Check if MetaMask is locked
      const accounts = await window.ethereum.request({ method: "eth_accounts" });
      if (accounts.length === 0) {
        console.log("No accounts found, requesting accounts...");
        const newAccounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        if (newAccounts.length === 0) {
          throw new Error("User rejected the connection request");
        }
        const accountAddress = newAccounts[0];
        console.log("Connected account:", accountAddress);
        setAccount(accountAddress);
        await getWalletDetails(accountAddress);
      } else {
        console.log("Found existing account:", accounts[0]);
        const accountAddress = accounts[0];
        setAccount(accountAddress);
        await getWalletDetails(accountAddress);
      }

      // Try to switch to local network if not already on it
      await switchToLocalNetwork();
    } catch (error) {
      console.error("Wallet connection failed:", error);
      let errorMessage = "Failed to connect to MetaMask";
      
      if (error.code === 4001) {
        errorMessage = "User rejected the connection request";
      } else if (error.code === -32002) {
        errorMessage = "Please check MetaMask and try again";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      alert(errorMessage);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance(null);
    setNetwork(null);
    setChainId(null);
    setIsConnected(false);
    setConnectionTime(null);
    setWalletType(null);
    setError(null);
  };

  useEffect(() => {
    if (window.ethereum) {
      console.log("MetaMask detected, setting up event listeners...");
      
      // Check if already connected
      window.ethereum.request({ method: "eth_accounts" }).then((accounts) => {
        if (accounts.length > 0) {
          console.log("Found existing connection:", accounts[0]);
          setAccount(accounts[0]);
          getWalletDetails(accounts[0]);
        }
      }).catch(error => {
        console.error("Error checking existing accounts:", error);
      });

      // Listen for account changes
      window.ethereum.on("accountsChanged", (accounts) => {
        console.log("Accounts changed:", accounts);
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          getWalletDetails(accounts[0]);
        } else {
          disconnectWallet();
        }
      });

      // Listen for chain changes
      window.ethereum.on("chainChanged", () => {
        console.log("Chain changed, refreshing wallet details...");
        if (account) {
          getWalletDetails(account);
        }
      });

      // Listen for disconnect
      window.ethereum.on("disconnect", () => {
        console.log("MetaMask disconnected");
        disconnectWallet();
      });
    } else {
      console.log("MetaMask not detected");
    }
  }, [account]);

  return (
    <WalletContext.Provider value={{ 
      account, 
      balance, 
      network, 
      chainId, 
      isConnected, 
      connectionTime,
      walletType,
      error,
      connectWallet, 
      disconnectWallet 
    }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
