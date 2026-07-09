import React, { useState, useEffect, useRef } from "react";

const botAvatar = "https://ui-avatars.com/api/?name=Bot&background=3b82f6&color=ffffff&rounded=true";
const userAvatar = "https://ui-avatars.com/api/?name=You&background=1d4ed8&color=ffffff&rounded=true";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      from: "bot", 
      text: "Hi! I'm your AI crowdfunding assistant. I can help you with:\n\n🚀 Crowdfunding strategies\n💰 Blockchain & crypto\n📱 Platform features\n🌐 Market trends\n\nWhat would you like to know?",
      type: "welcome"
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const [conversationHistory, setConversationHistory] = useState([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleChat = () => setOpen(!open);

  const simulateTyping = async (callback) => {
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    setIsTyping(false);
    callback();
  };

  const handleUserInput = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setConversationHistory(prev => [...prev, { role: 'user', content: input }]);

    const userInput = input;
    setInput("");

    // Simulate typing and get response
    simulateTyping(async () => {
      const botResponse = await getBotResponse(userInput);
      setMessages((prev) => [...prev, { from: "bot", text: botResponse }]);
      setConversationHistory(prev => [...prev, { role: 'assistant', content: botResponse }]);
    });
  };

  const getBotResponse = async (msg) => {
    const lower = msg.toLowerCase();
    
    // Enhanced crowdfunding knowledge base
    if (lower.includes("crowdfunding") || lower.includes("fundraising")) {
      if (lower.includes("strategy") || lower.includes("tips") || lower.includes("success")) {
        return `🎯 **Crowdfunding Success Strategies:**

1. **Compelling Story**: Share your passion and mission clearly
2. **Realistic Goals**: Set achievable funding targets
3. **Engaging Content**: Use videos, images, and regular updates
4. **Social Proof**: Show testimonials and endorsements
5. **Community Building**: Engage with backers before and during campaign
6. **Transparency**: Be honest about challenges and progress
7. **Rewards**: Offer valuable, exclusive perks to backers
8. **Timing**: Choose optimal launch dates (avoid holidays)
9. **Marketing**: Leverage social media and PR
10. **Follow-up**: Keep backers updated after funding

Would you like me to elaborate on any of these strategies?`;
      }
      
      if (lower.includes("blockchain") || lower.includes("crypto")) {
        return `⛓️ **Blockchain Crowdfunding Benefits:**

• **Transparency**: All transactions visible on blockchain
• **Security**: Smart contracts ensure automatic execution
• **Global Access**: Anyone with crypto can participate
• **Lower Fees**: No platform fees or payment processing costs
• **Instant Transfers**: No waiting for bank processing
• **Immutable Records**: Permanent, tamper-proof transaction history
• **Decentralized**: No single point of failure
• **24/7 Operation**: Always available, no downtime

This is why blockchain crowdfunding is revolutionizing fundraising!`;
      }
      
      return `🚀 **What is Crowdfunding?**

Crowdfunding is a modern fundraising method where many people contribute small amounts to support a project, business, or cause. It's democratized fundraising!

**Types of Crowdfunding:**
• **Reward-based**: Backers receive products/services
• **Equity-based**: Backers get ownership shares
• **Donation-based**: Pure charitable giving
• **Debt-based**: Backers receive interest payments

**Why It Works:**
- Leverages the power of community
- Reduces dependency on traditional funding
- Validates ideas through market demand
- Builds customer relationships early

Would you like to know about specific strategies or how to get started?`;
    }

    // Platform-specific questions
    if (lower.includes("platform") || lower.includes("website") || lower.includes("how to use")) {
      return `💻 **How to Use Chainraise:**

**For Campaign Creators:**
1. Connect your crypto wallet (MetaMask recommended)
2. Click "Create Campaign" in navigation
3. Fill in details: title, description, goal, deadline
4. Pay small gas fee and launch immediately!

**For Donors:**
1. Browse campaigns on homepage
2. Click on interesting projects
3. Enter donation amount
4. Confirm in your wallet
5. Get instant blockchain confirmation

**Supported Wallets:**
• MetaMask (most popular)
• WalletConnect
• Coinbase Wallet
• Trust Wallet
• Any Ethereum-compatible wallet

Need help with a specific step?`;
    }

    // Blockchain and crypto questions
    if (lower.includes("ethereum") || lower.includes("eth")) {
      if (lower.includes("price") || lower.includes("rate")) {
        try {
          const price = await fetchCryptoPrice("ethereum");
          return `🪙 **Ethereum (ETH) Price:**
          
Current Price: **$${price}**
Market Cap: #2 cryptocurrency
Network: Ethereum Mainnet
Gas Fees: Variable (usually $2-50)

ETH powers our platform's smart contracts and enables secure, transparent crowdfunding!`;
        } catch (error) {
          return "🪙 **Ethereum (ETH):** Currently fetching price... ETH is the world's leading smart contract platform and powers our blockchain crowdfunding system!";
        }
      }
      
      return `⛓️ **Ethereum (ETH) - The Smart Contract Platform:**

**What is Ethereum?**
Ethereum is a decentralized blockchain platform that enables smart contracts and dApps (decentralized applications).

**Why We Use It:**
• **Smart Contracts**: Automatically execute crowdfunding rules
• **Security**: Battle-tested, audited code
• **Liquidity**: Large ecosystem and user base
• **Innovation**: Constant improvements and upgrades

**Smart Contracts in Crowdfunding:**
- Automatically release funds when goals are met
- Return money if goals aren't reached
- Ensure transparency and fairness
- Eliminate need for intermediaries

ETH is the fuel that powers our entire platform!`;
    }

    if (lower.includes("bitcoin") || lower.includes("btc")) {
      if (lower.includes("price") || lower.includes("rate")) {
        try {
          const price = await fetchCryptoPrice("bitcoin");
          return `🪙 **Bitcoin (BTC) Price:**
          
Current Price: **$${price}**
Market Cap: #1 cryptocurrency
Network: Bitcoin Mainnet
Transaction Speed: ~10 minutes
Use Case: Digital gold, store of value

While we don't directly support BTC donations, understanding Bitcoin helps with overall crypto knowledge!`;
        } catch (error) {
          return "🪙 **Bitcoin (BTC):** Currently fetching price... Bitcoin is the original cryptocurrency and digital gold!";
        }
      }
      
      return `🪙 **Bitcoin (BTC) - Digital Gold:**

**What is Bitcoin?**
Bitcoin is the first and most valuable cryptocurrency, created as a peer-to-peer electronic cash system.

**Key Features:**
• **Decentralized**: No central authority controls it
• **Limited Supply**: Only 21 million BTC will ever exist
• **Secure**: Protected by cryptography and mining
• **Transparent**: All transactions are public

**In Crowdfunding Context:**
While our platform uses Ethereum for smart contracts, Bitcoin represents the foundation of cryptocurrency and blockchain technology that makes everything possible!`;
    }

    // Gas fees and technical questions
    if (lower.includes("gas") || lower.includes("fee") || lower.includes("cost")) {
      return `⛽ **Gas Fees Explained:**

**What are Gas Fees?**
Gas fees are transaction costs paid to Ethereum network validators (miners/validators) to process your transactions.

**Why They Exist:**
• **Network Security**: Incentivizes validators to maintain the network
• **Spam Prevention**: Prevents network abuse
• **Resource Allocation**: Prioritizes important transactions

**Typical Costs:**
• **Campaign Creation**: $5-20 (one-time)
• **Donations**: $2-10 per transaction
• **Wallet Connection**: Free
• **Browsing**: Free

**Tips to Save on Gas:**
- Choose optimal times (lower network congestion)
- Use Layer 2 solutions when available
- Batch transactions when possible

Gas fees are much lower than traditional payment processing fees!`;
    }

    // Security and trust questions
    if (lower.includes("security") || lower.includes("safe") || lower.includes("trust") || lower.includes("scam")) {
      return `🛡️ **Security & Trust on Chainraise:**

**Why Blockchain is Secure:**
• **Immutable**: Transactions cannot be altered or deleted
• **Transparent**: All activity is publicly verifiable
• **Decentralized**: No single point of failure
• **Audited**: Smart contracts are tested and verified

**Safety Features:**
- **Automatic Refunds**: If goals aren't met, money returns automatically
- **Smart Contracts**: No human intervention in fund distribution
- **Public Ledger**: All transactions are traceable
- **No Platform Access**: We cannot access your funds

**Red Flags to Watch For:**
- Unrealistic promises
- Vague project descriptions
- No team information
- Suspicious wallet addresses

**Best Practices:**
- Research campaigns thoroughly
- Start with small donations
- Verify project legitimacy
- Use secure wallets

Your funds are protected by blockchain technology!`;
    }

    // Getting started questions
    if (lower.includes("start") || lower.includes("begin") || lower.includes("new") || lower.includes("first time")) {
      return `🆕 **Getting Started with Chainraise:**

**Step 1: Get a Wallet**
1. Install MetaMask (browser extension)
2. Create a new wallet or import existing
3. Secure your seed phrase safely
4. Add some ETH for gas fees

**Step 2: Fund Your Wallet**
1. Buy ETH from exchanges (Coinbase, Binance, etc.)
2. Transfer to your MetaMask wallet
3. Keep some extra for gas fees

**Step 3: Connect & Explore**
1. Visit Chainraise and click "Connect Wallet"
2. Browse existing campaigns
3. Try a small donation to test
4. Create your own campaign when ready!

**Pro Tips:**
- Start small to learn the process
- Join our community for support
- Read our FAQ section
- Watch tutorial videos

Ready to start your crowdfunding journey? 🚀`;
    }

    // Market and trends
    if (lower.includes("market") || lower.includes("trend") || lower.includes("future") || lower.includes("industry")) {
      return `📈 **Crowdfunding Market Trends:**

**Current Market Size:**
• Global crowdfunding market: $13.9 billion (2022)
• Expected growth: 16.7% annually
• Blockchain crowdfunding: Rapidly growing segment

**Emerging Trends:**
• **DeFi Integration**: Yield farming with crowdfunding
• **NFT Crowdfunding**: Unique digital rewards
• **DAO Governance**: Community-driven decision making
• **Cross-chain**: Multi-blockchain support
• **AI Integration**: Smart campaign optimization

**Future Outlook:**
- Traditional platforms adopting blockchain
- Increased regulatory clarity
- More institutional participation
- Enhanced user experience
- Global accessibility improvements

**Why Blockchain is the Future:**
- Eliminates intermediaries
- Reduces costs significantly
- Increases transparency
- Enables global participation
- Provides programmability

The future of crowdfunding is decentralized! 🌟`;
    }

    // Default response with suggestions
    return `🤔 **I'm not sure about that specific question, but I can help with:**

**Popular Topics:**
• Crowdfunding strategies and tips
• How to use our platform
• Blockchain and cryptocurrency basics
• Security and safety measures
• Getting started guide
• Market trends and insights

**Try asking about:**
- "How do I create a successful campaign?"
- "What are gas fees?"
- "Is blockchain crowdfunding safe?"
- "How to get started?"
- "What's the current ETH price?"

Or be more specific with your question! I'm here to help make crowdfunding easy and accessible. 🚀`;
  };

  const fetchCryptoPrice = async (coin) => {
    try {
      const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd`);
      const data = await response.json();
      return data[coin]?.usd?.toLocaleString() || "N/A";
    } catch (error) {
      console.error("Failed to fetch crypto price:", error);
      throw error;
    }
  };

  const quickQuestions = [
    "How to create a campaign?",
    "What are gas fees?",
    "Is it safe?",
    "How to get started?",
    "ETH price?"
  ];

  const handleQuickQuestion = (question) => {
    setInput(question);
    setTimeout(() => handleUserInput(), 100);
  };

  return (
    <div>
      {/* Toggle Button */}
      <button
        className="fixed bottom-4 right-4 bg-gradient-to-r from-blue-400 to-blue-600 text-white px-6 py-3 rounded-full shadow-lg z-50 theme-shadow-primary font-bold text-lg transition-transform duration-300 hover:scale-105 hover:from-blue-300 hover:to-blue-500"
        onClick={toggleChat}
        style={{ boxShadow: open ? '0 0 0 4px rgba(59, 130, 246, 0.3)' : undefined }}
      >
        {isTyping ? "🤔" : "💬"} {isTyping ? "Thinking..." : "Chat"}
      </button>

      {/* Chatbox */}
      {open && (
        <div className="fixed bottom-24 right-4 w-96 theme-bg-card backdrop-blur-md theme-border-secondary border rounded-2xl theme-shadow-primary z-50 animate-fade-in flex flex-col" style={{ minHeight: 500 }}>
          {/* Header */}
          <div className="flex items-center justify-between mb-4 pb-2 border-b theme-border-secondary">
            <div className="flex items-center space-x-2">
              <img src={botAvatar} alt="Bot" className="w-8 h-8 rounded-full border-2 border-blue-400" />
              <div>
                <div className="font-bold text-blue-400">Chainraise AI</div>
                <div className="text-xs theme-text-secondary">Crowdfunding Assistant</div>
              </div>
            </div>
            <button 
              onClick={toggleChat}
              className="theme-text-secondary hover:theme-text-primary text-xl transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto mb-4 flex flex-col gap-3 pr-2">
            {messages.map((msg, i) => (
              <div key={i} className={`flex items-end gap-2 ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                {msg.from === "bot" && <img src={botAvatar} alt="Bot" className="w-8 h-8 rounded-full border-2 border-blue-400" />}
                <div className={`px-4 py-2 rounded-2xl max-w-[75%] text-sm font-medium shadow-md ${
                  msg.from === "user" 
                    ? "bg-gradient-to-r from-blue-400 to-blue-600 text-white theme-border-secondary border" 
                    : "theme-bg-secondary theme-text-primary theme-border-secondary border"
                }`}>
                  {msg.text}
                </div>
                {msg.from === "user" && <img src={userAvatar} alt="You" className="w-8 h-8 rounded-full border-2 border-blue-600" />}
              </div>
            ))}
            
            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-end gap-2">
                <img src={botAvatar} alt="Bot" className="w-8 h-8 rounded-full border-2 border-blue-400" />
                <div className="theme-bg-secondary theme-text-primary px-4 py-2 rounded-2xl theme-border-secondary border">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="mb-4">
              <div className="text-xs theme-text-secondary mb-2">Quick Questions:</div>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs theme-bg-secondary hover:theme-bg-tertiary px-3 py-1 rounded-full theme-border-secondary border theme-text-primary transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="flex gap-2 mt-auto">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleUserInput()}
              className="flex-1 px-4 py-3 rounded-xl theme-bg-secondary theme-border-secondary border theme-text-primary focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-sm placeholder-theme-text-muted"
              placeholder="Ask about crowdfunding, crypto, or our platform..."
              disabled={isTyping}
            />
            <button 
              onClick={handleUserInput} 
              disabled={isTyping || !input.trim()}
              className="bg-gradient-to-r from-blue-400 to-blue-600 text-white px-5 py-3 rounded-xl font-bold shadow-md hover:from-blue-300 hover:to-blue-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
