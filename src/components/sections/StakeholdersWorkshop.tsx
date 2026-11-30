import { getT } from "@/i18n/server";

export default async function StakeholdersWorkshop() {
  const t = await getT();
  return (
    <section
      className={"tx-stakeholders"}
      id={"stakeholders-workshop"}
      aria-labelledby={"tx-workshop-title"}
    >
      {"\n  "}
      <div className={"tx-stakeholders__wrap"}>
        <div className={"tx-stakeholders__grid"}>
          {"\n    "}
          <div className={"tx-stakeholders__copy"}>
            {"\n      "}
            <span className={"tx-eyeline"}>{t("تحضير لملف الترشيح مع أصحاب المصلحة", "Preparing the Bid Book with Stakeholders")}</span>
            {"\n      "}
            <h2 id={"tx-workshop-title"}>{t("ورشة عمل مع أصحاب المصلحة", "Stakeholders' Workshop")}</h2>
            {"\n      "}
            <p>
              {t(
                "أُقيمت ورشة العمل الأولى لترشيح جدة والطائف كمنطقة طهي عالمية، بهدف حصر المبادرات والمشاريع القائمة والمستقبلية لدى الجهات المشاركة، ودراسة مدى مواءمتها مع متطلبات ومعايير المعهد الدولي للثقافة وفنون الطهي والسياحة (IGCAT)، تمهيدًا لتضمين المبادرات المناسبة ضمن ملف الترشيح.",
                "The first workshop on the bid of Jeddah and Taif as a World Region of Gastronomy was held to map the current and planned initiatives and projects of the participating organisations and to assess how well they align with the requirements and criteria of the International Institute of Gastronomy, Culture, Arts and Tourism (IGCAT), in preparation for including suitable initiatives in the Bid Book.",
              )}
            </p>
            {"\n      "}
            <p>
              {t(
                "وشهدت الورشة استعراض متطلبات الترشيح والتعريف بدور IGCAT وبرامجه، إلى جانب مناقشة الفرص والمبادرات ذات الصلة، بمشاركة ممثلين من القطاعات الحكومية والخاصة وغير الربحية والتعليمية.",
                "The workshop reviewed the bid requirements and introduced the role and programmes of IGCAT, alongside discussions of relevant opportunities and initiatives, with representatives of the government, private, non-profit and education sectors taking part.",
              )}
            </p>
            {"\n    "}
          </div>
          {"\n    "}
          <figure className={"tx-stakeholders__figure"}>
            <div className="tx-workshop-gallery" role="group" aria-label={t("صور ورشة العمل", "Workshop photos")}>
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-f67ac955be50.webp"
                alt={t("صورة جماعية لأصحاب المصلحة", "Group photo of the stakeholders")}
                loading="lazy"
              />
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-e2409517f42b.webp"
                alt={t("عرض تقديمي خلال الورشة", "A presentation during the workshop")}
                loading="lazy"
              />
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-a8851c4c7da3.webp"
                alt={t("كلمة خلال ورشة العمل", "A speech during the workshop")}
                loading="lazy"
              />
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-b6ba11c037e1.webp"
                alt={t("مناقشات أصحاب المصلحة", "Stakeholder discussions")}
                loading="lazy"
              />
            </div>
            <figcaption className={"tx-stakeholders__date"}>{t("02 نوفمبر 2025", "2 November 2025")}</figcaption>
          </figure>
          {"\n  "}
        </div>
      </div>
      {"\n"}
    </section>
  );
}
