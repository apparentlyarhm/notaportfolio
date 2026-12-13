"use client";

import { usePathname } from "next/navigation";

import Footer from "@/components/Footer";
import { Navbar } from "@/components/navbar";

const SITE_PATHS = new Set([
  "/",
  "/favourites",
  "/goodstuff",
  "/still-alive",
  "/xtras",
]);

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showChrome = SITE_PATHS.has(pathname);

  if (!showChrome) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
