import React from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <FileQuestion className="h-10 w-10 text-muted-foreground" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight">Module Under Construction</h2>
      <p className="max-w-[500px] text-muted-foreground">
        This HRMS module is currently being developed for the next enterprise release. Please check back later.
      </p>
      <Link href="/dashboard" className="mt-4">
        <Button>Return to Dashboard</Button>
      </Link>
    </div>
  );
}
