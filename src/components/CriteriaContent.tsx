import FeedingPlanetInitiatives from "@/components/sections/FeedingPlanetInitiatives";
import { getT } from "@/i18n/server";

export default async function CriteriaContent() {
  const t = await getT();
  return (
    <>
      <a className={"back-home"} href="/#igcat-standards-heading" target="_parent">
        {t("↩ العودة إلى الصفحة الرئيسية", "↩ Back to Home")}
      </a>
      <header className={"intro"}>
        <div className={"kicker"}>{t("معايير منظمة IGCAT", "IGCAT Criteria")}</div>
        <h1>{t("المعايير الستة", "The Six Criteria")}</h1>
        <p>
          {t("ستة معايير متكاملة تجعل من فنون الطهي رافدًا للثقافة والمجتمع والاقتصاد والاستدامة.", "Six integrated criteria that make gastronomy a driving force for culture, society, the economy and sustainability.")}
        </p>
      </header>
      <nav className={"nav"} aria-label={t("التنقل بين المعايير", "Criteria navigation")}>
        <a href={"#criterion-01"}>{t("01 — إطعام الكوكب", "01 — Feeding the Planet")}</a>
        <a href={"#criterion-02"}>{t("02 — الابتكار والإبداع وفرص العمل", "02 — Innovation, Creativity and Jobs")}</a>
        <a href={"#criterion-03"}>{t("03 — التعليم للمستقبل", "03 — Education for the Future")}</a>
        <a href={"#criterion-04"}>{t("04 — السياحة المتوازنة والمستدامة", "04 — Balanced and Sustainable Tourism")}</a>
        <a href={"#criterion-05"}>{t("05 — ربط الحضر بالريف", "05 — Urban–Rural Linkages")}</a>
        <a href={"#criterion-06"}>{t("06 — الرفاهية ونمط الحياة الصحي", "06 — Well-being and Healthy Lifestyles")}</a>
      </nav>
      <main>
        <section className={"standard"} id={"criterion-01"}>
          <div className={"heading"}>
            <div className={"headingcopy"}>
              <div className={"eyebrow"}>{t("معايير منظمة IGCAT", "IGCAT Criteria")}</div>
              <h2>{t("إطعام الكوكب", "Feeding the Planet")}</h2>
              <p>{t("خمسة محاور مترابطة لتعزيز نظام غذائي مستدام، وصون الموارد والمعرفة المحلية.", "Five interconnected pillars to promote a sustainable food system and safeguard local resources and knowledge.")}</p>
            </div>
            <div className={"numbergroup"}>
              <div className={"big-number"}>{"01"}</div>
              <div className={"number-label"}>
                {t("المعيار الأول", "Criterion One")}
                <br />
                {t("من ستة معايير", "of six criteria")}
              </div>
            </div>
          </div>
          <div className={"about"}>
            <strong>{t("عن المعايير", "About the Criteria")}</strong>
            <span>
              {
                t("تم تقسيم كل معيار إلى مجموعة من المتطلبات التفصيلية، التي ينبغي استيفاؤها بالكامل لضمان تحقيق المعيار وفقًا لرؤية ومعايير منظمة IGCAT.", "Each criterion is divided into a set of detailed requirements, all of which must be met in full for the criterion to be achieved in line with IGCAT's vision and standards.")
              }
            </span>
          </div>
          <div className={"cards"}>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"05 / 01"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"2"}></rect>
                  <path d={"M9 8h6M9 12h6M9 16h4"}></path>
                </svg>
              </div>
              <h3>{t("الأمن الغذائي", "Food Security")}</h3>
              <p>{t("استراتيجيات لضمان توفر الغذاء الصحي للجميع.", "Strategies to ensure healthy food is available to all.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"05 / 02"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"8"} width={"16"} height={"13"} rx={"2"}></rect>
                  <path d={"M8 8V5h8v3M4 13h16"}></path>
                </svg>
              </div>
              <h3>{t("الزراعة المستدامة", "Sustainable Agriculture")}</h3>
              <p>{t("تقليل المبيدات، الحفاظ على التربة، وتنوع المحاصيل.", "Reducing pesticides, conserving soil and diversifying crops.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"05 / 03"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M12 22s-8-4-8-11V5l8-3 8 3v6c0 7-8 11-8 11Z"}></path>
                  <path d={"m9 11 2 2 4-4"}></path>
                </svg>
              </div>
              <h3>{t("التنوع الحيوي", "Biodiversity")}</h3>
              <p>{t("حماية التنوع الحيوي والمحاصيل المحلية.", "Protecting biodiversity and local crops.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"05 / 04"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"5"} width={"16"} height={"14"} rx={"2"}></rect>
                  <path d={"M8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("الهدر الغذائي", "Food Waste")}</h3>
              <p>{t("سياسات لإعادة التوزيع والتقليل من الفاقد.", "Policies for redistribution and reducing food loss.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"05 / 05"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"}></rect>
                  <path d={"M7 2v6M17 2v6M3 10h18"}></path>
                </svg>
              </div>
              <h3>{t("المعرفة التقليدية", "Traditional Knowledge")}</h3>
              <p>{t("حماية طرق الزراعة التقليدية والبذور المحلية.", "Protecting traditional farming methods and local seeds.")}</p>
            </article>
          </div>
          <div className={"bottom"}>
            <span>{t("خمسة محاور أساسية", "Five core pillars")}</span>
            <span className={"rule"}></span>
            <span className={"bar"}></span>
            <span>
              {"IGCAT "}
              <em>{"01"}</em>
              {" / 06"}
            </span>
          </div>
        </section>
        <FeedingPlanetInitiatives />
        <section className={"standard"} id={"criterion-02"}>
          <div className={"heading"}>
            <div className={"headingcopy"}>
              <div className={"eyebrow"}>{t("معايير منظمة IGCAT", "IGCAT Criteria")}</div>
              <h2>{t("الابتكار والإبداع وفرص العمل", "Innovation, Creativity and Jobs")}</h2>
              <p>
                {
                  t("ستة محاور مترابطة لدعم الابتكار، وتطوير المشاريع والمنتجات المحلية، والحفاظ على التراث الغذائي.", "Six interconnected pillars to support innovation, develop local enterprises and products, and preserve food heritage.")
                }
              </p>
            </div>
            <div className={"numbergroup"}>
              <div className={"big-number"}>{"02"}</div>
              <div className={"number-label"}>
                {t("المعيار الثاني", "Criterion Two")}
                <br />
                {t("من ستة معايير", "of six criteria")}
              </div>
            </div>
          </div>
          <div className={"about"}>
            <strong>{t("عن المعايير", "About the Criteria")}</strong>
            <span>
              {
                t("تم تقسيم كل معيار إلى مجموعة من المتطلبات التفصيلية، التي ينبغي استيفاؤها بالكامل لضمان تحقيق المعيار وفقًا لرؤية ومعايير منظمة IGCAT.", "Each criterion is divided into a set of detailed requirements, all of which must be met in full for the criterion to be achieved in line with IGCAT's vision and standards.")
              }
            </span>
          </div>
          <div className={"cards"}>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 01"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"2"}></rect>
                  <path d={"M9 8h6M9 12h6M9 16h4"}></path>
                </svg>
              </div>
              <h3>{t("المنتجات المبتكرة", "Innovative Products")}</h3>
              <p>{t("تطوير منتجات جديدة ترتبط بالتراث.", "Developing new products rooted in heritage.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 02"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"8"} width={"16"} height={"13"} rx={"2"}></rect>
                  <path d={"M8 8V5h8v3M4 13h16"}></path>
                </svg>
              </div>
              <h3>{t("ريادة الأعمال", "Entrepreneurship")}</h3>
              <p>{t("دعم المشاريع الصغيرة والمتوسطة في قطاع الأغذية.", "Supporting small and medium-sized enterprises in the food sector.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 03"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M12 22s-8-4-8-11V5l8-3 8 3v6c0 7-8 11-8 11Z"}></path>
                  <path d={"m9 11 2 2 4-4"}></path>
                </svg>
              </div>
              <h3>{t("حماية التراث", "Heritage Protection")}</h3>
              <p>{t("تسجيل الأطعمة ضمن مؤشرات جغرافية محمية.", "Registering foods under protected geographical indications.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 04"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"5"} width={"16"} height={"14"} rx={"2"}></rect>
                  <path d={"M8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("التحول الرقمي", "Digital Transformation")}</h3>
              <p>{t("التجارة الإلكترونية والتسويق الرقمي للأطعمة المحلية.", "E-commerce and digital marketing for local foods.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 05"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"}></rect>
                  <path d={"M7 2v6M17 2v6M3 10h18"}></path>
                </svg>
              </div>
              <h3>{t("الفعاليات والمهرجانات", "Events and Festivals")}</h3>
              <p>{t("منصات للترويج والابتكار الثقافي والغذائي.", "Platforms for promotion and for cultural and culinary innovation.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 06"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M4 19V5h16v14ZM8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("المعرفة التقليدية", "Traditional Knowledge")}</h3>
              <p>{t("حماية طرق الزراعة القديمة والبذور المحلية.", "Protecting age-old farming methods and local seeds.")}</p>
            </article>
          </div>
          <div className={"bottom"}>
            <span>{t("ستة محاور أساسية", "Six core pillars")}</span>
            <span className={"rule"}></span>
            <span className={"bar"}></span>
            <span>
              {"IGCAT "}
              <em>{"02"}</em>
              {" / 06"}
            </span>
          </div>
        </section>
        <section className={"standard"} id={"criterion-03"}>
          <div className={"heading"}>
            <div className={"headingcopy"}>
              <div className={"eyebrow"}>{t("معايير منظمة IGCAT", "IGCAT Criteria")}</div>
              <h2>{t("التعليم للمستقبل", "Education for the Future")}</h2>
              <p>{t("ستة محاور تربط التعليم بالممارسات الغذائية الصحية والمعرفة المجتمعية.", "Six pillars linking education with healthy food practices and community knowledge.")}</p>
            </div>
            <div className={"numbergroup"}>
              <div className={"big-number"}>{"03"}</div>
              <div className={"number-label"}>
                {t("المعيار الثالث", "Criterion Three")}
                <br />
                {t("من ستة معايير", "of six criteria")}
              </div>
            </div>
          </div>
          <div className={"about"}>
            <strong>{t("عن المعايير", "About the Criteria")}</strong>
            <span>
              {
                t("تم تقسيم كل معيار إلى مجموعة من المتطلبات التفصيلية، التي ينبغي استيفاؤها بالكامل لضمان تحقيق المعيار وفقًا لرؤية ومعايير منظمة IGCAT.", "Each criterion is divided into a set of detailed requirements, all of which must be met in full for the criterion to be achieved in line with IGCAT's vision and standards.")
              }
            </span>
          </div>
          <div className={"cards"}>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 01"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"2"}></rect>
                  <path d={"M9 8h6M9 12h6M9 16h4"}></path>
                </svg>
              </div>
              <h3>{t("التجارب العملية", "Hands-on Experiences")}</h3>
              <p>{t("حدائق مدرسية، طبخ، وأنشطة زراعية.", "School gardens, cooking and farming activities.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 02"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"8"} width={"16"} height={"13"} rx={"2"}></rect>
                  <path d={"M8 8V5h8v3M4 13h16"}></path>
                </svg>
              </div>
              <h3>{t("التعليم العالي", "Higher Education")}</h3>
              <p>{t("شراكات بين الجامعات والجهات الخاصة.", "Partnerships between universities and the private sector.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 03"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M12 22s-8-4-8-11V5l8-3 8 3v6c0 7-8 11-8 11Z"}></path>
                  <path d={"m9 11 2 2 4-4"}></path>
                </svg>
              </div>
              <h3>{t("التعلّم المستمر", "Lifelong Learning")}</h3>
              <p>{t("ورش مجتمعية في غذاء مستدام.", "Community workshops on sustainable food.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 04"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"5"} width={"16"} height={"14"} rx={"2"}></rect>
                  <path d={"M8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("التوعية المجتمعية", "Community Awareness")}</h3>
              <p>{t("الحد من الهدر الغذائي وإعادة التدوير.", "Reducing food waste and promoting recycling.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 05"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"}></rect>
                  <path d={"M7 2v6M17 2v6M3 10h18"}></path>
                </svg>
              </div>
              <h3>{t("التغذية المدرسية", "School Nutrition")}</h3>
              <p>{t("توفير وجبات صحية وتقليل السكر والملح.", "Providing healthy meals with less sugar and salt.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 06"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M4 19V5h16v14ZM8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("المناهج المدرسية", "School Curricula")}</h3>
              <p>{t("دمج الغذاء والصحة في التعليم.", "Integrating food and health into education.")}</p>
            </article>
          </div>
          <div className={"bottom"}>
            <span>{t("ستة محاور أساسية", "Six core pillars")}</span>
            <span className={"rule"}></span>
            <span className={"bar"}></span>
            <span>
              {"IGCAT "}
              <em>{"03"}</em>
              {" / 06"}
            </span>
          </div>
        </section>
        <section className={"standard"} id={"criterion-04"}>
          <div className={"heading"}>
            <div className={"headingcopy"}>
              <div className={"eyebrow"}>{t("معايير منظمة IGCAT", "IGCAT Criteria")}</div>
              <h2>{t("السياحة المتوازنة والمستدامة", "Balanced and Sustainable Tourism")}</h2>
              <p>{t("ستة محاور تعزز السياحة الأصيلة وتحافظ على هوية المجتمعات والموارد.", "Six pillars that promote authentic tourism while preserving community identity and resources.")}</p>
            </div>
            <div className={"numbergroup"}>
              <div className={"big-number"}>{"04"}</div>
              <div className={"number-label"}>
                {t("المعيار الرابع", "Criterion Four")}
                <br />
                {t("من ستة معايير", "of six criteria")}
              </div>
            </div>
          </div>
          <div className={"about"}>
            <strong>{t("عن المعايير", "About the Criteria")}</strong>
            <span>
              {
                t("تم تقسيم كل معيار إلى مجموعة من المتطلبات التفصيلية، التي ينبغي استيفاؤها بالكامل لضمان تحقيق المعيار وفقًا لرؤية ومعايير منظمة IGCAT.", "Each criterion is divided into a set of detailed requirements, all of which must be met in full for the criterion to be achieved in line with IGCAT's vision and standards.")
              }
            </span>
          </div>
          <div className={"cards"}>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 01"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"2"}></rect>
                  <path d={"M9 8h6M9 12h6M9 16h4"}></path>
                </svg>
              </div>
              <h3>{t("تجربة السائح", "Visitor Experience")}</h3>
              <p>{t("التركيز على الجودة بدل استهلاك الكمية.", "Focusing on quality rather than volume.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 02"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"8"} width={"16"} height={"13"} rx={"2"}></rect>
                  <path d={"M8 8V5h8v3M4 13h16"}></path>
                </svg>
              </div>
              <h3>{t("دعم المحلية", "Supporting Local")}</h3>
              <p>{t("مطاعم وفنادق تستخدم منتجات محلية.", "Restaurants and hotels that use local produce.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 03"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M12 22s-8-4-8-11V5l8-3 8 3v6c0 7-8 11-8 11Z"}></path>
                  <path d={"m9 11 2 2 4-4"}></path>
                </svg>
              </div>
              <h3>{t("الضيافة", "Hospitality")}</h3>
              <p>{t("تعزيز تجربة الزائر عبر الضيافة المرتبطة بالمطبخ المحلي.", "Enhancing the visitor experience through hospitality rooted in local cuisine.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 04"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"5"} width={"16"} height={"14"} rx={"2"}></rect>
                  <path d={"M8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("الفعاليات الغذائية", "Food Events")}</h3>
              <p>{t("مهرجانات وأسواق محلية للأطعمة.", "Local food festivals and markets.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 05"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"}></rect>
                  <path d={"M7 2v6M17 2v6M3 10h18"}></path>
                </svg>
              </div>
              <h3>{t("إشراك الريف", "Rural Engagement")}</h3>
              <p>{t("ربط القرى بالأنشطة السياحية لزيادة الدخل.", "Connecting villages with tourism activities to increase income.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 06"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M4 19V5h16v14ZM8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("التوازن البيئي", "Environmental Balance")}</h3>
              <p>{t("سياسات للتحكم في تدفق السياح وحماية الموارد.", "Policies to manage visitor flows and protect resources.")}</p>
            </article>
          </div>
          <div className={"bottom"}>
            <span>{t("ستة محاور أساسية", "Six core pillars")}</span>
            <span className={"rule"}></span>
            <span className={"bar"}></span>
            <span>
              {"IGCAT "}
              <em>{"04"}</em>
              {" / 06"}
            </span>
          </div>
        </section>
        <section className={"standard"} id={"criterion-05"}>
          <div className={"heading"}>
            <div className={"headingcopy"}>
              <div className={"eyebrow"}>{t("معايير منظمة IGCAT", "IGCAT Criteria")}</div>
              <h2>{t("ربط الحضر بالريف", "Urban–Rural Linkages")}</h2>
              <p>{t("ستة محاور تقرّب المدن من الريف وتربط المعرفة الزراعية بالاقتصاد المحلي.", "Six pillars that bring cities closer to the countryside and link agricultural knowledge with the local economy.")}</p>
            </div>
            <div className={"numbergroup"}>
              <div className={"big-number"}>{"05"}</div>
              <div className={"number-label"}>
                {t("المعيار الخامس", "Criterion Five")}
                <br />
                {t("من ستة معايير", "of six criteria")}
              </div>
            </div>
          </div>
          <div className={"about"}>
            <strong>{t("عن المعايير", "About the Criteria")}</strong>
            <span>
              {
                t("تم تقسيم كل معيار إلى مجموعة من المتطلبات التفصيلية، التي ينبغي استيفاؤها بالكامل لضمان تحقيق المعيار وفقًا لرؤية ومعايير منظمة IGCAT.", "Each criterion is divided into a set of detailed requirements, all of which must be met in full for the criterion to be achieved in line with IGCAT's vision and standards.")
              }
            </span>
          </div>
          <div className={"cards"}>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 01"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"2"}></rect>
                  <path d={"M9 8h6M9 12h6M9 16h4"}></path>
                </svg>
              </div>
              <h3>{t("الزراعة الحضرية", "Urban Agriculture")}</h3>
              <p>{t("إنشاء حدائق ومزارع حضرية تعليمية.", "Creating educational urban gardens and farms.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 02"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"8"} width={"16"} height={"13"} rx={"2"}></rect>
                  <path d={"M8 8V5h8v3M4 13h16"}></path>
                </svg>
              </div>
              <h3>{t("المعرفة التقليدية", "Traditional Knowledge")}</h3>
              <p>{t("توثيق وحفظ العادات الغذائية الريفية.", "Documenting and preserving rural food traditions.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 03"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M12 22s-8-4-8-11V5l8-3 8 3v6c0 7-8 11-8 11Z"}></path>
                  <path d={"m9 11 2 2 4-4"}></path>
                </svg>
              </div>
              <h3>{t("الحفاظ على التنوع", "Preserving Diversity")}</h3>
              <p>{t("بنوك بذور ومبادرات لحماية الأصناف المحلية.", "Seed banks and initiatives to protect local varieties.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 04"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"5"} width={"16"} height={"14"} rx={"2"}></rect>
                  <path d={"M8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("التكامل الاقتصادي", "Economic Integration")}</h3>
              <p>{t("إشراك المزارعين في أسواق المدن.", "Bringing farmers into urban markets.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 05"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"}></rect>
                  <path d={"M7 2v6M17 2v6M3 10h18"}></path>
                </svg>
              </div>
              <h3>{t("البنية التحتية", "Infrastructure")}</h3>
              <p>{t("تسهيل الوصول للريف بشكل مستدام.", "Enabling sustainable access to rural areas.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 06"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M4 19V5h16v14ZM8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("تقريب الفجوة", "Bridging the Gap")}</h3>
              <p>{t("تعزيز فهم سكان المدن لمصدر غذائهم.", "Helping city dwellers understand where their food comes from.")}</p>
            </article>
          </div>
          <div className={"bottom"}>
            <span>{t("ستة محاور أساسية", "Six core pillars")}</span>
            <span className={"rule"}></span>
            <span className={"bar"}></span>
            <span>
              {"IGCAT "}
              <em>{"05"}</em>
              {" / 06"}
            </span>
          </div>
        </section>
        <section className={"standard"} id={"criterion-06"}>
          <div className={"heading"}>
            <div className={"headingcopy"}>
              <div className={"eyebrow"}>{t("معايير منظمة IGCAT", "IGCAT Criteria")}</div>
              <h2>{t("الرفاهية ونمط الحياة الصحي", "Well-being and Healthy Lifestyles")}</h2>
              <p>
                {t("ستة محاور لتعزيز الصحة والرفاهية، وترسيخ العادات المسؤولة والممارسات المستدامة.", "Six pillars to promote health and well-being and to embed responsible habits and sustainable practices.")}
              </p>
            </div>
            <div className={"numbergroup"}>
              <div className={"big-number"}>{"06"}</div>
              <div className={"number-label"}>
                {t("المعيار السادس", "Criterion Six")}
                <br />
                {t("من ستة معايير", "of six criteria")}
              </div>
            </div>
          </div>
          <div className={"about"}>
            <strong>{t("عن المعايير", "About the Criteria")}</strong>
            <span>
              {
                t("تم تقسيم كل معيار إلى مجموعة من المتطلبات التفصيلية، التي ينبغي استيفاؤها بالكامل لضمان تحقيق المعيار وفقًا لرؤية ومعايير منظمة IGCAT.", "Each criterion is divided into a set of detailed requirements, all of which must be met in full for the criterion to be achieved in line with IGCAT's vision and standards.")
              }
            </span>
          </div>
          <div className={"cards"}>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 01"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"2"}></rect>
                  <path d={"M9 8h6M9 12h6M9 16h4"}></path>
                </svg>
              </div>
              <h3>{t("التجارب الصحية", "Healthy Experiences")}</h3>
              <p>{t("أنشطة مرتبطة بالطبيعة والرياضة المجتمعية.", "Activities connected with nature and community sport.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 02"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"8"} width={"16"} height={"13"} rx={"2"}></rect>
                  <path d={"M8 8V5h8v3M4 13h16"}></path>
                </svg>
              </div>
              <h3>{t("البيئة للصحة", "Healthy Environments")}</h3>
              <p>{t("مساحات خضراء حضرية ومسارات للمشاة.", "Urban green spaces and walking routes.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 03"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M12 22s-8-4-8-11V5l8-3 8 3v6c0 7-8 11-8 11Z"}></path>
                  <path d={"m9 11 2 2 4-4"}></path>
                </svg>
              </div>
              <h3>{t("الداعمة", "Supportive Spaces")}</h3>
              <p>{t("مساحات وحدائق وممرات تعزز النشاط اليومي.", "Spaces, parks and pathways that encourage everyday activity.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 04"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"5"} width={"16"} height={"14"} rx={"2"}></rect>
                  <path d={"M8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("الاستدامة البيئية", "Environmental Sustainability")}</h3>
              <p>{t("تقليل البلاستيك، حماية النحل، والتشجير.", "Reducing plastic, protecting bees and planting trees.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 05"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"}></rect>
                  <path d={"M7 2v6M17 2v6M3 10h18"}></path>
                </svg>
              </div>
              <h3>{t("الشفافية الغذائية", "Food Transparency")}</h3>
              <p>{t("معلومات واضحة عن المكونات والقيمة الغذائية.", "Clear information on ingredients and nutritional value.")}</p>
            </article>
            <article className={"card"}>
              <div className={"card-top"}>
                <span className={"ordinal"}>{"06 / 06"}</span>
              </div>
              <div className={"icon-wrap"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M4 19V5h16v14ZM8 9h8M8 13h8"}></path>
                </svg>
              </div>
              <h3>{t("الصحة المجتمعية", "Community Health")}</h3>
              <p>{t("تعزيز الوعي الغذائي والأنماط الصحية.", "Raising nutritional awareness and promoting healthy habits.")}</p>
            </article>
          </div>
          <div className={"bottom"}>
            <span>{t("ستة محاور أساسية", "Six core pillars")}</span>
            <span className={"rule"}></span>
            <span className={"bar"}></span>
            <span>
              {"IGCAT "}
              <em>{"06"}</em>
              {" / 06"}
            </span>
          </div>
        </section>
      </main>
    </>
  );
}
