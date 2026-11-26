const jeddahOrganizations = [
  { name: "تعاونية المرشدين السياحيين", logo: "/media/executive-committee-8ad0ec582460.webp" },
  { name: "جامعة دار الحكمة", logo: "/media/executive-committee-3c07cd1c7b6a.webp" },
  { name: "أكاديمية عيش", logo: "/media/executive-committee-e3b459a9753a.webp" },
  { name: "أزكى للأطعمة", logo: "/media/executive-committee-02329f600add.webp" },
];

const taifOrganizations = [
  { name: "مؤسسة عبدالله الثقفي العلمية للدراسات والبحوث", logo: "/media/executive-committee-69682098c3c6.webp" },
  { name: "مذاق الملكة", logo: "/media/executive-committee-a14e08922422.webp" },
];

const axes = [
  "إطعام الكوكب",
  "الابتكار والإبداع وفرص العمل",
  "التعليم للمستقبل",
  "السياحة المتوازنة والمستدامة",
  "الربط بين المدن والريف",
  "الرفاهية والحياة الصحية",
];

export default function ProjectGovernance() {
  return (
    <section id="project-governance" className="gov-section" aria-labelledby="gov-title">
      <div className="gov-wrap">
        <div className="gov-head">
          <div className="gov-kicker">حوكمة المشروع</div>
          <h2 id="gov-title">إطار حوكمة مشروع جدة والطائف</h2>
          <p>هيكل متكامل يضمن القيادة الاستراتيجية، والإدارة التشغيلية، والمشاركة المجتمعية، والتنفيذ المتخصص.</p>
        </div>
        <div className="gov-top">
          <img src="/media/executive-committee-e44f1e3bc420.webp" alt="شعار هيئة فنون الطهي" loading="lazy" />
          <h3>هيئة فنون الطهي</h3>
          <span>صاحب السلطة العليا للمشروع</span>
        </div>
        <div className="gov-line" aria-hidden="true" />
        <div className="gov-committee">
          <h3>اللجنة التنفيذية</h3>
          <div className="gov-cities">
            {[
              { name: "لجنة جدة", organizations: jeddahOrganizations },
              { name: "لجنة الطائف", organizations: taifOrganizations },
            ].map((city) => (
              <div className="gov-city" key={city.name}>
                <h4>{city.name}</h4>
                <div className="gov-orgs">
                  {city.organizations.map((organization) => (
                    <div className="gov-org" key={organization.name}>
                      <img src={organization.logo} alt={organization.name} loading="lazy" />
                      <span>{organization.name}</span>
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
            <h3>المكتب التنفيذي — PMO</h3>
            <div className="gov-axes">
              {axes.map((axis, index) => (
                <div key={axis}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {axis}
                </div>
              ))}
            </div>
          </div>
          <div className="gov-exchange" aria-label="تنسيق متبادل">↔</div>
          <div className="gov-stake">
            <h3>لجنة أصحاب المصلحة</h3>
            <div className="gov-sectors">
              <span>القطاع العام</span>
              <span>القطاع الخاص</span>
              <span>القطاع الأكاديمي</span>
              <span>القطاع غير الربحي</span>
            </div>
          </div>
        </div>
        <a
          className="gov-jump"
          href="/downloads/Jeddah-Taif-Governance.pdf"
          download="Jeddah-Taif-Governance.pdf"
          aria-label="تحميل تقرير حوكمة المشروع PDF"
        >
          عرض المزيد <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
