import { a as __toESM, r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { Mt as require_react, P as X, X as Layers, at as motion, it as createLucideIcon, jt as require_jsx_runtime } from "./feature-music-B6aGh6yp.js";
import { r as Building2 } from "./feature-timber-DN2UPJC0.js";
import { L as Calculator, M as MapPin, _ as DeveloperCredit } from "./feature-profile-BSRMP_r1.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUpRight = createLucideIcon("arrow-up-right", [["path", {
	d: "M7 7h10v10",
	key: "1tivn9"
}], ["path", {
	d: "M7 17 17 7",
	key: "1vkiza"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Expand = createLucideIcon("expand", [
	["path", {
		d: "m15 15 6 6",
		key: "1s409w"
	}],
	["path", {
		d: "m15 9 6-6",
		key: "ko1vev"
	}],
	["path", {
		d: "M21 16v5h-5",
		key: "1ck2sf"
	}],
	["path", {
		d: "M21 8V3h-5",
		key: "1qoq8a"
	}],
	["path", {
		d: "M3 16v5h5",
		key: "1t08am"
	}],
	["path", {
		d: "m3 21 6-6",
		key: "wwnumi"
	}],
	["path", {
		d: "M3 8V3h5",
		key: "1ln10m"
	}],
	["path", {
		d: "M9 9 3 3",
		key: "v551iv"
	}]
]);
// src/assets/images/portland_timber_atrium_1796800663118.jpg
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
// src/data/timberGalleryProjects.ts
var TIMBER_GALLERY_PROJECTS = [{
	id: "portland",
	city: "Portland",
	country: "Oregon, USA",
	title: "Willamette Timber Commons",
	typologyLabel: "Commercial Mid-Rise · 6 Stories",
	certification: "PHIUS+ 2024 Target",
	year: "2025",
	areaSqFt: 48500,
	areaSqM: 4506,
	locationPreset: "Portland, Oregon",
	regionId: "pacific-nw",
	typologyId: "commercial",
	framingSystem: "full-timber",
	structuralSummary: "Regional Douglas fir glulam post-and-beam frame with 5-ply CLT floor diaphragms, charred western red cedar rainscreen, and daylight-calibrated atrium.",
	carbonSummary: "-1,180 tCO₂e upfront reduction vs. regional steel frame",
	renders: [{
		id: "portland-exterior",
		label: "Exterior Elevation",
		caption: "Golden-hour street facade with exposed Douglas fir glulam perimeter columns and charred cedar rainscreen.",
		src: "/assets/portland_timber_exterior_1796800663020-82xp5zGJ.jpg",
		aspectRatio: "16:9",
		alt: "Six-story mass-timber commercial building in Portland Oregon with exposed Douglas fir glulam columns and triple-glazed facade"
	}, {
		id: "portland-atrium",
		label: "Daylight Atrium",
		caption: "Double-height clerestory atrium showcasing long-span glulam girders and acoustic 5-ply CLT soffits.",
		src: "/assets/portland_timber_atrium_1796800663118-CyBaxBMx.jpg",
		aspectRatio: "4:3",
		alt: "Sunlit mass-timber atrium interior in Portland with Douglas fir beams and clerestory daylighting"
	}],
	envelopeSpecs: [
		{
			parameter: "Wall Assembly",
			value: "R-38 (U = 0.15 W/m²K)",
			detail: "5-ply CLT + vapor-open membrane + 200 mm mineral wool continuous insulation"
		},
		{
			parameter: "Roof Assembly",
			value: "R-52 (U = 0.11 W/m²K)",
			detail: "7-ply CLT structural deck + tapered polyiso over acoustic mat"
		},
		{
			parameter: "Glazing & Framing",
			value: "U-0.14 (0.80 W/m²K) · SHGC 0.28",
			detail: "Triple-pane low-E thermally broken curtain wall with exterior cedar fins"
		},
		{
			parameter: "Airtightness",
			value: "0.42 ACH50",
			detail: "Continuous smart vapor retarder taped at all slab-to-wall CLT junctions"
		},
		{
			parameter: "Ventilation & EUI",
			value: "86% ERV · 21 kBtu/ft²·yr",
			detail: "Dedicated outdoor air system with enthalpy wheel and night-flush louvers"
		},
		{
			parameter: "Timber Supply",
			value: "180 km regional haulage",
			detail: "FSC-certified Oregon & Washington Douglas fir mills (1,128 m³ structural wood)"
		}
	]
}, {
	id: "zurich",
	city: "Zurich",
	country: "Switzerland",
	title: "Dolderstrasse Passive Timber",
	typologyLabel: "Multi-Family Residential · 5 Stories",
	certification: "Minergie-P-Eco",
	year: "2026",
	areaSqFt: 34200,
	areaSqM: 3177,
	locationPreset: "Zurich, Switzerland",
	regionId: "central-europe",
	typologyId: "residential",
	framingSystem: "full-timber",
	structuralSummary: "Prefabricated PEFC Swiss spruce CLT wall and floor cassettes with wood-fiber continuous insulation, thermally decoupled balconies, and operable oak brise-soleil.",
	carbonSummary: "-940 tCO₂e upfront reduction vs. cast-in-place concrete",
	renders: [{
		id: "zurich-exterior",
		label: "Facade & Loggias",
		caption: "Prefabricated Swiss spruce CLT grid with recessed timber loggias and adjustable oak solar shading louvers.",
		src: "/assets/zurich_timber_exterior_1796800663345-CJnrZjk4.jpg",
		aspectRatio: "16:9",
		alt: "Five-story Swiss Minergie-P mass-timber residential building in Zurich with prefabricated spruce CLT facade and timber balconies"
	}, {
		id: "zurich-envelope",
		label: "Passive Wall Section",
		caption: "Isometric slab-to-wall thermal bridge detail: 200 mm spruce CLT, 300 mm wood-fiber insulation, and triple glazing.",
		src: "/assets/zurich_timber_envelope_1796800663375-1Xx-HEMl.jpg",
		aspectRatio: "4:3",
		alt: "Architectural cross-section render of Zurich passive-house mass-timber wall and floor assembly with wood-fiber insulation"
	}],
	envelopeSpecs: [
		{
			parameter: "Wall Assembly",
			value: "R-46 (U = 0.12 W/m²K)",
			detail: "200 mm 5-ply spruce CLT + 300 mm rigid wood-fiber insulation + charred larch cladding"
		},
		{
			parameter: "Roof Assembly",
			value: "R-60 (U = 0.10 W/m²K)",
			detail: "Prefabricated timber box-beam roof with blown cellulose and extensive sedum mat"
		},
		{
			parameter: "Glazing & Framing",
			value: "Ug = 0.60 W/m²K · g = 0.50",
			detail: "Passive-certified wood-aluminum triple glazing with exterior oak shading louvers"
		},
		{
			parameter: "Airtightness",
			value: "0.35 ACH50",
			detail: "Factory-applied airtightness foil tested pre-handover per SIA 380/1"
		},
		{
			parameter: "Ventilation & Demand",
			value: "91% HRV · 14.8 kWh/m²·yr",
			detail: "Balanced heat-recovery ventilation paired with ground-source heat pump"
		},
		{
			parameter: "Timber Supply",
			value: "160 km DACH haulage",
			detail: "PEFC Swiss & Austrian spruce-fir fabrication (762 m³ prefabricated elements)"
		}
	]
}];
// src/components/timber/TimberProjectGallery.tsx
var TimberProjectGallery_exports = /* @__PURE__ */ __exportAll({ TimberProjectGallery: () => TimberProjectGallery });
var import_jsx_runtime = require_jsx_runtime();
var CITY_FILTERS = [
	{
		id: "all",
		label: "All Builds (2)"
	},
	{
		id: "portland",
		label: "Portland, OR"
	},
	{
		id: "zurich",
		label: "Zurich, CH"
	}
];
var COMPARISON_ROWS = [
	{
		metric: "Certification Target",
		portland: "PHIUS+ 2024",
		zurich: "Minergie-P-Eco"
	},
	{
		metric: "Opaque Wall U-Value",
		portland: "0.15 W/m²K (R-38)",
		zurich: "0.12 W/m²K (R-46)"
	},
	{
		metric: "Roof Thermal Performance",
		portland: "0.11 W/m²K (R-52)",
		zurich: "0.10 W/m²K (R-60)"
	},
	{
		metric: "Window Glazing Ug",
		portland: "0.80 W/m²K · SHGC 0.28",
		zurich: "0.60 W/m²K · g 0.50"
	},
	{
		metric: "Blower-Door Airtightness",
		portland: "0.42 ACH50",
		zurich: "0.35 ACH50"
	},
	{
		metric: "Heat Recovery Efficiency",
		portland: "86% Enthalpy ERV",
		zurich: "91% Counterflow HRV"
	},
	{
		metric: "Regional Mill Haulage",
		portland: "180 km (Douglas Fir)",
		zurich: "160 km (PEFC Spruce)"
	}
];
var RenderImageFrame = ({ render, onOpenLightbox, className = "" }) => {
	const [failed, setFailed] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpenLightbox,
		className: `group relative w-full overflow-hidden rounded-2xl bg-[#EAECE6] dark:bg-[#1E221D] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 cursor-pointer ${className}`,
		"aria-label": `Inspect ${render.label} full screen`,
		children: [failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAECE6] to-[#D8DDD2] dark:from-[#1E221D] dark:to-[#131712] p-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-8 w-8 text-accent-600 dark:text-accent-300" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
					children: render.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-xs text-xs text-[#646A63] dark:text-[#9BA399]",
					children: render.caption
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: render.src,
			alt: render.alt,
			referrerPolicy: "no-referrer",
			loading: "lazy",
			onError: () => setFailed(true),
			className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 sm:p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-white",
						children: render.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[11px] text-white/80 line-clamp-1",
						children: render.caption
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-8 w-8 shrink-0 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, { className: "h-3.5 w-3.5" })
				})]
			})
		})]
	});
};
var TimberProjectGallery = ({ onLoadProjectIntoCalculator, onOpenEnvelopeDiagram }) => {
	const [cityFilter, setCityFilter] = (0, import_react.useState)("all");
	const [lightbox, setLightbox] = (0, import_react.useState)(null);
	const visibleProjects = cityFilter === "all" ? TIMBER_GALLERY_PROJECTS : TIMBER_GALLERY_PROJECTS.filter((p) => p.id === cityFilter);
	(0, import_react.useEffect)(() => {
		if (!lightbox) return;
		const handleKey = (e) => {
			if (e.key === "Escape") setLightbox(null);
			else if (e.key === "ArrowRight" || e.key === "ArrowLeft") setLightbox((prev) => {
				if (!prev) return null;
				const total = prev.project.renders.length;
				const nextIdx = e.key === "ArrowRight" ? (prev.renderIndex + 1) % total : (prev.renderIndex - 1 + total) % total;
				return {
					...prev,
					renderIndex: nextIdx
				};
			});
		};
		window.addEventListener("keydown", handleKey);
		return () => window.removeEventListener("keydown", handleKey);
	}, [lightbox]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-accent-600 dark:text-accent-300",
						children: "Architectural Renders & Passive Envelope Benchmark"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] text-balance",
						children: "Mass-Timber Project Gallery"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-2xl",
						children: "Compare high-performance timber builds in Portland and Zurich across structural assemblies, glazing, airtightness, and verified carbon savings."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "tablist",
					"aria-label": "Filter mass-timber projects by city",
					className: "inline-flex items-center gap-1 p-1 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] self-start sm:self-auto shrink-0",
					children: CITY_FILTERS.map((item) => {
						const active = cityFilter === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": active,
							onClick: () => setCityFilter(item.id),
							className: `min-h-[38px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${active ? "bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] shadow-xs" : "text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]"}`,
							children: item.label
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6",
				children: visibleProjects.map((project, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
					initial: {
						opacity: 0,
						y: 12
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .22,
						delay: idx * .05
					},
					className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-black/[0.06] dark:border-white/[0.08] pb-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#646A63] dark:text-[#9BA399]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 font-bold text-accent-600 dark:text-accent-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													project.city,
													", ",
													project.country
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.typologyLabel }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.certification }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular",
												children: project.year
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
										children: project.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-[#646A63] dark:text-[#9BA399] max-w-3xl leading-relaxed",
										children: project.structuralSummary
									})
								]
							}), onLoadProjectIntoCalculator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onLoadProjectIntoCalculator(project),
								className: "min-h-[44px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-xs transition active:scale-[0.98] cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-4 w-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Specs into Calculator" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-7",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RenderImageFrame, {
									render: project.renders[0],
									onOpenLightbox: () => setLightbox({
										project,
										renderIndex: 0
									}),
									className: "aspect-video lg:h-full"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RenderImageFrame, {
									render: project.renders[1],
									onOpenLightbox: () => setLightbox({
										project,
										renderIndex: 1
									}),
									className: "aspect-[4/3] lg:h-full"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-black/[0.06] dark:border-white/[0.08] py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#646A63] dark:text-[#9BA399]",
										children: "Gross Area"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
										children: [project.areaSqFt.toLocaleString(), " sq ft"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
										children: [project.areaSqM.toLocaleString(), " m²"]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#646A63] dark:text-[#9BA399]",
									children: "Wall Thermal"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: project.envelopeSpecs[0]?.value
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#646A63] dark:text-[#9BA399]",
									children: "Airtightness"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: project.envelopeSpecs[3]?.value
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#646A63] dark:text-[#9BA399]",
										children: "Embodied Carbon"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-sm sm:text-base font-extrabold font-mono-tabular text-accent-600 dark:text-accent-300",
										children: project.id === "portland" ? "-1,180 tCO₂e" : "-940 tCO₂e"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#646A63] dark:text-[#9BA399]",
										children: "vs. regional baseline"
									})
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
									children: "Passive Envelope Specifications"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4",
								children: project.envelopeSpecs.map((spec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-black/[0.06] dark:border-white/[0.08] pt-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#646A63] dark:text-[#9BA399]",
											children: spec.parameter
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
											children: spec.value
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs leading-relaxed text-[#646A63] dark:text-[#9BA399]",
											children: spec.detail
										})
									]
								}, spec.parameter))
							})]
						})
					]
				}, project.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "Portland vs. Zurich Passive Envelope Matrix"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Direct assembly comparison across North American PHIUS+ and Swiss Minergie-P builds"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
							children: "EN ISO 6946 / SIA 380"
						}), onOpenEnvelopeDiagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenEnvelopeDiagram,
							className: "min-h-[38px] px-3.5 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 transition active:scale-[0.98] cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-3.5 w-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Interactive Layer Diagram" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[540px] text-left border-collapse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-black/[0.08] dark:border-white/[0.1] text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 pr-4",
									children: "Envelope Parameter"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-4 text-[#111311] dark:text-[#F4F6F3]",
									children: "Portland, OR"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 pl-4 text-[#111311] dark:text-[#F4F6F3]",
									children: "Zurich, CH"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-black/[0.05] dark:divide-white/[0.06] text-xs sm:text-sm",
							children: COMPARISON_ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-4 font-semibold text-[#646A63] dark:text-[#9BA399]",
									children: row.metric
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 px-4 font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3]",
									children: row.portland
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pl-4 font-mono-tabular font-bold text-accent-600 dark:text-accent-300",
									children: row.zurich
								})
							] }, row.metric))
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeveloperCredit, {}),
			lightbox && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `${lightbox.project.title} architectural render viewer`,
				onClick: () => setLightbox(null),
				className: "fixed inset-0 z-50 flex flex-col justify-between bg-black/90 backdrop-blur-md p-4 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "mx-auto flex w-full max-w-5xl items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-accent-300",
								children: [
									lightbox.project.city,
									", ",
									lightbox.project.country,
									" ·",
									" ",
									lightbox.project.renders[lightbox.renderIndex]?.label
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base sm:text-lg font-extrabold text-white truncate",
								children: lightbox.project.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLightbox(null),
							"aria-label": "Close render preview",
							className: "h-10 w-10 shrink-0 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "mx-auto my-4 flex max-h-[72vh] w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: lightbox.project.renders[lightbox.renderIndex]?.src,
							alt: lightbox.project.renders[lightbox.renderIndex]?.alt,
							referrerPolicy: "no-referrer",
							className: "max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "mx-auto flex w-full max-w-5xl flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-white/80",
							children: lightbox.project.renders[lightbox.renderIndex]?.caption
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: lightbox.project.renders.map((r, rIdx) => {
								const active = rIdx === lightbox.renderIndex;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLightbox({
										...lightbox,
										renderIndex: rIdx
									}),
									className: `min-h-[38px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${active ? "bg-accent-300 text-[#111311]" : "bg-white/15 text-white hover:bg-white/25"}`,
									children: r.label
								}, r.id);
							})
						})]
					})
				]
			})
		]
	});
};
export { ArrowUpRight as n, TimberProjectGallery_exports as t };
