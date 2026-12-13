import { Suspense } from "react";
import { connection } from "next/server";
import Navbar, { type NavLabels } from "./Navbar";
import { getContent } from "@/lib/content";
import { defaultOf, type ContentKey } from "@/lib/content-defaults";

function labelsFrom(t: (key: ContentKey) => string): NavLabels {
  return {
    brand: t("brand_name"),
    tagline: t("brand_tagline"),
    home: t("nav_home"),
    about: t("nav_about"),
    shows: t("nav_shows"),
    membership: t("nav_membership"),
    gifts: t("nav_gifts"),
    fan: t("nav_fan"),
    reviews: t("nav_reviews"),
    contact: t("nav_contact"),
    donate: t("nav_donate"),
    cta: t("nav_cta"),
  };
}

async function Loaded() {
  await connection();
  const t = await getContent();
  return <Navbar labels={labelsFrom(t)} />;
}

export default function NavbarShell() {
  return (
    <Suspense fallback={<Navbar labels={labelsFrom(defaultOf)} />}>
      <Loaded />
    </Suspense>
  );
}