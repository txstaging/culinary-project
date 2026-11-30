"use client";

import { useState } from "react";
import { logos, navigation } from "@/data/site";
import { useLang, useT } from "@/i18n/LangProvider";
import LangToggle from "./LangToggle";

export function BrandLogo({ side }: { side: "right" | "left" }) {
  const lang = useLang();
  const logo = logos[side];
  return (
    <a className={`brand-${side}`} href={logo.href} title={logo.title[lang]}>
      <img src={logo.src} alt={logo.alt[lang]} />
    </a>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const lang = useLang();
  const t = useT();
  return (
    <header className="header" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <BrandLogo side="right" />
      <nav className={`nav${open ? " is-open" : ""}`} id="mainNav" aria-label={t("الانتقال بين أقسام الموقع", "Site sections")}>
        {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label[lang]}</a>)}
      </nav>
      <a className="header-cta" href="#join-journey">{t("كن جزءًا من الرحلة", "Be Part of the Journey")}</a>
      <LangToggle />
      <BrandLogo side="left" />
      <button
        type="button"
        className="menu-toggle"
        id="menuToggle"
        aria-label={open ? t("إغلاق القائمة", "Close menu") : t("فتح القائمة", "Open menu")}
        aria-expanded={open}
        aria-controls="mainNav"
        onClick={() => setOpen(!open)}
      >{open ? "×" : "☰"}</button>
    </header>
  );
}
