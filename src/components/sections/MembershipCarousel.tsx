"use client";

import { useEffect, useRef, useState } from "react";

export type CarouselTier = { id: string; name: string; price: string; sample: boolean };

const BACKGROUNDS = [
  "linear-gradient(135deg,#2b2417 0%,#141414 55%,#3b2f19 100%)",
  "linear-gradient(135deg,#1c1c1c 0%,#101010 50%,#4a3b20 100%)",
  "linear-gradient(135deg,#3a2f1a 0%,#171717 60%,#26200f 100%)",
  "linear-gradient(135deg,#4d3d1f 0%,#191919 55%,#2a2315 100%)",
  "linear-gradient(135deg,#25201a 0%,#121212 55%,#43361d 100%)",
  "linear-gradient(135deg,#322a18 0%,#161616 60%,#3d3019 100%)",
];

const LAYERS = [-1.47, -0.73, 0, 0.73, 1.47];

export default function MembershipCarousel({ tiers }: { tiers: CarouselTier[] }) {
  const count = tiers.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progress = useRef(0);
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [size, setSize] = useState({ w: 300, h: 188 });

  // Mouse tilt target
  useEffect(() => {
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const onMove = (e: MouseEvent) => {
      mouse.current.tx = clamp((e.clientX - window.innerWidth / 2) / (window.innerWidth / 2));
      mouse.current.ty = clamp((e.clientY - window.innerHeight / 2) / (window.innerHeight / 2));
    };
    const onLeave = () => {
      mouse.current.tx = 0;
      mouse.current.ty = 0;
    };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Card size follows the stage size
  useEffect(() => {
    const onResize = () => {
      const el = stageRef.current;
      if (!el) return;
      let w = Math.round(el.clientWidth * 0.16 + 130);
      w = Math.round(w * Math.min(1, Math.max(0.65, el.clientHeight / 700)));
      w = Math.min(336, Math.max(170, w));
      setSize({ w, h: Math.round(w / 1.5925) });
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Animation loop
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const D = 1350;
    const gap = 36;
    const peek = -55;
    let frame = 0;

    const tick = () => {
      const stage = stageRef.current;
      if (stage && count > 0) {
        const h = stage.clientHeight;
        const cardH = size.h;

        if (!reduce) progress.current += 0.0016;

        const m = mouse.current;
        m.x += (m.tx - m.x) * 0.08;
        m.y += (m.ty - m.y) * 0.08;

        const rounded = Math.round(progress.current);
        const diff = progress.current - rounded;
        const eased = (Math.sign(diff) * Math.pow(Math.abs(diff) * 2, 4.2)) / 2;
        const active = rounded + eased;

        for (let i = 0; i < count; i++) {
          const card = cardRefs.current[i];
          if (!card) continue;

          let offset = i - active;
          const half = count / 2;
          while (offset > half) offset -= count;
          while (offset < -half) offset += count;

          const abs = Math.abs(offset);
          const sign = Math.sign(offset);

          if (abs > 2.001) {
            card.style.visibility = "hidden";
            continue;
          }
          card.style.visibility = "visible";

          let y = 0;
          let z = 0;
          let rot = 0;

          if (abs <= 1) {
            const e = abs * abs * (3 - 2 * abs);
            y = -sign * (e * (cardH + gap));
            z = 400 + e * (220 - 400);
            rot = e * 132;
          } else {
            const t = abs - 1;
            const e = t * t * (3 - 2 * t);
            const zEnd = -60;
            const sEnd = D / (D - zEnd);
            const yEnd = (h / 2 - peek) / sEnd - cardH / 2;
            const yStart = cardH + gap;
            y = -sign * (yStart + e * (yEnd - yStart));
            z = 220 + e * (zEnd - 220);
            rot = 132 + e * (175 - 132);
          }

          const centre = Math.max(0, 1 - abs);
          const rotX = -sign * rot + -m.y * 12 * centre;
          const rotY = m.x * 15 * centre;

          card.style.zIndex = Math.round(z).toString();
          card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(-3deg)`;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [size.h, count]);

  return (
    <section className="mcar-stage" ref={stageRef} aria-label="Membership tier cards">
      <div className="mcar-scene">
        <div className="mcar-origin" style={{ width: size.w, height: size.h }}>
          {tiers.map((tier, i) => {
            const bg = BACKGROUNDS[i % BACKGROUNDS.length];
            return (
              <div
                key={tier.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="mcar-card"
                style={{ width: size.w, height: size.h }}
              >
                {LAYERS.map((z, layer) => {
                  const isBack = layer === 0;
                  const isFront = layer === LAYERS.length - 1;

                  if (!isFront && !isBack) {
                    return (
                      <div
                        key={layer}
                        className="mcar-layer mcar-edge"
                        style={{ transform: `translateZ(${z}px)` }}
                      />
                    );
                  }

                  if (isFront) {
                    return (
                      <div
                        key={layer}
                        className="mcar-layer mcar-face"
                        style={{
                          background: bg,
                          fontSize: size.w / 20,
                          transform: `translateZ(${z}px)`,
                        }}
                      >
                        <div className="mcar-top">
                          <span className="mcar-name">{tier.name}</span>
                          <span className="mcar-tag">{tier.price || "Independent fan community"}</span>
                        </div>
                        <div className="mcar-chip" />
                        {tier.sample && <span className="mcar-sample">Sample tier</span>}
                        <div className="mcar-rings">
                          <span />
                          <span />
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={layer}
                      className="mcar-layer mcar-face"
                      style={{
                        background: bg,
                        fontSize: size.w / 20,
                        transform: `translateZ(${z}px) rotateX(180deg)`,
                      }}
                    >
                      <div className="mcar-stripe" />
                      <div className="mcar-back-text">
                        <span>Member no. {String(i + 1).padStart(4, "0")}</span>
                        <span>Benefits are listed below the cards.</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}