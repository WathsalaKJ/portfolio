"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function Hero() {
  const lookingDownRef = useRef(false);
  const displayedDownRef = useRef(false);
  const [displayedDown, setDisplayedDown] = useState(false);

  useLayoutEffect(() => {
    const initialLookingDown = window.scrollY > 80;
    lookingDownRef.current = initialLookingDown;
    displayedDownRef.current = initialLookingDown;
    setDisplayedDown(initialLookingDown);
  }, []);

  useEffect(() => {
    let animationFrame: number | null = null;

    const updateLookingDown = () => {
      animationFrame = null;
      const scrollY = window.scrollY;
      const nextLookingDown = lookingDownRef.current
        ? scrollY >= 20
        : scrollY > 80;

      if (nextLookingDown === lookingDownRef.current) return;

      lookingDownRef.current = nextLookingDown;
      if (displayedDownRef.current !== nextLookingDown) {
        displayedDownRef.current = nextLookingDown;
        setDisplayedDown(nextLookingDown);
      }
    };

    const scheduleUpdate = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updateLookingDown);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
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

        <div className="hero__photo">
          <Image
            className={`hero__photo-image${displayedDown ? "" : " is-visible"}`}
            src="/profile-front.png"
            alt="Sanduni Wathsala looking at the camera"
            aria-hidden={displayedDown}
            width={1536}
            height={1024}
            sizes="(max-width: 640px) 96vw, 1000px"
            priority
          />
          <Image
            className={`hero__photo-image${displayedDown ? " is-visible" : ""}`}
            src="/profile-down.png"
            alt="Sanduni Wathsala looking down"
            aria-hidden={!displayedDown}
            width={1536}
            height={1024}
            sizes="(max-width: 640px) 96vw, 1000px"
            priority
          />
        </div>
      </div>

      <div className="hero__name-badge">SANDUNI</div>
    </section>
  );
}
