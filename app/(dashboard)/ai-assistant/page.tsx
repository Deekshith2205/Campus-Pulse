"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { AIAssistantMock } from "@/components/ai/AIAssistantMock";

export default function AIAssistantPage() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <PageHeader
        title="AI Complaint Assistant"
        description="Describe your issue naturally. Our AI will extract the details and route it instantly."
      />
      <AIAssistantMock />
    </div>
  );
}
