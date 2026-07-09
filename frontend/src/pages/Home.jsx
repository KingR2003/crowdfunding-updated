import React, { useEffect, useState, Suspense } from "react";
import { getCrowdfundingContract } from "../blockchain/contract";
import CategoryCard from "../components/CategoryCard";
import HomeThreeScene from "../components/HomeThreeScene";
import foodImage from "../assets/food.jpg";
import schoolImage from "../assets/school.jpg";
import healthcareImage from "../assets/healthcare.jpg";
import startupImage from "../assets/startup.jpg";

const Home = () => {
    const [categoryCounts, setCategoryCounts] = useState({
        'food donations': 0,
        'schools': 0,
        'healthcare': 0,
        'startup': 0
    });

    // ✅ Connect wallet & track changes
    const connectWallet = async () => {
        if (window.ethereum) {
            try {
                await window.ethereum.request({
                    method: "eth_requestAccounts",
                });
                // Wallet connected
            } catch (err) {
                console.error("Wallet connection failed", err);
            }
        } else {
            alert("Please install MetaMask");
        }
    };

    useEffect(() => {
        // Listen to account change
        window.ethereum?.on("accountsChanged", (accounts) => {
            // Handle account change
        });
    }, []);

    // ✅ Fetch category counts only
    const fetchCategoryCounts = async () => {
        try {
            const contract = getCrowdfundingContract();
            const count = await contract.campaignCount();
            const counts = { ...categoryCounts };

            for (let i = 1; i <= count; i++) {
                try {
                    const campaign = await contract.getCampaign(i);
                    const owner = campaign[0];

                    // ✅ Filter out invalid/deleted campaigns
                    if (
                        !owner ||
                        owner === "0x0000000000000000000000000000000000000000"
                    ) {
                        continue;
                    }

                    const category = campaign[3]; // category is now at index 3

                    // Update category counts
                    if (counts.hasOwnProperty(category.toLowerCase())) {
                        counts[category.toLowerCase()]++;
                    }
                } catch (err) {
                    console.warn(`Skipping campaign ${i}`, err);
                }
            }

            setCategoryCounts(counts);
        } catch (err) {
            console.error("Error fetching category counts:", err);
        }
    };

    useEffect(() => {
        fetchCategoryCounts();
    }, []);

    const categories = [
        {
            category: "Food Donations",
            description: "Help provide meals and food security to those in need. Support food banks, community kitchens, and hunger relief programs.",
            count: categoryCounts['food donations'],
            image: foodImage
        },
        {
            category: "Schools",
            description: "Support educational initiatives, school infrastructure, student programs, and learning resources for better education.",
            count: categoryCounts['schools'],
            image: schoolImage
        },
        {
            category: "Healthcare",
            description: "Fund medical treatments, healthcare facilities, research projects, and health awareness programs for better community health.",
            count: categoryCounts['healthcare'],
            image: healthcareImage
        },
        {
            category: "Startup",
            description: "Invest in innovative business ideas, support entrepreneurs, and help bring creative solutions to market.",
            count: categoryCounts['startup'],
            image: startupImage
        }
    ];

    return (
        <div className="min-h-screen bg-[#0B0F19] relative overflow-hidden text-white selection:bg-blue-500/30">
            {/* 3D Background Scene */}
            <Suspense fallback={<div className="absolute inset-0 bg-[#0B0F19]" />}>
                <HomeThreeScene />
            </Suspense>

            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/90 via-[#0B0F19]/50 to-[#0B0F19]/90 pointer-events-none z-0" />

            {/* Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-0 opacity-10" style={{
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                backgroundSize: '50px 50px'
            }} />

            <div className="relative z-10 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Why ChainRaise? Section */}
                    <div className="mb-32">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Why <span className="text-blue-400">ChainRaise?</span>
                            </h2>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                We're revolutionizing fundraising by removing intermediaries and giving power back to the community.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: "0% Platform Fees",
                                    desc: "We don't take a cut. 100% of the funds raised go directly to the cause you care about.",
                                    icon: "💎",
                                    color: "from-blue-400 to-cyan-400"
                                },
                                {
                                    title: "Global Reach",
                                    desc: "Blockchain knows no borders. Receive donations from anyone, anywhere in the world instantly.",
                                    icon: "🌍",
                                    color: "from-purple-400 to-pink-400"
                                },
                                {
                                    title: "Community Vetted",
                                    desc: "Every campaign is verified by our community of stakeholders, ensuring legitimacy and trust.",
                                    icon: "🛡️",
                                    color: "from-green-400 to-emerald-400"
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="group relative p-1 rounded-3xl bg-gradient-to-b from-white/10 to-transparent hover:from-blue-500/50 transition-all duration-500">
                                    <div className="absolute inset-0 bg-white/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="relative h-full bg-[#0B0F19] rounded-[22px] p-8 overflow-hidden">
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                            {item.icon}
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                                        <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Page Header */}
                    <div className="text-center mb-20 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />

                        <h1 className="relative text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            <span className="bg-gradient-to-r from-white via-blue-100 to-gray-400 bg-clip-text text-transparent drop-shadow-lg">
                                Explore Categories
                            </span>
                        </h1>

                        <p className="relative text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                            Discover campaigns that matter to you. From healthcare to startups,
                            find a cause that resonates and make a difference today.
                        </p>
                    </div>

                    {/* Categories Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
                        {categories.map((cat, index) => (
                            <CategoryCard
                                key={index}
                                category={cat.category}
                                description={cat.description}
                                campaignCount={cat.count}
                                image={cat.image}
                            />
                        ))}
                    </div>

                    {/* The Blockchain Advantage Section */}
                    <div className="mb-32 relative">
                        <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />
                        <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 md:p-16 overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                                <div>
                                    <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                                        The <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Blockchain</span> Advantage
                                    </h2>
                                    <div className="space-y-8">
                                        {[
                                            {
                                                title: "Unbreakable Security",
                                                desc: "Smart contracts lock funds until campaign goals are met. No fraud, no misuse.",
                                                icon: "🔒"
                                            },
                                            {
                                                title: "Total Transparency",
                                                desc: "Every transaction is recorded on the public ledger. See exactly where your money goes.",
                                                icon: "👁️"
                                            },
                                            {
                                                title: "Instant Settlements",
                                                desc: "Funds are transferred directly to the recipient's wallet immediately upon success.",
                                                icon: "⚡"
                                            }
                                        ].map((feature, idx) => (
                                            <div key={idx} className="flex gap-6 group">
                                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-2xl group-hover:bg-blue-500/20 transition-colors">
                                                    {feature.icon}
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                                    <p className="text-gray-400">{feature.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="relative">
                                    {/* Abstract Visual Representation */}
                                    <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 relative overflow-hidden flex items-center justify-center">
                                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                                        {/* Animated Elements */}
                                        <div className="w-32 h-32 bg-blue-500 rounded-full blur-[60px] animate-pulse" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="grid grid-cols-2 gap-4 opacity-80">
                                                <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 animate-float flex items-center justify-center text-3xl" style={{ animationDelay: '0s' }}>🔗</div>
                                                <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 animate-float flex items-center justify-center text-3xl" style={{ animationDelay: '1s' }}>🛡️</div>
                                                <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 animate-float flex items-center justify-center text-3xl" style={{ animationDelay: '2s' }}>👁️</div>
                                                <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 animate-float flex items-center justify-center text-3xl" style={{ animationDelay: '3s' }}>⚡</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="relative rounded-3xl overflow-hidden backdrop-blur-md border border-white/10">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-purple-600/80 opacity-90" />
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                        <div className="relative z-10 px-8 py-16 md:py-20 text-center">
                            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 drop-shadow-lg">
                                Ready to Start Your Journey?
                            </h3>
                            <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto drop-shadow-md">
                                Create your own campaign in minutes and start raising funds with the power of blockchain.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="/create"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                                >
                                    Create Campaign
                                </a>
                                <a
                                    href="#categories"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-blue-700/50 text-white font-bold rounded-full hover:bg-blue-700/70 backdrop-blur-md transition-all duration-300 border border-white/20"
                                >
                                    Browse More
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
