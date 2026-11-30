import { getT } from "@/i18n/server";

export default async function SiteFooter() {
  const t = await getT();
  return (
    <footer className={"tx-site-footer"} id={"site-footer"} dir={t("rtl", "ltr")} aria-label={t("تذييل الموقع", "Site footer")}>
      {"\n  "}
      <div className={"tx-footer-inner"}>
        {"\n    "}
        <div className={"tx-footer-top"}>
          {"\n      "}
          <div className={"tx-footer-about"}>
            {"\n        "}
            <span className={"tx-footer-eyebrow"}>{t("جدة والطائف", "Jeddah & Taif")}</span>
            {"\n        "}
            <h2>{t("منطقة طهي عالمية", "World Region of Gastronomy")}</h2>
            {"\n        "}
            <p>
              {
                t("رحلة تجمع التراث الغذائي والثقافة المحلية والسياحة المستدامة، وتُبرز هوية جدة والطائف ومبادراتهما على المستوى الدولي.", "A journey that brings together culinary heritage, local culture and sustainable tourism, showcasing the identity and initiatives of Jeddah and Taif on the international stage.")
              }
            </p>
            {"\n        "}
            <a
              className={"tx-footer-top-link"}
              href={"#home"}
              aria-label={t("العودة إلى أعلى الصفحة", "Back to top of page")}
            >
              {t("العودة للأعلى ", "Back to top ")}
              <span aria-hidden={"true"}>{"↑"}</span>
            </a>
            {"\n      "}
          </div>
          {"\n      "}
          <div className={"tx-footer-links"}>
            {"\n        "}
            <h3>{t("استكشف المشروع", "Explore the Project")}</h3>
            {"\n        "}
            <nav aria-label={t("روابط المشروع في الفوتر", "Project links in footer")}>
              {"\n          "}
              <a href={"#about-igcat"}>{t("عن المعهد", "About IGCAT")}</a>
              {"\n          "}
              <a href={"#why-gastronomy"}>{t("فنون الطهي", "Gastronomy")}</a>
              {"\n          "}
              <a href={"#standards"}>{t("المعايير", "Criteria")}</a>
              {"\n          "}
              <a href={"#stakeholders-workshop"}>{t("ورش العمل", "Workshops")}</a>
              {"\n        "}
            </nav>
            {"\n      "}
          </div>
          {"\n      "}
          <div className={"tx-footer-links"}>
            {"\n        "}
            <h3>{t("المبادرات والأنشطة", "Initiatives and Activities")}</h3>
            {"\n        "}
            <nav aria-label={t("روابط المبادرات في الفوتر", "Initiative links in footer")}>
              {"\n          "}
              <a href={"#nomination-file"}>{t("ملف الترشيح", "Bid Book")}</a>
              {"\n          "}
              <a href={"#jury-visit"}>{t("لجنة التحكيم", "The Jury")}</a>
              {"\n          "}
              <a href={"#world-food-gift"}>{t("هدايا الطعام", "Food Gifts")}</a>
              {"\n          "}
              <a href={"#feeding-planet-initiatives"}>{t("إطعام الكوكب", "Feeding the Planet")}</a>
              {"\n        "}
            </nav>
            {"\n      "}
          </div>
          {"\n    "}
        </div>
        {"\n    "}
        <div className={"tx-footer-bottom"}>
          {"\n      "}
          <span>{t("© 2026 مشروع جدة والطائف – منطقة طهي عالمية", "© 2026 Jeddah & Taif – World Region of Gastronomy")}</span>
          {"\n      "}
          <span>{t("تراث أصيل · مستقبل مستدام", "Authentic Heritage · Sustainable Future")}</span>
          {"\n    "}
        </div>
        {"\n  "}
      </div>
      {"\n"}
    </footer>
  );
}
