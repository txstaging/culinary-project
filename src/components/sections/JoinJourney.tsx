import { getT } from "@/i18n/server";

export default async function JoinJourney() {
  const t = await getT();
  return (
    <section className={"journey-cta"} id={"join-journey"}>
      <div className={"journey-inner"}>
        <div className={"journey-copy"}>
          <div className={"journey-kicker"}>{t("انضم إلى الحركة", "Join the Movement")}</div>
          <h2>{t("كن جزءًا من الرحلة", "Be Part of the Journey")}</h2>
          <p>
            {t(
              "نجاح هذه المبادرة يعتمد على التعاون والشراكة، سواء كنت طاهياً أو مزارعاً أو حرفياً أو رائد أعمال أو أكاديمياً أو باحثاً أو مهتماً في السياحة أو أحد أفراد المجتمع، فإن مساهمتك تصنع الفرق.",
              "The success of this initiative depends on collaboration and partnership. Whether you are a chef, farmer, artisan, entrepreneur, academic, researcher, tourism enthusiast or member of the community, your contribution makes a difference.",
            )}
          </p>
          <p>
            {t(
              "معاً نبني مستقبلاً يحتفي بالتراث ويصنع فرصاً مستدامة للأجيال القادمة، يجمع بين فنون الطهي والثقافة والسياحة المستدامة.",
              "Together, we are building a future that celebrates heritage and creates sustainable opportunities for generations to come, bringing together gastronomy, culture and sustainable tourism.",
            )}
          </p>
          <a className={"journey-action"} href="https://guide.org.sa/ar/private-tours" target="_blank" rel="noopener">
            {t("انضم إلى رحلتنا ", "Join Our Journey ")}
            <svg
              aria-hidden={"true"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              viewBox={"0 0 24 24"}
            >
              <path d={"M19 12H5m7-7-7 7 7 7"}></path>
            </svg>
          </a>
        </div>
        <div className={"journey-visual"}>
          <span className={"journey-edge"}></span>
          <div className={"journey-photo-frame"}>
            <img
              alt={t("مجموعة صور من تراث جدة والطائف وفنون الطهي", "A collage of images of the heritage and gastronomy of Jeddah and Taif")}
              src={"/media/join-journey-5219d6653660.png"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
