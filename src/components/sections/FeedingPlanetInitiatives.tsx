import { getT } from "@/i18n/server";

export default async function FeedingPlanetInitiatives() {
  const t = await getT();
  return (
    <section
      aria-labelledby={"igcat-initiatives-title"}
      className={"igcat-initiatives"}
      id={"feeding-planet-initiatives"}
    >
      {"\n"}
      <div className={"ig-container"}>
        {"\n"}
        <header className={"ig-heading"}>
          {"\n"}
          <p className={"ig-kicker"}>{t("المبادرات الرئيسية", "Key Initiatives")}</p>
          {"\n"}
          <h2 id={"igcat-initiatives-title"}>
            {t("أمثلة من المبادرات الخاصة بمعيار", "Example Initiatives for the")}
            <br />
            {t("إطعام الكوكب", "Feeding the Planet Criterion")}
          </h2>
          {"\n"}
          <p className={"ig-lead"}>
            {
              t("نعمل على تحويل الرؤية إلى واقع ملموس من خلال مبادرات نوعية تحوّل الطموح إلى أثر قابل للقياس.", "We are turning vision into tangible reality through distinctive initiatives that transform ambition into measurable impact.")
            }
          </p>
          {"\n"}
        </header>
        {"\n"}
        <div className={"ig-grid"}>
          {"\n"}
          <article className={"ig-card"}>
            {"\n"}
            <div className={"ig-card-head"}>
              <span aria-label={t("علم السعودية", "Flag of Saudi Arabia")} className={"ig-flag"} role={"img"}>
                <svg
                  aria-hidden={"true"}
                  viewBox={"0 0 36 24"}
                  xmlns={"http://www.w3.org/2000/svg"}
                >
                  <rect fill={"#006C35"} height={"24"} width={"36"}></rect>
                  <text
                    fill={"white"}
                    fontFamily={"serif"}
                    fontSize={"4.35"}
                    fontWeight={"bold"}
                    textAnchor={"middle"}
                    x={"18"}
                    y={"11"}
                  >
                    {"لا إله إلا الله"}
                  </text>
                  <text
                    fill={"white"}
                    fontFamily={"serif"}
                    fontSize={"3.5"}
                    fontWeight={"bold"}
                    textAnchor={"middle"}
                    x={"18"}
                    y={"15.7"}
                  >
                    {"محمد رسول الله"}
                  </text>
                  <path
                    d={"M8 19.2 H27 L29 18.3 M8 19.2 L10 18.4"}
                    fill={"none"}
                    stroke={"white"}
                    strokeLinecap={"round"}
                    strokeWidth={"1.35"}
                  ></path>
                </svg>
              </span>
              <h3>{t("مشروع الزراعة العضوية", "Organic Farming Project")}</h3>
            </div>
            {"\n"}
            <p>
              {
                t("أطلقت منطقة عسير مشروعًا للزراعة العضوية يشمل 21 مزرعة تجريبية تتلقى تدريبًا مكثفًا لتصبح نموذجًا إقليميًا للممارسات الزراعية العضوية المستدامة. يهدف المشروع إلى توسيع قطاع الزراعة العضوية وتشجيع المزارعين التقليديين على التحول إلى الأساليب العضوية عبر دعم حكومي وتدريب فني.", "Asir Region has launched an organic farming project covering 21 pilot farms that receive intensive training to become a regional model for sustainable organic agricultural practices. The project aims to expand the organic farming sector and encourage conventional farmers to switch to organic methods through government support and technical training.")
              }
            </p>
            {"\n"}
            <footer className={"ig-card-footer"}>
              <span className={"ig-year"}>
                {t("سنة الترشيح ", "Bid year ")}
                <b>{"2024"}</b>
              </span>
            </footer>
            {"\n"}
          </article>
          {"\n"}
          <article className={"ig-card"}>
            {"\n"}
            <div className={"ig-card-head"}>
              <span aria-label={t("علم إسبانيا", "Flag of Spain")} className={"ig-flag"} role={"img"}>
                <svg
                  aria-hidden={"true"}
                  viewBox={"0 0 36 24"}
                  xmlns={"http://www.w3.org/2000/svg"}
                >
                  <rect fill={"#AA151B"} height={"24"} width={"36"}></rect>
                  <rect fill={"#F1BF00"} height={"12"} width={"36"} y={"6"}></rect>
                  <g fill={"#AA151B"} transform={"translate(9 9)"}>
                    <rect height={"7"} rx={".5"} width={"5"}></rect>
                    <rect fill={"#F1BF00"} height={"3.2"} width={"2.6"} x={"1.2"} y={"1.2"}></rect>
                    <path d={"M-.8 0h6.6v1H-.8z"}></path>
                  </g>
                </svg>
              </span>
              <h3>{t("مصنع الوجبات الجاهزة من المحاصيل الفائضة", "Ready-Meal Factory Using Surplus Crops")}</h3>
            </div>
            {"\n"}
            <p>
              {
                t("مبادرة في مينوركا لإنشاء مصنع يقوم بتحويل فائض المحاصيل الزراعية الموسمية إلى وجبات جاهزة وطازجة، يتم تنظيف وتقطيع وتعبئة الخضروات والفواكه الفائضة داخل منشأة إنتاجية متخصصة، مع توفير فرص عمل ودخل ثابت، خاصة لدعم ذوي الاحتياجات الخاصة. يسهم المشروع في تقليل الهدر الغذائي وتوفير منتجات محلية صحية للسكان.", "An initiative in Menorca to set up a factory that turns surplus seasonal crops into fresh ready meals. Surplus vegetables and fruit are cleaned, cut and packed in a dedicated production facility, creating jobs and a steady income, particularly for people with disabilities. The project helps reduce food waste and provides healthy local produce for residents.")
              }
            </p>
            {"\n"}
            <footer className={"ig-card-footer"}>
              <span className={"ig-year"}>
                {t("سنة الترشيح ", "Bid year ")}
                <b>{"2022"}</b>
              </span>
            </footer>
            {"\n"}
          </article>
          {"\n"}
          <article className={"ig-card"}>
            {"\n"}
            <div className={"ig-card-head"}>
              <span aria-label={t("علم السعودية", "Flag of Saudi Arabia")} className={"ig-flag"} role={"img"}>
                <svg
                  aria-hidden={"true"}
                  viewBox={"0 0 36 24"}
                  xmlns={"http://www.w3.org/2000/svg"}
                >
                  <rect fill={"#006C35"} height={"24"} width={"36"}></rect>
                  <text
                    fill={"white"}
                    fontFamily={"serif"}
                    fontSize={"4.35"}
                    fontWeight={"bold"}
                    textAnchor={"middle"}
                    x={"18"}
                    y={"11"}
                  >
                    {"لا إله إلا الله"}
                  </text>
                  <text
                    fill={"white"}
                    fontFamily={"serif"}
                    fontSize={"3.5"}
                    fontWeight={"bold"}
                    textAnchor={"middle"}
                    x={"18"}
                    y={"15.7"}
                  >
                    {"محمد رسول الله"}
                  </text>
                  <path
                    d={"M8 19.2 H27 L29 18.3 M8 19.2 L10 18.4"}
                    fill={"none"}
                    stroke={"white"}
                    strokeLinecap={"round"}
                    strokeWidth={"1.35"}
                  ></path>
                </svg>
              </span>
              <h3>{t("جمعية حفظ النعمة لتقليل هدر الطعام", "Hifz Al-Nemah Association for Reducing Food Waste")}</h3>
            </div>
            {"\n"}
            <p>
              {
                t("مبادرة تهدف إلى الحد من هدر الطعام من خلال جمع الفائض من الأغذية وإعادة توزيعه على المحتاجين بطريقة منظمة وآمنة. كما تشمل المبادرة حملات توعوية لرفع الوعي المجتمعي بأهمية حفظ النعمة وترشيد الاستهلاك، وتعزيز ثقافة الاستدامة والمسؤولية تجاه الموارد الغذائية.", "An initiative that aims to curb food waste by collecting surplus food and redistributing it to people in need in an organised and safe way. It also runs awareness campaigns that highlight the importance of not wasting food and of consuming responsibly, fostering a culture of sustainability and responsibility towards food resources.")
              }
            </p>
            {"\n"}
            <footer className={"ig-card-footer"}>
              <span className={"ig-year"}>
                {t("سنة الترشيح ", "Bid year ")}
                <b>{"2024"}</b>
              </span>
            </footer>
            {"\n"}
          </article>
          {"\n"}
          <article className={"ig-card"}>
            {"\n"}
            <div className={"ig-card-head"}>
              <span aria-label={t("علم أيرلندا", "Flag of Ireland")} className={"ig-flag"} role={"img"}>
                <svg
                  aria-hidden={"true"}
                  viewBox={"0 0 36 24"}
                  xmlns={"http://www.w3.org/2000/svg"}
                >
                  <rect fill={"#169B62"} height={"24"} width={"12"}></rect>
                  <rect fill={"#FFFFFF"} height={"24"} width={"12"} x={"12"}></rect>
                  <rect fill={"#FF883E"} height={"24"} width={"12"} x={"24"}></rect>
                </svg>
              </span>
              <h3>{t("مبادرة Bia لتوزيع الغذاء الفائض", "Bia Surplus Food Redistribution Initiative")}</h3>
            </div>
            {"\n"}
            <p>
              {
                t("ضمن برنامج «كن أكثر اخضرارًا» في غالواي بأيرلندا، أُطلقت مبادرة لإنشاء مستودع غذائي تتبعه منظمة Bia بهدف إعادة توزيع فائض الطعام من الشركات والمحلات إلى الجمعيات الخيرية المحلية. استفادت المبادرة من الأغذية الصالحة التي كانت ستهدر لإطعام الفئات المحتاجة، مما دعم الأمن الغذائي المحلي وساهم في تقليل النفايات الغذائية في الوقت نفسه.", "As part of the “Go Greener” programme in Galway, Ireland, an initiative was launched to establish a food warehouse run by the Bia organisation to redistribute surplus food from businesses and shops to local charities. The initiative used good food that would otherwise have been wasted to feed people in need, supporting local food security while also reducing food waste.")
              }
            </p>
            {"\n"}
            <footer className={"ig-card-footer"}>
              <span className={"ig-year"}>
                {t("سنة الترشيح ", "Bid year ")}
                <b>{"2018"}</b>
              </span>
            </footer>
            {"\n"}
          </article>
          {"\n"}
        </div>
        {"\n"}
      </div>
      {"\n"}
    </section>
  );
}
