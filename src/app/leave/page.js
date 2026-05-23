"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useHRMSData } from "@/context/HRMSDataContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/tables/AdvancedTable";
import { Modal } from "@/components/common/Modal";
import { Input } from "@/components/forms/Input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/common/Tabs";
import { CalendarDays, Plus, Check, X } from "lucide-react";

export default function LeavePage() {
  const { user } = useAuth();
  const { data, addLeaveRequest, updateLeaveStatus } = useHRMSData();
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  // Form State
  const [leaveType, setLeaveType] = useState("Annual Leave");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  if (!data) return null;

  const isManagerOrAdmin = ["Super Admin", "HR Admin", "Manager"].includes(user?.role);
  
  // Filter for my leaves vs all leaves depending on role/tab
  const myLeaves = data.leaves.filter(l => l.user === user?.id);
  const pendingLeaves = data.leaves.filter(l => l.status === "Pending");

  const handleApplyLeave = (e) => {
    e.preventDefault();
    if (!startDate || !endDate) return;

    // Simple days calc
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    addLeaveRequest({
      id: `L00${data.leaves.length + 1}`,
      type: leaveType,
      status: "Pending",
      startDate,
      endDate,
      days: diffDays,
      user: user.id,
      reason
    });
    
    setIsApplyModalOpen(false);
    setStartDate("");
    setEndDate("");
    setReason("");
  };

  const StatusBadge = ({ status }) => {
    if (status === "Approved") return <Badge variant="success">{status}</Badge>;
    if (status === "Rejected") return <Badge variant="destructive">{status}</Badge>;
    return <Badge variant="warning">{status}</Badge>;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leave Management</h1>
          <p className="text-muted-foreground">Manage your leave balances and requests.</p>
        </div>
        <Button onClick={() => setIsApplyModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Apply Leave
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Annual Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.metrics.leaveBalance.annual} <span className="text-sm font-normal text-muted-foreground">days left</span></div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Sick Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.metrics.leaveBalance.sick} <span className="text-sm font-normal text-muted-foreground">days left</span></div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Casual Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.metrics.leaveBalance.casual} <span className="text-sm font-normal text-muted-foreground">days left</span></div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="history" className="w-full">
        <TabsList>
          <TabsTrigger value="history">My Leave History</TabsTrigger>
          {isManagerOrAdmin && <TabsTrigger value="approvals">Team Approvals</TabsTrigger>}
        </TabsList>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Leave History</CardTitle>
              <CardDescription>View your past and upcoming leaves.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myLeaves.length > 0 ? myLeaves.map((leave) => (
                    <TableRow key={leave.id}>
                      <TableCell className="font-medium">{leave.type}</TableCell>
                      <TableCell>{leave.startDate} to {leave.endDate}</TableCell>
                      <TableCell>{leave.days}</TableCell>
                      <TableCell><StatusBadge status={leave.status} /></TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">No leave history found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {isManagerOrAdmin && (
          <TabsContent value="approvals">
            <Card>
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>Review leave requests from your team.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingLeaves.length > 0 ? pendingLeaves.map((leave) => (
                      <TableRow key={leave.id}>
                        <TableCell className="font-medium">User {leave.user}</TableCell>
                        <TableCell>{leave.type}</TableCell>
                        <TableCell>{leave.startDate} to {leave.endDate} ({leave.days} days)</TableCell>
                        <TableCell className="max-w-[200px] truncate" title={leave.reason}>{leave.reason}</TableCell>
                        <TableCell className="text-right space-x-2 rtl:space-x-reverse">
                          <Button size="sm" variant="outline" className="text-success border-success hover:bg-success/10" onClick={() => updateLeaveStatus(leave.id, "Approved")}>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-destructive border-destructive hover:bg-destructive/10" onClick={() => updateLeaveStatus(leave.id, "Rejected")}>
                            <X className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground">No pending requests.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      <Modal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} title="Apply for Leave">
        <form onSubmit={handleApplyLeave} className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Leave Type</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={leaveType}
              onChange={(e) => setLeaveType(e.target.value)}
            >
              <option>Annual Leave</option>
              <option>Sick Leave</option>
              <option>Casual Leave</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Start Date</label>
              <Input type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">End Date</label>
              <Input type="date" required value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Reason</label>
            <textarea 
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="Brief reason for leave..."
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button type="button" variant="outline" onClick={() => setIsApplyModalOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Request</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
