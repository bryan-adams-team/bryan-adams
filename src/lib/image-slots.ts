export const IMAGE_SLOTS = [
  { key: "bg_home_about", label: "Background 1: Home and About" },
  { key: "bg_shows_membership", label: "Background 2: Shows and Membership" },
  { key: "bg_fan_reviews", label: "Background 3: Fan experience and Reviews" },
  { key: "bg_contact_donate", label: "Background 4: Contact and Donate" },
  { key: "hero_1", label: "Home banner: slide 1 photo" },
  { key: "hero_2", label: "Home banner: slide 2 photo" },
  { key: "hero_3", label: "Home banner: slide 3 photo" },
  { key: "gallery_1", label: "Home gallery: photo 1 (shown large)" },
  { key: "gallery_2", label: "Home gallery: photo 2" },
  { key: "gallery_3", label: "Home gallery: photo 3" },
  { key: "gallery_4", label: "Home gallery: photo 4" },
  { key: "gallery_5", label: "Home gallery: photo 5" },
  { key: "gallery_6", label: "Home gallery: photo 6" },
  { key: "about", label: "About page header (optional extra photo)" },
  { key: "shows", label: "Shows page header (optional extra photo)" },
  { key: "fan", label: "Fan experience page header (optional extra photo)" },
  { key: "membership", label: "Membership page header (optional extra photo)" },
  { key: "contact", label: "Contact page header (optional extra photo)" },
  { key: "donate", label: "Donate page header (optional extra photo)" },
  { key: "gifts", label: "Gifts page header (optional extra photo)" },
  { key: "reviews", label: "Reviews page header (optional extra photo)" },
  { key: "site_logo", label: "Site logo (navbar and footer)" },
] as const;

export type SlotKey = (typeof IMAGE_SLOTS)[number]["key"];

export function isSlotKey(value: string): value is SlotKey {
  return IMAGE_SLOTS.some((s) => s.key === value);
}

export function imageUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/site-images/${path}`;
}

// Which background photo belongs to which pages (two pages share one photo)
export const BG_SLOTS = [
  "bg_home_about",
  "bg_shows_membership",
  "bg_fan_reviews",
  "bg_contact_donate",
] as const;

export function bgSlotFor(pathname: string): (typeof BG_SLOTS)[number] | null {
  const is = (base: string) => pathname === base || pathname.startsWith(`${base}/`);

  if (pathname === "/" || is("/about")) return "bg_home_about";
  if (is("/shows") || is("/membership")) return "bg_shows_membership";
  if (is("/fan-experience") || is("/reviews")) return "bg_fan_reviews";
  if (is("/contact") || is("/donate") || is("/gifts")) return "bg_contact_donate";
  if (is("/contact") || is("/donate") || is("/gifts") || is("/community")) return "bg_contact_donate";
  return null;
}