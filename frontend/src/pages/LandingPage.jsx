import React, { useState, useEffect, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import LandingThreeScene from '../components/ThreeScene';

const LandingPage = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    setIsLoaded(false);
    setTimeout(() => {
      navigate('/home');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] relative overflow-hidden text-white selection:bg-blue-500/30">
      {/* 3D Background Scene */}
      <Suspense fallback={<div className="absolute inset-0 bg-[#0B0F19]" />}>
        <LandingThreeScene />
      </Suspense>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/80 via-transparent to-[#0B0F19]/90 pointer-events-none z-0" />

      {/* Grid Overlay (Optional, lighter now) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />

      {/* Main Content */}
      <div className={`relative z-10 transition-all duration-700 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

        {/* Hero Section */}
        <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-32">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md animate-fade-in hover:bg-white/10 transition-colors cursor-default">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-medium text-gray-300">Live on Ethereum Mainnet</span>
            </div>

            {/* Title */}
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4">
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                ChainRaise
              </span>
            </h1>

            <h2 className="text-2xl md:text-4xl font-light text-gray-300 tracking-wide">
              The Future of <span className="text-blue-400 font-semibold">Crowdfunding</span>
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Decentralized, transparent, and borderless fundraising powered by blockchain technology.
              Experience the next generation of giving.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12">
              <button
                onClick={handleEnter}
                className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <span className="relative z-10 flex items-center gap-2">
                  Start Fundraising
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>

              <button
                onClick={handleEnter}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-md hover:scale-105"
              >
                Explore Campaigns
              </button>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-4 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔗",
                title: "Blockchain Powered",
                desc: "Smart contracts ensure 100% transparency and automated fund release."
              },
              {
                icon: "🌍",
                title: "Global Access",
                desc: "Raise funds from anyone, anywhere in the world without banking barriers."
              },
              {
                icon: "⚡",
                title: "Instant Settlements",
                desc: "Funds are transferred immediately to your wallet upon campaign completion."
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 hover:-translate-y-2 backdrop-blur-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
