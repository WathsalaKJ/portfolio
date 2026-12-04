import Image from "next/image";

export default function Hero() {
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
            className="hero__photo-image"
            src="/profile-front.png"
            alt="Sanduni Wathsala looking at the camera"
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
