import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Load user data from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem('userData');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsLoggedIn(true);
    }
  }, []);

  // Login function
  const login = (userData) => {
    const userInfo = {
      id: Date.now(),
      email: userData.email,
      name: userData.name,
      age: userData.age,
      bio: userData.bio,
      address: userData.address,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    
    setUser(userInfo);
    setIsLoggedIn(true);
    localStorage.setItem('userData', JSON.stringify(userInfo));
    localStorage.setItem('userLoggedIn', userInfo.email);
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('userData');
    localStorage.removeItem('userLoggedIn');
  };

  // Update profile function
  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() };
    setUser(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    isLoggedIn,
    login,
    logout,
    updateProfile
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
