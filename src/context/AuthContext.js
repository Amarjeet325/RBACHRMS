"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Mock users for demonstration
export const MOCK_USERS = {
  superadmin: {
    id: "U001",
    name: "Alex Sterling",
    email: "alex@hrms.com",
    role: "Super Admin",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    department: "Executive",
  },
  hradmin: {
    id: "U002",
    name: "Sarah Jenkins",
    email: "sarah@hrms.com",
    role: "HR Admin",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    department: "Human Resources",
  },
  manager: {
    id: "U003",
    name: "Marcus Chen",
    email: "marcus@hrms.com",
    role: "Manager",
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
    department: "Engineering",
  },
  employee: {
    id: "U004",
    name: "Emma Watson",
    email: "emma@hrms.com",
    role: "Employee",
    avatar: "https://i.pravatar.cc/150?u=a048581f4e29026701d",
    department: "Design",
  },
  viewer: {
    id: "U005",
    name: "John Doe",
    email: "john@hrms.com",
    role: "Viewer",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    department: "Audit",
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedUser = localStorage.getItem("hrms-user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Default to Employee if none
      setUser(MOCK_USERS.employee);
      localStorage.setItem("hrms-user", JSON.stringify(MOCK_USERS.employee));
    }
  }, []);

  const login = (roleKey) => {
    const newUser = MOCK_USERS[roleKey];
    if (newUser) {
      setUser(newUser);
      localStorage.setItem("hrms-user", JSON.stringify(newUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("hrms-user");
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    role: user?.role
  };

  if (!mounted) {
    // Provide a default empty state for SSR so it doesn't render a blank page
    return (
      <AuthContext.Provider value={{ user: null, login: () => {}, logout: () => {}, isAuthenticated: false, role: null }}>
        {children}
      </AuthContext.Provider>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
