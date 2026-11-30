import { getT } from "@/i18n/server";

export default async function WhyGastronomy() {
  const t = await getT();
  return (
    <section aria-labelledby={"taif-title"} className={"taif-why"} id={"why-gastronomy"}>
      <div className={"taif-why__inner"}>
        {"\n"}
        <div className={"taif-why__copy"}>
          <p className={"taif-why__eyebrow"}>{t("جدة والطائف • إرث ثقافي وتجارب ملهمة", "Jeddah & Taif • Cultural Heritage and Inspiring Experiences")}</p>
          <h2 id={"taif-title"}>{t("لماذا فنون الطهي؟", "Why Gastronomy?")}</h2>
          {"\n"}
          <p className={"taif-why__intro"}>
            {t(
              "لأنها رابط يجمع بين الثقافة والتاريخ والزراعة والهوية والإبداع والمكان. ومن خلالها يمكن:",
              "Because it is a thread that links culture, history, agriculture, identity, creativity and place. Through gastronomy, we can:",
            )}
          </p>
          {"\n"}
          <ul className={"taif-why__list"}>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("تعزيز الهوية الثقافية.", "Strengthen cultural identity.")}
            </li>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("دعم المنتجين المحليين.", "Support local producers.")}
            </li>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("تشجيع الابتكار.", "Encourage innovation.")}
            </li>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("خلق فرص العمل.", "Create jobs.")}
            </li>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("تنمية السياحة المستدامة.", "Develop sustainable tourism.")}
            </li>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("تحسين جودة الحياة.", "Improve quality of life.")}
            </li>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("الحفاظ على المعرفة التقليدية.", "Preserve traditional knowledge.")}
            </li>
            <li>
              <span className={"taif-why__check"}>{"✓"}</span>
              {t("دعم الاقتصاد المحلي.", "Support the local economy.")}
            </li>
          </ul>
        </div>
        {"\n"}
        <div className={"taif-why__gallery"}>
          <img
            alt={t("زيارة في منشأة مرتبطة بفنون الطهي", "A visit to a gastronomy-related facility")}
            loading={"lazy"}
            src={"/media/why-gastronomy-6cd5fa934528.jpg"}
          />
          <img
            alt={t("تجربة ثقافية وتراثية", "A cultural and heritage experience")}
            loading={"lazy"}
            src={"/media/why-gastronomy-8ae6e18b8fef.jpg"}
          />
          <img
            alt={t("فنون الأداء والاحتفالات التراثية", "Performing arts and heritage celebrations")}
            loading={"lazy"}
            src={"/media/why-gastronomy-b07a1a3cf52b.jpg"}
          />
          <img
            alt={t("لقاء ثقافي جماعي", "A community cultural gathering")}
            loading={"lazy"}
            src={"/media/why-gastronomy-5603dce119af.jpg"}
          />
        </div>
        {"\n"}
      </div>
    </section>
  );
}
