"use client";

import { usePathname } from "next/navigation";

// Vercel refreshes the cached homepage under the route name /index, while browsers see /.
// Reading those as one path keeps the server and browser rendering the same page.
export function useSitePath() {
  const pathname = usePathname();
  return pathname === "/index" ? "/" : pathname;
}
