import type { Metadata, Viewport } from "next";
import LangProvider from "@/i18n/LangProvider";
import { dirOf, translator } from "@/i18n/lang";
import { getLang } from "@/i18n/server";
import "./globals.css";
import "./lang-en.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = translator(await getLang());
  return {
    title: t("جدة والطائف | منطقة طهي عالمية", "Jeddah & Taif | World Region of Gastronomy"),
    description: t(
      "ورشة العمل لمشروع جدة والطائف منطقة طهي عالمية",
      "Workshop for the Jeddah & Taif World Region of Gastronomy project",
    ),
  };
}

export const viewport: Viewport = { themeColor: "#241c17" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = await getLang();
  return (
    <html lang={lang} dir={dirOf(lang)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
