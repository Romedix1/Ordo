"use client";

import { useAuth } from "@/providers";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

interface AuthGuardProps {
  when: "authenticated" | "unauthenticated";
  to: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export const AuthGuard = ({
  when,
  to,
  children,
  fallback = null,
}: AuthGuardProps) => {
  const { user, loading } = useAuth();
  const router = useRouter();

  const shouldRedirect = when === "authenticated" ? !!user : !user;

  useEffect(() => {
    if (!loading && shouldRedirect) {
      router.replace(to);
    }
  }, [loading, router, to, shouldRedirect]);

  if (loading || shouldRedirect) {
    return fallback;
  }

  return children;
};
