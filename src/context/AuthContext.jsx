import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  getStoredAuthUser, 
  setStoredAuthUser, 
  getStoredUserProfile, 
  saveStoredUserProfile 
} from '../utils/localStorage';
import { DEMO_USERS } from '../data/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredAuthUser());

  useEffect(() => {
    setStoredAuthUser(user);
  }, [user]);

  // Login simulation
  const login = (email, password, expectedRole) => {
    const cleanEmail = email.toLowerCase().trim();
    const demo = DEMO_USERS[expectedRole];

    if (!demo) {
      return { success: false, message: 'Invalid role selection.' };
    }

    if (cleanEmail === demo.email && password === demo.password) {
      // Load any customized profile from localStorage
      const profile = getStoredUserProfile(expectedRole) || demo;
      const authenticatedUser = {
        ...profile,
        role: expectedRole,
      };
      setUser(authenticatedUser);
      return { success: true, user: authenticatedUser };
    }

    return { 
      success: false, 
      message: `Invalid credentials. For ${expectedRole}, use: ${demo.email} / ${demo.password}` 
    };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updatedFields) => {
    if (!user) return;
    const newProfile = { ...user, ...updatedFields };
    setUser(newProfile);
    saveStoredUserProfile(user.role, newProfile);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
