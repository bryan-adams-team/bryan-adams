import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { getContent } from "@/lib/content";

async function FanBlock() {
  await connection();
  const t = await getContent();

  const items = [
    { title: t("fan_1_title"), text: t("fan_1_text"), href: "/membership" },
    { title: t("fan_2_title"), text: t("fan_2_text"), href: "/contact" },
    { title: t("fan_3_title"), text: t("fan_3_text"), href: "/gifts" },
    { title: t("fan_4_title"), text: t("fan_4_text"), href: "/donate" },
  ];

  return (
    <>
      <div className="fan-block-head">
        <h2>{t("fan_heading")}</h2>
        <p>{t("fan_note")}</p>
      </div>

      <ul className="fan-block-list">
        {items.map((item, i) => (
          <li key={i} className="fan-block-item">
            <h3>
              <Link href={item.href}>{item.title}</Link>
            </h3>
            <p>{item.text}</p>
            <span className="fan-open">{t("fan_open")}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function FanExperienceSection() {
  return (
    <section className="fan-block" id="fan-experience">
      <Suspense fallback={null}>
        <FanBlock />
      </Suspense>
    </section>
  );
}