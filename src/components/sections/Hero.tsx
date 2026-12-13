"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type HeroSlide = {
  title: string;
  text: string;
  cta: { label: string; href: string };
  image: { src: string; alt: string; credit: string; focus?: number } | null;
};

const INTERVAL = 20000; // 20 seconds

export default function Hero({
  slides,
  aboutLabel,
  note,
}: {
  slides: HeroSlide[];
  aboutLabel: string;
  note: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [paused, index, slides.length]);

  const slide = slides[index];
  const flipped = index % 2 === 1;

  return (
    <section
      className={`hero ${flipped ? "hero--flip" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-content" key={`content-${index}`}>
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>

        <div className="hero-actions">
          <Link href={slide.cta.href} className="hero-primary">
            {slide.cta.label}
          </Link>
          <Link href="/about" className="hero-secondary">
            {aboutLabel}
          </Link>
        </div>

        <span className="hero-note">{note}</span>
      </div>

      <figure className="hero-visual" key={`visual-${index}`}>
        {slide.image ? (
          <>
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={index === 0}
              quality={75}
              sizes="(max-width: 850px) 100vw, 45vw"
              style={{
                objectFit: "cover",
                objectPosition: `50% ${slide.image.focus ?? 50}%`,
              }}
            />
            {slide.image.credit && (
              <figcaption className="hero-credit">{slide.image.credit}</figcaption>
            )}
          </>
        ) : (
          <div className="hero-placeholder">
            <span>Photograph goes here</span>
          </div>
        )}
      </figure>

      <div className="hero-dots" role="group" aria-label="Choose slide">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? "hero-dot is-active" : "hero-dot"}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}