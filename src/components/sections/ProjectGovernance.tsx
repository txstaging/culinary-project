import { getT } from "@/i18n/server";

const jeddahOrganizations = [
  { name: { ar: "تعاونية المرشدين السياحيين", en: "Tour Guides Cooperative" }, logo: "/media/executive-committee-8ad0ec582460.webp" },
  { name: { ar: "جامعة دار الحكمة", en: "Dar Al-Hekma University" }, logo: "/media/executive-committee-3c07cd1c7b6a.webp" },
  { name: { ar: "أكاديمية عيش", en: "Eish Academy" }, logo: "/media/executive-committee-e3b459a9753a.webp" },
  { name: { ar: "أزكى للأطعمة", en: "Azka Foods" }, logo: "/media/executive-committee-02329f600add.webp" },
];

const taifOrganizations = [
  { name: { ar: "مؤسسة عبدالله الثقفي العلمية للدراسات والبحوث", en: "Abdullah Al-Thaqafi Scientific Foundation for Studies and Research" }, logo: "/media/executive-committee-69682098c3c6.webp" },
  { name: { ar: "مذاق الملكة", en: "Mathaq Al-Malika" }, logo: "/media/executive-committee-a14e08922422.webp" },
];

const axes = [
  { ar: "إطعام الكوكب", en: "Feeding the Planet" },
  { ar: "الابتكار والإبداع وفرص العمل", en: "Innovation, Creativity and Jobs" },
  { ar: "التعليم للمستقبل", en: "Education for the Future" },
  { ar: "السياحة المتوازنة والمستدامة", en: "Balanced and Sustainable Tourism" },
  { ar: "الربط بين المدن والريف", en: "Urban–Rural Linkages" },
  { ar: "الرفاهية والحياة الصحية", en: "Well-being and Healthy Lifestyles" },
];

export default async function ProjectGovernance() {
  const t = await getT();
  return (
    <section id="project-governance" className="gov-section" aria-labelledby="gov-title">
      <div className="gov-wrap">
        <div className="gov-head">
          <div className="gov-kicker">{t("حوكمة المشروع", "Project Governance")}</div>
          <h2 id="gov-title">{t("إطار حوكمة مشروع جدة والطائف", "Jeddah & Taif Project Governance Framework")}</h2>
          <p>{t("هيكل متكامل يضمن القيادة الاستراتيجية، والإدارة التشغيلية، والمشاركة المجتمعية، والتنفيذ المتخصص.", "An integrated structure that ensures strategic leadership, operational management, community engagement and specialised delivery.")}</p>
        </div>
        <div className="gov-top">
          <img src="/media/executive-committee-e44f1e3bc420.webp" alt={t("شعار هيئة فنون الطهي", "Culinary Arts Commission logo")} loading="lazy" />
          <h3>{t("هيئة فنون الطهي", "Culinary Arts Commission")}</h3>
          <span>{t("صاحب السلطة العليا للمشروع", "Highest authority over the project")}</span>
        </div>
        <div className="gov-line" aria-hidden="true" />
        <div className="gov-committee">
          <h3>{t("اللجنة التنفيذية", "Executive Committee")}</h3>
          <div className="gov-cities">
            {[
              { name: { ar: "لجنة جدة", en: "Jeddah Committee" }, organizations: jeddahOrganizations },
              { name: { ar: "لجنة الطائف", en: "Taif Committee" }, organizations: taifOrganizations },
            ].map((city) => (
              <div className="gov-city" key={city.name.ar}>
                <h4>{t(city.name.ar, city.name.en)}</h4>
                <div className="gov-orgs">
                  {city.organizations.map((organization) => (
                    <div className="gov-org" key={organization.name.ar}>
                      <img src={organization.logo} alt={t(organization.name.ar, organization.name.en)} loading="lazy" />
                      <span>{t(organization.name.ar, organization.name.en)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="gov-line" aria-hidden="true" />
        <div className="gov-bottom">
          <div className="gov-office">
            <h3>{t("المكتب التنفيذي — PMO", "Executive Office — PMO")}</h3>
            <div className="gov-axes">
              {axes.map((axis, index) => (
                <div key={axis.ar}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {t(axis.ar, axis.en)}
                </div>
              ))}
            </div>
          </div>
          <div className="gov-exchange" aria-label={t("تنسيق متبادل", "Mutual coordination")}>↔</div>
          <div className="gov-stake">
            <h3>{t("لجنة أصحاب المصلحة", "Stakeholders Committee")}</h3>
            <div className="gov-sectors">
              <span>{t("القطاع العام", "Public Sector")}</span>
              <span>{t("القطاع الخاص", "Private Sector")}</span>
              <span>{t("القطاع الأكاديمي", "Academic Sector")}</span>
              <span>{t("القطاع غير الربحي", "Non-profit Sector")}</span>
            </div>
          </div>
        </div>
        <a
          className="gov-jump"
          href="/downloads/Jeddah-Taif-Governance.pdf"
          download="Jeddah-Taif-Governance.pdf"
          aria-label={t("تحميل تقرير حوكمة المشروع PDF", "Download the Project Governance report (PDF)")}
        >
          {t("عرض المزيد ", "View More ")}<span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
