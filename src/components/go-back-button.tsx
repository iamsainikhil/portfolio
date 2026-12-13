"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// "Go back" action for the 404 page (same affordance as the
// short-links/qr-canvas error page); needs history access, hence the
// client island next to the server-rendered not-found copy.
export function GoBackButton() {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => window.history.back()}
      className="min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Go back
    </Button>
  );
}
