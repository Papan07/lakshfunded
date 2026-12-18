import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Data Protection Privacy Statement",
};

export default function PrivacyStatementPage() {
  return <LegalPage slug="data-protection-privacy-statement" />;
}
