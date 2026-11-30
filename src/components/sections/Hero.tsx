import SiteHeader from "../SiteHeader";
import { getT } from "@/i18n/server";

export default async function Hero() {
  const t = await getT();
  return (
    <section className={"hero"} id={"home"} aria-label={t("الصفحة الرئيسية", "Home")}>
      {"\n"}
      <SiteHeader />
      {"\n"}
      <div className={"content"}>
        <div className={"copy"}>
          {"\n  "}
          <h1 className={"hero-welcome"}>
            {t("مرحبًا بكم ", "Welcome ")}
            <span className={"hero-subtitle"}>
              {t("في الموقع الرسمي", "to the official website of")}
              <br />
              {t("جدة والطائف منطقة طهي عالمية", "Jeddah & Taif, World Region of Gastronomy")}
            </span>
          </h1>
          {"\n  "}
          <p className={"description"}>
            {t(
              "أعلن المعهد الدولي لفنون الطهي والثقافة والسياحة (IGCAT) فوز جدة والطائف بلقب منطقة طهي عالمية لعام 2027، في إنجاز يعكس تكامل جدة والطائف كنموذج لفنون الطهي يجمع بين الموروث البحري والهوية الزراعية والتنوع الثقافي والابتكار المعاصر.",
              "The International Institute of Gastronomy, Culture, Arts and Tourism (IGCAT) has announced Jeddah and Taif as the World Region of Gastronomy 2027, an achievement that reflects how the two cities together form a model of gastronomy uniting maritime heritage, agricultural identity, cultural diversity and contemporary innovation.",
            )}
          </p>
          {"\n  "}
          <div className={"buttons"}>
            <a className={"btn btn-primary"} href={"#about-igcat"}>
              {t("استكشف الرحلة", "Explore the Journey")}
            </a>
            <a className={"btn btn-outline"} href={"#join-journey"}>
              {t("كن جزءًا من الرحلة", "Be Part of the Journey")}
            </a>
          </div>
          {"\n"}
        </div>
      </div>
      {"\n"}
    </section>
  );
}
