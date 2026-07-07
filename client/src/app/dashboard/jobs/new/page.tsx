import type { Metadata } from "next";
import JobPostForm from "@/components/jobs/job-post-form";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: `Post a job — ${siteConfig.name}`,
};

export default function NewJobPage() {
  return <JobPostForm />;
}
