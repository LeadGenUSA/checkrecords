import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard - Listing Made Easy",
  description: "Manage your eBay listings with the power of AI.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
