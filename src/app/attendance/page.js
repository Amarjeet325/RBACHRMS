"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { useAuth } from "@/context/AuthContext";
import { useHRMSData } from "@/context/HRMSDataContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/tables/AdvancedTable";
import { LogIn, LogOut, Clock, Calendar } from "lucide-react";

export default function AttendancePage() {
  const { user } = useAuth();
  const { data, updateData } = useHRMSData();
  const [isClockedIn, setIsClockedIn] = useState(true);

  if (!data) return null;

  const myAttendance = data.attendance.filter(a => a.user === user?.id);

  const handleClockToggle = () => {
    setIsClockedIn(!isClockedIn);
    // In a real app, this would log the timestamp to HRMSDataContext
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
        <p className="text-muted-foreground">Track your work hours and timesheet.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Web Check-in Card */}
        <Card className="md:col-span-1 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Web Clock</CardTitle>
            <CardDescription>{format(new Date(), 'EEEE, MMMM do, yyyy')}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center gap-4 py-6">
            <div className="text-4xl font-bold tracking-tighter">
              {format(new Date(), 'hh:mm a')}
            </div>
            <div className="text-sm text-muted-foreground">
              Status: {isClockedIn ? <span className="text-success font-semibold">Clocked In</span> : <span className="text-muted-foreground font-semibold">Clocked Out</span>}
            </div>
            <Button 
              size="lg" 
              className="w-full mt-4" 
              variant={isClockedIn ? "outline" : "default"}
              onClick={handleClockToggle}
            >
              {isClockedIn ? (
                <><LogOut className="mr-2 h-5 w-5" /> Clock Out</>
              ) : (
                <><LogIn className="mr-2 h-5 w-5" /> Clock In</>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid gap-4 md:col-span-2 sm:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours This Week</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">32h 15m</div>
              <p className="text-xs text-muted-foreground">Target: 40h</p>
              <div className="mt-4 h-2 w-full rounded-full bg-secondary">
                <div className="h-2 rounded-full bg-primary" style={{ width: '80%' }} />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Working Days</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">18/22</div>
              <p className="text-xs text-muted-foreground">Days present this month</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance History</CardTitle>
          <CardDescription>Your recent clock-ins and timesheets.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Clock In</TableHead>
                <TableHead>Clock Out</TableHead>
                <TableHead className="text-right">Total Hours</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myAttendance.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{format(new Date(record.date), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>
                    {record.status === "Present" ? (
                      <Badge variant="success">Present</Badge>
                    ) : record.status === "Absent" ? (
                      <Badge variant="destructive">Absent</Badge>
                    ) : (
                      <Badge variant="secondary">{record.status}</Badge>
                    )}
                  </TableCell>
                  <TableCell>{record.checkIn || '-'}</TableCell>
                  <TableCell>{record.checkOut || '-'}</TableCell>
                  <TableCell className="text-right">{record.workHours || '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
