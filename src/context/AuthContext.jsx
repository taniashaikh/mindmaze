import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('dictionaryUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signup = (name, email, password) => {
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In production, use secure authentication with backend
      searchHistory: [],
      favorites: [],
      reminders: [],
      quizScores: [],
      createdAt: new Date().toISOString(),
    };
    
    // Save to localStorage
    localStorage.setItem('dictionaryUser', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const login = (email, password) => {
    const storedUser = localStorage.getItem('dictionaryUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      if (userData.email === email && userData.password === password) {
        setUser(userData);
        return userData;
      }
    }
    throw new Error('Invalid credentials');
  };

  const logout = () => {
    localStorage.removeItem('dictionaryUser');
    setUser(null);
  };

  const updateUserData = (updates) => {
    const updatedUser = { ...user, ...updates };
    localStorage.setItem('dictionaryUser', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signup,
        login,
        logout,
        updateUserData,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
