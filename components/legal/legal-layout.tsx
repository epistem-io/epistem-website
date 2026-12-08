import Image from "next/image";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { LegalToc } from "./legal-toc";

// Shared layout and text styles for the Terms of Service and Privacy Policy
// pages. Source: Epistem_ToS_Privacy_Policy_v3.docx (English).
//
// These pages do not go through the translation service: the text of each
// document is in its page folder, one file per language (content.en.tsx,
// content.id.tsx), and the few labels around the text are in LABELS below.

export const TERMS_PATH = "/terms-of-service";
export const PRIVACY_PATH = "/privacy-policy";

export type LegalDoc = "terms" | "privacy";

const PATHS: Record<LegalDoc, string> = {
  terms: TERMS_PATH,
  privacy: PRIVACY_PATH,
};

export const sectionId = (n: number) => `section-${n}`;

type Labels = {
  documentName: string;
  lastRevised: string;
  operatedBy: string;
  toc: string;
  seeAlso: string;
  docs: Record<LegalDoc, { part: string; title: string; description: string }>;
};

const LABELS: Record<"en" | "id", Labels> = {
  en: {
    documentName: "Epistem Terms of Service & Privacy Policy",
    lastRevised: "Last revised: 4 August 2026",
    operatedBy:
      "Operated by IIASA, on behalf of the Epistem consortium, in partnership with Landscape Alliance and World Resources Institute Indonesia (WRI Indonesia)",
    toc: "Table of contents",
    seeAlso: "See also",
    docs: {
      terms: {
        part: "Part One",
        title: "Terms of Service",
        description:
          "Terms of Service for the Epistem website, Luma and related services.",
      },
      privacy: {
        part: "Part Two",
        title: "Privacy Policy",
        description:
          "How Epistem collects, uses and protects personal data on its website, Luma and related services.",
      },
    },
  },
  // DRAFT translation, not yet reviewed (see content.id.tsx).
  id: {
    documentName: "Ketentuan Layanan & Kebijakan Privasi Epistem",
    lastRevised: "Terakhir direvisi: 4 Agustus 2026",
    operatedBy:
      "Dioperasikan oleh IIASA, atas nama konsorsium Epistem, dalam kemitraan dengan Landscape Alliance dan World Resources Institute Indonesia (WRI Indonesia)",
    toc: "Daftar isi",
    seeAlso: "Lihat juga",
    docs: {
      terms: {
        part: "Bagian Kesatu",
        title: "Ketentuan Layanan",
        description:
          "Ketentuan Layanan untuk situs web Epistem, Luma, dan layanan terkait.",
      },
      privacy: {
        part: "Bagian Kedua",
        title: "Kebijakan Privasi",
        description:
          "Cara Epistem mengumpulkan, menggunakan, dan melindungi data pribadi di situs web, Luma, dan layanan terkaitnya.",
      },
    },
  },
};

const labelsFor = (locale: string) =>
  locale === "id" ? LABELS.id : LABELS.en;

/** Browser-tab title and description of a legal page, in the page's language. */
export function legalMetadata(locale: string, doc: LegalDoc): Metadata {
  const { title, description } = labelsFor(locale).docs[doc];
  return { title: `${title} | Epistem`, description };
}

// The title that is drawn into legal-banner.webp. Every other title is put on
// the blank copy of that banner as text.
const BANNER_IMAGE_TITLE = "Privacy Policy";

const TEXT =
  "font-inter text-[15px] leading-7 md:text-base md:leading-7 text-custom-text-grey-dark";

type LegalLayoutProps = {
  locale: string;
  doc: LegalDoc;
  /** Section titles in order; the table of contents is built from them. */
  sections: readonly string[];
  children: ReactNode;
};

export function LegalLayout({
  locale,
  doc,
  sections,
  children,
}: LegalLayoutProps) {
  const labels = labelsFor(locale);
  const { part, title } = labels.docs[doc];
  const bannerHasTitle = title === BANNER_IMAGE_TITLE;

  // The other legal page.
  const relatedDoc: LegalDoc = doc === "terms" ? "privacy" : "terms";
  const related = {
    href: PATHS[relatedDoc],
    label: labels.docs[relatedDoc].title,
  };

  const tocItems = sections.map((sectionTitle, index) => ({
    id: sectionId(index + 1),
    label: `${index + 1}. ${sectionTitle}`,
  }));

  return (
    <main className="relative bg-white pt-[76px] lg:pt-[88px]">
      <div className="@container relative flex h-40 w-full items-center justify-center overflow-hidden bg-primary-red-pink-light md:aspect-[2000/556] md:h-auto md:max-h-[420px]">
        <Image
          src={
            bannerHasTitle
              ? "/images/legal-banner.webp"
              : "/images/legal-banner-blank.webp"
          }
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Sized and placed to match the title drawn into legal-banner.webp:
            the font size follows the banner's width (cqw), as the image does. */}
        <h1
          className={
            bannerHasTitle
              ? "sr-only"
              : "relative -translate-y-[0.21em] whitespace-nowrap font-pjs text-[length:max(31.6px,5.5cqw)] font-bold leading-none tracking-normal text-[#7A2142]"
          }
        >
          {title}
        </h1>
      </div>

      {/* Table of contents on the left (desktop only), the document on the right. */}
      <div className="mx-auto grid w-full max-w-[1240px] px-5 py-10 md:px-[60px] md:py-16 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-x-16">
        <aside className="hidden lg:block">
          <LegalToc
            items={tocItems}
            related={related}
            labels={{ toc: labels.toc, seeAlso: labels.seeAlso }}
          />
        </aside>

        <article className="mx-auto w-full min-w-0 max-w-[780px] lg:mx-0">
          <header className="border-b border-primary-red-pink-light-active pb-8">
            <p className="font-lp-text-xs-semibold uppercase tracking-[0.14em] text-primary-pink">
              {labels.documentName} · {part}
            </p>
            <p className="mt-4 font-lp-text-s-semibold text-text-icons-base-main">
              {labels.lastRevised}
            </p>
            <p className="mt-1 font-lp-text-s-regular text-custom-text-grey-dark">
              {labels.operatedBy}
            </p>
            {/* The English document is the reference; say so on the translation
                and link to it. */}
            {locale === "id" ? (
              <p className="mt-5 rounded-md bg-primary-red-pink-light px-4 py-3 font-lp-text-s-regular text-text-icons-base-main">
                Versi bahasa Indonesia ini adalah terjemahan untuk memudahkan
                pembaca. Jika terdapat perbedaan, versi bahasa Inggris yang
                berlaku.{" "}
                <Link
                  href={PATHS[doc]}
                  locale="en"
                  className="font-semibold text-primary-pink underline underline-offset-2"
                >
                  Baca versi bahasa Inggris
                </Link>
              </p>
            ) : null}
            {/* Phones and tablets have no sidebar, so the link to the other page goes here. */}
            <p className="mt-5 font-lp-text-s-regular text-custom-text-grey-dark lg:hidden">
              {labels.seeAlso}:{" "}
              <Link
                href={related.href}
                className="font-semibold text-primary-pink underline underline-offset-2"
              >
                {related.label}
              </Link>
            </p>
          </header>

          <div className="pt-8 [&>*:first-child]:mt-0">{children}</div>
        </article>
      </div>
    </main>
  );
}

export function SectionHeading({ n, title }: { n: number; title: string }) {
  return (
    <h2
      id={sectionId(n)}
      className="mt-9 md:mt-11 scroll-mt-24 lg:scroll-mt-32 font-lp-headline-xxs-bold md:font-lp-headline-xs-bold text-text-icons-base-main"
    >
      {n}. {title}
    </h2>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className={`mt-4 ${TEXT}`}>{children}</p>;
}

export function Ul({ children }: { children: ReactNode }) {
  return (
    <ul
      className={`mt-4 list-disc space-y-2 pl-5 marker:text-primary-pink ${TEXT}`}
    >
      {children}
    </ul>
  );
}

const LINK =
  "break-words text-primary-pink underline underline-offset-2 hover:text-primary-pink-active";

/** A link in the text: site paths stay in the current language, the rest open as usual. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={LINK}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={LINK}
    >
      {children}
    </a>
  );
}

export function Address() {
  return (
    <address className={`mt-4 not-italic ${TEXT}`}>
      International Institute for Applied Systems Analysis
      <br />
      Schlossplatz 1
      <br />
      A-2361 Laxenburg
      <br />
      Austria
    </address>
  );
}
