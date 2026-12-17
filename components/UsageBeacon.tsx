"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function UsageBeacon() {
  const path = usePathname();
  useEffect(() => {
    if (!path || path.startsWith("/site-studio")) return;
    try { navigator.sendBeacon?.("/api/usage", new Blob([JSON.stringify({ path })], { type: "application/json" })); } catch {}
  }, [path]);
  return null;
}
