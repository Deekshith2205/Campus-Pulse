"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { SmartComplaintForm } from "@/components/complaints/SmartComplaintForm";

export default function NewComplaintPage() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto h-full flex flex-col">
      <PageHeader
        title="Report an Issue"
        description="Our AI co-pilot will help ensure your complaint is routed correctly and prioritized."
      />
      <div className="flex-1">
        <SmartComplaintForm />
      </div>
    </div>
  );
}
