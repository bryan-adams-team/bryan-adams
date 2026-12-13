import type { IconType } from "react-icons";
import {
  FaTelegram,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaXTwitter,
  FaLinkedin,
  FaSpotify,
  FaSnapchat,
  FaDiscord,
} from "react-icons/fa6";

const ICONS: { match: string; Icon: IconType }[] = [
  { match: "telegram", Icon: FaTelegram },
  { match: "whatsapp", Icon: FaWhatsapp },
  { match: "facebook", Icon: FaFacebook },
  { match: "instagram", Icon: FaInstagram },
  { match: "tiktok", Icon: FaTiktok },
  { match: "youtube", Icon: FaYoutube },
  { match: "twitter", Icon: FaXTwitter },
  { match: "x.com", Icon: FaXTwitter },
  { match: "linkedin", Icon: FaLinkedin },
  { match: "spotify", Icon: FaSpotify },
  { match: "snapchat", Icon: FaSnapchat },
  { match: "discord", Icon: FaDiscord },
];

export default function PlatformIcon({ name, url }: { name: string; url: string }) {
  const key = `${name} ${url}`.toLowerCase();
  const found = ICONS.find((i) => key.includes(i.match));

  if (found) {
    const { Icon } = found;
    return <Icon className="platform-icon" aria-hidden="true" />;
  }

  // No standard logo (for example Zangi): neutral badge with the first letter
  return (
    <span className="platform-icon platform-fallback" aria-hidden="true">
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}