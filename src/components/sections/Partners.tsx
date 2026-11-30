import { getT } from "@/i18n/server";

export default async function Partners() {
  const t = await getT();
  return (
    <section
      className={"tx-network tx-network--partners"}
      id={"partners"}
      aria-labelledby={"tx-partners-title"}
    >
      {"\n "}
      <div className={"tx-network__wrap"}>
        <div className={"tx-network__head"}>
          <h2 id={"tx-partners-title"}>{t("الشركاء", "Partners")}</h2>
          <p>{t("جهات ومؤسسات تساهم في تطوير منظومة فنون الطهي في جدة والطائف", "Organisations and institutions contributing to the development of the gastronomy ecosystem in Jeddah and Taif")}</p>
        </div>
        {"\n "}
        <div className={"tx-logo-grid"}>
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-09b362b0efe2.webp"}
                alt={t("شعار وزارة البيئة والمياه والزراعة", "Ministry of Environment, Water and Agriculture logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("وزارة البيئة والمياه والزراعة", "Ministry of Environment, Water and Agriculture")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-037448487b2e.webp"}
                alt={t("شعار جامعة الملك عبدالعزيز", "King Abdulaziz University logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("جامعة الملك عبدالعزيز", "King Abdulaziz University")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-343337d3a5ac.webp"}
                alt={t("شعار جامعة الطائف", "Taif University logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("جامعة الطائف", "Taif University")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-8b329c91c130.webp"}
                alt={t("شعار مدارس دار الفكر", "Dar Al-Fikr Schools logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مدارس دار الفكر", "Dar Al-Fikr Schools")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-e05fa3aa1e52.webp"}
                alt={t("شعار مزرعة جنى", "Jana Farm logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مزرعة جنى", "Jana Farm")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <div className={"tx-logo-fallback"} aria-hidden={"true"}>
                {"✦"}
              </div>
            </div>
            <h3>{t("عسل الطائف", "Taif Honey")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-a50f7bda5ec3.webp"}
                alt={t("شعار المعهد الملكي للفنون التقليدية – ورث", "Royal Institute of Traditional Arts – Wrth logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("المعهد الملكي للفنون التقليدية – ورث", "Royal Institute of Traditional Arts – Wrth")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-7741353dcf3c.webp"}
                alt={t("شعار جمعية أدي الطائف", "Adi Taif Association logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("جمعية أدي الطائف", "Adi Taif Association")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-ffbaa9e208ad.webp"}
                alt={t("شعار حي جميل", "Hayy Jameel logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("حي جميل", "Hayy Jameel")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-90728627ff58.webp"}
                alt={t("شعار مطعم يازا", "Yaza Restaurant logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مطعم يازا", "Yaza Restaurant")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-850aceb3ffee.webp"}
                alt={t("شعار مزرعة راشد القرشي", "Rashid Al-Qurashi Farm logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مزرعة راشد القرشي", "Rashid Al-Qurashi Farm")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-9bf03943e68f.webp"}
                alt={t("شعار مزرعة مشعل السفياني", "Mishal Al-Sufyani Farm logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مزرعة مشعل السفياني", "Mishal Al-Sufyani Farm")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-7638a7245cdd.webp"}
                alt={t("شعار متحف البحر الأحمر", "Red Sea Museum logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("متحف البحر الأحمر", "Red Sea Museum")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card partner"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/partners-87f1e7f29eb6.webp"}
                alt={t("شعار مطعم البصلي", "Al-Basali Restaurant logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مطعم البصلي", "Al-Basali Restaurant")}</h3>
          </article>
        </div>
      </div>
      {"\n"}
    </section>
  );
}
