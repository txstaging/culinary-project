import { getT } from "@/i18n/server";

export default async function JourneyInvitation() {
  const t = await getT();
  return (
    <section
      className={"culinary-bridge-cta"}
      aria-labelledby={"culinary-bridge-title"}
      id={"journey-cta"}
    >
      {"\n "}
      <div className={"culinary-bridge-cta__inner"}>
        {"\n  "}
        <div className={"culinary-bridge-cta__eyebrow"}>{t("من الرؤية إلى الواقع", "From Vision to Reality")}</div>
        {"\n  "}
        <h2 id={"culinary-bridge-title"}>
          {t("رحلة ", "")}
          <span>{t("جدة والطائف", "Jeddah & Taif")}</span>
          {t(" نحو منطقة عالمية لفنون الطهي", "’s Journey to World Region of Gastronomy")}
        </h2>
        {"\n  "}
        <p>
          {t(
            "تعرّف على أبرز محطات زيارة لجنة التحكيم الدولية، واكتشف كيف يلتقي التراث الغذائي بالثقافة والابتكار في المدينتين.",
            "Explore the highlights of the international Jury Visit and discover how food heritage meets culture and innovation in the two cities.",
          )}
        </p>
        {"\n  "}
        <a className={"culinary-bridge-cta__btn"} href={"#jury-visit"}>
          {t("اكتشف تفاصيل الزيارة ", "Discover the Visit ")}
          <span aria-hidden={"true"}>{t("←", "→")}</span>
        </a>
        {"\n "}
      </div>
      {"\n"}
    </section>
  );
}
