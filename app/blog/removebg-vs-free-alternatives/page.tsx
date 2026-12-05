import { permanentRedirect } from "next/navigation";

// Merged into /blog/remove-image-background-free (Dec 2026 indexing cleanup).
// The 301 lives in next.config.ts; this stub keeps the route building.
export default function RemovebgVsFreeAlternativesPage() {
  permanentRedirect("/blog/remove-image-background-free");
}
