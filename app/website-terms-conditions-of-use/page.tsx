import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Website Terms & Conditions of Use",
};

export default function TermsOfUsePage() {
  return <LegalPage slug="website-terms-conditions-of-use" />;
}
