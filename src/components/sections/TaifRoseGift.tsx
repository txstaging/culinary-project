import { getT } from "@/i18n/server";

export default async function TaifRoseGift() {
  const t = await getT();
  return (
    <section
      aria-label={t("الورد الطائفي الفاخر — المشاركة في تحدي هدايا الطعام", "Luxury Taif Rose — Participation in the Food Gift Challenge")}
      className={"section rose-section"}
      id={"taif-rose-gift"}
    >
      {"\n"}
      <div className={"header"}>
        {"\n"}
        <div className="rose-institute">
          <img
            className="rose-institute__logo"
            src="/media/wrth-logo.jpeg"
            alt={t("شعار المعهد الملكي للفنون التقليدية – ورث", "Royal Institute of Traditional Arts – Wrth logo")}
            width={1600}
            height={723}
            loading="lazy"
          />
          <div className={"eyebrow"}>{t("المعهد الملكي للفنون التقليدية – ورث", "Royal Institute of Traditional Arts – Wrth")}</div>
        </div>
        {"\n"}
        <div className={"award"}>
          {"\n"}
          <strong>{"Best Luxury Item — 2026"}</strong>
          {"\n"}
          <span>{t("جائزة أفضل منتج فاخر ضمن تحدي هدايا الطعام العالمي", "Best Luxury Item award at the World Food Gift Challenge")}</span>
          {"\n"}
        </div>
        {"\n"}
      </div>
      {"\n"}
      <div className={"grid"}>
        {"\n"}
        <div className={"content-col"}>
          {"\n"}
          <h2>{t("المشاركة في تحدي هدايا الطعام", "Participation in the Food Gift Challenge")}</h2>
          {"\n"}
          <div className={"year"}>{"2026"}</div>
          {"\n"}
          <p className={"intro"}>
            {t("حصلت مجموعة ", "The ")}
            <strong>{t("الورد الطائفي الفاخرة", "Luxury Taif Rose collection")}</strong>
            {t(" على جائزة أفضل منتج فاخر ", " won the ")}
            <strong>{"(Best Luxury Item)"}</strong>
            {t(
              " ضمن تحدي هدايا الطعام الدولي لعام 2026، تقديرًا لتميزها في تقديم التراث الثقافي والطهوي الطائفي في قالب معاصر.",
              " award at the 2026 World Food Gift Challenge, in recognition of its excellence in presenting Taif's cultural and culinary heritage in a contemporary form.",
            )}
          </p>
          {"\n"}
          <div className={"story"}>
            {"\n"}
            <p>
              {t(
                "تجسد المجموعة الهوية الثقافية والاقتصادية لمدينة الطائف والمملكة العربية السعودية، من خلال مجموعة مختارة من المنتجات الصالحة للأكل، بما في ذلك شاي الورد، وسكر الورد، وبتلات الورد المجففة، وماء الورد، ومربى الورد، ليجمع المنتج بين الهوية الثقافية والتصميم المعاصر والتجربة التقليدية.",
                "The collection embodies the cultural and economic identity of Taif and the Kingdom of Saudi Arabia through a curated selection of edible products, including rose tea, rose sugar, dried rose petals, rose water and rose jam, bringing together cultural identity, contemporary design and a traditional experience.",
              )}
            </p>
            {"\n"}
            <p>
              {t(
                "استُلهم تصميم المنتج من الزخارف المعمارية والثقافية للطائف، ولا سيما الرواشين والزخارف المستوحاة من قصر الكعكي، مع توظيف عناصر تعكس تناقل قطفة الورد وتقطيره. كما يجمع التصميم بين الخشب المستوحى من الرواشين والتفاصيل النحاسية المحفورة، في ترجمة معاصرة للحرفية المحلية.",
                "The design draws on Taif's architectural and cultural motifs, particularly the rawashin (carved wooden lattice windows) and ornamentation inspired by Al-Kaki Palace, with elements that evoke the picking and distillation of the rose. It combines rawashin-inspired wood with engraved copper details in a contemporary interpretation of local craftsmanship.",
              )}
            </p>
            {"\n"}
            <p>
              {t("وقد تطور المنتج عبر عمل مشترك بين صانعات الورد في الطائف، فيما تولّت الحرفية ", "The product was developed through a collaboration among Taif's women rose producers, while artisan ")}
              <strong>{t("رغد الرغلاني", "Raghad Al-Raghlani")}</strong>
              {t(" تنفيذ العمل الحرفي للمنتج، بما يعكس التكامل بين الموروث الحرفي والتصميم المعاصر.", " carried out its handcrafting, reflecting the harmony between traditional craftsmanship and contemporary design.")}
            </p>
            <a className="btn btn-primary" href="https://rgdheritage.netlify.app/" target="_blank" rel="noopener noreferrer">
              {t("تعرف على مجموعة RGD Heritage", "Discover the RGD Heritage Collection")}
              <span aria-hidden="true">↗</span>
            </a>
            {"\n"}
          </div>
          {"\n"}
          <div className={"mini-points"}>
            {"\n"}
            <div className={"mini-card"}>
              <b>{t("هوية محلية", "Local Identity")}</b>
              <span>{t("منتج يعبر عن الطائف وثقافة الورد الطائفي بأسلوب معاصر.", "A product that expresses Taif and its rose culture in a contemporary style.")}</span>
            </div>
            {"\n"}
            <div className={"mini-card"}>
              <b>{t("حرفية يدوية", "Handcraftsmanship")}</b>
              <span>{t("تفاصيل خشبية ونحاسية مستلهمة من العمارة والزخارف التقليدية.", "Wood and copper details inspired by traditional architecture and ornamentation.")}</span>
            </div>
            {"\n"}
            <div className={"mini-card"}>
              <b>{t("قيمة دولية", "International Value")}</b>
              <span>{t("اعتراف عالمي يبرز جودة المنتج وقدرته على تمثيل المنطقة.", "Global recognition that highlights the product's quality and its ability to represent the region.")}</span>
            </div>
            {"\n"}
          </div>
          {"\n"}
        </div>
        {"\n"}
        <div className={"gallery-col"}>
          {"\n"}
          <div className={"card hero"}>
            {"\n"}
            <img alt={t("مجموعة الورد الطائفي", "The Taif rose collection")} src={"/media/taif-rose-gift-ce5f1b846e1f.png"} />
            {"\n"}
            <div className={"label"}>{"TAIF ROSE • Luxury Gift"}</div>
            {"\n"}
            <div className={"caption"}>
              {"\n"}
              <strong>{t("ورد الطائف الفاخر", "Luxury Taif Rose")}</strong>
              {"\n"}
              <span>
                {t(
                  "منتج يجمع بين الهدية الراقية، والمكوّنات المحلية، والهوية البصرية المستوحاة من تراث الطائف.",
                  "A product that combines an elegant gift, local ingredients and a visual identity inspired by Taif's heritage.",
                )}
              </span>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <div className={"card top-round"}>
            {"\n"}
            <img alt={t("تفاصيل الغطاء", "Lid details")} src={"/media/taif-rose-gift-1d614f2bc6f3.png"} />
            {"\n"}
            <div className={"stamp"}>{t("تفاصيل الحرفة", "Craft Details")}</div>
            {"\n"}
          </div>
          {"\n"}
          <div className={"card small-pack"}>
            {"\n"}
            <img alt={t("التغليف الخارجي", "Outer packaging")} src={"/media/taif-rose-gift-19455d9231b8.png"} />
            {"\n"}
            <div className={"product-chip"}>{t("التغليف الخارجي", "Outer Packaging")}</div>
            {"\n"}
          </div>
          {"\n"}
          <div className={"card wide-food"}>
            {"\n"}
            <img alt={t("تجربة التقديم", "Serving experience")} src={"/media/taif-rose-gift-62028ca656f9.png"} />
            {"\n"}
            <div className={"product-chip"}>{t("تجربة التقديم والضيافة", "Serving and Hospitality Experience")}</div>
            {"\n"}
          </div>
          {"\n"}
        </div>
        {"\n"}
      </div>
      {"\n"}
    </section>
  );
}
