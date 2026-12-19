"use client";
import { Suspense } from "react";
import { AdminMatchDetail } from "@/components/admin-match-detail";

export default function AdminMatchDetailPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
      <AdminMatchDetail />
    </Suspense>
  );
}
