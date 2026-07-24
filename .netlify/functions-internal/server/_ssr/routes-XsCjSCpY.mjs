import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as mapsUrl, n as images, o as themeCssVariables, r as mapEmbedUrl, s as whatsappUrl, t as company } from "./theme-Cb-FtYAZ.mjs";
import { a as Phone, c as HeartHandshake, d as ArrowRight, i as ShieldCheck, l as Clock3, n as Target, o as Menu, r as Sparkles, s as MapPin, t as X, u as Building2 } from "../_libs/lucide-react.mjs";
import { n as FaWhatsapp, t as FaInstagram } from "../_libs/react-icons.mjs";
import { n as gsapWithCSS, t as ScrollTrigger } from "../_libs/gsap.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-XsCjSCpY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var icons = [
	Target,
	Sparkles,
	ShieldCheck,
	HeartHandshake
];
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "brand",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "VITÓRIA HELEN" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ESTÉTICA CORPORAL E FACIAL" })]
	});
}
function Home() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)(0);
	const finalCtaRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in")), { threshold: .12 });
		document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!finalCtaRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		gsapWithCSS.registerPlugin(ScrollTrigger);
		const context = gsapWithCSS.context(() => {
			gsapWithCSS.from(".final-cta-content > *", {
				opacity: 0,
				y: 28,
				duration: .9,
				stagger: .12,
				ease: "power2.out",
				scrollTrigger: {
					trigger: finalCtaRef.current,
					start: "top 78%",
					once: true
				}
			});
		}, finalCtaRef);
		return () => context.revert();
	}, []);
	const treatments = company.treatments.categories[tab];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: themeCssVariables,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: CSS } }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#inicio",
					"aria-label": "Ir ao início",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: menuOpen ? "open" : "",
					"aria-label": "Navegação principal",
					children: company.navigation.map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href,
						onClick: () => setMenuOpen(false),
						children: label
					}, href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "header-cta",
					href: whatsappUrl(),
					children: "Agendar avaliação"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "menu-button",
					onClick: () => setMenuOpen(!menuOpen),
					"aria-label": menuOpen ? "Fechar menu" : "Abrir menu",
					children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "inicio",
					className: "hero",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "hero-image",
							src: images.hero.main,
							alt: "Ambiente demonstrativo de uma clínica de estética moderna e acolhedora",
							width: "1824",
							height: "1023",
							fetchPriority: "high"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-overlay" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "eyebrow",
									children: company.hero.eyebrow
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: company.hero.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: company.hero.description }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										className: "button primary",
										href: whatsappUrl(),
										children: [company.hero.primaryAction, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "button glass",
										href: "#tratamentos",
										children: company.hero.secondaryAction
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hero-highlights",
									children: company.hero.highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }, item))
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "sobre",
					className: "section about",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "about-visual reveal",
						role: "img",
						"aria-label": "Espaço reservado para foto oficial da Vitória Helen",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FOTO OFICIAL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Imagem da Vitória a adicionar após autorização" })] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "about-copy reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow dark",
								children: company.about.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.about.title }),
							company.about.paragraphs.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p }, p)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "text-link",
								href: whatsappUrl(),
								children: ["Agendar uma avaliação ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "section differentials",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading reveal",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow dark",
							children: "Por que escolher"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cuidado atento em cada detalhe." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "cards",
						children: company.differentials.map(([title, description], i) => {
							const Icon = icons[i];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "card reveal",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", i + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
								]
							}, title);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "tratamentos",
					className: "section treatments",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-heading centered reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "eyebrow dark",
									children: company.treatments.eyebrow
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.treatments.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: company.treatments.description })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "tabs",
							role: "tablist",
							children: company.treatments.categories.map((cat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								role: "tab",
								"aria-selected": tab === i,
								className: tab === i ? "active" : "",
								onClick: () => setTab(i),
								children: cat.label
							}, cat.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "treatment-grid",
							children: treatments.items.map(([name, description], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "treatment reveal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `treatment-art art-${i % 3 + 1}`,
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(i + 1).padStart(2, "0") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: name }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: whatsappUrl(company.messages.treatment(name)),
										children: ["Quero saber mais ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								] })]
							}, name))
						})
					]
				}),
				company.features.results && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "resultados",
					className: "section results",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-heading reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "eyebrow",
									children: company.results.eyebrow
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.results.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: company.results.description })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "result-placeholder reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Galeria preparada para resultados autorizados" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "As imagens de antes e depois serão inseridas aqui somente após autorização da cliente." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: company.results.disclaimer })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "clinica",
					className: "section clinic",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "clinic-copy reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow dark",
								children: company.clinic.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.clinic.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: company.clinic.description })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "clinic-gallery reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								muted: true,
								loop: true,
								autoPlay: true,
								playsInline: true,
								preload: "metadata",
								"aria-label": "Ambiente real da clínica Vitória Helen",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
									src: images.hero.video,
									type: "video/mp4"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Recepção" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Ambiente real apresentado no vídeo" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Conforto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Detalhes pensados para acolher" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Atendimento" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Espaço preparado para cuidar de você" })] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "section journey",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading centered reveal",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow dark",
							children: company.journey.eyebrow
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.journey.title })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "journey-grid",
						children: company.journey.items.map(([title, description], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i + 1 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
							]
						}, title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "instagram section",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaInstagram, { "aria-hidden": "true" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.instagram.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: company.instagram.description })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "button outline",
							href: company.contact.instagramUrl,
							target: "_blank",
							rel: "noreferrer",
							children: company.instagram.action
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					ref: finalCtaRef,
					className: "final-cta section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "final-cta-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "Estética com propósito"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.cta.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: company.cta.description }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "button light",
								href: whatsappUrl(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaWhatsapp, { "aria-hidden": "true" }), company.cta.action]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "contato",
					className: "section contact",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contact-panel reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow dark",
								children: "Localização e contato"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: company.shortName }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "contact-details",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "contact-detail",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Endereço" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", { children: [
											company.address.building,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											company.address.street,
											" • ",
											company.address.suite,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											company.address.city,
											" – ",
											company.address.state
										] })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "contact-detail",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "WhatsApp" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: whatsappUrl(),
											children: company.contact.whatsappDisplay
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "contact-detail",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Horário de atendimento" }), company.hours.map(([day, hour]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											day,
											": ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hour })
										] }, day))] })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "contact-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "button primary",
									href: whatsappUrl(),
									target: "_blank",
									rel: "noopener noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaWhatsapp, { "aria-hidden": "true" }), "Agendar pelo WhatsApp"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "button outline",
									href: mapsUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { "aria-hidden": "true" }), "Como chegar"]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "map-embed reveal",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: "Localização da Vitória Helen Estética em Maringá",
							src: mapEmbedUrl,
							loading: "lazy",
							referrerPolicy: "no-referrer-when-downgrade",
							allowFullScreen: true
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "social-proof",
					"aria-label": "Diferenciais da clínica",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "social-stars",
							"aria-label": "Cinco estrelas",
							children: "★★★★★"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Atendimento humanizado" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resultados naturais" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Localização em Maringá" })
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "site-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-brand",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Cuidado facial e corporal personalizado, com atenção à sua individualidade e foco em resultados naturais." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "footer-socials",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "social-icon",
										href: `https://wa.me/${company.contact.whatsappNumber}`,
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Falar com Vitória Helen pelo WhatsApp",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaWhatsapp, { "aria-hidden": "true" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "social-icon",
										href: company.contact.instagramUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Acompanhar Vitória Helen no Instagram",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaInstagram, { "aria-hidden": "true" })
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-column",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Navegação" }), company.navigation.map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href,
								children: label
							}, href))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-column",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Contato" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `https://wa.me/${company.contact.whatsappNumber}`,
									target: "_blank",
									rel: "noopener noreferrer",
									children: company.contact.whatsappDisplay
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: company.contact.instagramUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									children: company.contact.instagramHandle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", { children: [
									company.address.street,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									company.address.suite,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									company.address.city,
									" – ",
									company.address.state
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "footer-column footer-booking",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Agendamento" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Converse com a Vitória e agende sua avaliação personalizada." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "button footer-button",
									href: whatsappUrl(),
									target: "_blank",
									rel: "noopener noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaWhatsapp, { "aria-hidden": "true" }), "Agendar pelo WhatsApp"]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-bottom",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Vitória Helen • Demonstração comercial sujeita à aprovação." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/politica-de-privacidade",
						children: "Política de Privacidade"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "whatsapp social-icon",
				href: `https://wa.me/${company.contact.whatsappNumber}`,
				target: "_blank",
				rel: "noopener noreferrer",
				"aria-label": "Falar com Vitória Helen pelo WhatsApp",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaWhatsapp, { "aria-hidden": "true" })
			})
		]
	});
}
var CSS = `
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
`;
//#endregion
export { Home as component };
