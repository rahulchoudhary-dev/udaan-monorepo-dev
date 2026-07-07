import type { Metadata } from "next";
import { AuthPlaceholder } from "@/components/auth-placeholder";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: `Register — ${siteConfig.name}`,
};

export default function RegisterPage() {
  return <AuthPlaceholder mode="register" />;
}
