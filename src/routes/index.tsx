import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CircleDot,
  Clock3,
  HandHeart,
  HeartHandshake,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Ruler,
  Waves,
  X,
} from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { company, mapEmbedUrl, mapsUrl, whatsappUrl } from "@/client/company";
import { images } from "@/client/images";
import { seo } from "@/client/seo";
import { themeCssVariables } from "@/config/theme";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { name: "keywords", content: seo.keywords.join(", ") },
      { property: "og:title", content: seo.openGraph.title },
      { property: "og:description", content: seo.openGraph.description },
      { property: "og:type", content: seo.openGraph.type },
      { property: "og:image", content: seo.openGraph.image },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: seo.canonical }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(seo.schema) }],
  }),
  component: Home,
});

const icons = [Target, Sparkles, ShieldCheck, HeartHandshake];
const bodyServiceIcons = [Waves, HandHeart, Ruler, CircleDot, Sparkles, HeartHandshake];
type LightboxState = { images: string[]; index: number; alt: string };

function Brand() {
  return (
    <span className="brand">
      <strong>{company.brand.primary}</strong>
      <small>{company.brand.secondary}</small>
    </span>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const isLightboxOpen = lightbox !== null;
  const pageRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const finalCtaRef = useRef<HTMLElement>(null);
  const treatmentGridRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const lightboxPointerStart = useRef<number | null>(null);
  const lightboxClosingRef = useRef(false);

  useEffect(() => {
    if (!treatmentGridRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".treatment",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "power2.out" },
      );
    }, treatmentGridRef);

    return () => context.revert();
  }, [tab]);

  useEffect(() => {
    if (!pageRef.current) return;

    let media: gsap.MatchMedia | undefined;
    let removeListeners: Array<() => void> = [];
    const context = gsap.context(() => {
      media = gsap.matchMedia();
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      const reveal = (targets: string, trigger: string, options: gsap.TweenVars = {}) =>
        gsap.from(targets, {
          autoAlpha: 0,
          y: 34,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          ...options,
          scrollTrigger: { trigger, start: "top 80%", once: true },
        });

      const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTimeline
        .fromTo(
          ".hero-image",
          { autoAlpha: 0, scale: 1.1 },
          { autoAlpha: 1, scale: 1, duration: 1.35 },
        )
        .from("header", { autoAlpha: 0, y: -16, duration: 0.55 }, 0.12)
        .from(
          ".hero-copy .demo-notice, .hero-copy .eyebrow",
          { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.08 },
          0.42,
        )
        .from(
          ".hero-copy h1",
          { autoAlpha: 0, y: 64, clipPath: "inset(0 0 100% 0)", duration: 0.9 },
          0.55,
        )
        .from(".hero-copy > p", { autoAlpha: 0, y: 22, duration: 0.58 }, 1.02)
        .from(".hero-copy .actions > *", { autoAlpha: 0, y: 16, duration: 0.42, stagger: 0.1 }, 1.2)
        .from(
          ".hero-highlights span",
          { autoAlpha: 0, y: 12, duration: 0.35, stagger: 0.08 },
          1.38,
        );

      gsap.to(".hero-image", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
      });

      reveal(".about-copy", ".about", { x: 28, y: 0 });
      gsap.from(".about-visual", {
        autoAlpha: 0,
        clipPath: "inset(0 0 100% 0)",
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about", start: "top 78%", once: true },
      });
      gsap.from(".about-visual img", {
        scale: 1.12,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about", start: "top 78%", once: true },
      });

      reveal(".differentials .section-heading", ".differentials");
      reveal(".differentials .card", ".cards", {
        y: 28,
        scale: 0.985,
        duration: 0.72,
        stagger: 0.09,
      });
      reveal(".treatments .section-heading, .tabs", ".treatments", {
        y: 24,
        duration: 0.72,
        stagger: 0.08,
      });
      reveal(".results .section-heading", ".results");
      reveal(".result-card", ".result-gallery", {
        y: 24,
        scale: 0.98,
        duration: 0.72,
        stagger: 0.08,
      });
      reveal(".clinic-copy", ".clinic", { x: -28, y: 0 });
      reveal(".clinic-gallery", ".clinic", { x: 28, y: 0 });
      reveal(".journey .section-heading", ".journey");
      reveal(".journey article", ".journey-grid", { y: 28, duration: 0.72, stagger: 0.08 });
      reveal(".instagram > *", ".instagram", { y: 22, duration: 0.65, stagger: 0.1 });
      reveal(".contact-panel", ".contact", { x: -24, y: 0 });
      reveal(".map-embed", ".contact", { x: 24, y: 0 });
      reveal(".social-proof span", ".social-proof", { y: 14, duration: 0.5, stagger: 0.06 });
      reveal(".demo-disclosure > *", ".demo-disclosure", { y: 18, duration: 0.6, stagger: 0.08 });

      if (finalCtaRef.current) {
        gsap.from(".final-cta-content > *", {
          autoAlpha: 0,
          y: 28,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: finalCtaRef.current, start: "top 78%", once: true },
        });
      }

      gsap.from(".site-footer", {
        autoAlpha: 0,
        y: 26,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: ".site-footer", start: "top 88%", once: true },
      });
      gsap.from(".footer-grid > *", {
        autoAlpha: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".site-footer", start: "top 84%", once: true },
      });

      if (headerRef.current) {
        ScrollTrigger.create({
          start: 80,
          onEnter: () =>
            gsap.to(headerRef.current, {
              boxShadow: "0 10px 30px rgba(56,45,49,.1)",
              duration: 0.3,
            }),
          onLeaveBack: () =>
            gsap.to(headerRef.current, { boxShadow: "0 0 0 rgba(56,45,49,0)", duration: 0.3 }),
        });
      }

      media.add("(min-width: 1001px)", () => {
        gsap.to(".clinic-gallery img", {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: ".clinic", start: "top bottom", end: "bottom top", scrub: 0.7 },
        });
      });

      const interactiveElements = gsap.utils.toArray<HTMLElement>(
        ".button, .card, .treatment, .result-card, .social-icon, .lightbox-trigger",
      );
      removeListeners = interactiveElements.map((element) => {
        const onEnter = () =>
          gsap.to(element, { y: -5, scale: 1.01, duration: 0.28, ease: "power2.out" });
        const onLeave = () =>
          gsap.to(element, { y: 0, scale: 1, duration: 0.32, ease: "power2.out" });
        const onDown = () => gsap.to(element, { scale: 0.98, duration: 0.14, ease: "power2.out" });
        const onUp = () => gsap.to(element, { scale: 1.01, duration: 0.18, ease: "power2.out" });
        element.addEventListener("mouseenter", onEnter);
        element.addEventListener("mouseleave", onLeave);
        element.addEventListener("mousedown", onDown);
        element.addEventListener("mouseup", onUp);
        return () => {
          element.removeEventListener("mouseenter", onEnter);
          element.removeEventListener("mouseleave", onLeave);
          element.removeEventListener("mousedown", onDown);
          element.removeEventListener("mouseup", onUp);
        };
      });
    }, pageRef);

    return () => {
      removeListeners.forEach((remove) => remove());
      media?.revert();
      context.revert();
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !window.matchMedia("(max-width: 1000px)").matches) return;

    const links = nav.querySelectorAll("a");
    if (menuOpen) {
      const timeline = gsap.timeline();
      timeline
        .set(nav, { display: "flex" })
        .fromTo(
          nav,
          { autoAlpha: 0, y: -12 },
          { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" },
        )
        .fromTo(
          links,
          { autoAlpha: 0, x: -12 },
          { autoAlpha: 1, x: 0, duration: 0.28, stagger: 0.06, ease: "power2.out" },
          "<0.08",
        );
      return () => {
        timeline.kill();
      };
    }

    if (gsap.getProperty(nav, "display") !== "none") {
      const timeline = gsap.timeline({ onComplete: () => gsap.set(nav, { display: "none" }) });
      timeline
        .to(links, { autoAlpha: 0, x: -8, duration: 0.15, stagger: 0.03, ease: "power2.in" })
        .to(nav, { autoAlpha: 0, y: -8, duration: 0.2, ease: "power2.in" }, "<");
      return () => {
        timeline.kill();
      };
    }
  }, [menuOpen]);

  const openLightbox = (imageList: readonly string[], index: number, alt: string) => {
    lightboxClosingRef.current = false;
    setLightbox({ images: [...imageList], index, alt });
  };

  const navigateLightbox = (direction: number) => {
    setLightbox((current) => {
      if (!current || current.images.length < 2) return current;
      return {
        ...current,
        index: (current.index + direction + current.images.length) % current.images.length,
      };
    });
  };

  const closeLightbox = () => {
    if (!lightboxRef.current || lightboxClosingRef.current) return;
    lightboxClosingRef.current = true;
    const content = lightboxRef.current.querySelector(".lightbox-content");
    gsap
      .timeline({ onComplete: () => setLightbox(null) })
      .to(content, { autoAlpha: 0, scale: 0.96, duration: 0.18, ease: "power2.in" })
      .to(lightboxRef.current, { autoAlpha: 0, duration: 0.18, ease: "power2.in" }, 0);
  };

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") navigateLightbox(-1);
      if (event.key === "ArrowRight") navigateLightbox(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    const frame = window.requestAnimationFrame(() => {
      if (!lightboxRef.current) return;
      gsap.set(lightboxRef.current.querySelector(".lightbox-content"), { autoAlpha: 1 });
      gsap
        .timeline()
        .fromTo(
          lightboxRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.24, ease: "power2.out" },
        )
        .fromTo(
          lightboxRef.current.querySelector(".lightbox-content"),
          { autoAlpha: 0, scale: 0.96 },
          { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power3.out" },
          0,
        );
      lightboxCloseRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!lightboxRef.current || !lightbox) return;
    gsap.fromTo(
      lightboxRef.current.querySelector(".lightbox-image"),
      { autoAlpha: 0, scale: 0.985 },
      { autoAlpha: 1, scale: 1, duration: 0.24, ease: "power2.out" },
    );
  }, [lightbox?.index]);

  const services = company.services.categories[tab];
  return (
    <div ref={pageRef} style={themeCssVariables}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="demo-banner" role="status">
        {company.template.demoNotice}
      </div>
      <header ref={headerRef}>
        <a href="#inicio" aria-label={company.header.homeLabel}>
          <Brand />
        </a>
        <nav ref={navRef} aria-label={company.header.navigationLabel}>
          {company.navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={whatsappUrl()}>
          {company.header.action}
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? company.header.closeMenuLabel : company.header.openMenuLabel}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section id="inicio" className="hero">
          <img
            className="hero-image lightbox-trigger"
            src={images.hero.genericWellness}
            alt={company.hero.imageAlt}
            width="1824"
            height="1023"
            fetchPriority="high"
            role="button"
            tabIndex={0}
            onClick={() => openLightbox([images.hero.genericWellness], 0, company.hero.imageAlt)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ")
                openLightbox([images.hero.genericWellness], 0, company.hero.imageAlt);
            }}
          />
          <div className="hero-overlay" />
          <div className="hero-copy">
            <span className="demo-notice">{company.template.demoNotice}</span>
            <span className="eyebrow">{company.hero.eyebrow}</span>
            <h1>{company.hero.title}</h1>
            <p>{company.hero.description}</p>
            <div className="actions">
              <a className="button primary" href={whatsappUrl()}>
                {company.hero.primaryAction}
                <ArrowRight />
              </a>
              <a className="button glass" href="#servicos">
                {company.hero.secondaryAction}
              </a>
            </div>
            <div className="hero-highlights">
              {company.hero.highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="section about">
          <div className="about-visual reveal">
            <img
              src={images.about.genericProfessional}
              className="lightbox-trigger"
              alt={company.about.imageAriaLabel}
              loading="lazy"
              role="button"
              tabIndex={0}
              onClick={() =>
                openLightbox([images.about.genericProfessional], 0, company.about.imageAriaLabel)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ")
                  openLightbox([images.about.genericProfessional], 0, company.about.imageAriaLabel);
              }}
            />
          </div>
          <div className="about-copy reveal">
            <span className="eyebrow dark">{company.about.eyebrow}</span>
            <h2>{company.about.title}</h2>
            {company.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a className="text-link" href={whatsappUrl()}>
              {company.about.action} <ArrowRight />
            </a>
          </div>
        </section>

        <section className="section differentials">
          <div className="section-heading reveal">
            <span className="eyebrow dark">{company.differentialsSection.eyebrow}</span>
            <h2>{company.differentialsSection.title}</h2>
          </div>
          <div className="cards">
            {company.differentials.map(([title, description], i) => {
              const Icon = icons[i];
              return (
                <article className="card reveal" key={title}>
                  <Icon />
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="servicos" className="section treatments">
          <div className="section-heading centered reveal">
            <span className="eyebrow dark">{company.services.eyebrow}</span>
            <h2>{company.services.title}</h2>
            <p>{company.services.description}</p>
          </div>
          <div className="tabs" role="tablist">
            {company.services.categories.map((cat, i) => (
              <button
                role="tab"
                aria-selected={tab === i}
                className={tab === i ? "active" : ""}
                onClick={() => setTab(i)}
                key={cat.label}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="treatment-grid" ref={treatmentGridRef}>
            {services.items.map(([name, description], i) => (
              <article className="treatment reveal" key={`${tab}-${name}`}>
                <div className={`treatment-art art-${(i % 3) + 1}`} aria-hidden="true">
                  {(() => {
                    const ServiceIcon = tab === 1 ? bodyServiceIcons[i] : Sparkles;
                    return <ServiceIcon />;
                  })()}
                </div>
                <div>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <a href={whatsappUrl(company.messages.service(name))}>
                    {company.services.itemAction} <ArrowRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {company.features.gallery && (
          <section id="galeria" className="section results">
            <div className="section-heading reveal">
              <span className="eyebrow">{company.gallery.eyebrow}</span>
              <h2>{company.gallery.title}</h2>
              <p>{company.gallery.description}</p>
            </div>
            <div className="result-gallery reveal">
              {images.gallery.results.map((image, index) => (
                <figure key={image} className="result-card">
                  <img
                    src={image}
                    className="lightbox-trigger"
                    alt={`${company.gallery.cardLabel} ${index + 1}`}
                    loading="lazy"
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      openLightbox(
                        images.gallery.results,
                        index,
                        `${company.gallery.cardLabel} ${index + 1}`,
                      )
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ")
                        openLightbox(
                          images.gallery.results,
                          index,
                          `${company.gallery.cardLabel} ${index + 1}`,
                        );
                    }}
                  />
                  <figcaption>{company.gallery.cardLabel}</figcaption>
                </figure>
              ))}
            </div>
            <small>{company.gallery.disclaimer}</small>
          </section>
        )}

        <section id="espaco" className="section clinic">
          <div className="clinic-copy reveal">
            <span className="eyebrow dark">{company.space.eyebrow}</span>
            <h2>{company.space.title}</h2>
            <p>{company.space.description}</p>
          </div>
          <div className="clinic-gallery reveal">
            <img
              src={images.cta.genericInterior}
              className="lightbox-trigger"
              alt={company.space.videoLabel}
              loading="lazy"
              role="button"
              tabIndex={0}
              onClick={() =>
                openLightbox(
                  [images.cta.genericInterior, ...images.space.features],
                  0,
                  company.space.videoLabel,
                )
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ")
                  openLightbox(
                    [images.cta.genericInterior, ...images.space.features],
                    0,
                    company.space.videoLabel,
                  );
              }}
            />
            {company.space.items.map(([title, description], index) => (
              <div
                key={title}
                className="space-feature lightbox-trigger"
                style={{
                  backgroundImage: `linear-gradient(90deg, rgba(56,45,49,.7), rgba(56,45,49,.18)), url(${images.space.features[index]})`,
                }}
                role="button"
                tabIndex={0}
                onClick={() =>
                  openLightbox(
                    [images.cta.genericInterior, ...images.space.features],
                    index + 1,
                    title,
                  )
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ")
                    openLightbox(
                      [images.cta.genericInterior, ...images.space.features],
                      index + 1,
                      title,
                    );
                }}
              >
                <strong>{title}</strong>
                <small>{description}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="section journey">
          <div className="section-heading centered reveal">
            <span className="eyebrow dark">{company.journey.eyebrow}</span>
            <h2>{company.journey.title}</h2>
          </div>
          <div className="journey-grid">
            {company.journey.items.map(([title, description], i) => (
              <article className="reveal" key={title}>
                <span>{i + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="instagram section">
          <FaInstagram aria-hidden="true" />
          <div>
            <h2>{company.instagram.title}</h2>
            <p>{company.instagram.description}</p>
          </div>
          <a
            className="button outline"
            href={company.contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            {company.instagram.action}
          </a>
        </section>

        <section
          ref={finalCtaRef}
          className="final-cta section"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(111,48,77,.88), rgba(111,48,77,.48)), url(${images.cta.genericInterior})`,
          }}
        >
          <div className="final-cta-content">
            <span className="eyebrow">{company.cta.eyebrow}</span>
            <h2>{company.cta.title}</h2>
            <p>{company.cta.description}</p>
            <a className="button light" href={whatsappUrl()}>
              <FaWhatsapp aria-hidden="true" />
              {company.cta.action}
            </a>
          </div>
        </section>

        <section id="contato" className="section contact">
          <div className="contact-panel reveal">
            <span className="eyebrow dark">{company.contactSection.eyebrow}</span>
            <h2>{company.shortName}</h2>
            <div className="contact-details">
              <div className="contact-detail">
                <Building2 aria-hidden="true" />
                <div>
                  <strong>{company.contactSection.addressLabel}</strong>
                  <address>
                    {company.address.building}
                    <br />
                    {company.address.street} • {company.address.suite}
                    <br />
                    {company.address.city} – {company.address.state}
                  </address>
                </div>
              </div>
              <div className="contact-detail">
                <Phone aria-hidden="true" />
                <div>
                  <strong>{company.contactSection.whatsappLabel}</strong>
                  <a href={whatsappUrl()}>{company.contact.whatsappDisplay}</a>
                </div>
              </div>
              <div className="contact-detail">
                <Clock3 aria-hidden="true" />
                <div>
                  <strong>{company.contactSection.hoursLabel}</strong>
                  {company.hours.map(([day, hour]) => (
                    <p key={day}>
                      {day}: <span>{hour}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <div className="contact-actions">
              <a
                className="button primary"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                {company.contactSection.primaryAction}
              </a>
              <a
                className="button outline"
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin aria-hidden="true" />
                {company.contactSection.secondaryAction}
              </a>
            </div>
          </div>
          <div className="map-embed reveal">
            <iframe
              title={company.contactSection.mapTitle}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        <section className="social-proof" aria-label={company.socialProof.ariaLabel}>
          <span className="social-stars" aria-label={company.socialProof.starsLabel}>
            ★★★★★
          </span>
          {company.socialProof.items.map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </section>
      </main>

      <aside className="demo-disclosure">
        <strong>{company.template.demoNotice}</strong>
        <p>{company.template.disclosure}</p>
      </aside>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>{company.footer.description}</p>
            <div className="footer-socials">
              <a
                className="social-icon"
                href={`https://wa.me/${company.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={company.footer.whatsappAriaLabel}
              >
                <FaWhatsapp aria-hidden="true" />
              </a>
              <a
                className="social-icon"
                href={company.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={company.footer.instagramAriaLabel}
              >
                <FaInstagram aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="footer-column">
            <strong>{company.footer.navigationTitle}</strong>
            {company.navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer-column">
            <strong>{company.footer.contactTitle}</strong>
            <a
              href={`https://wa.me/${company.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {company.contact.whatsappDisplay}
            </a>
            <a href={company.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
              {company.contact.instagramHandle}
            </a>
            <address>
              {company.address.street}
              <br />
              {company.address.suite}
              <br />
              {company.address.city} – {company.address.state}
            </address>
          </div>
          <div className="footer-column footer-booking">
            <strong>{company.footer.ctaTitle}</strong>
            <p>{company.footer.ctaDescription}</p>
            <a
              className="button footer-button"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" />
              {company.footer.ctaAction}
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            {company.footer.copyright} • {company.template.demoNotice}
          </span>
          <a href="/politica-de-privacidade">{company.footer.privacyLabel}</a>
        </div>
      </footer>

      <a
        className="whatsapp social-icon"
        href={`https://wa.me/${company.contact.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={company.footer.whatsappAriaLabel}
      >
        <FaWhatsapp aria-hidden="true" />
      </a>

      {lightbox && (
        <div
          ref={lightboxRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
          onPointerDown={(event) => {
            lightboxPointerStart.current = event.clientX;
          }}
          onPointerUp={(event) => {
            const start = lightboxPointerStart.current;
            lightboxPointerStart.current = null;
            if (start === null || lightbox.images.length < 2) return;
            const distance = event.clientX - start;
            if (Math.abs(distance) > 48) navigateLightbox(distance > 0 ? -1 : 1);
          }}
        >
          <div className="lightbox-content" onMouseDown={(event) => event.stopPropagation()}>
            <button
              ref={lightboxCloseRef}
              type="button"
              className="lightbox-close"
              aria-label="Fechar imagem ampliada"
              onClick={closeLightbox}
            >
              <X aria-hidden="true" />
            </button>
            <img
              className="lightbox-image"
              src={lightbox.images[lightbox.index]}
              alt={lightbox.alt}
            />
            {lightbox.images.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav lightbox-previous"
                  aria-label="Imagem anterior"
                  onClick={() => navigateLightbox(-1)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  aria-label="Próxima imagem"
                  onClick={() => navigateLightbox(1)}
                >
                  ›
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const CSS = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font-family:var(--body);font-size:16px}a{color:inherit;text-decoration:none}button{font:inherit}h1,h2,h3,p{margin-top:0}h1,h2,h3{font-family:var(--display);font-weight:500}header{position:fixed;z-index:50;top:0;left:0;right:0;height:82px;padding:0 5vw;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;background:rgba(255,249,250,.9);backdrop-filter:blur(18px);border-bottom:1px solid rgba(111,48,77,.1)}.brand{display:inline-flex;flex-direction:column;line-height:1}.brand strong{font-family:var(--display);font-size:22px;letter-spacing:.08em}.brand small{font-size:7px;letter-spacing:.25em;margin-top:7px}nav{display:flex;gap:26px;font-size:12px;text-transform:uppercase;letter-spacing:.08em}nav a:hover{color:var(--pink-deep)}.header-cta{justify-self:end;padding:13px 18px;border-radius:99px;background:var(--wine);color:white;font-size:11px;text-transform:uppercase;letter-spacing:.08em}.menu-button{display:none;border:0;background:none}.hero{min-height:100svh;position:relative;display:flex;align-items:flex-end;overflow:hidden;padding:160px 7vw 90px;color:white}.hero video,.hero-overlay{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hero video{transform:scale(1.025);animation:heroZoom 16s ease-in-out infinite alternate}.hero-overlay{background:linear-gradient(90deg,rgba(56,45,49,.82) 0%,rgba(111,48,77,.48) 48%,rgba(56,45,49,.12) 100%)}.hero-copy{position:relative;z-index:2;max-width:760px}.eyebrow{text-transform:uppercase;letter-spacing:.22em;font-size:11px;color:var(--pink-light)}.eyebrow.dark{color:var(--pink-deep)}h1{font-size:clamp(50px,6.3vw,92px);line-height:.95;margin:25px 0}.hero-copy>p{font-size:clamp(16px,1.4vw,20px);line-height:1.75;max-width:650px;color:rgba(255,255,255,.85)}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}.button{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:15px 22px;border-radius:99px;font-size:12px;font-weight:700;letter-spacing:.04em}.button svg,.text-link svg,.treatment a svg{width:16px}.primary{background:var(--pink);color:white}.glass{border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.09)}.outline{border:1px solid var(--pink-deep);color:var(--pink-deep)}.light{background:white;color:var(--wine)}.hero-highlights{display:flex;gap:22px;margin-top:44px;font-size:11px;text-transform:uppercase;letter-spacing:.1em}.hero-highlights span+span{border-left:1px solid rgba(255,255,255,.35);padding-left:22px}.section{padding:110px 7vw}.about{display:grid;grid-template-columns:.9fr 1.1fr;gap:9vw;align-items:center}.about-visual{min-height:620px;border-radius:180px 180px var(--radius-lg) var(--radius-lg);background:linear-gradient(145deg,var(--pink-light),var(--bg-2));display:grid;place-items:center;box-shadow:var(--shadow)}.about-visual div{text-align:center;color:var(--pink-deep)}.about-visual span,.about-visual small{display:block}.about-visual span{font-family:var(--display);font-size:28px}.about-visual small{max-width:220px;margin-top:10px}.about-copy h2,.section-heading h2,.clinic-copy h2,.contact h2{font-size:clamp(40px,5vw,66px);line-height:1;margin:18px 0 28px}.about-copy p,.section-heading p,.clinic-copy p,.contact p,address{line-height:1.8;color:var(--muted)}.text-link,.treatment a{display:inline-flex;align-items:center;gap:8px;color:var(--pink-deep);font-weight:700;font-size:12px;margin-top:18px}.differentials{background:var(--bg-2)}.section-heading{max-width:720px;margin-bottom:55px}.section-heading.centered{text-align:center;margin-left:auto;margin-right:auto}.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.card{position:relative;padding:34px 28px;background:white;border-radius:var(--radius-sm);box-shadow:0 12px 35px rgba(111,48,77,.06)}.card svg{color:var(--pink);width:26px}.card>span{position:absolute;right:24px;top:24px;color:var(--pink-light);font-family:var(--display);font-size:26px}.card h3,.treatment h3,.journey h3{font-size:25px;margin:32px 0 12px}.card p,.treatment p,.journey p{color:var(--muted);font-size:14px;line-height:1.7}.treatments{background:white}.tabs{display:flex;justify-content:center;gap:10px;margin-bottom:35px}.tabs button{border:1px solid var(--pink-light);background:white;color:var(--wine);padding:12px 28px;border-radius:99px;cursor:pointer}.tabs button.active{background:var(--wine);color:white}.treatment-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}.treatment{display:grid;grid-template-columns:160px 1fr;min-height:240px;border-radius:var(--radius-sm);overflow:hidden;background:var(--bg);border:1px solid var(--pink-light)}.treatment-art{display:grid;place-items:center;background:linear-gradient(145deg,var(--pink-light),var(--bg-2));color:var(--pink-deep)}.art-2{background:linear-gradient(145deg,#ead7dc,var(--pink-light))}.art-3{background:linear-gradient(145deg,var(--bg-2),#efd8cb)}.treatment-art svg{width:38px;height:38px}.treatment>div:last-child{padding:27px}.treatment h3{margin:7px 0 10px}.treatment>div>span{font-size:10px;color:var(--pink);letter-spacing:.15em}.results{background:var(--wine);color:white}.results .section-heading p,.results>small{color:rgba(255,255,255,.7)}.result-placeholder{min-height:360px;border:1px dashed rgba(255,255,255,.35);border-radius:var(--radius-lg);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px;background:rgba(255,255,255,.04)}.result-placeholder svg{width:36px;height:36px;color:var(--gold)}.result-placeholder h3{font-size:30px;margin:20px 0 8px}.result-placeholder p{max-width:520px;color:rgba(255,255,255,.7)}.results>small{display:block;margin-top:20px}.clinic{display:grid;grid-template-columns:.7fr 1.3fr;gap:7vw;align-items:center}.clinic-gallery{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:260px;gap:14px}.clinic-gallery img{width:100%;height:100%;object-fit:cover;border-radius:var(--radius-sm)}.clinic-gallery img:first-child{grid-row:span 2}.clinic-gallery img:last-child{grid-column:span 2;height:220px}.journey{background:var(--bg-2)}.journey-grid{display:grid;grid-template-columns:repeat(4,1fr)}.journey article{padding:28px;border-top:1px solid var(--pink);border-right:1px solid var(--pink-light)}.journey article>span{font-family:var(--display);font-size:28px;color:var(--pink)}.instagram{display:flex;align-items:center;gap:28px}.instagram>svg{width:42px;height:42px;color:var(--pink-deep)}.instagram>div{flex:1}.instagram h2{font-size:36px;margin-bottom:6px}.instagram p{color:var(--muted);margin:0}.cta{text-align:center;background:linear-gradient(145deg,var(--pink-deep),var(--wine));color:white}.cta h2{font-size:clamp(42px,5vw,68px);line-height:1;max-width:820px;margin:20px auto}.cta p{max-width:600px;margin:0 auto;color:rgba(255,255,255,.75);line-height:1.7}.cta .button{margin-top:30px}.contact{display:grid;grid-template-columns:1fr 1fr;gap:8vw}.contact address{font-style:normal;margin-bottom:25px}.map-card{min-height:500px;border-radius:var(--radius-lg);background:radial-gradient(circle at center,var(--pink-light) 0 4px,transparent 5px),linear-gradient(45deg,var(--bg-2),var(--pink-light));display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:var(--shadow)}.map-card span{position:absolute;align-self:flex-start;margin:-420px 0 0 30px;font-family:var(--display);font-size:30px}.map-card i{width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--pink-deep);margin-bottom:20px}.map-card strong{font-family:var(--display);font-size:30px}.map-card small{margin-top:8px;color:var(--muted)}footer{padding:70px 7vw 30px;background:var(--text);color:rgba(255,255,255,.72);display:grid;grid-template-columns:2fr 1fr 1.3fr;gap:50px}footer .brand{color:white;margin-bottom:25px}footer>div>strong{color:white;display:block;margin-bottom:18px}footer a{display:block;margin:9px 0;font-size:13px}footer p{font-size:13px;line-height:1.8}footer>small{grid-column:1/-1;border-top:1px solid rgba(255,255,255,.12);padding-top:25px}.whatsapp{position:fixed;z-index:60;right:22px;bottom:22px;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#25D366;box-shadow:0 10px 30px rgba(0,0,0,.2)}.whatsapp img{object-fit:contain}.reveal{opacity:0;transform:translateY(24px);transition:opacity .8s var(--ease),transform .8s var(--ease)}.reveal.in{opacity:1;transform:none}.cards .reveal:nth-child(2),.journey-grid .reveal:nth-child(2){transition-delay:.08s}.cards .reveal:nth-child(3),.journey-grid .reveal:nth-child(3){transition-delay:.16s}.cards .reveal:nth-child(4),.journey-grid .reveal:nth-child(4){transition-delay:.24s}@keyframes heroZoom{to{transform:scale(1.08)}}a:focus-visible,button:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
@media(max-width:1000px){header{grid-template-columns:1fr auto}.menu-button{display:block;grid-column:2}.header-cta{display:none}nav{position:fixed;inset:82px 0 auto;background:var(--bg);padding:28px;display:none;flex-direction:column;box-shadow:var(--shadow)}nav.open{display:flex}.cards,.journey-grid{grid-template-columns:repeat(2,1fr)}.about,.clinic,.contact{grid-template-columns:1fr}.clinic-copy{max-width:700px}.clinic-gallery{grid-auto-rows:220px}}
@media(max-width:680px){header{height:70px;padding:0 18px}.brand strong{font-size:18px}.hero{padding:130px 20px 55px;align-items:flex-end}.hero-overlay{background:linear-gradient(0deg,rgba(56,45,49,.9) 0%,rgba(111,48,77,.35) 75%,rgba(56,45,49,.15))}.hero video{object-position:55% center}.hero-highlights{gap:10px;flex-wrap:wrap}.hero-highlights span+span{padding-left:10px}.section{padding:76px 20px}.about-visual{min-height:420px;border-radius:120px 120px var(--radius-lg) var(--radius-lg)}.cards,.journey-grid,.treatment-grid{grid-template-columns:1fr}.treatment{grid-template-columns:90px 1fr}.tabs{position:sticky;top:80px;z-index:5}.clinic-gallery{grid-template-columns:1fr;grid-auto-rows:240px}.clinic-gallery img:first-child,.clinic-gallery img:last-child{grid-row:auto;grid-column:auto;height:100%}.instagram{flex-wrap:wrap}.instagram>div{flex-basis:70%}.contact .actions .button{width:100%}.map-card{min-height:360px}.map-card span{margin:-300px 0 0 20px}footer{grid-template-columns:1fr}.whatsapp{right:16px;bottom:16px}.button{padding:14px 18px}}
@media(max-width:360px){h1{font-size:44px}.hero-highlights{font-size:9px}.treatment{grid-template-columns:1fr}.treatment-art{height:95px}.section{padding-left:16px;padding-right:16px}}
.clinic-gallery video{grid-row:span 2;width:100%;height:100%;object-fit:cover;border-radius:var(--radius-sm);background:var(--pink-light)}.clinic-gallery>div{display:flex;flex-direction:column;justify-content:flex-end;padding:20px;border-radius:var(--radius-sm);background:linear-gradient(145deg,var(--pink-light),var(--bg-2))}.clinic-gallery>div strong{font-family:var(--display);font-size:24px}.clinic-gallery>div small{color:var(--muted);margin-top:5px}
@media(max-width:680px){.clinic-gallery video{grid-row:auto;height:360px}.clinic-gallery>div{min-height:120px}}
.hero-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.025);animation:heroZoom 16s ease-in-out infinite alternate}
@media(max-width:680px){.hero-image{object-position:62% center}}
.final-cta{position:relative;overflow:hidden;text-align:center;background:linear-gradient(145deg,var(--pink-deep),var(--wine));color:var(--white);padding-top:145px;padding-bottom:145px}.final-cta::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 0%,rgba(255,255,255,.16),transparent 55%),linear-gradient(115deg,transparent 35%,rgba(199,162,124,.12) 100%);pointer-events:none}.final-cta-content{position:relative;z-index:1;max-width:850px;margin:0 auto}.final-cta h2{font-size:clamp(44px,5.5vw,74px);line-height:1.02;margin:22px auto 26px}.final-cta p{max-width:690px;margin:0 auto;color:rgba(255,255,255,.78);font-size:16px;line-height:1.8}.final-cta .button{margin-top:38px;padding-inline:27px}.final-cta .button svg{width:18px;height:18px}
.contact{align-items:stretch;background:var(--bg);gap:6vw}.contact-panel{padding:18px 0}.contact-panel h2{margin-bottom:38px}.contact-details{border-top:1px solid var(--pink-light)}.contact-detail{display:grid;grid-template-columns:48px 1fr;gap:20px;padding:24px 0;border-bottom:1px solid var(--pink-light);align-items:start}.contact-detail>svg{width:44px;height:44px;padding:12px;border-radius:50%;color:var(--pink-deep);background:var(--bg-2);stroke-width:1.6}.contact-detail strong{display:block;margin-bottom:7px;font-family:var(--body);font-size:11px;text-transform:uppercase;letter-spacing:.13em;color:var(--pink-deep)}.contact-detail address,.contact-detail p,.contact-detail a{font-size:14px;line-height:1.75;color:var(--muted)}.contact-detail p{margin:2px 0}.contact-detail p span{color:var(--muted)}.contact-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:34px}.contact-actions .button svg{width:17px;height:17px}.map-embed{min-height:570px;border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow);border:1px solid rgba(154,63,107,.12);background:var(--bg-2)}.map-embed iframe{display:block;width:100%;height:100%;min-height:570px;border:0;filter:saturate(.76) contrast(.96)}
.social-proof{display:grid;grid-template-columns:repeat(4,1fr);align-items:center;padding:25px 7vw;background:var(--bg-2);border-top:1px solid var(--pink-light);border-bottom:1px solid var(--pink-light)}.social-proof span{min-height:25px;display:flex;align-items:center;justify-content:center;padding:0 20px;text-align:center;font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted)}.social-proof span+span{border-left:1px solid rgba(154,63,107,.18)}.social-proof .social-stars{font-family:var(--body);letter-spacing:.28em;color:var(--gold);font-size:13px}
.site-footer{display:block;padding:82px 7vw 28px;background:var(--text);color:rgba(255,255,255,.68)}.footer-grid{display:grid;grid-template-columns:1.35fr .75fr 1fr 1.1fr;gap:clamp(34px,5vw,78px);padding-bottom:58px}.site-footer .brand{color:var(--white);margin-bottom:25px}.footer-brand>p{max-width:330px;font-size:13px;line-height:1.8}.footer-column>strong{display:block;margin-bottom:22px;color:var(--white);font-family:var(--body);font-size:10px;text-transform:uppercase;letter-spacing:.2em}.footer-column>a:not(.button){display:block;width:max-content;max-width:100%;margin:10px 0;font-size:13px;transition:color .3s var(--ease)}.footer-column>a:not(.button):hover{color:var(--pink-light)}.footer-column address{font-style:normal;margin-top:18px;color:rgba(255,255,255,.56);font-size:12px;line-height:1.75}.footer-booking p{font-size:13px;line-height:1.75}.footer-button{margin-top:10px;background:var(--white);color:var(--wine);padding:13px 17px}.footer-button svg{width:17px;height:17px}.footer-socials{display:flex;gap:10px;margin-top:26px}.social-icon{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--white);border:1px solid var(--pink);color:var(--pink-deep);box-shadow:0 8px 24px rgba(56,45,49,.12);transition:background .3s var(--ease),color .3s var(--ease),transform .3s var(--ease),box-shadow .3s var(--ease)}.social-icon svg{width:20px;height:20px}.social-icon:hover{background:var(--pink);color:var(--white);transform:scale(1.05);box-shadow:0 12px 30px rgba(201,109,152,.28)}.footer-bottom{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:26px;border-top:1px solid rgba(255,255,255,.12);font-size:11px;color:rgba(255,255,255,.42)}.footer-bottom a{transition:color .3s var(--ease)}.footer-bottom a:hover{color:var(--pink-light)}.whatsapp.social-icon{position:fixed;z-index:60;right:22px;bottom:22px;width:48px;height:48px;background:var(--white);color:var(--pink-deep);border-color:var(--pink);box-shadow:0 10px 30px rgba(56,45,49,.2)}.whatsapp.social-icon:hover{background:var(--pink);color:var(--white);box-shadow:0 14px 34px rgba(201,109,152,.34)}
@media(max-width:1000px){.footer-grid{grid-template-columns:1.3fr 1fr}.map-embed,.map-embed iframe{min-height:480px}.social-proof{grid-template-columns:repeat(2,1fr);row-gap:18px}.social-proof span:nth-child(3){border-left:0}}
@media(max-width:680px){.final-cta{padding-top:96px;padding-bottom:96px}.contact{gap:48px}.contact-panel{padding:0}.contact-actions{flex-direction:column}.contact-actions .button{width:100%}.map-embed,.map-embed iframe{min-height:420px}.social-proof{grid-template-columns:1fr;padding-top:24px;padding-bottom:24px;row-gap:0}.social-proof span{padding:13px 0}.social-proof span+span{border-left:0;border-top:1px solid rgba(154,63,107,.14)}.footer-grid{grid-template-columns:1fr;padding-bottom:42px}.site-footer{padding-top:66px}.footer-bottom{align-items:flex-start;flex-direction:column}.whatsapp.social-icon{right:16px;bottom:16px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.hero video,.hero-image{animation:none}.reveal{opacity:1;transform:none;transition:none}}
.demo-notice{display:block;width:max-content;margin-bottom:18px;padding:7px 11px;border:1px solid rgba(255,255,255,.55);border-radius:99px;background:rgba(56,45,49,.2);font-size:10px;font-weight:700;letter-spacing:.16em}.about-visual{overflow:hidden}.about-visual img{width:100%;height:100%;object-fit:cover;object-position:center}.final-cta{background-size:cover;background-position:center}
.demo-banner{position:fixed;z-index:70;top:0;left:0;right:0;height:32px;display:grid;place-items:center;background:var(--text);color:var(--white);font-size:9px;font-weight:700;letter-spacing:.18em;text-align:center}header{top:32px}@media(max-width:1000px){nav{inset:114px 0 auto}}@media(max-width:680px){header{top:32px}.demo-banner{font-size:8px;padding-inline:12px}}
.demo-disclosure{padding:36px 7vw;background:var(--bg-2);border-top:1px solid var(--pink-light);text-align:center}.demo-disclosure strong{font-size:10px;letter-spacing:.18em;color:var(--pink-deep)}.demo-disclosure p{max-width:820px;margin:12px auto 0;font-size:12px;line-height:1.8;color:var(--muted)}
.result-gallery{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.result-card{margin:0;overflow:hidden;border-radius:var(--radius-sm);background:var(--white);padding:8px;box-shadow:0 14px 34px rgba(0,0,0,.12)}.result-card img{display:block;width:100%;aspect-ratio:1.4;object-fit:cover;border-radius:calc(var(--radius-sm) - 5px)}.result-card figcaption{padding:11px 5px 4px;color:var(--pink-deep);font-size:9px;font-weight:700;letter-spacing:.08em;text-align:center}@media(max-width:1000px){.result-gallery{grid-template-columns:repeat(2,1fr)}}@media(max-width:680px){.result-gallery{grid-template-columns:1fr;max-width:430px;margin-inline:auto}}
.reveal{opacity:1;transform:none;transition:none}.hero-image{animation:none;will-change:transform}.about-visual,.clinic-gallery,.result-card{will-change:transform,opacity}.button,.card,.treatment,.result-card,.social-icon{will-change:transform}
.clinic-gallery>.space-feature{position:relative;overflow:hidden;background-size:cover;background-position:center;color:var(--white)}.clinic-gallery>.space-feature strong,.clinic-gallery>.space-feature small{position:relative;z-index:1;color:var(--white)}.clinic-gallery>.space-feature small{color:rgba(255,255,255,.84)}
.lightbox-trigger{cursor:zoom-in}.lightbox{position:fixed;z-index:100;inset:0;display:grid;place-items:center;padding:clamp(18px,4vw,56px);background:rgba(24,17,20,.78);backdrop-filter:blur(14px);overscroll-behavior:contain}.lightbox-content{position:relative;display:grid;place-items:center;width:min(1100px,100%);height:min(82vh,820px)}.lightbox-image{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:var(--radius-sm);box-shadow:0 24px 80px rgba(0,0,0,.34);user-select:none}.lightbox-close,.lightbox-nav{position:absolute;z-index:1;display:grid;place-items:center;border:1px solid rgba(255,255,255,.42);background:rgba(56,45,49,.6);color:var(--white);cursor:pointer;backdrop-filter:blur(8px);transition:background .25s var(--ease),transform .25s var(--ease)}.lightbox-close:hover,.lightbox-nav:hover{background:var(--pink-deep);transform:scale(1.04)}.lightbox-close{top:-12px;right:-12px;width:44px;height:44px;border-radius:50%}.lightbox-close svg{width:20px;height:20px}.lightbox-nav{top:50%;width:48px;height:48px;border-radius:50%;font-family:var(--display);font-size:42px;line-height:1;transform:translateY(-50%)}.lightbox-nav:hover{transform:translateY(-50%) scale(1.04)}.lightbox-previous{left:clamp(-58px,-4vw,-22px)}.lightbox-next{right:clamp(-58px,-4vw,-22px)}@media(max-width:680px){.lightbox{padding:18px}.lightbox-content{height:min(76vh,680px)}.lightbox-close{top:-10px;right:-4px}.lightbox-nav{top:auto;bottom:-60px;transform:none}.lightbox-nav:hover{transform:scale(1.04)}.lightbox-previous{left:calc(50% - 58px)}.lightbox-next{right:calc(50% - 58px)}}
`;
