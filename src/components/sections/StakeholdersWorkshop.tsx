export default function StakeholdersWorkshop() {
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
            <span className={"tx-eyeline"}>{"تحضير لملف الترشيح مع أصحاب المصلحة"}</span>
            {"\n      "}
            <h2 id={"tx-workshop-title"}>{"ورشة عمل مع أصحاب المصلحة"}</h2>
            {"\n      "}
            <p>
              {
                "أُقيمت ورشة العمل الأولى لترشيح جدة والطائف كمنطقة طهي عالمية، بهدف حصر المبادرات والمشاريع القائمة والمستقبلية لدى الجهات المشاركة، ودراسة مدى مواءمتها مع متطلبات ومعايير المعهد الدولي للثقافة وفنون الطهي والسياحة (IGCAT)، تمهيدًا لتضمين المبادرات المناسبة ضمن ملف الترشيح."
              }
            </p>
            {"\n      "}
            <p>
              {
                "وشهدت الورشة استعراض متطلبات الترشيح والتعريف بدور IGCAT وبرامجه، إلى جانب مناقشة الفرص والمبادرات ذات الصلة، بمشاركة ممثلين من القطاعات الحكومية والخاصة وغير الربحية والتعليمية."
              }
            </p>
            {"\n    "}
          </div>
          {"\n    "}
          <figure className={"tx-stakeholders__figure"}>
            <div className="tx-workshop-gallery" role="group" aria-label="صور ورشة العمل">
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-f67ac955be50.webp"
                alt="صورة جماعية لأصحاب المصلحة"
                loading="lazy"
              />
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-e2409517f42b.webp"
                alt="عرض تقديمي خلال الورشة"
                loading="lazy"
              />
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-a8851c4c7da3.webp"
                alt="كلمة خلال ورشة العمل"
                loading="lazy"
              />
              <img
                className="tx-stakeholders__photo"
                src="/media/stakeholders-workshop-b6ba11c037e1.webp"
                alt="مناقشات أصحاب المصلحة"
                loading="lazy"
              />
            </div>
            <figcaption className={"tx-stakeholders__date"}>{"02 نوفمبر 2025"}</figcaption>
          </figure>
          {"\n  "}
        </div>
      </div>
      {"\n"}
    </section>
  );
}
