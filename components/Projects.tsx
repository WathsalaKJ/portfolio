"use client";

import { useState } from "react";

type Project = {
  title: string;
  description: string;
  emoji: string;
  thumbClass: string;
  images?: string[];
  technologies: string[];
  link: string;
  linkText?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Digital Employee Performance Management System (EPMS)",
    description:
      "A role-based performance management system for a logistics company across 25 countries — KPI evaluation, potential-assessment workflows, and a live bell-curve analytics engine scoped by a six-tier org hierarchy.",
    emoji: "📈",
    thumbClass: "thumb-a",
    images: [
      "/pms-login.png",
      ...Array.from(
        { length: 17 },
        (_, index) => `/pms-${String(index + 1).padStart(2, "0")}.png`,
      ),
    ],
    technologies: ["Performance Management", "KPI Analytics"],
    link: "https://github.com/madhusiva19/pms/tree/dev-final",
  },
  {
    title: "The Invite - Digital Wedding and Birthday Invitations",
    description:
      "A digital invitation platform for Sri Lankan weddings and birthdays, with 15 animated templates in English and Sinhala, a customer editor, guest links with WhatsApp sharing, live RSVP tracking, and an admin dashboard.",
    emoji: "💌",
    thumbClass: "thumb-h",
    images: Array.from(
      { length: 7 },
      (_, index) => `/invite-${String(index + 1).padStart(2, "0")}.png`,
    ),
    technologies: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Supabase",
      "Cloudflare",
      "SheetJS",
      "Web Audio API",
    ],
    link: "https://theinvite.lk/",
    linkText: "theinvite.lk",
  },
  {
    title: "SwiftDrop: Parcel Delivery and Courier Management Platform",
    description:
      "A parcel delivery platform with dedicated workspaces for customers, merchants, couriers, dispatchers, and administrators. Parcel updates reach email, signed webhooks, live tracking, and merchant order sync without slowing courier workflows.",
    emoji: "📦",
    thumbClass: "thumb-g",
    images: Array.from(
      { length: 16 },
      (_, index) => `/swiftdrop-${String(index + 1).padStart(2, "0")}.png`,
    ),
    technologies: [
      "Go",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "RabbitMQ",
      "WebSockets",
      "Docker Compose",
      "Nginx",
      "Playwright",
    ],
    link: "https://github.com/Vineth-R/swiftdrop",
  },
  {
    title: "H&A Clothing - E-Commerce and Admin Platform",
    description:
      "A full-stack e-commerce website developed for the H&A Clothing store in Kurunegala, featuring product browsing and search, category navigation, size and colour variants, shopping bag, checkout and PayHere payments, discount promotions, order tracking, inventory management, purchase orders and a complete admin dashboard.",
    emoji: "👗",
    thumbClass: "thumb-i",
    images: Array.from(
      { length: 12 },
      (_, index) => `/ha-clothing-${String(index + 1).padStart(2, "0")}.png`,
    ),
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Knex",
      "Stripe",
    ],
    link: "https://github.com/WathsalaKJ",
  },
  {
    title: "EcoSync - Home Solar Panel Output Forecaster",
    description:
      "A solar-output forecasting platform with a live weather-data pipeline and a Random Forest model trained on real generation data, cutting prediction error from 38.8% to 14.4% MAPE.",
    emoji: "☀️",
    thumbClass: "thumb-b",
    technologies: ["Random Forest", "Weather Data", "Forecasting"],
    link: "https://github.com/PraneepaTharushini/EcoSync/tree/Development",
  },
  {
    title: "Snapense - AI-Powered Expense Tracker",
    description:
      "A full-stack mobile expense tracker with a vision-LLM pipeline that auto-extracts and categorizes receipts, plus scikit-learn anomaly detection for unusual spending.",
    emoji: "💸",
    thumbClass: "thumb-c",
    technologies: ["Mobile App", "Vision LLM", "scikit-learn"],
    link: "https://github.com/WathsalaKJ/snapense",
  },
  {
    title: "PureGuard - IoT-Based Museum Artifact Protection System",
    description:
      "An IoT and embedded-systems project pairing NodeMCU/Arduino hardware with a real-time Firebase cloud app for environmental monitoring and artifact security.",
    emoji: "🛡️",
    thumbClass: "thumb-d",
    images: [
      "/pureguard-login.png",
      "/pureguard-01.png",
      "/pureguard-02.png",
      "/pureguard-03.png",
      "/pureguard-04.png",
    ],
    technologies: ["IoT", "NodeMCU", "Firebase"],
    link: "https://pureguard-9c71a.web.app/",
  },
  {
    title: "SoulBalance - Wellness Blog Platform",
    description:
      "A full-stack wellness blog platform with authentication, blog CRUD via REST API, a rich-text editor with image upload, and a dual guest/authenticated rating system.",
    emoji: "🧘",
    thumbClass: "thumb-e",
    technologies: ["REST API", "Rich Text Editor", "Authentication"],
    link: "https://github.com/WathsalaKJ/wellness-blog",
  },
  {
    title: "This Portfolio",
    description:
      "This personal portfolio site, built with Next.js 15, React 19, TypeScript, and Tailwind CSS v4.",
    emoji: "🌐",
    thumbClass: "thumb-f",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/WathsalaKJ/portfolio",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [activeImage, setActiveImage] = useState(0);

  const showPreviousImage = () => {
    if (!project.images) return;
    setActiveImage((current) =>
      current === 0 ? project.images!.length - 1 : current - 1,
    );
  };

  const showNextImage = () => {
    if (!project.images) return;
    setActiveImage((current) =>
      current === project.images!.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <article className={`projects__card projects__card--${index + 1}`}>
      {project.images ? (
        <div className={`projects__thumb projects__thumb--carousel ${project.thumbClass}`}>
          <span className="projects__thumb-index">
            PROJECT {String(index + 1).padStart(2, "0")}
          </span>
          <img
            className="projects__carousel-image"
            src={project.images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
          />
          <button
            type="button"
            className="projects__carousel-arrow projects__carousel-arrow--previous"
            onClick={showPreviousImage}
            aria-label={`Show previous ${project.title} screenshot`}
          >
            ‹
          </button>
          <button
            type="button"
            className="projects__carousel-arrow projects__carousel-arrow--next"
            onClick={showNextImage}
            aria-label={`Show next ${project.title} screenshot`}
          >
            ›
          </button>
          <div
            className="projects__carousel-dots"
            aria-label={`Choose ${project.title} screenshot`}
          >
            {project.images.map((image, imageIndex) => (
              <button
                type="button"
                key={image}
                className={activeImage === imageIndex ? "is-active" : ""}
                onClick={() => setActiveImage(imageIndex)}
                aria-label={`Show ${project.title} screenshot ${imageIndex + 1}`}
                aria-current={activeImage === imageIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      ) : (
        <a
          className={`projects__thumb ${project.thumbClass}`}
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
        >
          <span className="projects__thumb-index">
            PROJECT {String(index + 1).padStart(2, "0")}
          </span>
          <span className="projects__thumb-icon" aria-hidden="true">
            {project.emoji}
          </span>
          <span className="projects__thumb-glow" aria-hidden="true" />
        </a>
      )}
      <div className="projects__card-content">
        <div className="projects__card-heading">
          <div className="projects__card-title">
            <h3>{project.title}</h3>
            {project.linkText && (
              <a
                className="projects__website-link"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkText}
              </a>
            )}
          </div>
          <a
            className="projects__external"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
            </svg>
          </a>
        </div>
        <ul className="projects__technologies" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

export default function Projects() {
  const leftProjects = PROJECTS.filter((_, index) => index % 2 === 1);
  const rightProjects = PROJECTS.filter((_, index) => index % 2 === 0);

  return (
    <section className="projects" id="projects">
      <div className="projects__layout">
        <div className="projects__column projects__column--left">
          <div className="projects__intro">
            <h2>Showcasing some of my creative work.</h2>
            <p>Here are some projects I&apos;ve worked on.</p>
            <a
              href="https://github.com/WathsalaKJ"
              target="_blank"
              rel="noopener noreferrer"
              className="projects__archive"
            >
              View archive <span aria-hidden="true">→</span>
            </a>
          </div>
          {leftProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={PROJECTS.indexOf(project)}
            />
          ))}
        </div>

        <div className="projects__column projects__column--right">
          {rightProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={PROJECTS.indexOf(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
