import { n as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Dndb_fTn.js
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-B3RDfGuD.css";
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
					children: "The page you are looking for does not exist or has been moved."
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page did not load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong. You can try refreshing or return home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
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
var Route$1 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Kirtivardhan Singh · Software Engineer & NLP Researcher" },
			{
				name: "description",
				content: "Portfolio of Kirtivardhan Singh: distributed systems, machine learning pipelines, computational philology, and natural language processing."
			},
			{
				name: "author",
				content: "Kirtivardhan Singh"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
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
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Noto+Serif+Devanagari:wght@400;500&family=Noto+Serif+Tamil:wght@400;500&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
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
		lang: "en",
		className: "scroll-smooth",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "try{if(localStorage.getItem('ks-parchment-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}" } }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$1.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter = () => import("./routes-DoE-FiOc.mjs");
var SITE = "https://ikirtivardhansingh.github.io/";
var JSON_LD = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "ProfilePage",
		"@id": "https://ikirtivardhansingh.github.io/#page",
		url: SITE,
		name: "Kirtivardhan Singh · Software Engineer & NLP Researcher",
		mainEntity: { "@id": "https://ikirtivardhansingh.github.io/#person" }
	}, {
		"@type": "Person",
		"@id": "https://ikirtivardhansingh.github.io/#person",
		name: "Kirtivardhan Singh",
		alternateName: [
			"Kirtivardhan",
			"Kirti Vardhan Singh",
			"ikirtivardhan",
			"ikirtivardhansingh"
		],
		url: SITE,
		email: "mailto:ikirtivardhan@gmail.com",
		jobTitle: [
			"Software Engineer",
			"NLP Researcher",
			"Independent Researcher"
		],
		description: "Software engineer and researcher working across distributed systems, machine learning pipelines, computational philology and natural language processing.",
		address: {
			"@type": "PostalAddress",
			addressLocality: "New Delhi",
			addressCountry: "IN"
		},
		alumniOf: [{
			"@type": "CollegeOrUniversity",
			name: "Guru Gobind Singh Indraprastha University"
		}, {
			"@type": "CollegeOrUniversity",
			name: "Vivekananda Institute of Professional Studies - Technical Campus (VIPS-TC)"
		}],
		memberOf: [{
			"@type": "Organization",
			name: "ACE (Association of Computer Enthusiasts), VIPS-TC",
			url: "https://vipsace.org/members",
			roleName: "President & R&D Head"
		}, {
			"@type": "Organization",
			name: "National Service Scheme (NSS)"
		}],
		affiliation: [
			{
				"@type": "Organization",
				name: "Deloitte"
			},
			{
				"@type": "Organization",
				name: "INMAS Labs, DRDO"
			},
			{
				"@type": "Organization",
				name: "Vanic",
				url: "https://vanic.org"
			}
		],
		knowsAbout: [
			"Natural Language Processing",
			"Computational Philology",
			"Machine Learning",
			"Distributed Systems",
			"Low-Resource NLP",
			"Sanskrit NLP",
			"Retrieval-Augmented Generation",
			"EEG Signal Processing",
			"Robotics"
		],
		sameAs: [
			"https://linkedin.com/in/ikirtivardhan",
			"https://github.com/ikirtivardhansingh",
			"https://vipsace.org/members",
			"https://vanic.org",
			"https://library.vanic.org/manifest",
			"https://doi.org/10.5281/zenodo.23215497"
		]
	}]
};
var rootRouteChildren = { IndexRoute: createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "Kirtivardhan Singh · Software Engineer & NLP Researcher" },
			{
				name: "description",
				content: "Kirtivardhan Singh: software engineer and NLP researcher. Deloitte, INMAS Labs (DRDO), Vanic, ACE VIPS-TC President. Research in computational philology and low-resource NLP."
			},
			{
				property: "og:title",
				content: "Kirtivardhan Singh · Software Engineer & NLP Researcher"
			},
			{
				property: "og:description",
				content: "Kirtivardhan Singh: software engineer and NLP researcher. Deloitte, INMAS Labs (DRDO), Vanic, ACE VIPS-TC President. Research in computational philology and low-resource NLP."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				property: "og:url",
				content: SITE
			}
		],
		links: [{
			rel: "canonical",
			href: SITE
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(JSON_LD)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
}).update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$1
}) };
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
