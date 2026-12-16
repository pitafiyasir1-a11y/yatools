import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Site Studio — YATools",
  robots: { index: false, follow: false, nocache: true },
};

export default function SiteStudioLayout({ children }: { children: ReactNode }) {
  return children;
}
