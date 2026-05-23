"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";
import { useAuth } from "@/context/AuthContext";
import { 
  LayoutDashboard, 
  CalendarDays, 
  Clock, 
  Wallet, 
  FileText, 
  TrendingUp, 
  GraduationCap, 
  Headset, 
  HeartHandshake, 
  DoorOpen, 
  Settings,
  ShieldCheck
} from "lucide-react";

const SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["Super Admin", "HR Admin", "Manager", "Employee", "Viewer"] },
  { href: "/attendance", label: "Attendance", icon: Clock, roles: ["Super Admin", "HR Admin", "Manager", "Employee"] },
  { href: "/leave", label: "Leave", icon: CalendarDays, roles: ["Super Admin", "HR Admin", "Manager", "Employee"] },
  { href: "/payroll", label: "Payroll", icon: Wallet, roles: ["Super Admin", "HR Admin", "Manager", "Employee"] },
  { href: "/claims", label: "Claims", icon: FileText, roles: ["Super Admin", "HR Admin", "Manager", "Employee"] },
  { href: "/performance", label: "Performance", icon: TrendingUp, roles: ["Super Admin", "HR Admin", "Manager", "Employee"] },
  { href: "/learning", label: "Learning", icon: GraduationCap, roles: ["Super Admin", "HR Admin", "Manager", "Employee"] },
  { href: "/helpdesk", label: "Helpdesk", icon: Headset, roles: ["Super Admin", "HR Admin", "Manager", "Employee"] },
  { href: "/engagement", label: "Engagement", icon: HeartHandshake, roles: ["Super Admin", "HR Admin"] },
  { href: "/exit", label: "Exit Management", icon: DoorOpen, roles: ["Super Admin", "HR Admin"] },
  { href: "/admin", label: "Admin Settings", icon: Settings, roles: ["Super Admin", "HR Admin"] },
];

export const EnterpriseSidebar = ({ className }) => {
  const pathname = usePathname();
  const { user } = useAuth();
  const userRole = user?.role;

  const filteredLinks = SIDEBAR_LINKS.filter(link => link.roles.includes(userRole));

  return (
    <aside className={cn("flex flex-col border-r bg-sidebar text-sidebar-foreground", className)}>
      <div className="flex h-16 shrink-0 items-center border-b px-6">
        <ShieldCheck className="mr-2 h-6 w-6 text-primary" />
        <span className="text-lg font-bold tracking-tight">Enterprise HRMS</span>
      </div>
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-1 px-3">
          {filteredLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};
