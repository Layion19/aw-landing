// src/app/components/HeaderGate.tsx
"use client";

import { usePathname } from "next/navigation";
import Header from "./header"; // même import que dans ton layout (garde la casse identique)

export default function HeaderGate() {
  const pathname = usePathname() || "/";
  // Cache le Header sur /abyssrun (et ses sous-routes si un jour tu en ajoutes)
  if (pathname.startsWith("/abyssrun")) return null;
  return <Header />;
}