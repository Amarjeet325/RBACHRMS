"use client";

import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth, MOCK_USERS } from "@/context/AuthContext";
import { Button } from "@/components/common/Button";
import { Avatar } from "@/components/common/Avatar";
import { Moon, Sun, Globe, Menu, ChevronDown, User, LogOut } from "lucide-react";

export const TopNavbar = ({ onMenuClick }) => {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const { user, login, logout } = useAuth();
  
  const [profileOpen, setProfileOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b bg-background px-6 shadow-sm">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        {/* Role Switcher Demo */}
        <div className="relative hidden md:block">
          <Button variant="outline" size="sm" onClick={() => setRoleOpen(!roleOpen)}>
            Role: {user?.role || "Select"}
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
          {roleOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 rounded-md border bg-popover p-1 shadow-md">
              {Object.keys(MOCK_USERS).map((roleKey) => (
                <button
                  key={roleKey}
                  className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
                  onClick={() => {
                    login(roleKey);
                    setRoleOpen(false);
                  }}
                >
                  {MOCK_USERS[roleKey].role}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        {/* Language Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setLanguage(language === "en" ? "ar" : "en")}
        >
          <Globe className="h-5 w-5" />
        </Button>

        {/* Profile Dropdown */}
        <div className="relative ml-2">
          <button 
            className="flex items-center gap-2 focus:outline-none" 
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <Avatar src={user?.avatar} alt={user?.name || "User"} />
            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium leading-none">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.department}</p>
            </div>
          </button>
          
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 rounded-md border bg-popover p-1 shadow-md">
              <div className="flex flex-col space-y-1 px-2 py-3 md:hidden border-b mb-1">
                 <p className="text-sm font-medium">{user?.name}</p>
                 <p className="text-xs text-muted-foreground">{user?.role}</p>
              </div>
              <button className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
                <User className="mr-2 h-4 w-4" /> Profile Details
              </button>
              <button 
                className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm text-destructive hover:bg-destructive/10"
                onClick={() => {
                  logout();
                  setProfileOpen(false);
                }}
              >
                <LogOut className="mr-2 h-4 w-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
