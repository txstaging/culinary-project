import { getT } from "@/i18n/server";
import "./News.css";

export default async function News() {
  const t = await getT();
  return (
    <section className="tx-news" id="news" dir={t("rtl", "ltr")}>
      <svg
        className="tx-news-wave"
        viewBox="0 0 1440 55"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M650 55 C950 -12 1130 78 1440 8 L1440 22 C1130 90 970 0 650 55Z"
          fill="#fb8c22"
          opacity=".75"
        />
      </svg>
      <svg
        className="tx-news-gift"
        viewBox="0 0 185 105"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M30 18 Q24 9 30 5 Q36 9 30 18 M19 25 Q30 13 41 25 L36 30 Q31 44 44 63 Q53 87 30 94 Q7 87 16 63 Q29 44 24 30Z M18 57 Q-1 47 4 30 Q12 41 25 40 M39 40 Q63 29 59 55 Q57 67 46 72 M17 96 H45 M65 77 Q92 83 119 77 Q115 100 92 100 Q69 100 65 77Z M64 77 Q91 66 120 77 M76 74 Q67 60 82 59 Q94 66 87 76 M91 73 Q84 56 99 58 Q111 64 105 76 M105 74 Q109 60 119 68 M122 95 Q150 76 180 71 M134 88 Q128 72 144 72 Q150 82 134 88 M151 81 Q153 63 167 62 Q170 74 151 81 M145 84 Q158 96 173 89 Q163 80 145 84" />
      </svg>
      <div className="tx-news-wrap">
        <div className="tx-news-head">
          <h2>{t("الأخبار والمستجدات", "News and Updates")}</h2>
          <p>
            {t(
              "تابعوا أحدث الأخبار والإنجازات في رحلة جدة والطائف نحو العالمية.",
              "Follow the latest news and achievements on Jeddah and Taif’s journey to global recognition.",
            )}
          </p>
        </div>
        <article className="tx-news-card">
          <div className="tx-news-copy">
            <time className="tx-news-date" dateTime="2026-12-02">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M7 3v5M17 3v5M3 10h18M7 14h2m3 0h2m3 0h1M7 17h2m3 0h2" />
              </svg>
              {t("2 ديسمبر 2026", "2 December 2026")}
            </time>
            <h3>
              {t(
                "جدة والطائف تتوّجان رسميًا بلقب منطقة عالمية لفنون الطهي لعام ",
                "Jeddah and Taif officially awarded World Region of Gastronomy ",
              )}
              <span>2027</span>
            </h3>
            <p>
              {t(
                "في إنجاز تاريخي للمملكة العربية السعودية، منح المعهد الدولي للطهي والثقافة والفنون والسياحة (IGCAT) جدة والطائف رسميًا لقب منطقة عالمية لفنون الطهي لعام 2027. وجاء التكريم في 2 ديسمبر 2026، خلال حفل النسخة العاشرة من جائزة الطاهي الأوروبي الشاب، في غوزو بمالطا، التي تحمل لقب المنطقة الأوروبية لفنون الطهي لعام 2026.",
                "In a historic achievement for Saudi Arabia, the International Institute of Gastronomy, Culture, Arts and Tourism (IGCAT) officially awarded Jeddah and Taif the title of World Region of Gastronomy 2027. The recognition came on 2 December 2026 during the tenth European Young Chef Award ceremony in Gozo, Malta, the European Region of Gastronomy 2026.",
              )}
            </p>
            <a
              className="tx-news-link"
              href="https://igcat.org/jeddah-taif-officially-awarded-world-region-of-gastronomy-2027/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("اقرأ الخبر كاملاً ", "Read the full article ")}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <img
            className="tx-news-img"
            src="/media/news-5fa3426bf4d1.webp"
            alt={t(
              "حفل تتويج جدة والطائف بلقب منطقة عالمية لفنون الطهي 2027",
              "Jeddah and Taif’s World Region of Gastronomy 2027 award ceremony",
            )}
            loading="lazy"
          />
        </article>
      </div>
    </section>
  );
}
