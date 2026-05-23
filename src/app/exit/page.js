"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/tables/AdvancedTable";
import { Badge } from "@/components/common/Badge";
import { DoorOpen, CheckCircle2, Circle } from "lucide-react";

export default function ExitPage() {
  const isResigning = false; // Mock state

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Exit Management</h1>
          <p className="text-muted-foreground">Manage your separation process and clearances.</p>
        </div>
        {!isResigning && (
          <Button variant="destructive"><DoorOpen className="mr-2 h-4 w-4" /> Submit Resignation</Button>
        )}
      </div>

      {!isResigning ? (
        <Card className="bg-muted/30 border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <CheckCircle2 className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold">No Active Exit Process</h3>
            <p className="text-muted-foreground max-w-md mt-2">
              You do not have an active resignation or exit process. If you intend to leave the organization, initiate the process using the button above.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Exit Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Resignation Date</p>
                <p className="font-medium">Aug 1, 2026</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Working Day</p>
                <p className="font-medium">Aug 31, 2026</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge variant="warning" className="mt-1">Notice Period</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Clearance Checklist</CardTitle>
              <CardDescription>Ensure all departments have cleared your exit.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">IT</TableCell>
                    <TableCell>Return Laptop and Accessories</TableCell>
                    <TableCell><Badge variant="secondary"><Circle className="mr-1 h-3 w-3" /> Pending</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Finance</TableCell>
                    <TableCell>Clear pending expense claims</TableCell>
                    <TableCell><Badge variant="success"><CheckCircle2 className="mr-1 h-3 w-3" /> Cleared</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">HR</TableCell>
                    <TableCell>Exit Interview</TableCell>
                    <TableCell><Badge variant="secondary"><Circle className="mr-1 h-3 w-3" /> Pending</Badge></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
