export default function NominationFile() {
  return (
    <section className={"nomination-design"} id={"nomination-file"}>
      <div className={"outer"}>
        {"\n"}
        <div className={"grid"}>
          {"\n"}
          <div className={"visual"}>
            <div className={"photo-frame"}>
              <img
                alt={"عمارة تراثية ونوافذ خشبية محاطة بالزهور الوردية"}
                src={"/media/nomination-file-09c7ff3b011c.webp"}
              />
              <div className={"photo-label"}>
                <small>{"EVERLASTING & ABUNDANT"}</small>
                {"دائم وعامر"}
              </div>
            </div>
          </div>
          {"\n"}
          <div className={"copy"}>
            <div className={"kicker"}>{"ملف الترشيح"}</div>
            <h2>{"دائم وعامر"}</h2>
            <div className={"accent"}></div>
            {"\n"}
            <p>
              {
                "تم إعداد وتقديم ملف ترشيح جدة والطائف لنيل لقب منظمة الطهي العالمية إلى المعهد الدولي لفنون الطهي والثقافة والفنون والسياحة "
              }
              <span className={"latin"}>{"IGCAT"}</span>
              {" تحت عنوان دائم وعامر – "}
              <span className={"latin"}>{"Everlasting & Abundant"}</span>
              {"."}
            </p>
            {"\n"}
            <p>
              {
                "يستعرض الملف المقومات الثقافية والطهوية للمدينتين، ويبرز التكامل بين الساحل والجبال، والتراث والابتكار، والبيئة الحضرية والريفية، إلى جانب المبادرات والمشاريع الثقافية والمستقبلية في مجالات الاستدامة، والتعليم، والابتكار، ودعم المنتجات والممارسات المحلية، بما يعكس رؤية متكاملة لتوظيف فنون الطهي كأداة للتنمية الثقافية والاقتصادية والسياحية."
              }
            </p>
            {"\n"}
            <a
              className="nomination-pdf-button"
              href="/downloads/Jeddah-Taif-Candidate-2027.pdf"
              download="Jeddah-Taif-Candidate-2027.pdf"
              aria-label="تحميل ملف الترشيح PDF"
            >
              استعراض ملف الترشيح <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
