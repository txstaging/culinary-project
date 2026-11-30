import { getT } from "@/i18n/server";

export default async function Vision() {
  const t = await getT();
  return (
    <section className={"tx-vision-section"} aria-labelledby={"tx-vision-title"}>
      {"\n  "}
      <div className={"tx-vision-inner"}>
        {"\n    "}
        <div className={"tx-vision-eyebrow"} id={"tx-vision-title"}>
          {t("الرؤية", "Our Vision")}
        </div>
        {"\n    "}
        <p className={"tx-vision-copy"}>
          {t(
            "أن تصبح جدة والطائف وجهة عالمية رائدة في الثقافة الغذائية والسياحة المستدامة، من خلال إبراز التراث المحلي، وتمكين المجتمعات، وتعزيز الابتكار والتعليم، بما يحقق تنمية اقتصادية وثقافية مستدامة ويعزز مكانة المنطقة عالميًا.",
            "For Jeddah and Taif to become a leading global destination for food culture and sustainable tourism by showcasing local heritage, empowering communities and fostering innovation and education, delivering sustainable economic and cultural development and strengthening the region’s global standing.",
          )}
        </p>
        {"\n  "}
      </div>
      {"\n"}
    </section>
  );
}
