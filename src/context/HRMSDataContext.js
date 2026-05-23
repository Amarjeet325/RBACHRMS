"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { format, subDays, addDays } from "date-fns";

const HRMSDataContext = createContext();

// Seed Data Generators
const generateSeedData = () => {
  const today = new Date();
  
  return {
    leaves: [
      { id: "L001", type: "Annual Leave", status: "Approved", startDate: format(subDays(today, 10), 'yyyy-MM-dd'), endDate: format(subDays(today, 5), 'yyyy-MM-dd'), days: 5, user: "U004", reason: "Family Vacation" },
      { id: "L002", type: "Sick Leave", status: "Pending", startDate: format(addDays(today, 2), 'yyyy-MM-dd'), endDate: format(addDays(today, 3), 'yyyy-MM-dd'), days: 2, user: "U004", reason: "Medical Checkup" },
      { id: "L003", type: "Casual Leave", status: "Rejected", startDate: format(subDays(today, 20), 'yyyy-MM-dd'), endDate: format(subDays(today, 19), 'yyyy-MM-dd'), days: 2, user: "U004", reason: "Personal Errand" },
    ],
    attendance: Array.from({ length: 14 }).map((_, i) => ({
      id: `A${i}`,
      date: format(subDays(today, i), 'yyyy-MM-dd'),
      checkIn: "09:00 AM",
      checkOut: i === 0 ? null : "06:00 PM",
      status: i === 0 ? "Present" : (i % 7 === 0 ? "Absent" : "Present"),
      workHours: i === 0 ? null : "8h 00m",
      user: "U004"
    })),
    tickets: [
      { id: "T001", category: "IT Support", subject: "Laptop screen flickering", status: "Open", priority: "High", date: format(today, 'yyyy-MM-dd') },
      { id: "T002", category: "HR", subject: "Tax declaration issue", status: "Resolved", priority: "Medium", date: format(subDays(today, 5), 'yyyy-MM-dd') }
    ],
    announcements: [
      { id: "AN1", title: "Q3 Townhall Meeting", date: format(today, 'MMM dd, yyyy'), excerpt: "Join us for the Q3 results and Q4 planning.", type: "Event" },
      { id: "AN2", title: "New Health Insurance Policy", date: format(subDays(today, 2), 'MMM dd, yyyy'), excerpt: "Updated benefits starting next month.", type: "Policy" }
    ],
    metrics: {
      leaveBalance: { annual: 15, sick: 10, casual: 5 },
      attendanceScore: 92,
      pendingTasks: 4
    }
  };
};

export const HRMSDataProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedData = localStorage.getItem("hrms-data");
    if (storedData) {
      setData(JSON.parse(storedData));
    } else {
      const seed = generateSeedData();
      setData(seed);
      localStorage.setItem("hrms-data", JSON.stringify(seed));
    }
  }, []);

  const updateData = (key, newData) => {
    const updated = { ...data, [key]: newData };
    setData(updated);
    localStorage.setItem("hrms-data", JSON.stringify(updated));
  };

  const addLeaveRequest = (leave) => {
    updateData('leaves', [leave, ...data.leaves]);
  };
  
  const updateLeaveStatus = (id, status) => {
    const updatedLeaves = data.leaves.map(l => l.id === id ? { ...l, status } : l);
    updateData('leaves', updatedLeaves);
  };

  if (!mounted || !data) {
    return (
      <HRMSDataContext.Provider value={{ data: null, updateData: () => {}, addLeaveRequest: () => {}, updateLeaveStatus: () => {} }}>
        {children}
      </HRMSDataContext.Provider>
    );
  }

  return (
    <HRMSDataContext.Provider value={{ data, updateData, addLeaveRequest, updateLeaveStatus }}>
      {children}
    </HRMSDataContext.Provider>
  );
};

export const useHRMSData = () => useContext(HRMSDataContext);
