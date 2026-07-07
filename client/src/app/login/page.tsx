import type { Metadata } from "next";
import OrganizationLogin from "@/components/auth/organization-login";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: `Login — ${siteConfig.name}`,
};

export default function LoginPage() {
  return <OrganizationLogin />;
}
