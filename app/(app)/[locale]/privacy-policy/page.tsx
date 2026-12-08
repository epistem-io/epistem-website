import type { Metadata } from "next";
import { LegalLayout, legalMetadata } from "@/components/legal/legal-layout";
import * as en from "./content.en";
import * as id from "./content.id";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return legalMetadata(locale, "privacy");
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params;
  // One file of text per language; English is the fallback.
  const { SECTIONS, Body } = locale === "id" ? id : en;

  return (
    <LegalLayout locale={locale} doc="privacy" sections={SECTIONS}>
      <Body />
    </LegalLayout>
  );
}
