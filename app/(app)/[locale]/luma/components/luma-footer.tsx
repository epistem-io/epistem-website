"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function LumaFooter() {
  const t = useTranslations("LumaFooter");

  return (
    <footer className="luma-footer">
      <div className="luma-footer__inner">
        <p className="luma-footer__copy">{t("copyright")}</p>
        <nav className="luma-footer__links" aria-label={t("navLabel")}>
          <Link href="/privacy-policy">{t("privacyPolicy")}</Link>
          <Link href="/terms-of-service">{t("termsOfUse")}</Link>
        </nav>
      </div>
    </footer>
  );
}
