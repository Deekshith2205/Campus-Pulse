import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Construction } from "lucide-react";

export const metadata: Metadata = { title: "Categories" };

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Complaint Categories"
        description="Manage the categories used to classify campus complaints"
      >
        <Button className="bg-indigo-600 hover:bg-indigo-700" id="add-category-btn">
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </PageHeader>

      <Card className="border-dashed border-2">
        <CardContent className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center">
            <Construction className="w-7 h-7 text-indigo-500" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-foreground">Category Management</p>
            <p className="text-sm text-muted-foreground mt-1">
              Coming in Phase 2 — create, edit, reorder, and deactivate categories with icon and color pickers
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
