import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Administrative Portal",
  description: "Internal Administrative Portal for Scavex Uplift India Foundation.",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return <AdminPortal />;
}
