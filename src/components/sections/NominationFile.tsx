import { getT } from "@/i18n/server";

export default async function NominationFile() {
  const t = await getT();
  return (
    <section className={"nomination-design"} id={"nomination-file"}>
      <div className={"outer"}>
        {"\n"}
        <div className={"grid"}>
          {"\n"}
          <div className={"visual"}>
            <div className={"photo-frame"}>
              <img
                alt={t("عمارة تراثية ونوافذ خشبية محاطة بالزهور الوردية", "Heritage architecture with wooden windows framed by pink flowers")}
                src={"/media/nomination-file-09c7ff3b011c.webp"}
              />
              <div className={"photo-label"}>
                <small>{"EVERLASTING & ABUNDANT"}</small>
                {t("دائم وعامر", "Dayim wa Amer")}
              </div>
            </div>
          </div>
          {"\n"}
          <div className={"copy"}>
            <div className={"kicker"}>{t("ملف الترشيح", "Bid Book")}</div>
            <h2>{t("دائم وعامر", "Dayim wa Amer")}</h2>
            <div className={"accent"}></div>
            {"\n"}
            <p>
              {t(
                "تم إعداد وتقديم ملف ترشيح جدة والطائف لنيل لقب منظمة الطهي العالمية إلى المعهد الدولي لفنون الطهي والثقافة والفنون والسياحة ",
                "The Bid Book for Jeddah and Taif to be named World Region of Gastronomy has been prepared and submitted to the International Institute of Gastronomy, Culture, Arts and Tourism (",
              )}
              <span className={"latin"}>{"IGCAT"}</span>
              {t(" تحت عنوان دائم وعامر – ", ") under the title Dayim wa Amer – ")}
              <span className={"latin"}>{"Everlasting & Abundant"}</span>
              {"."}
            </p>
            {"\n"}
            <p>
              {t(
                "يستعرض الملف المقومات الثقافية والطهوية للمدينتين، ويبرز التكامل بين الساحل والجبال، والتراث والابتكار، والبيئة الحضرية والريفية، إلى جانب المبادرات والمشاريع الثقافية والمستقبلية في مجالات الاستدامة، والتعليم، والابتكار، ودعم المنتجات والممارسات المحلية، بما يعكس رؤية متكاملة لتوظيف فنون الطهي كأداة للتنمية الثقافية والاقتصادية والسياحية.",
                "The Bid Book presents the cultural and culinary assets of the two cities and highlights the complementarity between coast and mountains, heritage and innovation, and urban and rural life. It also sets out cultural and forward-looking initiatives and projects in sustainability, education, innovation and support for local products and practices, reflecting an integrated vision of gastronomy as a driver of cultural, economic and tourism development.",
              )}
            </p>
            {"\n"}
            <a
              className="nomination-pdf-button"
              href="/downloads/Jeddah-Taif-Candidate-2027.pdf"
              download="Jeddah-Taif-Candidate-2027.pdf"
              aria-label={t("تحميل ملف الترشيح PDF", "Download the Bid Book (PDF)")}
            >
              {t("استعراض ملف الترشيح ", "View the Bid Book ")}<span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
