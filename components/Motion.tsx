"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { mountMotion } from "@/lib/motion";

// Starts the scroll motion on every page and stops it when the page changes.
export function Motion() {
  const path = usePathname();
  useEffect(() => mountMotion(), [path]);
  return null;
}
