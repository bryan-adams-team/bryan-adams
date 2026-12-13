import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import CurrentYear from "../ui/CurrentYear";
import { getContent } from "@/lib/content";
import { defaultOf, type ContentKey } from "@/lib/content-defaults";

type T = (key: ContentKey) => string;

function FooterView({ t }: { t: T }) {
  return (
    <footer className="foot">
      <div className="foot-main">
        <div className="foot-brand">
          <p className="foot-name">{t("footer_name")}</p>
          <p className="foot-text">{t("footer_text")}</p>
        </div>

        <nav className="foot-col" aria-label="Footer">
          <h3>{t("footer_explore")}</h3>
          <Link href="/">{t("nav_home")}</Link>
          <Link href="/about">{t("nav_about")}</Link>
          <Link href="/shows">{t("nav_shows")}</Link>
          <Link href="/fan-experience">{t("nav_fan")}</Link>
        </nav>

        <div className="foot-col">
          <h3>{t("footer_official")}</h3>
          <a href="https://www.bryanadams.com" target="_blank" rel="noopener noreferrer">
            {t("footer_official_link")}
          </a>
        </div>
      </div>

      <div className="foot-base">
        <p>
          © <CurrentYear /> {t("footer_copyright")}
        </p>
      </div>
    </footer>
  );
}

async function Loaded() {
  await connection();
  const t = await getContent();
  return <FooterView t={t} />;
}

export default function Footer() {
  return (
    <Suspense fallback={<FooterView t={defaultOf} />}>
      <Loaded />
    </Suspense>
  );
}