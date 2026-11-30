"use client";
import { useState, type MouseEvent, type KeyboardEvent } from "react";
import PhotoLightbox, { type GalleryPhoto } from "../PhotoLightbox";
import { useT } from "@/i18n/LangProvider";

export default function JuryVisit() {
  const t = useT();
  const [photo, setPhoto] = useState<GalleryPhoto | null>(null);
  function selectPhoto(target: EventTarget | null) {
    if (!(target instanceof Element)) return;
    const figure = target.closest<HTMLElement>(".ig-v-photo");
    const image = figure?.querySelector("img");
    if (figure && image)
      setPhoto({
        src: image.src,
        alt: image.alt,
        title: figure.dataset.title ?? "",
        trigger: figure,
      });
  }
  function openPhoto(event: MouseEvent<HTMLElement>) {
    selectPhoto(event.target);
  }
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target instanceof Element &&
      event.target.closest(".ig-v-photo")
    ) {
      event.preventDefault();
      selectPhoto(event.target);
    }
  }
  return (
    <section
      aria-labelledby={"ig-visit-heading"}
      className={"ig-visit"}
      id={"jury-visit"}
      onClick={openPhoto}
      onKeyDown={handleKeyDown}
    >
      <div className={"ig-v-wrap"}>
        <div className={"ig-v-overline"}>{t("من ملف ترشيح جدة والطائف", "From the Jeddah and Taif Bid Book")}</div>
        <h2 className={"ig-v-title"} id={"ig-visit-heading"}>
          {t("زيارة لجنة التحكيم الدولية ", "The International Jury Visit ")}
          <br />
          {t("لتقييم جاهزية ", "Assessing the Readiness of ")}
          <em>{t("جدة والطائف", "Jeddah & Taif")}</em>
          {t(" لاستحقاق اللقب", " for the Title")}
        </h2>
        <p className={"ig-v-lead"}>
          {
            t("رحلة ميدانية استعرضت الثقافة الغذائية والتراث المحلي والابتكار والمبادرات المستدامة، من خلال لقاءات وتجارب متنوعة في المدينتين.", "A field visit showcasing food culture, local heritage, innovation and sustainable initiatives through a variety of meetings and experiences in both cities.")
          }
        </p>
        <div className={"ig-v-main"}>
          <div className={"ig-v-content"}>
            <p className={"ig-v-intro"}>
              {
                t("نُظّمت زيارة لجنة التحكيم الدولية التابعة للمعهد الدولي لفنون الطهي والثقافة والفنون والسياحة ", "The international jury of the International Institute of Gastronomy, Culture, Arts and Tourism (")
              }
              <b>{"IGCAT"}</b>
              {
                t(" ضمن عملية تقييم جاهزية جدة والطائف للترشيح. وشملت الجولة زيارات ميدانية ولقاءات مع الجهات والمجتمعات المحلية للتعرف على المقومات الثقافية والطهوية للمنطقة.", ") visited as part of the process of assessing Jeddah and Taif’s readiness for the bid. The tour included site visits and meetings with local organisations and communities to explore the region’s cultural and culinary assets.")
              }
            </p>
            <div className={"ig-v-kicker"}>{t("أبرز محطات الزيارة", "Visit Highlights")}</div>
            <div className={"ig-v-points"}>
              <article className={"ig-v-point"}>
                <span className={"num"}>{"01"}</span>
                <h3>{t("تجارب التراث والضيافة", "Heritage and Hospitality Experiences")}</h3>
                <p>{t("التعرّف على الفنون المحلية والموروث الغذائي والعروض الثقافية.", "Discovering local arts, culinary heritage and cultural performances.")}</p>
              </article>
              <article className={"ig-v-point"}>
                <span className={"num"}>{"02"}</span>
                <h3>{t("المنتجات والأسواق المحلية", "Local Products and Markets")}</h3>
                <p>{t("زيارة الأسواق والاطلاع على المنتجات الغذائية وأساليب الإنتاج المحلي.", "Visiting markets and learning about food products and local production methods.")}</p>
              </article>
              <article className={"ig-v-point"}>
                <span className={"num"}>{"03"}</span>
                <h3>{t("التعليم والابتكار", "Education and Innovation")}</h3>
                <p>{t("أنشطة تعليمية ومبادرات مرتبطة بالغذاء والصحة والاستدامة.", "Educational activities and initiatives linked to food, health and sustainability.")}</p>
              </article>
              <article className={"ig-v-point"}>
                <span className={"num"}>{"04"}</span>
                <h3>{t("الاستدامة والمجتمع", "Sustainability and Community")}</h3>
                <p>
                  {t("استعراض المشاريع التي تدعم المزارعين والممارسات المستدامة والمجتمع المحلي.", "Showcasing projects that support farmers, sustainable practices and the local community.")}
                </p>
              </article>
            </div>
            <p className={"ig-v-bottom"}>
              {
                t("واختُتمت الزيارة بعرض منجزات ملف الترشيح وبرامج الإعداد والتطوير، بما يعكس تكامل الثقافة والطهي والسياحة في جدة والطائف.", "The visit concluded with a presentation of the Bid Book’s achievements and its preparation and development programmes, reflecting how culture, gastronomy and tourism come together in Jeddah and Taif.")
              }
            </p>
            <div className={"ig-v-action"}>
              <a
                aria-label={t("شاهد زيارة لجنة التحكيم على إنستجرام", "Watch the Jury Visit on Instagram")}
                className={"ig-v-watch"}
                href={
                  "https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MTgyMTU5NjkyMzY1MDQ3?story_media_id=3822942319801039257_6982418029&cplk=MTlla2dyZ3M4MWQ5bA=="
                }
                rel={"noopener noreferrer"}
                target={"_blank"}
              >
                <span>{t("شاهد الزيارة", "Watch the Visit")}</span>
                <span aria-hidden={"true"}>{"↗"}</span>
              </a>
              <span className={"ig-v-action-note"}>{t("مشاهدة لقطات الزيارة على إنستجرام", "View highlights of the visit on Instagram")}</span>
            </div>
          </div>
          <div className={"ig-v-gallery"}>
            <figure
              aria-label={t("عرض صورة الفنون التراثية", "View heritage arts photo")}
              className={"ig-v-photo"}
              data-title={t("التراث والفنون المحلية", "Heritage and Local Arts")}
              role={"button"}
              tabIndex={0}
            >
              <img
                alt={t("مشاركون في فعالية للفنون التراثية", "Participants at a heritage arts event")}
                loading={"lazy"}
                src={"/media/jury-visit-5d84c7b7ec86.jpg"}
              />
              <figcaption className={"overlay"}>{t("التراث والفنون المحلية", "Heritage and Local Arts")}</figcaption>
            </figure>
            <figure
              aria-label={t("عرض صورة ورشة الطهي", "View cooking workshop photo")}
              className={"ig-v-photo"}
              data-title={t("تجارب الطهي والتبادل الثقافي", "Culinary Experiences and Cultural Exchange")}
              role={"button"}
              tabIndex={0}
            >
              <img
                alt={t("مشاركون في ورشة طهي", "Participants in a cooking workshop")}
                loading={"lazy"}
                src={"/media/jury-visit-131c31bfc619.jpg"}
              />
              <figcaption className={"overlay"}>{t("تجارب الطهي والتبادل الثقافي", "Culinary Experiences and Cultural Exchange")}</figcaption>
            </figure>
            <figure
              aria-label={t("عرض صورة السوق", "View market photo")}
              className={"ig-v-photo"}
              data-title={t("الأسواق والمنتجات المحلية", "Markets and Local Products")}
              role={"button"}
              tabIndex={0}
            >
              <img
                alt={t("جولة في سوق الأسماك المحلي", "A tour of the local fish market")}
                loading={"lazy"}
                src={"/media/jury-visit-a546849583f5.jpg"}
              />
              <figcaption className={"overlay"}>{t("الأسواق والمنتجات المحلية", "Markets and Local Products")}</figcaption>
            </figure>
            <figure
              aria-label={t("عرض صورة النشاط التعليمي", "View educational activity photo")}
              className={"ig-v-photo"}
              data-title={t("التعليم والتوعية الغذائية", "Education and Food Awareness")}
              role={"button"}
              tabIndex={0}
            >
              <img
                alt={t("عرض تعليمي عن الغذاء", "An educational presentation on food")}
                loading={"lazy"}
                src={"/media/jury-visit-954298df6b26.jpg"}
              />
              <figcaption className={"overlay"}>{t("التعليم والتوعية الغذائية", "Education and Food Awareness")}</figcaption>
            </figure>
          </div>
        </div>
        <div className={"ig-v-quote"}>
          <strong>{t("تجربة تجمع بين التراث والمعرفة والمجتمع", "An Experience Uniting Heritage, Knowledge and Community")}</strong>
          <span>
            {
              t("من الزيارات الميدانية إلى الأنشطة التعليمية، أظهرت الجولة تنوع المقومات التي تدعم ترشيح جدة والطائف.", "From site visits to educational activities, the tour demonstrated the diverse strengths that underpin the Jeddah and Taif bid.")
            }
          </span>
        </div>
      </div>
      <PhotoLightbox photo={photo} onClose={() => setPhoto(null)} />
    </section>
  );
}
