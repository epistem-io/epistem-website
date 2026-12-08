"use client";

import Image from "next/image";
// import { useRef, useState } from "react";
// import { useInView } from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export const Footer = () => {
  const t = useTranslations("Footer");
  // The legal link labels already exist in the translation service under LumaFooter.
  const tLegal = useTranslations("LumaFooter");
  // const [isOpen, setIsOpen] = useState(false);

  // const imageComp = useRef(null);
  // const imageMobile = useRef(null);
  // const textComp = useRef(null);

  // const imageIsInView = useInView(imageComp, { once: true });
  // const imageMobileIsInView = useInView(imageMobile, { once: true });
  // const textIsInView = useInView(textComp, { once: true });
  const pathname = usePathname();
  if (pathname === "/luma") {
    return null;
  }
  return (
    <>
      <div className="w-full py-6 lg:pt-20 lg:pb-30 px-1 lg:px-28 bg-footer">
        <div className="flex flex-col items-center justify-start w-full max-w-335.5 px-2">
          <div className="flex flex-col w-full gap-y-2.5 lg:gap-y-10">
            <nav
              aria-label={tLegal("navLabel")}
              className="flex flex-row flex-wrap items-center gap-x-6 gap-y-1 border-b border-primary-red-pink-light-active pb-3 lg:gap-x-10 lg:pb-6"
            >
              <Link
                href="/terms-of-service"
                className="font-inter text-[10px] lg:text-sm font-bold text-black hover:text-primary-pink"
              >
                {tLegal("termsOfUse")}
              </Link>
              <Link
                href="/privacy-policy"
                className="font-inter text-[10px] lg:text-sm font-bold text-black hover:text-primary-pink"
              >
                {tLegal("privacyPolicy")}
              </Link>
            </nav>
            <Image
              src="/images/restore-logo.webp"
              alt={t("restoreLogAlt")}
              width={982}
              height={254}
              className="hidden lg:block w-37 lg:w-50 lg:mr-auto"
            />
            <div className="flex flex-col lg:flex-row lg:justify-between max-lg:items-center lg:items-start lg:gap-x-9">
              <div className="">
                <Image
                  src="/images/restore-logo.webp"
                  alt={t("restoreLogAlt")}
                  width={982}
                  height={254}
                  className="block lg:hidden w-37 lg:w-50 lg:mr-auto"
                />
                <p className="block lg:hidden font-inter text-black text-[10px] font-bold mb-2.5 text-left mt-3">
                  {t("supportedBy")}
                </p>
                <div className="flex flex-row gap-x-5 lg:gap-x-15 gap-y-5 max-lg:items-start lg:items-center">
                  <Image
                    src="/images/bundes.webp"
                    alt={t("bundesMobileLogoAlt")}
                    width={300}
                    height={144}
                    className="block lg:hidden w-45 lg:w-62 h-auto object-contain"
                  />
                  <Image
                    src="/images/bundes-new-logo.webp"
                    alt={t("bundesLogoAlt")}
                    width={277}
                    height={169}
                    className="hidden lg:block w-34 lg:w-62 h-auto object-contain"
                  />
                  <Image
                    src="/images/iki-new-logo.webp"
                    alt={t("ikiLogoAlt")}
                    width={900}
                    height={208}
                    className="w-full max-w-34 h-auto lg:max-w-none lg:w-68.75 lg:h-17.5 lg:self-start object-contain mt-5"
                  />
                </div>
              </div>
              <div className="space-y-3.5 lg:space-y-5 max-lg:mt-9">
                <p className="text-[10px] lg:text-sm font-inter font-bold text-black">
                  {t("initiatedBy")}
                </p>
                <div className="flex flex-row items-center gap-x-13 lg:gap-x-15 max-lg:justify-between">
                  <Image
                    src="/images/iiasa-logo.webp"
                    alt={t("iiasaLogoAlt")}
                    width={201}
                    height={282}
                    className="w-14 lg:w-17"
                  />
                  <div className="">
                    {/* <Image
                      src="/images/cifor-logo.webp"
                      alt="cifor logo"
                      width={678}
                      height={285}
                      className="w-50 lg:w-56 h-auto"
                    /> */}
                    <Image
                      src="/images/landscape-alliance-logo.webp"
                      alt={t("landscapeLogoAlt")}
                      width={854}
                      height={216}
                      className="w-50 lg:w-56 h-auto"
                    />
                  </div>
                </div>

                <Image
                  src="/images/wri-logo.webp"
                  alt={t("wriLogoAlt")}
                  width={1024}
                  height={207}
                  className="w-57 lg:w-70 max-lg:mx-auto max-lg:mt-1.5"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-10 w-full bg-primary-pink"></div>
    </>
  );
};
