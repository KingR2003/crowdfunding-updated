import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { WalletProvider } from "./context/WalletContext";
import { UserProvider } from "./context/UserContext";
import { ThemeProvider } from "./context/ThemeContext";
import LandingPage from "./pages/LandingPage";
import Home from "./pages/Home";
import CreateCampaign from "./pages/CreateCampaign";
import Navbar from "./components/Navbar";
import Chatbot from "./components/Chatbot"; // ✅ Import Chatbot
import Login from "./pages/Login";
import Donors from "./pages/Donors";
import FAQ from "./pages/FAQ";
import CategoryPage from "./pages/CategoryPage";
import Profile from "./pages/Profile";
import News from "./pages/News";
import UPIDonations from "./pages/UPIDonations";


const App = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <WalletProvider>
          <Router>
            <div className="min-h-screen theme-bg-primary relative overflow-hidden">
              {/* Animated Background Elements - Same as Landing Page */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Floating Orbs */}
                <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute top-40 right-32 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
                <div className="absolute bottom-32 left-32 w-28 h-28 bg-blue-400/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
                <div className="absolute bottom-20 right-20 w-20 h-20 bg-blue-400/20 rounded-full blur-2xl animate-pulse delay-3000"></div>
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59,130,246,0.15) 1px, transparent 0)`,
                    backgroundSize: '50px 50px'
                  }}></div>
                </div>

                {/* Floating Particles */}
                {[...Array(15)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400/20 rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${3 + Math.random() * 4}s`
                    }}
                  ></div>
                ))}
              </div>

              {/* Landing Page - No Navbar */}
              <Routes>
                <Route path="/" element={<LandingPage />} />
                
                {/* Main App Routes - With Navbar */}
                <Route path="/home" element={
                  <>
                    <Navbar />
                    <Home />
                    <Chatbot />
                  </>
                } />
                
                <Route path="/create" element={
                  <>
                    <Navbar />
                    <CreateCampaign />
                    <Chatbot />
                  </>
                } />
                
                <Route path="/login" element={
                  <>
                    <Navbar />
                    <Login />
                    <Chatbot />
                  </>
                } />
                
                <Route path="/donors" element={
                  <>
                    <Navbar />
                    <Donors />
                    <Chatbot />
                  </>
                } />
                
                <Route path="/faq" element={
                  <>
                    <Navbar />
                    <FAQ />
                    <Chatbot />
                  </>
                } />
                
                <Route path="/profile" element={
                  <>
                    <Navbar />
                    <Profile />
                    <Chatbot />
                  </>
                } />
                
                <Route path="/category/:category" element={
                  <>
                    <Navbar />
                    <CategoryPage />
                    <Chatbot />
                  </>
                } />

                <Route path="/news" element={
                  <>
                    <Navbar />
                    <News />
                    <Chatbot />
                  </>
                } />

                <Route path="/upi-donations" element={
                  <>
                    <Navbar />
                    <UPIDonations />
                    <Chatbot />
                  </>
                } />
              </Routes>
            </div>
          </Router>
        </WalletProvider>
      </UserProvider>
    </ThemeProvider>
  );
};

export default App;
