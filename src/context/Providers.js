"use client";

import React from "react";
import { ThemeProvider } from "./ThemeContext";
import { LanguageProvider } from "./LanguageContext";
import { AuthProvider } from "./AuthContext";
import { HRMSDataProvider } from "./HRMSDataContext";

export default function Providers({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <HRMSDataProvider>
            {children}
          </HRMSDataProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
