"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { GraduationCap, PlayCircle, Clock, Award } from "lucide-react";

const MOCK_COURSES = [
  { id: "C1", title: "Enterprise Security Basics", duration: "2h 30m", progress: 100, status: "Completed", thumbnail: "bg-blue-100 text-blue-600" },
  { id: "C2", title: "Leadership Communication", duration: "4h 00m", progress: 45, status: "In Progress", thumbnail: "bg-purple-100 text-purple-600" },
  { id: "C3", title: "Cloud Architecture 101", duration: "6h 15m", progress: 0, status: "Not Started", thumbnail: "bg-orange-100 text-orange-600" },
];

export default function LearningPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Learning & Development</h1>
          <p className="text-muted-foreground">Access training materials and track your certifications.</p>
        </div>
        <Button><GraduationCap className="mr-2 h-4 w-4" /> Browse Catalog</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {MOCK_COURSES.map((course) => (
          <Card key={course.id} className="overflow-hidden flex flex-col">
            <div className={`h-32 w-full flex items-center justify-center ${course.thumbnail}`}>
              {course.status === "Completed" ? <Award className="h-12 w-12" /> : <PlayCircle className="h-12 w-12" />}
            </div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start gap-4">
                <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
                <Badge variant={course.status === "Completed" ? "success" : course.status === "In Progress" ? "warning" : "secondary"}>
                  {course.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="mr-1 h-4 w-4" /> {course.duration}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary transition-all" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant={course.status === "Completed" ? "outline" : "default"} className="w-full">
                {course.status === "Completed" ? "View Certificate" : course.status === "In Progress" ? "Continue Learning" : "Start Course"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
