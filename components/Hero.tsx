"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const photo = photoRef.current;
    if (!photo) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame: number | null = null;

    const updateProgress = () => {
      animationFrame = null;

      const progress = reducedMotion.matches
        ? 0
        : Math.min(
            Math.max(window.scrollY / (window.innerHeight * 0.5), 0),
            1,
          );

      photo.style.setProperty("--look", String(progress));
      photo.style.setProperty("--look-offset", `${-12 * progress}px`);
      photo.style.setProperty("--look-scale", String(1 + 0.03 * progress));
    };

    const scheduleUpdate = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    updateProgress();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero__watermark" aria-hidden="true">
        {"SANDUNI".split("").map((letter, i) => (
          <span key={i} style={{ "--i": i } as React.CSSProperties}>
            {letter}
          </span>
        ))}
      </div>

      <div className="hero__content">
        <div className="hero__tagline">
          <span className="hero__tagline-line" />
          <div>
            <p className="hero__tag-1">
              <strong>Software</strong> Enthusiast
            </p>
            <p className="hero__tag-2">Software Developer</p>
            <p className="hero__tag-3">Design. Code. Create.</p>
          </div>
        </div>

        <div className="hero__photo" ref={photoRef}>
          <Image
            src="/profile-front.png"
            alt="Sanduni Wathsala"
            width={1536}
            height={1024}
            priority
          />
          <Image
            src="/profile-down.png"
            alt=""
            aria-hidden="true"
            width={1536}
            height={1024}
          />
        </div>
      </div>

      <div className="hero__name-badge">SANDUNI</div>
    </section>
  );
}
