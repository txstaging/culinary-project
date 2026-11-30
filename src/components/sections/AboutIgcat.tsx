import { getT } from "@/i18n/server";

export default async function AboutIgcat() {
  const t = await getT();
  return (
    <section className={"info-section"} id={"about-igcat"}>
      {"\n  "}
      <div className={"info-wrap"}>
        {"\n    "}
        <div className={"info-top"}>
          {"\n      "}
          <div className={"info-image-card"}>
            {"\n        "}
            <img
              src={"/media/about-igcat-b6c54f3e563c.png"}
              alt={t("ترشيح جدة والطائف كمنطقة طهي عالمية", "Jeddah and Taif's bid to become a World Region of Gastronomy")}
            />
            <div className="igcat-card-label">
              <img
                src="/media/igcat-logo.jpeg"
                alt={t("شعار المعهد الدولي لفنون الطهي والثقافة والفنون والسياحة – IGCAT", "International Institute of Gastronomy, Culture, Arts and Tourism – IGCAT logo")}
                width={620}
                height={228}
                loading="lazy"
              />
            </div>
            {"\n      "}
          </div>
          {"\n      "}
          <div className={"info-text"}>
            {"\n        "}
            <span className={"section-kicker"}></span>
            {"\n        "}
            <h2 className={"info-title"}>{t("المعهد الدولي للطهي والثقافة والفنون والسياحة", "International Institute of Gastronomy, Culture, Arts and Tourism")}</h2>
            {"\n        "}
            <p>
              {t(
                "المعهد الدولي لفن الطهي والثقافة والفنون والسياحة IGCAT هو منظمة غير ربحية تأسست عام 2010، ويعمل على تعزيز التنمية المستدامة في المناطق من خلال دمج فن الطهي مع الثقافة والفنون والسياحة. يهدف المعهد إلى دعم المناطق في إبراز هويتها الغذائية والثقافية عالميًا، وتشجيع الابتكار في قطاعي الطهي والسياحة، وتمكين المجتمعات المحلية عبر مشاريع ومبادرات مبتكرة.",
                "The International Institute of Gastronomy, Culture, Arts and Tourism (IGCAT) is a non-profit organisation founded in 2010 that promotes sustainable regional development by bringing gastronomy together with culture, the arts and tourism. The Institute helps regions showcase their food and cultural identity on the world stage, encourages innovation in the gastronomy and tourism sectors, and empowers local communities through innovative projects and initiatives.",
              )}
            </p>
            {"\n        "}
            <p>
              {t(
                "يضم المعهد خبراء دوليين في مجالات الطهي، السياحة، الثقافة، والاقتصاد، ويعمل بالتعاون مع الحكومات المحلية، الجامعات، المنظمات غير الربحية، والقطاع الخاص لضمان استدامة أنظمته ومشاريعه.",
                "The Institute brings together international experts in gastronomy, tourism, culture and economics, and works with local governments, universities, non-profit organisations and the private sector to ensure the sustainability of its programmes and projects.",
              )}
            </p>
            {"\n      "}
          </div>
          {"\n    "}
        </div>
        {"\n    "}
        <div className={"objectives-head"}>
          {"\n      "}
          <div className={"objectives-title-wrap"}>
            {"\n        "}
            <span className={"section-kicker"}></span>
            {"\n        "}
            <h3 className={"objectives-title"}>{t("الأهداف", "Objectives")}</h3>
            {"\n      "}
          </div>
          {"\n    "}
        </div>
        {"\n    "}
        <div className={"objectives-grid"}>
          {"\n      "}
          <article className={"objective-card"}>
            {"\n        "}
            <span className={"objective-number"}>{"01"}</span>
            {"\n        "}
            <h3>{t("تعزيز", "Promote")}</h3>
            {"\n        "}
            <p>{t("الأمن الغذائي ودعم التنوع البيئي", "food security and support environmental diversity")}</p>
            {"\n      "}
          </article>
          {"\n      "}
          <article className={"objective-card"}>
            {"\n        "}
            <span className={"objective-number"}>{"02"}</span>
            {"\n        "}
            <h3>{t("حماية", "Protect")}</h3>
            {"\n        "}
            <p>{t("التراث غير المادي وضمان استمرارية التقاليد الغذائية والثقافية", "intangible heritage and ensure the continuity of food and cultural traditions")}</p>
            {"\n      "}
          </article>
          {"\n      "}
          <article className={"objective-card"}>
            {"\n        "}
            <span className={"objective-number"}>{"03"}</span>
            {"\n        "}
            <h3>{t("تحفيز", "Stimulate")}</h3>
            {"\n        "}
            <p>{t("الابتكار والإبداع في الطهي والسياحة", "innovation and creativity in gastronomy and tourism")}</p>
            {"\n      "}
          </article>
          {"\n      "}
          <article className={"objective-card"}>
            {"\n        "}
            <span className={"objective-number"}>{"04"}</span>
            {"\n        "}
            <h3>{t("دعم", "Support")}</h3>
            {"\n        "}
            <p>{t("التنمية الاقتصادية والاجتماعية من خلال تعزيز الثقافة الغذائية", "economic and social development by strengthening food culture")}</p>
            {"\n      "}
          </article>
          {"\n    "}
        </div>
        {"\n  "}
      </div>
      {"\n"}
    </section>
  );
}
