import { getT } from "@/i18n/server";

export default async function Standards() {
  const t = await getT();
  return (
    <section
      className={"igcat-standards"}
      aria-labelledby={"igcat-standards-heading"}
      id={"standards"}
    >
      {"\n "}
      <div className={"igcat-standards__inner"}>
        {"\n  "}
        <header className={"igcat-standards__intro"}>
          {"\n   "}
          <p className={"igcat-standards__eyebrow"}>{t("ركائز العهد", "Our Pillars")}</p>
          {"\n   "}
          <h2 className={"igcat-standards__heading"} id={"igcat-standards-heading"}>
            {t("معــــايير منظــــــــمة ", "The Criteria of ")}
            <bdi>{"IGCAT"}</bdi>
          </h2>
          {"\n   "}
          <p className={"igcat-standards__description"}>
            {t(
              "ست ركائز متكاملة تشكّل إطار العمل نحو تنمية إقليمية مستدامة تجعل من فنون الطهي محركًا للثقافة والاقتصاد والمجتمع.",
              "Six interconnected pillars form the framework for sustainable regional development, making gastronomy a driving force for culture, the economy and society.",
            )}
          </p>
          {"\n  "}
        </header>
        {"\n  "}
        <div className={"igcat-standards__grid"}>
          {"\n   "}
          <article className={"igcat-standards__card"}>
            <span className={"igcat-standards__number"}>{"01"}</span>
            <h3>{t("إطعام الكوكب", "Feeding the Planet")}</h3>
            <p>
              {t(
                "دعم الأمن الغذائي والزراعة المستدامة وحماية التنوع الحيوي وتقليل الهدر الغذائي وبناء أنظمة غذائية مسؤولة للأجيال القادمة.",
                "Supporting food security and sustainable agriculture, protecting biodiversity, reducing food waste and building responsible food systems for generations to come.",
              )}
            </p>
            <a
              className={"igcat-card-link"}
              href={"#criterion-01"}
              aria-label={t("اقرأ المزيد عن المعيار 01", "Read more about criterion 01")}
            >
              <span>{t("عرض تفاصيل المعيار", "View Criterion Details")}</span>
              <span aria-hidden={"true"}>{t("←", "→")}</span>
            </a>
          </article>
          {"\n   "}
          <article className={"igcat-standards__card"}>
            <span className={"igcat-standards__number"}>{"02"}</span>
            <h3>{t("الابتكار والإبداع وفرص العمل", "Innovation, Creativity and Jobs")}</h3>
            <p>
              {t(
                "تمكين رواد الأعمال ودعم المشاريع المحلية وتشجيع الابتكار الغذائي وخلق فرص عمل مستدامة.",
                "Empowering entrepreneurs, supporting local businesses, encouraging food innovation and creating sustainable jobs.",
              )}
            </p>
            <a
              className={"igcat-card-link"}
              href={"#criterion-02"}
              aria-label={t("اقرأ المزيد عن المعيار 02", "Read more about criterion 02")}
            >
              <span>{t("عرض تفاصيل المعيار", "View Criterion Details")}</span>
              <span aria-hidden={"true"}>{t("←", "→")}</span>
            </a>
          </article>
          {"\n   "}
          <article className={"igcat-standards__card"}>
            <span className={"igcat-standards__number"}>{"03"}</span>
            <h3>{t("التعليم للمستقبل", "Education for the Future")}</h3>
            <p>
              {t(
                "تعزيز المعرفة الغذائية والثقافية من خلال التعليم والتدريب والبحث العلمي والشراكات الأكاديمية.",
                "Strengthening food and cultural knowledge through education, training, scientific research and academic partnerships.",
              )}
            </p>
            <a
              className={"igcat-card-link"}
              href={"#criterion-03"}
              aria-label={t("اقرأ المزيد عن المعيار 03", "Read more about criterion 03")}
            >
              <span>{t("عرض تفاصيل المعيار", "View Criterion Details")}</span>
              <span aria-hidden={"true"}>{t("←", "→")}</span>
            </a>
          </article>
          {"\n   "}
          <article className={"igcat-standards__card"}>
            <span className={"igcat-standards__number"}>{"04"}</span>
            <h3>{t("السياحة المتوازنة والمستدامة", "Balanced and Sustainable Tourism")}</h3>
            <p>
              {t(
                "بناء تجارب سياحية أصيلة تحافظ على الموارد وتدعم المجتمعات المحلية وتعزز الهوية الثقافية.",
                "Creating authentic tourism experiences that conserve resources, support local communities and strengthen cultural identity.",
              )}
            </p>
            <a
              className={"igcat-card-link"}
              href={"#criterion-04"}
              aria-label={t("اقرأ المزيد عن المعيار 04", "Read more about criterion 04")}
            >
              <span>{t("عرض تفاصيل المعيار", "View Criterion Details")}</span>
              <span aria-hidden={"true"}>{t("←", "→")}</span>
            </a>
          </article>
          {"\n   "}
          <article className={"igcat-standards__card"}>
            <span className={"igcat-standards__number"}>{"05"}</span>
            <h3>{t("ربط الحضر بالريف", "Urban–Rural Linkages")}</h3>
            <p>
              {t(
                "تعزيز التكامل بين المدن والمناطق الريفية من خلال الزراعة والأسواق المحلية وسلاسل الإمداد المستدامة.",
                "Strengthening the connection between cities and rural areas through agriculture, local markets and sustainable supply chains.",
              )}
            </p>
            <a
              className={"igcat-card-link"}
              href={"#criterion-05"}
              aria-label={t("اقرأ المزيد عن المعيار 05", "Read more about criterion 05")}
            >
              <span>{t("عرض تفاصيل المعيار", "View Criterion Details")}</span>
              <span aria-hidden={"true"}>{t("←", "→")}</span>
            </a>
          </article>
          {"\n   "}
          <article className={"igcat-standards__card"}>
            <span className={"igcat-standards__number"}>{"06"}</span>
            <h3>{t("الرفاهية ونمط الحياة الصحي", "Well-being and Healthy Lifestyles")}</h3>
            <p>
              {t(
                "تشجيع أنماط الحياة الصحية والاستهلاك المسؤول والوعي البيئي وتحسين جودة الحياة.",
                "Encouraging healthy lifestyles, responsible consumption and environmental awareness, and improving quality of life.",
              )}
            </p>
            <a
              className={"igcat-card-link"}
              href={"#criterion-06"}
              aria-label={t("اقرأ المزيد عن المعيار 06", "Read more about criterion 06")}
            >
              <span>{t("عرض تفاصيل المعيار", "View Criterion Details")}</span>
              <span aria-hidden={"true"}>{t("←", "→")}</span>
            </a>
          </article>
          {"\n  "}
        </div>
        {"\n "}
      </div>
      {"\n"}
    </section>
  );
}
