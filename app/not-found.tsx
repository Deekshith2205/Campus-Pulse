import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background text-center px-4">
      <div className="w-20 h-20 rounded-3xl bg-indigo-50 flex items-center justify-center">
        <FileQuestion className="w-10 h-10 text-indigo-500" />
      </div>
      <div className="space-y-2">
        <h1 className="text-5xl font-black text-foreground">404</h1>
        <h2 className="text-xl font-semibold text-foreground">Page Not Found</h2>
        <p className="text-sm text-muted-foreground max-w-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Button asChild className="bg-indigo-600 hover:bg-indigo-700">
        <Link href="/dashboard">Back to Dashboard</Link>
      </Button>
    </div>
  );
}
