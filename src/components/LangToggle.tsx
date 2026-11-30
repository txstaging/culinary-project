"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LANG_COOKIE, dirOf, type Lang } from "@/i18n/lang";
import { useLang } from "@/i18n/LangProvider";

/** The URL hash when the switch started; router.refresh() drops it, so it is put back afterwards. */
let pendingHash: string | null = null;

/** Navbar button that switches the site between Arabic and English. */
export default function LangToggle() {
  const lang = useLang();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next: Lang = lang === "en" ? "ar" : "en";

  useEffect(() => {
    if (pendingHash && window.location.hash !== pendingHash) {
      history.replaceState(history.state, "", pendingHash);
    }
    pendingHash = null;
  }, [lang]);

  function switchLang() {
    pendingHash = window.location.hash || null;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
    document.documentElement.dir = dirOf(next);
    startTransition(() => router.refresh());
  }

  return (
    <button
      type="button"
      className="lang-toggle"
      lang={next}
      aria-label={next === "en" ? "Switch to English" : "التبديل إلى العربية"}
      aria-busy={pending}
      onClick={switchLang}
    >
      {next === "en" ? "EN" : "عربي"}
    </button>
  );
}
