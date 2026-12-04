"use client";

import { StatusPage } from "@/components/layout/StatusPage";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <StatusPage kind="err" onRetry={reset} />;
}
