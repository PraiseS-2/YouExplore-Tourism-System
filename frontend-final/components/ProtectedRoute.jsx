"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, loading, isAuthenticated, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (requireAdmin && !isAdmin) {
      router.replace("/");
    }
  }, [loading, isAuthenticated, isAdmin, requireAdmin, router]);

  if (loading || !isAuthenticated || (requireAdmin && !isAdmin)) {
    return (
      <div className="page-container flex min-h-[40vh] flex-col items-center justify-center gap-3 text-muted-foreground">
        <Loader2 size={28} className="animate-spin text-primary" />
        <p className="text-sm">Checking access…</p>
      </div>
    );
  }

  return children;
}
