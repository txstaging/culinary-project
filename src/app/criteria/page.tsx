import type { Metadata } from "next";
import { getT } from "@/i18n/server";
import CriteriaContent from "@/components/CriteriaContent";
import BackToTop from "@/components/BackToTop";
import "./criteria.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("معايير منظمة IGCAT — المعايير الستة", "IGCAT Criteria — The Six Criteria") };
}

export default function CriteriaPage() {
  return <>
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
    <CriteriaContent /><BackToTop hideInFrame />
  </>;
}
