import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Anti-Bribery and Corruption Policy",
};

export default function AntiBriberyPolicyPage() {
  return <LegalPage slug="anti-bribery-and-corruption-policy" />;
}
