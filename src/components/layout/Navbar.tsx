"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

export type NavLabels = {
  brand: string;
  tagline: string;
  home: string;
  about: string;
  shows: string;
  membership: string;
  gifts: string;
  fan: string;
  reviews: string;
  contact: string;
  donate: string;
  cta: string;
};

type NavLink = { href: string; label: string };

type ItemsProps = { links: NavLink[]; onNavigate: () => void };

function PlainItems({ links, onNavigate }: ItemsProps) {
  return (
    <>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} onClick={onNavigate}>
            {link.label}
          </Link>
        </li>
      ))}
    </>
  );
}

function ActiveItems({ links, onNavigate }: ItemsProps) {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </>
  );
}

export default function Navbar({ labels }: { labels: NavLabels }) {
  const [open, setOpen] = useState(false);

  const links: NavLink[] = [
    { href: "/", label: labels.home },
    { href: "/about", label: labels.about },
    { href: "/shows", label: labels.shows },
    { href: "/membership", label: labels.membership },
    { href: "/gifts", label: labels.gifts },
    { href: "/fan-experience", label: labels.fan },
    { href: "/reviews", label: labels.reviews },
    { href: "/contact", label: labels.contact },
    { href: "/donate", label: labels.donate },
  ];

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main">
        <Link href="/" className="brand" onClick={close}>
          {labels.brand}
          <small>{labels.tagline}</small>
        </Link>

        <ul id="nav-links" className="nav-links" data-open={open}>
          <Suspense fallback={<PlainItems links={links} onNavigate={close} />}>
            <ActiveItems links={links} onNavigate={close} />
          </Suspense>

          <li className="nav-cta-item">
            <Link href="/community" className="nav-cta" onClick={close}>
              {labels.cta}
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
    </header>
  );
}