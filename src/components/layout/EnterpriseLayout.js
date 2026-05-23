"use client";

import React, { useState } from "react";
import { EnterpriseSidebar } from "./EnterpriseSidebar";
import { TopNavbar } from "./TopNavbar";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/utils/cn";
import { LoginView } from "@/components/auth/LoginView";

export const EnterpriseLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-muted/30">
        <LoginView />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/20">
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <EnterpriseSidebar className="hidden w-64 lg:block fixed inset-y-0 z-40" />
        
        {/* Mobile Sidebar overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Mobile Sidebar */}
        <div className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <EnterpriseSidebar className="h-full w-full" />
        </div>

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col lg:pl-64 transition-all rtl:lg:pl-0 rtl:lg:pr-64">
          <TopNavbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 p-6">
            <div className="mx-auto w-full max-w-7xl">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
