import type { Metadata } from "next";
import OrganizationProfile from "@/components/dashboard/organization-profile";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: `Organization Profile — ${siteConfig.name}`,
};

export default function ProfilePage() {
  return <OrganizationProfile />;
}
