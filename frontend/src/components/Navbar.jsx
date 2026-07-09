import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useWallet } from "../context/WalletContext";
import { useUser } from "../context/UserContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [showWalletDetails, setShowWalletDetails] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { account, balance, network, chainId, isConnected, connectionTime, walletType, error, connectWallet, disconnectWallet } = useWallet();
  const { user, isLoggedIn, logout } = useUser();
  const walletDropdownRef = useRef(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside handler for wallet dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (walletDropdownRef.current && !walletDropdownRef.current.contains(event.target)) {
        setShowWalletDetails(false);
      }
    };

    if (showWalletDetails) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showWalletDetails]);

  const handleWalletConnect = async () => {
    setIsConnecting(true);
    try {
      await connectWallet();
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const formatAddress = (address) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-6 px-6' : 'py-8 px-10'}`}>
      <nav className={`mx-auto max-w-[95%] transition-all duration-300 ${scrolled
          ? 'glass-panel rounded-2xl px-8 py-4'
          : 'bg-transparent px-0 py-2'
        }`}>
        <div className="flex justify-between items-center">
          {/* Logo & Links */}
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              Chainraise
            </Link>

            <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10 backdrop-blur-sm">
              {[
                { path: '/home', label: 'Home' },
                { path: '/create', label: 'Create' },
                { path: '/donors', label: 'Donors' },
                { path: '/upi-donations', label: 'UPI' },
                { path: '/news', label: 'News' },
                { path: '/faq', label: 'FAQ' }
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive(link.path)
                      ? 'bg-blue-500/10 text-blue-400 shadow-sm'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle size="sm" />

            {!isConnected ? (
              <button
                onClick={handleWalletConnect}
                disabled={isConnecting}
                className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2"
              >
                {isConnecting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Connecting...</span>
                  </>
                ) : (
                  'Connect Wallet'
                )}
              </button>
            ) : (
              <div className="relative" ref={walletDropdownRef}>
                <button
                  onClick={() => setShowWalletDetails(!showWalletDetails)}
                  className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 hover:bg-white/5 transition-colors"
                >
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                  <span className="font-mono text-sm font-medium text-gray-200">
                    {formatAddress(account)}
                  </span>
                </button>

                {/* Wallet Dropdown */}
                {showWalletDetails && (
                  <div className="absolute right-0 mt-3 w-72 glass-panel rounded-2xl p-4 animate-fade-in origin-top-right">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-gray-200">Wallet Details</h3>
                      <button onClick={() => setShowWalletDetails(false)} className="text-gray-400 hover:text-white">✕</button>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                        <div className="text-xs text-gray-400 mb-1">Balance</div>
                        <div className="text-xl font-bold text-white">
                          {balance ? parseFloat(balance).toFixed(4) : "0.00"} <span className="text-sm text-blue-400">ETH</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                          <div className="text-xs text-gray-400 mb-1">Network</div>
                          <div className="text-sm font-medium text-blue-300">{network}</div>
                        </div>
                        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                          <div className="text-xs text-gray-400 mb-1">Chain ID</div>
                          <div className="text-sm font-medium text-purple-300">{chainId}</div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={disconnectWallet}
                      className="w-full mt-4 py-2.5 rounded-xl bg-red-500/10 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-colors border border-red-500/10"
                    >
                      Disconnect
                    </button>
                  </div>
                )}
              </div>
            )}

            {isLoggedIn ? (
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <Link to="/profile" className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                  {user?.name?.[0] || 'U'}
                </Link>
              </div>
            ) : (
              <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
