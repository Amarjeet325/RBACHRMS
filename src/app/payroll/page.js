"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Download, FileText } from "lucide-react";

export default function PayrollPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payroll & Payslips</h1>
          <p className="text-muted-foreground">View and download your monthly payslips.</p>
        </div>
        <Button><Download className="mr-2 h-4 w-4" /> Download YTD</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { month: "May 2026", status: "Paid", amount: "$5,430.00" },
          { month: "April 2026", status: "Paid", amount: "$5,430.00" },
          { month: "March 2026", status: "Paid", amount: "$5,430.00" },
        ].map((slip, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-base">{slip.month}</CardTitle>
                <CardDescription className="text-success font-medium">{slip.status}</CardDescription>
              </div>
              <FileText className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-4">{slip.amount}</div>
              <Button variant="outline" className="w-full">View Details</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
