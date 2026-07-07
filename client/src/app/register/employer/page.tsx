import type { Metadata } from "next";
import EmployerRegistration from "@/components/register/employer-registration";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: `Employer Registration — ${siteConfig.name}`,
  description:
    "Register your business or organization on Udaan to hire trusted workers nearby. Voice-first, verified, and free to start.",
};

export default function EmployerRegisterPage() {
  return <EmployerRegistration />;
}
