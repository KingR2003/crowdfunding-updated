import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [openSections, setOpenSections] = useState({
    crowdfunding: true,
    website: true,
    blockchain: true,
    gettingStarted: false
  });

  const [activeTab, setActiveTab] = useState('crowdfunding');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const faqData = {
    crowdfunding: [
      {
        question: "What is blockchain crowdfunding?",
        answer: "Blockchain crowdfunding is a modern way to raise funds for projects using cryptocurrency and smart contracts. It's transparent, secure, and eliminates the need for traditional intermediaries like banks or crowdfunding platforms.",
        icon: "🚀"
      },
      {
        question: "How does the funding process work?",
        answer: "1. Campaign creators set a funding goal and deadline\n2. Donors contribute cryptocurrency to campaigns\n3. If the goal is met by the deadline, funds are released\n4. If not met, donors can claim refunds automatically",
        icon: "💰"
      },
      {
        question: "What are the benefits of blockchain crowdfunding?",
        answer: "• Transparency: All transactions are visible on the blockchain\n• Security: Smart contracts ensure automatic execution\n• Global access: Anyone with cryptocurrency can participate\n• Lower fees: No platform fees or payment processing costs\n• Instant transfers: No waiting for bank processing",
        icon: "✨"
      },
      {
        question: "What happens if a campaign doesn't reach its goal?",
        answer: "If a campaign doesn't reach its funding goal by the deadline, the smart contract automatically returns all donated funds to the donors. This is called a 'refund mechanism' and ensures donors never lose money on unsuccessful campaigns.",
        icon: "🔄"
      }
    ],
    website: [
      {
        question: "How do I create a campaign?",
        answer: "1. Connect your cryptocurrency wallet\n2. Click 'Create Campaign' in the navigation\n3. Fill in campaign details (title, description, goal, deadline)\n4. Submit and pay the small gas fee\n5. Your campaign goes live immediately!",
        icon: "🎯"
      },
      {
        question: "How do I donate to a campaign?",
        answer: "1. Browse available campaigns on the home page\n2. Click on a campaign that interests you\n3. Enter the amount you want to donate\n4. Confirm the transaction in your wallet\n5. Your donation is instantly recorded on the blockchain",
        icon: "💝"
      },
      {
        question: "What wallets are supported?",
        answer: "We support all Ethereum-compatible wallets including:\n• MetaMask (most popular)\n• WalletConnect\n• Coinbase Wallet\n• Trust Wallet\n• Any wallet that supports Ethereum networks",
        icon: "🔐"
      },
      {
        question: "How do I track my donations?",
        answer: "All your donations are automatically tracked on the blockchain. You can view your donation history in the 'Donors' section, and all transactions are permanently recorded and verifiable on the Ethereum blockchain.",
        icon: "📊"
      }
    ],
    blockchain: [
      {
        question: "What blockchain does this platform use?",
        answer: "This platform is built on Ethereum, the world's most popular smart contract platform. We use Ethereum's Layer 2 solutions to ensure fast transactions and low gas fees for users.",
        icon: "⛓️"
      },
      {
        question: "What are gas fees?",
        answer: "Gas fees are small transaction costs paid to Ethereum network validators. They're typically very low (a few dollars) and are only paid when creating campaigns or making donations. These fees keep the network secure and decentralized.",
        icon: "⛽"
      },
      {
        question: "How secure is the platform?",
        answer: "Extremely secure! All funds are held in smart contracts that have been audited and tested. No one, including platform administrators, can access or steal your funds. The blockchain provides complete transparency and immutability.",
        icon: "🛡️"
      },
      {
        question: "What happens if the platform goes down?",
        answer: "Even if our website goes down, your funds remain completely safe on the blockchain. You can interact with the smart contracts directly through blockchain explorers or other dApp interfaces. The blockchain never goes down!",
        icon: "🌐"
      }
    ],
    gettingStarted: [
      {
        question: "I'm new to cryptocurrency. Where do I start?",
        answer: "1. Install MetaMask wallet extension\n2. Buy some ETH from an exchange like Coinbase\n3. Transfer ETH to your MetaMask wallet\n4. Connect your wallet to our platform\n5. Start exploring campaigns!",
        icon: "🆕"
      },
      {
        question: "How much should I donate?",
        answer: "Donate only what you can afford to lose. Start small with a few dollars to get familiar with the process. Remember, cryptocurrency prices can be volatile, so consider this when setting your budget.",
        icon: "💡"
      },
      {
        question: "Can I cancel or modify my donation?",
        answer: "Once a donation is confirmed on the blockchain, it cannot be cancelled or modified. This is a feature of blockchain technology that ensures transparency and prevents fraud. Always double-check before confirming transactions.",
        icon: "⚠️"
      },
      {
        question: "What if I have technical issues?",
        answer: "Our support team is here to help! You can reach us through the chatbot in the bottom right corner, or check our documentation. Most issues are related to wallet connectivity and can be resolved quickly.",
        icon: "🆘"
      }
    ]
  };

  const tabs = [
    { id: 'crowdfunding', name: 'Crowdfunding', icon: '🚀' },
    { id: 'website', name: 'How It Works', icon: '💻' },
    { id: 'blockchain', name: 'Blockchain', icon: '⛓️' },
    { id: 'gettingStarted', name: 'Getting Started', icon: '🆕' }
  ];

  // Search functionality
  const allFAQs = Object.values(faqData).flat();
  const filteredFAQs = searchQuery 
    ? allFAQs.filter(item => 
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqData[activeTab];

  return (
    <div className="min-h-screen p-8 theme-text-primary">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-4 tracking-wide drop-shadow-lg">
            Frequently Asked Questions
          </h1>
          <p className="text-xl theme-text-muted max-w-3xl mx-auto">
            Learn everything about blockchain crowdfunding and how Chainraise works. 
            Get started with confidence and understand the future of fundraising.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-6">
            <label className="block text-sm font-medium theme-text-muted mb-2 text-center">
              🔍 Search All FAQs
            </label>
            <input
              type="text"
              placeholder="Type your question or search for specific topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 theme-bg-secondary border theme-border-secondary rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
            />
            {searchQuery && (
              <div className="text-center mt-3">
                <span className="text-sm theme-text-muted">
                  Found {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''}
                  {searchQuery && ` for "${searchQuery}"`}
                </span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="ml-3 text-blue-400 hover:text-blue-300 text-sm underline"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Tab Navigation */}
        {!searchQuery && (
          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-4 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                      : 'theme-bg-secondary theme-text-primary border theme-border-secondary hover:theme-bg-tertiary'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>
            
            {/* Progress Bar */}
            <div className="max-w-md mx-auto">
              <div className="theme-bg-secondary rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ 
                    width: `${((tabs.findIndex(tab => tab.id === activeTab) + 1) / tabs.length) * 100}%` 
                  }}
                ></div>
              </div>
              <div className="text-center mt-2 text-sm theme-text-muted">
                Step {tabs.findIndex(tab => tab.id === activeTab) + 1} of {tabs.length}
              </div>
            </div>
          </div>
        )}

        {/* FAQ Content */}
        <div className="space-y-6">
          {filteredFAQs.map((item, index) => (
            <div 
              key={index} 
              className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-6 transition-all duration-300 cursor-pointer transform hover:scale-[1.02] hover:shadow-lg"
              onClick={() => {
                // Add click effect for mobile
                const element = document.activeElement;
                if (element) element.blur();
              }}
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl flex-shrink-0 animate-pulse">{item.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-3">
                    {item.question}
                  </h3>
                  <div className="theme-text-primary leading-relaxed">
                    {item.answer.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? 'mt-2' : ''}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Features Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent text-center mb-8">
            Interactive Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-6 text-center transition-all duration-300 cursor-pointer hover:shadow-lg">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-2">Create Campaigns</h3>
              <p className="theme-text-muted text-sm mb-4">
                Start your own fundraising campaign in minutes
              </p>
              <Link 
                to="/create"
                className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 px-4 py-2 rounded-lg text-white font-bold transition"
              >
                Get Started
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-6 text-center transition-all duration-300 cursor-pointer hover:shadow-lg">
              <div className="text-4xl mb-4">💝</div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-2">Browse Campaigns</h3>
              <p className="theme-text-muted text-sm mb-4">
                Discover amazing projects to support
              </p>
              <Link 
                to="/"
                className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 px-4 py-2 rounded-lg text-white font-bold transition"
              >
                Explore Now
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-6 text-center transition-all duration-300 cursor-pointer hover:shadow-lg">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-2">View Donors</h3>
              <p className="theme-text-muted text-sm mb-4">
                See who's supporting the community
              </p>
              <Link 
                to="/donors"
                className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 px-4 py-2 rounded-lg text-white font-bold transition"
              >
                Meet Donors
              </Link>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-8">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-4">Ready to Get Started?</h3>
            <p className="theme-text-muted mb-6">
              Join the future of fundraising with blockchain technology. 
              Create campaigns, support projects, and be part of a transparent, secure crowdfunding revolution.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/create"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 px-8 py-3 rounded-xl font-bold shadow-md transition text-white"
              >
                Create Your First Campaign
              </Link>
              <button className="theme-bg-secondary hover:theme-bg-tertiary border theme-border-secondary px-8 py-3 rounded-xl font-bold shadow-md transition">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent text-center mb-6">
            Quick Tips for Success
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-6 transition-all duration-300 hover:shadow-lg">
              <h4 className="text-lg font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-3">For Campaign Creators</h4>
              <ul className="theme-text-primary space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Set realistic funding goals</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Write compelling descriptions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Set reasonable deadlines</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Engage with your community</span>
                </li>
              </ul>
            </div>
            <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-6 transition-all duration-300 hover:shadow-lg">
              <h4 className="text-lg font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-3">For Donors</h4>
              <ul className="theme-text-primary space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Research campaigns thoroughly</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Only donate what you can afford</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Keep your wallet secure</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-400">✓</span>
                  <span>Track your donation history</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Floating Help Indicator */}
        <div className="fixed bottom-8 right-8 z-50">
          <div className="theme-bg-card backdrop-blur-md border theme-border-secondary rounded-2xl p-4 text-center shadow-2xl">
            <div className="text-2xl mb-2">💡</div>
            <div className="text-sm theme-text-primary mb-2">Need Help?</div>
            <div className="text-xs text-blue-400">Chat with us!</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
