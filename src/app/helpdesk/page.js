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
import { Headset, Plus } from "lucide-react";

export default function HelpdeskPage() {
  const { user } = useAuth();
  const { data, updateData } = useHRMSData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [category, setCategory] = useState("IT Support");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Low");

  if (!data) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTicket = {
      id: `T00${data.tickets.length + 1}`,
      category,
      subject,
      status: "Open",
      priority,
      date: new Date().toISOString().split('T')[0]
    };
    updateData("tickets", [newTicket, ...data.tickets]);
    setIsModalOpen(false);
    setSubject("");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Helpdesk</h1>
          <p className="text-muted-foreground">Submit and track your support tickets.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> New Ticket
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <Headset className="h-8 w-8 text-primary mb-2" />
            <div className="text-3xl font-bold">{data.tickets.filter(t => t.status === "Open").length}</div>
            <p className="text-sm font-medium text-muted-foreground">Open Tickets</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Tickets</CardTitle>
          <CardDescription>History of all your service requests.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.tickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium">{ticket.id}</TableCell>
                  <TableCell>{ticket.subject}</TableCell>
                  <TableCell>{ticket.category}</TableCell>
                  <TableCell>
                    <Badge variant={ticket.priority === "High" ? "destructive" : ticket.priority === "Medium" ? "warning" : "secondary"}>
                      {ticket.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>{ticket.date}</TableCell>
                  <TableCell>
                    <Badge variant={ticket.status === "Open" ? "primary" : "success"}>
                      {ticket.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Ticket">
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Category</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>IT Support</option>
              <option>HR</option>
              <option>Facilities</option>
              <option>Finance</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Subject</label>
            <Input required placeholder="Brief description of the issue" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Priority</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t mt-4">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Ticket</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
