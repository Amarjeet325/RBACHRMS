"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/tables/AdvancedTable";
import { Modal } from "@/components/common/Modal";
import { Input } from "@/components/forms/Input";
import { Plus, Receipt, FileText } from "lucide-react";

const INITIAL_CLAIMS = [
  { id: "EXP-001", date: "2026-05-10", category: "Travel", amount: "$450.00", status: "Approved" },
  { id: "EXP-002", date: "2026-05-18", category: "Meals", amount: "$35.50", status: "Pending" },
];

export default function ClaimsPage() {
  const [claims, setClaims] = useState(INITIAL_CLAIMS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [category, setCategory] = useState("Travel");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newClaim = {
      id: `EXP-00${claims.length + 1}`,
      date: new Date().toISOString().split('T')[0],
      category,
      amount: `$${parseFloat(amount).toFixed(2)}`,
      status: "Pending"
    };
    setClaims([newClaim, ...claims]);
    setIsModalOpen(false);
    setAmount("");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expense Claims</h1>
          <p className="text-muted-foreground">Manage and track your expense reimbursements.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}><Plus className="mr-2 h-4 w-4" /> New Claim</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Reimbursement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$35.50</div>
            <p className="text-xs text-muted-foreground">Waiting for manager approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Approved (YTD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,240.00</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Claims</CardTitle>
          <CardDescription>Your submitted expense reports.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Claim ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Receipt</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {claims.map((claim) => (
                <TableRow key={claim.id}>
                  <TableCell className="font-medium">{claim.id}</TableCell>
                  <TableCell>{claim.date}</TableCell>
                  <TableCell>{claim.category}</TableCell>
                  <TableCell>{claim.amount}</TableCell>
                  <TableCell>
                    <Badge variant={claim.status === "Approved" ? "success" : "warning"}>
                      {claim.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm"><FileText className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Submit Expense Claim">
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Expense Category</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Travel</option>
              <option>Meals</option>
              <option>Equipment</option>
              <option>Internet / Phone</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Amount ($)</label>
            <Input type="number" step="0.01" required placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Receipt Upload</label>
            <Input type="file" required className="cursor-pointer" />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t mt-4">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Claim</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
