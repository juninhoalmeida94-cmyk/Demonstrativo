import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { a as theme, n as images, t as company } from "./theme-Cb-FtYAZ.mjs";
import { c as HeadContent, d as Outlet, f as lazyRouteComponent, g as useRouter, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B9zhhNaV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DrKeCYA4.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var seo = {
	title: "Vitória Helen | Estética Corporal e Facial em Maringá",
	description: "Tratamentos faciais e corporais personalizados em Maringá–PR, com foco em cuidado, autoestima e resultados naturais. Agende sua avaliação com Vitória Helen.",
	keywords: [
		"estética em Maringá",
		"estética facial em Maringá",
		"estética corporal em Maringá",
		"toxina botulínica em Maringá",
		"preenchimento labial em Maringá",
		"criolipólise em Maringá",
		"depilação a laser em Maringá",
		"limpeza de pele em Maringá",
		"microagulhamento em Maringá",
		"Vitória Helen Estética"
	],
	canonical: "/",
	openGraph: {
		title: "Vitória Helen | Estética Corporal e Facial em Maringá",
		description: "Cuidado facial e corporal personalizado em Maringá–PR.",
		image: images.social,
		type: "website"
	},
	schema: {
		"@context": "https://schema.org",
		"@type": "HealthAndBeautyBusiness",
		name: company.name,
		description: "Estética corporal e facial com atendimento personalizado em Maringá.",
		image: images.social,
		telephone: `+${company.contact.whatsappNumber}`,
		sameAs: [company.contact.instagramUrl],
		address: {
			"@type": "PostalAddress",
			streetAddress: `${company.address.street}, ${company.address.suite}`,
			addressLocality: company.address.city,
			addressRegion: company.address.state,
			addressCountry: company.address.country
		},
		openingHoursSpecification: {
			"@type": "OpeningHoursSpecification",
			dayOfWeek: [
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday"
			],
			description: "Somente com hora marcada"
		}
	}
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$2 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: seo.title },
			{
				name: "description",
				content: seo.description
			},
			{
				name: "author",
				content: company.name
			},
			{
				name: "theme-color",
				content: theme.colors.background
			},
			{
				property: "og:title",
				content: seo.openGraph.title
			},
			{
				name: "twitter:title",
				content: seo.openGraph.title
			},
			{
				property: "og:description",
				content: seo.openGraph.description
			},
			{
				name: "twitter:description",
				content: seo.openGraph.description
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				property: "og:type",
				content: "website"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Manrope:wght@300;400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "pt-BR",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$2.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$1 = () => import("./politica-de-privacidade-_6gOm4J_.mjs");
var Route$1 = createFileRoute("/politica-de-privacidade")({
	head: () => ({ meta: [{ title: `Política de Privacidade | ${company.shortName}` }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./routes-XsCjSCpY.mjs");
var Route = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: seo.title },
			{
				name: "description",
				content: seo.description
			},
			{
				name: "keywords",
				content: seo.keywords.join(", ")
			},
			{
				property: "og:title",
				content: seo.openGraph.title
			},
			{
				property: "og:description",
				content: seo.openGraph.description
			},
			{
				property: "og:type",
				content: seo.openGraph.type
			},
			{
				property: "og:image",
				content: seo.openGraph.image
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: seo.canonical
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(seo.schema)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var PoliticaDePrivacidadeRoute = Route$1.update({
	id: "/politica-de-privacidade",
	path: "/politica-de-privacidade",
	getParentRoute: () => Route$2
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	PoliticaDePrivacidadeRoute
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
