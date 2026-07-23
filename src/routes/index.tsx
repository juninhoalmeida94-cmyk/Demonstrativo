import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  Instagram,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { company, mapsUrl, whatsappUrl } from "@/client/company";
import { images } from "@/client/images";
import { seo } from "@/client/seo";
import { themeCssVariables } from "@/config/theme";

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

function Brand() {
  return (
    <span className="brand">
      <strong>VITÓRIA HELEN</strong>
      <small>ESTÉTICA CORPORAL E FACIAL</small>
    </span>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const treatments = company.treatments.categories[tab];
  return (
    <div style={themeCssVariables}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header>
        <a href="#inicio" aria-label="Ir ao início">
          <Brand />
        </a>
        <nav className={menuOpen ? "open" : ""} aria-label="Navegação principal">
          {company.navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={whatsappUrl()}>
          Agendar avaliação
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section id="inicio" className="hero">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={images.hero.poster}
            aria-hidden="true"
          >
            <source src={images.hero.video} type="video/mp4" />
          </video>
          <div className="hero-overlay" />
          <div className="hero-copy">
            <span className="eyebrow">{company.hero.eyebrow}</span>
            <h1>{company.hero.title}</h1>
            <p>{company.hero.description}</p>
            <div className="actions">
              <a className="button primary" href={whatsappUrl()}>
                {company.hero.primaryAction}
                <ArrowRight />
              </a>
              <a className="button glass" href="#tratamentos">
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
          <div
            className="about-visual reveal"
            role="img"
            aria-label="Espaço reservado para foto oficial da Vitória Helen"
          >
            <div>
              <span>FOTO OFICIAL</span>
              <small>Imagem da Vitória a adicionar após autorização</small>
            </div>
          </div>
          <div className="about-copy reveal">
            <span className="eyebrow dark">{company.about.eyebrow}</span>
            <h2>{company.about.title}</h2>
            {company.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a className="text-link" href={whatsappUrl()}>
              Agendar uma avaliação <ArrowRight />
            </a>
          </div>
        </section>

        <section className="section differentials">
          <div className="section-heading reveal">
            <span className="eyebrow dark">Por que escolher</span>
            <h2>Cuidado atento em cada detalhe.</h2>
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

        <section id="tratamentos" className="section treatments">
          <div className="section-heading centered reveal">
            <span className="eyebrow dark">{company.treatments.eyebrow}</span>
            <h2>{company.treatments.title}</h2>
            <p>{company.treatments.description}</p>
          </div>
          <div className="tabs" role="tablist">
            {company.treatments.categories.map((cat, i) => (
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
          <div className="treatment-grid">
            {treatments.items.map(([name, description], i) => (
              <article className="treatment reveal" key={name}>
                <div className={`treatment-art art-${(i % 3) + 1}`} aria-hidden="true">
                  <Sparkles />
                </div>
                <div>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <a href={whatsappUrl(company.messages.treatment(name))}>
                    Quero saber mais <ArrowRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {company.features.results && (
          <section id="resultados" className="section results">
            <div className="section-heading reveal">
              <span className="eyebrow">{company.results.eyebrow}</span>
              <h2>{company.results.title}</h2>
              <p>{company.results.description}</p>
            </div>
            <div className="result-placeholder reveal">
              <Sparkles />
              <h3>Galeria preparada para resultados autorizados</h3>
              <p>
                As imagens de antes e depois serão inseridas aqui somente após autorização da
                cliente.
              </p>
            </div>
            <small>{company.results.disclaimer}</small>
          </section>
        )}

        <section id="clinica" className="section clinic">
          <div className="clinic-copy reveal">
            <span className="eyebrow dark">{company.clinic.eyebrow}</span>
            <h2>{company.clinic.title}</h2>
            <p>{company.clinic.description}</p>
          </div>
          <div className="clinic-gallery reveal">
            <video
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
              aria-label="Ambiente real da clínica Vitória Helen"
            >
              <source src={images.hero.video} type="video/mp4" />
            </video>
            <div>
              <strong>Recepção</strong>
              <small>Ambiente real apresentado no vídeo</small>
            </div>
            <div>
              <strong>Conforto</strong>
              <small>Detalhes pensados para acolher</small>
            </div>
            <div>
              <strong>Atendimento</strong>
              <small>Espaço preparado para cuidar de você</small>
            </div>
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
          <Instagram />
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

        <section className="cta section">
          <span className="eyebrow">Estética com propósito</span>
          <h2>{company.cta.title}</h2>
          <p>{company.cta.description}</p>
          <a className="button light" href={whatsappUrl()}>
            {company.cta.action}
            <ArrowRight />
          </a>
        </section>

        <section id="contato" className="section contact">
          <div className="reveal">
            <span className="eyebrow dark">Localização e contato</span>
            <h2>Agende sua visita.</h2>
            <address>
              <strong>{company.address.building}</strong>
              <br />
              {company.address.street}
              <br />
              {company.address.suite}
              <br />
              {company.address.city} – {company.address.state}
            </address>
            <p>
              <strong>WhatsApp</strong>
              <br />
              {company.contact.whatsappDisplay}
            </p>
            {company.hours.map(([day, hour]) => (
              <p key={day}>
                <strong>{day}</strong>
                <br />
                {hour}
              </p>
            ))}
            <div className="actions">
              <a className="button primary" href={whatsappUrl()}>
                Agendar pelo WhatsApp
              </a>
              <a className="button outline" href={mapsUrl} target="_blank" rel="noreferrer">
                Abrir no mapa
              </a>
            </div>
          </div>
          <a
            className="map-card reveal"
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir endereço da clínica no Google Maps"
          >
            <span>Maringá</span>
            <i />
            <strong>Edifício Três Marias</strong>
            <small>Av. Getúlio Vargas, 266 • Sala 309</small>
          </a>
        </section>
      </main>

      <footer>
        <div>
          <Brand />
          <p>{company.tagline}</p>
          <p>
            {company.positioning}
            <br />
            {company.areas}
            <br />
            {company.locationLabel}
          </p>
        </div>
        <div>
          <strong>Navegação</strong>
          {company.navigation.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href="/politica-de-privacidade">Política de Privacidade</a>
        </div>
        <div>
          <strong>Contato</strong>
          <a href={company.contact.instagramUrl}>Instagram</a>
          <a href={whatsappUrl()}>WhatsApp</a>
          <p>{company.results.disclaimer}</p>
        </div>
        <small>
          © {new Date().getFullYear()} Vitória Helen. Demonstração comercial sujeita à aprovação.
        </small>
      </footer>

      <a
        className="whatsapp"
        href={whatsappUrl()}
        aria-label="Falar com Vitória Helen pelo WhatsApp"
      >
        <img src={images.icons.whatsapp} alt="" width="26" height="26" />
      </a>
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
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.hero video{animation:none}.reveal{opacity:1;transform:none;transition:none}}
`;
