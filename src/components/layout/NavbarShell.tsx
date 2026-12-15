import { Suspense } from "react";
import { connection } from "next/server";
import Navbar, { type NavLabels } from "./Navbar";
import { getContent } from "@/lib/content";
import { getSlotImage } from "@/lib/site-images";
import { defaultOf, type ContentKey } from "@/lib/content-defaults";

function labelsFrom(t: (key: ContentKey) => string, logoUrl: string | null): NavLabels {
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
    logoUrl,
    showName: t("brand_show_name").trim().toLowerCase() !== "no",
  };
}

async function Loaded() {
  await connection();
  const [t, logo] = await Promise.all([getContent(), getSlotImage("site_logo")]);
  return <Navbar labels={labelsFrom(t, logo?.url ?? null)} />;
}

export default function NavbarShell() {
  return (
    <Suspense fallback={<Navbar labels={labelsFrom(defaultOf, null)} />}>
      <Loaded />
    </Suspense>
  );
}