"use client";

import React, { useState } from "react";
import { useAuth, MOCK_USERS } from "@/context/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { ShieldCheck, Loader2 } from "lucide-react";

export const LoginView = () => {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogin = (roleKey) => {
    setLoading(true);
    setTimeout(() => {
      login(roleKey);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="flex w-full items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-3 pb-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Enterprise HRMS</CardTitle>
          <CardDescription>
            Select a role to demo the application
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          {Object.entries(MOCK_USERS).map(([key, user]) => (
            <Button
              key={key}
              variant="outline"
              className="h-auto justify-start px-4 py-3"
              onClick={() => handleLogin(key)}
              disabled={loading}
            >
              <div className="flex flex-col items-start text-left">
                <span className="font-semibold">{user.role}</span>
                <span className="text-xs text-muted-foreground">Demo as {user.name}</span>
              </div>
            </Button>
          ))}
        </CardContent>
        <CardFooter className="flex flex-col items-center justify-center pt-6 text-xs text-muted-foreground">
          {loading && <Loader2 className="mb-2 h-4 w-4 animate-spin text-primary" />}
          <p>Secure Enterprise Portal Demo</p>
        </CardFooter>
      </Card>
    </div>
  );
};
