"use client";

import React from "react";
import { useAuth, MOCK_USERS } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/tables/AdvancedTable";
import { Avatar } from "@/components/common/Avatar";
import { Plus, Edit2, Trash2, Settings, ShieldAlert } from "lucide-react";

export default function AdminPage() {
  const { user } = useAuth();
  
  const isSuperAdmin = user?.role === "Super Admin";
  const isHRAdmin = user?.role === "HR Admin";

  if (!isSuperAdmin && !isHRAdmin) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <ShieldAlert className="h-16 w-16 text-destructive" />
        <h2 className="text-2xl font-bold tracking-tight">Access Denied</h2>
        <p className="text-muted-foreground">You do not have permission to view the Admin Settings.</p>
      </div>
    );
  }

  const usersList = Object.values(MOCK_USERS);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Settings</h1>
          <p className="text-muted-foreground">Manage users, roles, and system configurations.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Settings className="mr-2 h-4 w-4" /> Config</Button>
          <Button><Plus className="mr-2 h-4 w-4" /> Add User</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>View and manage employee access across the organization.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usersList.map((usr) => (
                <TableRow key={usr.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar src={usr.avatar} alt={usr.name} className="h-8 w-8" />
                      <div>
                        <p className="font-medium">{usr.name}</p>
                        <p className="text-xs text-muted-foreground">{usr.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{usr.email}</TableCell>
                  <TableCell>{usr.department}</TableCell>
                  <TableCell>
                    <Badge variant={
                      usr.role === "Super Admin" ? "destructive" : 
                      usr.role === "HR Admin" ? "warning" : 
                      usr.role === "Manager" ? "success" : "secondary"
                    }>
                      {usr.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2 rtl:space-x-reverse">
                    <Button size="icon" variant="ghost" className="h-8 w-8 hover:text-primary">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
