import type { Metadata } from "next";
import Dashboard from "@/components/dashboard/dashboard";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: `Dashboard — ${siteConfig.name}`,
};

export default function DashboardPage() {
  return <Dashboard />;
}
