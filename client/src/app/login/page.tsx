import type { Metadata } from "next";
import { AuthPlaceholder } from "@/components/auth-placeholder";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: `Login — ${siteConfig.name}`,
};

export default function LoginPage() {
  return <AuthPlaceholder mode="login" />;
}
