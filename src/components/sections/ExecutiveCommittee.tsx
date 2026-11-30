import { getT } from "@/i18n/server";

export default async function ExecutiveCommittee() {
  const t = await getT();
  return (
    <section
      className={"tx-network"}
      id={"executive-committee"}
      aria-labelledby={"tx-committee-title"}
    >
      {"\n "}
      <div className={"tx-network__wrap"}>
        <div className={"tx-network__head"}>
          <h2 id={"tx-committee-title"}>{t("اللجنة التنفيذية", "Executive Committee")}</h2>
          <p>{t("الجهات المشاركة في دعم وتنفيذ مبادرات المشروع", "The organisations supporting and delivering the project's initiatives")}</p>
        </div>
        {"\n "}
        <div className={"tx-logo-grid"}>
          <article className={"tx-logo-card committee"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/executive-committee-e44f1e3bc420.webp"}
                alt={t("شعار هيئة فنون الطهي", "Culinary Arts Commission logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("هيئة فنون الطهي", "Culinary Arts Commission")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card committee"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/executive-committee-3c07cd1c7b6a.webp"}
                alt={t("شعار جامعة دار الحكمة", "Dar Al-Hekma University logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("جامعة دار الحكمة", "Dar Al-Hekma University")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card committee"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/executive-committee-8ad0ec582460.webp"}
                alt={t("شعار تعاونية المرشدين السياحيين", "Tour Guides Cooperative logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("تعاونية المرشدين السياحيين", "Tour Guides Cooperative")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card committee"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/executive-committee-e3b459a9753a.webp"}
                alt={t("شعار أكاديمية عيش", "Eish Academy logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("أكاديمية عيش", "Eish Academy")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card committee"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/executive-committee-69682098c3c6.webp"}
                alt={t("شعار مؤسسة عبدالله الثقفي العلمية للدراسات والبحوث", "Abdullah Al-Thaqafi Scientific Foundation for Studies and Research logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مؤسسة عبدالله الثقفي العلمية للدراسات والبحوث", "Abdullah Al-Thaqafi Scientific Foundation for Studies and Research")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card committee"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/executive-committee-a14e08922422.webp"}
                alt={t("شعار مذاق الملكة", "Mathaq Al-Malika logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("مذاق الملكة", "Mathaq Al-Malika")}</h3>
          </article>
          {"\n"}
          <article className={"tx-logo-card committee"}>
            <div className={"tx-logo-frame"}>
              <img
                src={"/media/executive-committee-02329f600add.webp"}
                alt={t("شعار أزكى للأطعمة", "Azka Foods logo")}
                loading={"lazy"}
              />
            </div>
            <h3>{t("أزكى للأطعمة", "Azka Foods")}</h3>
          </article>
        </div>
      </div>
      {"\n"}
    </section>
  );
}
