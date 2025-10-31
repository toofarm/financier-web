"use client";

import { useAuth as useSharedAuth } from "@financier/shared";
import { useRouter } from "next/navigation";
import { useEffect, useCallback } from "react";
import type { User } from "@financier/shared";

// Custom useAuth hook that extends the shared one with cookie management
export function useAuth() {
  const sharedAuth = useSharedAuth();
  const router = useRouter();

  const logout = useCallback(async () => {
    // Clear tokens from localStorage (handled by shared package)
    await sharedAuth.logout();

    // Clear cookies
    document.cookie =
      "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie =
      "refresh_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

    // Redirect to home
    router.push("/");
  }, [sharedAuth, router]);

  return {
    ...sharedAuth,
    logout,
  };
}

export function useRequireAuth() {
  const { isAuthenticated, isLoading } = useSharedAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  return { isAuthenticated, isLoading };
}
