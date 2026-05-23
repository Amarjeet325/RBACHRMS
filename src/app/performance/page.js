"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/tables/AdvancedTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/common/Tabs";
import { Target, Star, MessageSquare } from "lucide-react";

const MOCK_GOALS = [
  { id: "G1", title: "Complete Q3 Project Launch", progress: 85, status: "On Track", dueDate: "2026-09-30" },
  { id: "G2", title: "Acquire AWS Certification", progress: 40, status: "At Risk", dueDate: "2026-10-15" },
  { id: "G3", title: "Mentor Junior Devs", progress: 100, status: "Completed", dueDate: "2026-05-01" },
];

export default function PerformancePage() {
  const { user } = useAuth();
  const isManagerOrAdmin = ["Super Admin", "HR Admin", "Manager"].includes(user?.role);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Performance</h1>
          <p className="text-muted-foreground">Manage goals, appraisals, and feedback.</p>
        </div>
        <Button><Target className="mr-2 h-4 w-4" /> Add New Goal</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Overall Rating</CardTitle>
            <Star className="h-4 w-4 text-warning" fill="currentColor" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2 / 5.0</div>
            <p className="text-xs text-muted-foreground">Last review: Q1 2026</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">1 completed this year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Feedback</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">Peer review requested</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="goals" className="w-full">
        <TabsList>
          <TabsTrigger value="goals">My Goals</TabsTrigger>
          <TabsTrigger value="appraisals">Appraisals</TabsTrigger>
          {isManagerOrAdmin && <TabsTrigger value="team">Team Performance</TabsTrigger>}
        </TabsList>
        
        <TabsContent value="goals">
          <Card>
            <CardHeader>
              <CardTitle>Current Objectives</CardTitle>
              <CardDescription>Track your OKRs and individual goals.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Goal</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_GOALS.map((goal) => (
                    <TableRow key={goal.id}>
                      <TableCell className="font-medium">{goal.title}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 rounded-full bg-secondary overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: `${goal.progress}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground">{goal.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={goal.status === "Completed" ? "success" : goal.status === "At Risk" ? "destructive" : "secondary"}>
                          {goal.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{goal.dueDate}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">Update</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appraisals">
          <Card>
            <CardHeader>
              <CardTitle>Past Reviews</CardTitle>
            </CardHeader>
            <CardContent className="py-8 text-center text-muted-foreground">
              <Star className="mx-auto h-12 w-12 text-muted-foreground/30 mb-3" />
              <p>Your next appraisal cycle begins in July 2026.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
