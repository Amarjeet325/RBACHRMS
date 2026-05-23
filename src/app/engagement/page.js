"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { HeartHandshake, Smile, Calendar, Users } from "lucide-react";

export default function EngagementPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employee Engagement</h1>
          <p className="text-muted-foreground">Participate in surveys, polls, and upcoming events.</p>
        </div>
        <Button><HeartHandshake className="mr-2 h-4 w-4" /> Suggest Initiative</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Smile className="h-5 w-5 text-primary" />
              <CardTitle>Active Surveys</CardTitle>
            </div>
            <CardDescription>Your opinion matters to us.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-semibold">Q2 Culture Pulse Check</h4>
                <p className="text-sm text-muted-foreground">Takes 2 minutes</p>
              </div>
              <Button size="sm">Start</Button>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
              <div>
                <h4 className="font-semibold">Annual Benefits Feedback</h4>
                <p className="text-sm text-success">Completed</p>
              </div>
              <Button size="sm" variant="outline" disabled>Done</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <CardTitle>Upcoming Events</CardTitle>
            </div>
            <CardDescription>Join team building and social activities.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4 p-4 border rounded-lg">
              <div className="flex flex-col items-center justify-center bg-primary/10 rounded-md p-2 min-w-[60px]">
                <span className="text-xs font-bold text-primary uppercase">Aug</span>
                <span className="text-xl font-bold text-primary">15</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">Summer Townhall</h4>
                <p className="text-sm text-muted-foreground flex items-center mt-1">
                  <Users className="h-3 w-3 mr-1" /> All Hands
                </p>
              </div>
              <Button size="sm" variant="outline">RSVP</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
