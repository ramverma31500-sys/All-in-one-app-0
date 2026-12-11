const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-misc-BcAR5FoB.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-jspdf-CcfoQP-z.js","assets/feature-timber-DN2UPJC0.js","assets/feature-music-B6aGh6yp.js","assets/feature-profile-BSRMP_r1.js","assets/feature-productivity-CVlsP-HW.js","assets/vendor-capacitor-C-QbASlS.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as Download, A as openNativeNotificationSettings, C as BackNavigationProvider, E as cancelNativeAlarm, F as VolumeX, G as Play, H as RotateCcw, I as Volume2, J as Maximize2, K as Pause, M as scheduleNativeAlarm, Mt as require_react, O as getNativePermissionsStatus, P as X, Q as FolderOpen, R as TriangleAlert, S as MyMusicIcon, T as useRegisterBackHandler, U as Power, V as Search, W as Plus, Y as LoaderCircle, Z as Heart, _ as useAudioPlayer, a as MyMusicNowPlayingModal, at as motion, d as MiniPlayer, et as Clock, f as ArtworkThumb, g as AudioPlayerProvider, h as useMyMusic, i as NowPlayingModal, j as requestNativeAllPermissions, jt as require_jsx_runtime, k as isAndroidNativeBridgeAvailable, l as formatRelativeTime, m as clearMyMusicLocalState, n as MusicPlayerPage, o as formatBytes, ot as AnimatePresence, p as MyMusicProvider, q as Music2, s as formatDuration, t as MyMusicPage, u as MyMusicMiniPlayer, w as useBackNavigation, x as dbService, z as Trash2 } from "./feature-music-B6aGh6yp.js";
import { t as require_client } from "./vendor-react-CG4iDVbd.js";
import { i as __vitePreload, n as Images } from "./feature-timber-DN2UPJC0.js";
import { A as QrCode, C as WifiOff, D as Sun, E as Trees, F as Compass, I as Camera, L as Calculator, M as MapPin, N as Flashlight, O as Sparkles, P as FileType2, R as ArrowRight, S as Wifi, T as UserCheck, a as ResetAppPage, b as PWAInstallButton, c as PrivacyPolicyPage, d as EditProfilePage, f as DownloadAppPage, g as getInstalledAppVersion, h as checkForOnlineAppUpdate, i as ShareAppPage, j as Moon, k as Smartphone, l as HowToUsePage, m as AboutAppPage, n as TermsPage, o as RateAppPage, p as AppVersionPage, r as StorageDataPage, s as preferencesService, t as SettingsPage, u as FaqPage, v as ProfilePage, w as User, x as useOnlineStatus, y as getThemeAccentTokens, z as AlarmClock } from "./feature-profile-BSRMP_r1.js";
import { i as useMotionValueEvent, n as useTransform, r as useScroll, t as useSpring } from "./vendor-motion-BCL3gR_f.js";
import { A as Keyboard, B as Check, C as ShieldAlert, E as PenLine, F as FileText, H as ArrowLeft, N as House, O as Minimize2, P as HardDrive, R as Copy, S as ShieldCheck, T as RefreshCw, V as BellRing, _ as triggerDeviceVibration, a as NotesPage, c as hasSeenEntryNotifPrompt, d as saveVaultPermissions, f as getLocalNotificationPermission, g as timeAudio, h as stopDeviceVibration, i as clearTypingHistory, m as sendLocalDeviceNotification, n as vaultDbService, o as clearVaultPermissions, p as requestLocalNotificationPermission, r as TypingPage, s as getVaultPermissions, t as VaultPage, u as markEntryNotifPromptSeen, w as Settings, y as Timer, z as ChevronRight } from "./feature-productivity-CVlsP-HW.js";
import { a as Flag, c as BellOff, i as Globe, l as Activity, n as Monitor, o as CopyCheck, r as Hourglass, s as Bell, t as Vibrate } from "./vendor-icons-D6wxX1Ob.js";
import { n as ArrowUpRight } from "./feature-timber-gallery-CMwOdyUc.js";
import { i as Type, n as ILovePdfPage, r as AllCalculatorPage, t as QrCodePage } from "./feature-tools-Dcn6mPhL.js";
import { t as INDIAN_STATES } from "./data-states-BkJj-ZOG.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// ../../@vite-plugin-pwa/virtual:pwa-register
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
var autoUpdateMode = "true";
var selfDestroying = "false";
var auto = autoUpdateMode === "true";
var autoDestroy = selfDestroying === "true";
function registerSW(options = {}) {
	const { immediate = false, onNeedReload, onNeedRefresh, onOfflineReady, onRegistered, onRegisteredSW, onRegisterError } = options;
	let wb;
	let registerPromise;
	let sendSkipWaitingMessage;
	const updateServiceWorker = async (_reloadPage = true) => {
		await registerPromise;
		if (!auto) sendSkipWaitingMessage?.();
	};
	async function register() {
		if ("serviceWorker" in navigator) {
			wb = await __vitePreload(async () => {
				const { Workbox } = await import("./vendor-misc-BcAR5FoB.js").then((n) => n.t);
				return { Workbox };
			}, __vite__mapDeps([0,1,2,3,4,5,6])).then(({ Workbox }) => {
				return new Workbox("/sw.js", {
					scope: "/",
					type: "classic"
				});
			}).catch((e) => {
				onRegisterError?.(e);
			});
			if (!wb) return;
			sendSkipWaitingMessage = () => {
				wb?.messageSkipWaiting();
			};
			if (!autoDestroy) {
				if (auto) {
					wb.addEventListener("activated", (event) => {
						if (event.isUpdate || event.isExternal) {
							if (onNeedReload) onNeedReload();
							else window.location.reload();
						}
					});
					wb.addEventListener("installed", (event) => {
						if (!event.isUpdate) onOfflineReady?.();
					});
				} else {
					let onNeedRefreshCalled = false;
					const showSkipWaitingPrompt = () => {
						onNeedRefreshCalled = true;
						wb?.addEventListener("controlling", (event) => {
							if (event.isUpdate) {
								if (onNeedReload) onNeedReload();
								else window.location.reload();
							}
						});
						onNeedRefresh?.();
					};
					wb.addEventListener("installed", (event) => {
						if (typeof event.isUpdate === "undefined") {
							if (typeof event.isExternal !== "undefined") {
								if (event.isExternal) showSkipWaitingPrompt();
								else !onNeedRefreshCalled && onOfflineReady?.();
							} else !onNeedRefreshCalled && onOfflineReady?.();
						} else if (!event.isUpdate) onOfflineReady?.();
					});
					wb.addEventListener("waiting", showSkipWaitingPrompt);
				}
			}
			wb.register({ immediate }).then((r) => {
				if (onRegisteredSW) onRegisteredSW("/sw.js", r);
				else onRegistered?.(r);
			}).catch((e) => {
				onRegisterError?.(e);
			});
		}
	}
	registerPromise = register();
	return updateServiceWorker;
}
// src/components/common/ErrorBoundary.tsx
var import_jsx_runtime = require_jsx_runtime();
var ErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.handleReset = () => {
			this.setState({
				hasError: false,
				errorMessage: ""
			});
		};
		this.handleReload = () => {
			window.location.reload();
		};
		this.state = {
			hasError: false,
			errorMessage: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			errorMessage: error?.message || "An unexpected error occurred."
		};
	}
	render() {
		if (!this.state.hasError) return this.props.children;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-black/[0.06] dark:border-white/10 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto h-14 w-14 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-7 w-7" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-extrabold",
							children: "Something went wrong"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399] break-words",
							children: this.state.errorMessage
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: this.handleReset,
							className: "flex-1 min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold hover:opacity-90 active:scale-95 transition",
							children: "Try Again"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: this.handleReload,
							className: "flex-1 min-h-[44px] px-4 rounded-2xl bg-accent-300 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-1.5 hover:bg-accent-400 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reload App" })]
						})]
					})
				]
			})
		});
	}
};
// src/components/common/AppUpdateModal.tsx
var AppUpdateModal = ({ open, currentVersionName, currentVersionCode, latestVersionName, latestVersionCode, apkUrl, checking, onRecheck }) => {
	const [downloadTriggered, setDownloadTriggered] = (0, import_react.useState)(false);
	if (!open) return null;
	const handleDownloadUpdate = () => {
		setDownloadTriggered(true);
		window.location.href = apkUrl;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "alertdialog",
		"aria-modal": "true",
		"aria-labelledby": "mandatory-update-title",
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-[#F4F5F2] dark:bg-[#0C0E0C] px-4 py-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .96,
				y: 10
			},
			animate: {
				opacity: 1,
				scale: 1,
				y: 0
			},
			transition: {
				duration: .22,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.16)] border border-black/[0.06] dark:border-white/[0.1] space-y-5 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto h-16 w-16 rounded-3xl bg-accent-300 text-[#111311] flex items-center justify-center shadow-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-8 w-8" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold tracking-wide text-accent-600 dark:text-accent-300",
							children: "ALL IN ONE APP · Update Available"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							id: "mandatory-update-title",
							className: "text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "App Update Required"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399] leading-relaxed",
							children: [
								"Naya version ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-[#111311] dark:text-[#F4F6F3]",
									children: ["v", latestVersionName]
								}),
								" aa gaya hai. App ko aage chalane ke liye pehle update install karein — aapka purana data safe rahega."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[#646A63] dark:text-[#9BA399]",
							children: "Installed"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
							children: [
								"v",
								currentVersionName,
								" (",
								currentVersionCode,
								")"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-accent-700 dark:text-accent-300",
							children: "Latest Update"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-sm font-extrabold font-mono-tabular text-accent-700 dark:text-accent-300",
							children: [
								"v",
								latestVersionName,
								" (",
								latestVersionCode,
								")"
							]
						})]
					})]
				}),
				downloadTriggered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-accent-100/80 dark:bg-accent-900/70 px-3.5 py-2.5 text-xs font-semibold text-accent-700 dark:text-accent-300 flex items-start gap-2 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "APK download start ho raha hai. Download complete hone par file khol kar Update par tap karein." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleDownloadUpdate,
						className: "w-full min-h-[50px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Update Now (Download APK)" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onRecheck,
						disabled: checking,
						className: "w-full min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 hover:opacity-90 disabled:opacity-60 transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${checking ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checking ? "Checking Update..." : "Check Again" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pt-2 text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]",
					children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
				})
			]
		})
	});
};
// src/components/common/ScreenLightOverlay.tsx
var ScreenLightOverlay = ({ open, brightness, onBrightnessChange, onTurnOff }) => {
	const opacity = .35 + brightness / 100 * .65;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .2 },
		style: { backgroundColor: `rgba(255, 255, 255, ${opacity})` },
		className: "fixed inset-0 z-[70] flex flex-col items-center justify-between p-6 text-[#111311] bg-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-safe mt-4 flex items-center gap-2 rounded-2xl bg-black/10 px-4 py-2 text-xs font-semibold text-[#111311]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Screen Light Active (Fallback — Hardware Torch Unavailable)" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col items-center gap-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onTurnOff,
					className: "flex h-28 w-28 flex-col items-center justify-center gap-1.5 rounded-full bg-[#111311] text-white shadow-2xl active:scale-95 transition-transform",
					"aria-label": "Turn off Screen Light",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-9 w-9 text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wide",
						children: "TURN OFF"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-xs pb-safe mb-4 rounded-3xl bg-black/10 p-4 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs font-semibold text-[#111311] mb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" }), "Screen Brightness"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono-tabular",
						children: [brightness, "%"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 15,
					max: 100,
					value: brightness,
					onChange: (e) => onBrightnessChange(Number(e.target.value)),
					className: "lime-range w-full bg-black/20 rounded-full",
					"aria-label": "Screen light brightness"
				})]
			})
		]
	}) });
};
// src/components/common/NotificationEntryPrompt.tsx
var NotificationEntryPrompt = ({ open, onResolved, onDismiss }) => {
	const [requesting, setRequesting] = (0, import_react.useState)(false);
	const handleAllow = async () => {
		setRequesting(true);
		const result = await requestLocalNotificationPermission();
		setRequesting(false);
		if (result === "granted") sendLocalDeviceNotification("Phone Notifications Enabled", "Alarm Clock & Timer alerts will appear directly on your phone.", "aio-entry-enabled");
		onResolved(result);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "entry-notif-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				y: 24,
				opacity: 0,
				scale: .96
			},
			animate: {
				y: 0,
				opacity: 1,
				scale: 1
			},
			exit: {
				y: 24,
				opacity: 0,
				scale: .96
			},
			transition: { duration: .2 },
			className: "w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-2xl border border-black/5 dark:border-white/10 space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-6 w-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDismiss,
						"aria-label": "Close notification prompt",
						className: "h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "entry-notif-title",
					className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: "Allow Phone Notifications"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-sm leading-relaxed text-[#646A63] dark:text-[#9BA399]",
					children: "Allow notifications on your device so Alarm Clock and Timer alerts show directly on your phone screen."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDismiss,
						className: "flex-1 min-h-[46px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#646A63] dark:text-[#9BA399]",
						children: "Not Now"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: requesting,
						onClick: handleAllow,
						className: "flex-1 min-h-[46px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-60 text-sm font-extrabold text-[#111311] inline-flex items-center justify-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: requesting ? "Requesting..." : "Allow" })]
					})]
				})
			]
		})
	}) });
};
// src/assets/images/app_splash_artwork_1796983639062.jpg
var app_splash_artwork_1796983639062_default = "/assets/app_splash_artwork_1796983639062-vl1AiAKH.jpg";
// src/components/common/SplashScreen.tsx
var SplashScreen = ({ onFinished }) => {
	const [progress, setProgress] = (0, import_react.useState)(0);
	const onFinishedRef = (0, import_react.useRef)(onFinished);
	onFinishedRef.current = onFinished;
	(0, import_react.useEffect)(() => {
		const startTime = Date.now();
		const duration = 3e3;
		const interval = window.setInterval(() => {
			const elapsed = Date.now() - startTime;
			const pct = Math.min(100, Math.round(elapsed / duration * 100));
			setProgress(pct);
			if (elapsed >= duration) {
				window.clearInterval(interval);
				onFinishedRef.current();
			}
		}, 30);
		return () => window.clearInterval(interval);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .35 },
		className: "fixed inset-0 z-50 bg-[#0C0E0C] text-[#F4F6F3] flex flex-col items-center justify-between px-6 py-8 select-none overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#9CE23F]/10 blur-3xl"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-safe" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex flex-col items-center text-center space-y-6 w-full max-w-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							scale: .86,
							opacity: 0
						},
						animate: {
							scale: 1,
							opacity: 1
						},
						transition: {
							duration: .6,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "relative h-56 w-56 sm:h-64 sm:w-64 flex items-center justify-center rounded-3xl overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: app_splash_artwork_1796983639062_default,
							alt: "ALL IN ONE APP",
							referrerPolicy: "no-referrer",
							className: "h-full w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_40px_14px_#0C0E0C]"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h1, {
							initial: {
								y: 14,
								opacity: 0
							},
							animate: {
								y: 0,
								opacity: 1
							},
							transition: {
								delay: .15,
								duration: .45
							},
							className: "text-3xl sm:text-4xl font-extrabold tracking-tight text-white",
							children: "ALL IN ONE APP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
							initial: {
								y: 12,
								opacity: 0
							},
							animate: {
								y: 0,
								opacity: 1
							},
							transition: {
								delay: .25,
								duration: .45
							},
							className: "text-xs sm:text-sm font-medium text-[#9BA399]",
							children: "Everyday Offline Tools & Media Studio"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: { delay: .3 },
						className: "w-56 sm:w-64 space-y-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 w-full rounded-full bg-white/10 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-[#9CE23F] transition-all duration-75 rounded-full shadow-[0_0_14px_rgba(156,226,63,0.55)]",
								style: { width: `${progress}%` }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[11px] font-bold font-mono-tabular text-[#9BA399]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [progress, "%"] })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: { delay: .35 },
				className: "relative z-10 text-center pb-safe",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm font-extrabold tracking-wider text-[#9BA399]",
					children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
				})
			})
		]
	});
};
// src/components/layout/AppHeader.tsx
var ROUTE_TITLES = {
	home: "ALL IN ONE APP",
	dashboard: "Dashboard",
	notes: "Notes",
	music: "Music Player",
	"my-music": "My Music",
	flashlight: "Flashlight",
	clock: "Live Clock",
	"time-tools": "Time Tools",
	"time-stopwatch": "Stopwatch",
	"time-timer": "Timer",
	"time-alarm": "Alarm Clock",
	"time-world-clock": "World Clock",
	states: "Indian States",
	"timber-calculator": "Timber Calculator",
	"timber-gallery": "Timber Gallery",
	"all-calculator": "ALL Calculator",
	"qr-code": "QR Code",
	typing: "Typing Test",
	"fancy-text": "Fancy Text",
	ilovepdf: "I LOVE PDF",
	vault: "Private Vault",
	profile: "Profile",
	settings: "Settings",
	"edit-profile": "Edit Profile",
	about: "About App",
	version: "App Version",
	faq: "FAQ",
	guide: "How to Use",
	privacy: "Privacy Policy",
	terms: "Terms & Conditions",
	storage: "Storage & Data",
	"download-app": "Download App",
	share: "Share App",
	rate: "Rate App",
	"reset-app": "Reset App"
};
var TIME_TOOLS_SUB_ROUTES = /* @__PURE__ */ new Set([
	"time-stopwatch",
	"time-timer",
	"time-alarm",
	"time-world-clock"
]);
var PROFILE_SUB_ROUTES = /* @__PURE__ */ new Set([
	"edit-profile",
	"about",
	"version",
	"faq",
	"guide",
	"privacy",
	"terms",
	"storage",
	"download-app",
	"share",
	"rate",
	"reset-app"
]);
var SUB_ROUTES = /* @__PURE__ */ new Set([
	"my-music",
	"flashlight",
	"clock",
	"time-tools",
	...TIME_TOOLS_SUB_ROUTES,
	"states",
	"timber-calculator",
	"timber-gallery",
	"all-calculator",
	"qr-code",
	"typing",
	"fancy-text",
	"ilovepdf",
	"vault",
	"settings",
	...PROFILE_SUB_ROUTES
]);
var AppHeader = ({ activeRoute, userName, avatarDataUrl, flashlightMode, onToggleFlashlight, onNavigate }) => {
	const [flashPanelOpen, setFlashPanelOpen] = (0, import_react.useState)(false);
	useRegisterBackHandler(flashPanelOpen, () => setFlashPanelOpen(false));
	const [isScrolled, setIsScrolled] = (0, import_react.useState)(() => typeof window !== "undefined" ? window.scrollY > 12 : false);
	const isOnline = useOnlineStatus();
	const panelContainerRef = (0, import_react.useRef)(null);
	const [isScrollable, setIsScrollable] = (0, import_react.useState)(false);
	const { scrollY, scrollYProgress } = useScroll();
	const smoothScrollY = useSpring(scrollY, {
		stiffness: 340,
		damping: 36,
		mass: .5
	});
	const headerHeight = useTransform(smoothScrollY, [0, 80], [68, 50]);
	const headerPaddingY = useTransform(smoothScrollY, [0, 80], [10, 4]);
	const contentScale = useTransform(smoothScrollY, [0, 80], [1, .96]);
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 320,
		damping: 32,
		restDelta: .001
	});
	useMotionValueEvent(scrollY, "change", (latest) => {
		const next = latest > 12;
		if (next !== isScrolled) setIsScrolled(next);
	});
	const isFlashOn = flashlightMode !== "off";
	const showBack = SUB_ROUTES.has(activeRoute);
	const initials = userName.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "U";
	(0, import_react.useEffect)(() => {
		setFlashPanelOpen(false);
		setIsScrolled(false);
		setIsScrollable(false);
	}, [activeRoute]);
	(0, import_react.useEffect)(() => {
		let rafId = 0;
		const checkScrollable = () => {
			if (rafId) return;
			rafId = window.requestAnimationFrame(() => {
				rafId = 0;
				const next = document.documentElement.scrollHeight - window.innerHeight > 24;
				setIsScrollable((prev) => prev === next ? prev : next);
			});
		};
		const t1 = window.setTimeout(checkScrollable, 80);
		const t2 = window.setTimeout(checkScrollable, 320);
		const observer = new ResizeObserver(checkScrollable);
		observer.observe(document.body);
		window.addEventListener("resize", checkScrollable);
		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			window.clearTimeout(t1);
			window.clearTimeout(t2);
			observer.disconnect();
			window.removeEventListener("resize", checkScrollable);
		};
	}, [activeRoute]);
	(0, import_react.useEffect)(() => {
		if (!flashPanelOpen) return;
		const handleOutside = (e) => {
			if (panelContainerRef.current && !panelContainerRef.current.contains(e.target)) setFlashPanelOpen(false);
		};
		document.addEventListener("mousedown", handleOutside);
		return () => document.removeEventListener("mousedown", handleOutside);
	}, [flashPanelOpen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.header, {
		initial: false,
		animate: { boxShadow: isScrolled ? "0 8px 28px rgba(0, 0, 0, 0.08)" : "0 0px 0px rgba(0, 0, 0, 0)" },
		transition: {
			duration: .22,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: `sticky top-0 z-30 w-full pt-safe backdrop-blur-md transition-colors duration-200 border-b ${isScrolled ? "bg-[#F4F5F2]/85 dark:bg-[#0C0E0C]/85 border-black/[0.08] dark:border-white/[0.1]" : "bg-[#F4F5F2]/92 dark:bg-[#0C0E0C]/92 border-black/[0.04] dark:border-white/[0.06]"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			style: {
				height: headerHeight,
				paddingTop: headerPaddingY,
				paddingBottom: headerPaddingY
			},
			className: "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: { scale: contentScale },
				className: "origin-left flex items-center gap-2.5 min-w-0",
				children: [showBack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onNavigate(PROFILE_SUB_ROUTES.has(activeRoute) ? "profile" : TIME_TOOLS_SUB_ROUTES.has(activeRoute) ? "time-tools" : "home"),
					"aria-label": PROFILE_SUB_ROUTES.has(activeRoute) ? "Back to Profile" : TIME_TOOLS_SUB_ROUTES.has(activeRoute) ? "Back to Time Tools" : "Back to Home",
					className: "h-10 w-10 rounded-full bg-white/90 dark:bg-[#151815]/90 border border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center shadow-sm hover:bg-[#EAECE6] dark:hover:bg-[#1E221D] active:scale-95 transition shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onNavigate("home"),
					"aria-label": "ALL IN ONE APP Home",
					className: "h-9 w-9 rounded-xl bg-[#111311] dark:bg-accent-300 flex items-center justify-center shadow-sm shrink-0 active:scale-95 transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3.5 w-3.5 rounded-sm bg-accent-300 dark:bg-[#111311]" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-base sm:text-lg font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] truncate whitespace-nowrap",
					children: ROUTE_TITLES[activeRoute]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				ref: panelContainerRef,
				style: { scale: contentScale },
				className: "origin-right relative flex items-center gap-1.5 sm:gap-2 shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${isOnline ? "hidden sm:inline-flex" : "inline-flex"} items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold ${isOnline ? "text-[#646A63] dark:text-[#9BA399]" : "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-500/20"}`,
						title: isOnline ? "Connected to network" : "Working offline from device cache",
						children: [isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-3.5 w-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: isOnline ? "hidden md:inline" : "inline",
							children: isOnline ? "Online" : "Offline"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "header" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFlashPanelOpen((v) => !v),
						"aria-label": "Toggle quick flashlight panel",
						"aria-expanded": flashPanelOpen,
						className: `h-10 w-10 rounded-full flex items-center justify-center shadow-sm border transition active:scale-95 ${isFlashOn ? "bg-accent-300 border-accent-400 text-[#111311]" : "bg-white/90 dark:bg-[#151815]/90 border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#1E221D]"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flashlight, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate("settings"),
						"aria-label": "Open Settings",
						className: `h-10 w-10 rounded-full flex items-center justify-center shadow-sm border transition active:scale-95 ${activeRoute === "settings" ? "bg-accent-300 border-accent-400 text-[#111311]" : "bg-white/90 dark:bg-[#151815]/90 border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#1E221D]"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate("profile"),
						"aria-label": "Open Profile",
						className: `h-10 w-10 rounded-full overflow-hidden bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-xs flex items-center justify-center shadow-sm border-2 transition active:scale-95 ${activeRoute === "profile" ? "border-accent-400 ring-2 ring-accent-300/40" : "border-white dark:border-[#151815]"}`,
						children: avatarDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: avatarDataUrl,
							alt: userName,
							referrerPolicy: "no-referrer",
							className: "h-full w-full object-cover"
						}) : initials
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: flashPanelOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							scale: .94,
							y: -6
						},
						animate: {
							opacity: 1,
							scale: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							scale: .94,
							y: -6
						},
						transition: {
							duration: .16,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "absolute right-0 top-12 z-50 w-72 rounded-3xl bg-white/95 dark:bg-[#151815]/95 backdrop-blur-md p-4 shadow-2xl border border-black/10 dark:border-white/10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `h-3 w-3 rounded-full transition-colors ${isFlashOn ? "bg-accent-400" : "bg-zinc-400 dark:bg-zinc-600"}`,
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
										children: "Flashlight Control"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setFlashPanelOpen(false),
									"aria-label": "Close flashlight panel",
									className: "h-8 w-8 rounded-full flex items-center justify-center text-[#646A63] hover:bg-black/5 dark:hover:bg-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-xs text-[#646A63] dark:text-[#9BA399]",
								children: flashlightMode === "hardware" ? "Status: Hardware torch is ON" : flashlightMode === "screen" ? "Status: Screen Light is ON (fallback)" : "Status: Flashlight is OFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3.5 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onToggleFlashlight,
									className: `flex-1 min-h-[42px] rounded-2xl text-sm font-bold transition active:scale-[0.98] ${isFlashOn ? "bg-accent-400 text-[#111311]" : "bg-[#111311] dark:bg-[#222721] text-white"}`,
									children: isFlashOn ? "Turn OFF" : "Turn ON"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setFlashPanelOpen(false);
										onNavigate("flashlight");
									},
									className: "min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-semibold text-[#111311] dark:text-[#F4F6F3] hover:opacity-85 transition",
									children: "Full Page"
								})]
							})
						]
					}) })
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: `hidden lg:block h-[2.5px] w-full bg-black/[0.04] dark:bg-white/[0.06] overflow-hidden transition-opacity duration-200 ${isScrollable ? "opacity-100" : "opacity-0"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "h-full w-full origin-left bg-gradient-to-r from-accent-400 via-accent-300 to-accent-600",
				style: { scaleX: smoothProgress }
			})
		})]
	});
};
// src/components/layout/BottomNav.tsx
var LEFT_NAV_ITEMS = [{
	id: "home",
	label: "Home",
	shortLabel: "Home",
	Icon: House
}, {
	id: "notes",
	label: "Notes",
	shortLabel: "Notes",
	Icon: FileText
}];
var RIGHT_NAV_ITEMS = [{
	id: "music",
	label: "Music Player",
	shortLabel: "Music",
	Icon: Music2
}, {
	id: "profile",
	label: "Profile",
	shortLabel: "Profile",
	Icon: User
}];
var PROFILE_ROUTES = /* @__PURE__ */ new Set([
	"profile",
	"edit-profile",
	"about",
	"version",
	"faq",
	"guide",
	"privacy",
	"terms",
	"storage",
	"download-app",
	"share",
	"rate",
	"reset-app"
]);
var BottomNav = ({ activeRoute, quickActionsOpen, onNavigate, onToggleQuickActions }) => {
	const renderNavButton = ({ id, label, shortLabel, Icon }) => {
		const isActive = id === "profile" ? PROFILE_ROUTES.has(activeRoute) : activeRoute === id;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onNavigate(id),
			"aria-label": label,
			"aria-current": isActive ? "page" : void 0,
			className: `relative min-h-[46px] sm:min-h-[44px] w-full flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 rounded-full px-1.5 sm:px-3 py-1 transition-colors duration-150 whitespace-nowrap cursor-pointer ${isActive ? "text-[#111311] font-bold" : "text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white font-medium"}`,
			children: [
				isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					layoutId: "bottom-nav-accent-pill",
					transition: {
						type: "spring",
						stiffness: 420,
						damping: 34
					},
					className: "absolute inset-0 rounded-full bg-accent-300 shadow-xs"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "relative z-10 h-[18px] w-[18px] sm:h-5 sm:w-5 shrink-0" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "relative z-10 text-[10px] sm:text-xs md:text-sm leading-none tracking-tight",
					children: shortLabel
				})
			]
		}, id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Primary navigation",
		className: "fixed bottom-0 left-0 right-0 z-40 px-3 sm:px-6 pb-safe pointer-events-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-[440px] sm:max-w-[560px] mb-2.5 sm:mb-4 pointer-events-auto rounded-full bg-white/95 dark:bg-[#151815]/95 backdrop-blur-md shadow-[0_10px_32px_rgba(0,0,0,0.10)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.48)] border border-black/[0.06] dark:border-white/10 px-1.5 sm:px-2.5 py-1.5 flex items-center gap-1 sm:gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-w-0 grid grid-cols-2 items-center gap-1",
					children: LEFT_NAV_ITEMS.map(renderNavButton)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
					type: "button",
					onClick: onToggleQuickActions,
					whileHover: { scale: 1.06 },
					whileTap: { scale: .92 },
					"aria-label": quickActionsOpen ? "Close Quick Actions" : "Open Quick Actions",
					"aria-expanded": quickActionsOpen,
					style: { boxShadow: quickActionsOpen ? "0 8px 20px rgba(0, 0, 0, 0.25)" : "0 10px 24px var(--aio-accent-shadow)" },
					className: `relative -mt-5 mx-0.5 sm:mx-1.5 h-[50px] w-[50px] sm:h-[54px] sm:w-[54px] shrink-0 rounded-full flex items-center justify-center ring-4 ring-[#F4F5F2] dark:ring-[#0C0E0C] transition-colors duration-200 cursor-pointer ${quickActionsOpen ? "bg-[#111311] dark:bg-white text-white dark:text-[#111311]" : "bg-gradient-to-br from-accent-200 via-accent-300 to-accent-500 text-[#111311]"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						animate: { rotate: quickActionsOpen ? 45 : 0 },
						transition: {
							type: "spring",
							stiffness: 420,
							damping: 28
						},
						className: "flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-6 w-6 stroke-[2.6]" })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-w-0 grid grid-cols-2 items-center gap-1",
					children: RIGHT_NAV_ITEMS.map(renderNavButton)
				})
			]
		})
	});
};
// src/components/layout/QuickActionsSheet.tsx
var DOCK_ACTIONS = [
	{
		id: "open-flashlight",
		route: "flashlight",
		label: "Flashlight",
		subtitle: "Torch & light",
		Icon: Flashlight,
		accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
	},
	{
		id: "open-clock",
		route: "clock",
		label: "Live Clock",
		subtitle: "Digital & dial",
		Icon: Clock,
		accent: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
	},
	{
		id: "open-time-tools",
		route: "time-tools",
		label: "Time Tools",
		subtitle: "Alarm & timer",
		Icon: AlarmClock,
		accent: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300"
	},
	{
		id: "open-fancy-text",
		route: "fancy-text",
		label: "Fancy Text",
		subtitle: "40 font styles",
		Icon: Sparkles,
		accent: "bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300"
	},
	{
		id: "open-ilovepdf",
		route: "ilovepdf",
		label: "I LOVE PDF",
		subtitle: "IMG & Text PDF",
		Icon: FileType2,
		accent: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
	},
	{
		id: "open-all-calculator",
		route: "all-calculator",
		label: "ALL Calc",
		subtitle: "EMI, GST, BMI",
		Icon: Calculator,
		accent: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
	},
	{
		id: "open-qr-code",
		route: "qr-code",
		label: "QR Code",
		subtitle: "Make & scan",
		Icon: QrCode,
		accent: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300"
	},
	{
		id: "open-typing",
		route: "typing",
		label: "Typing Test",
		subtitle: "Speed & WPM",
		Icon: Keyboard,
		accent: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
	},
	{
		id: "open-states",
		route: "states",
		label: "States",
		subtitle: "28 Indian states",
		Icon: MapPin,
		accent: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
	},
	{
		id: "open-timber-calculator",
		route: "timber-calculator",
		label: "Timber Calc",
		subtitle: "Carbon A1-A4",
		Icon: Trees,
		accent: "bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300"
	},
	{
		id: "open-timber-gallery",
		route: "timber-gallery",
		label: "Timber Gallery",
		subtitle: "Portland & Zurich",
		Icon: Images,
		accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
	},
	{
		id: "open-settings",
		route: "settings",
		label: "Settings",
		subtitle: "Permissions",
		Icon: Settings,
		accent: "bg-[#F1F3EE] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]"
	}
];
var sheetVariants = {
	hidden: {
		opacity: 0,
		y: 44,
		scale: .92
	},
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: {
			type: "spring",
			stiffness: 380,
			damping: 30,
			staggerChildren: .02,
			delayChildren: .04
		}
	},
	exit: {
		opacity: 0,
		y: 36,
		scale: .94,
		transition: {
			duration: .2,
			ease: [
				.4,
				0,
				1,
				1
			],
			staggerChildren: .01,
			staggerDirection: -1
		}
	}
};
var tileVariants = {
	hidden: {
		opacity: 0,
		y: 14,
		scale: .92
	},
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: {
			type: "spring",
			stiffness: 420,
			damping: 28
		}
	},
	exit: {
		opacity: 0,
		y: 10,
		scale: .92,
		transition: { duration: .12 }
	}
};
var QuickActionsSheet = ({ open, onClose, onAction }) => {
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const handleKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKey);
		return () => window.removeEventListener("keydown", handleKey);
	}, [open, onClose]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: {
			duration: .22,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 dark:bg-black/70 backdrop-blur-md px-3 pt-6 pb-4 sm:p-6",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			variants: sheetVariants,
			initial: "hidden",
			animate: "visible",
			exit: "exit",
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-xl max-h-[84vh] overflow-y-auto rounded-[28px] bg-white/95 dark:bg-[#151815]/95 backdrop-blur-lg px-4 sm:px-6 pt-3 pb-6 pb-safe shadow-[0_24px_64px_rgba(0,0,0,0.28)] border border-black/5 dark:border-white/10",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Quick Actions Launcher",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto h-1.5 w-11 rounded-full bg-[#D8DCD4] dark:bg-[#2E352D]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3.5 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
						children: "Quick Tool Launcher"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Launch any offline feature in one tap"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
						type: "button",
						whileTap: { scale: .9 },
						onClick: onClose,
						"aria-label": "Close quick actions",
						className: "min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white transition cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						variants: tileVariants,
						whileHover: { y: -2 },
						whileTap: { scale: .97 },
						type: "button",
						onClick: () => onAction("open-my-music", "my-music"),
						className: "group relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-200 via-accent-300 to-accent-500 p-3.5 text-left text-[#111311] shadow-sm cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-xl bg-[#111311]/10 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyMusicIcon, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2.5 text-sm font-extrabold",
								children: "My Music"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium text-[#111311]/75 truncate",
								children: "Offline songs & mix"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						variants: tileVariants,
						whileHover: { y: -2 },
						whileTap: { scale: .97 },
						type: "button",
						onClick: () => onAction("open-vault", "vault"),
						className: "group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#23293A] via-[#1C2333] to-[#111311] p-3.5 text-left text-white shadow-sm cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-xl bg-accent-300/20 text-accent-300 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2.5 text-sm font-extrabold",
								children: "Private Vault"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium text-white/70 truncate",
								children: "Locked photos & files"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3.5 grid grid-cols-3 sm:grid-cols-4 gap-2.5",
					children: DOCK_ACTIONS.map((item) => {
						const Icon = item.Icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
							variants: tileVariants,
							whileHover: {
								y: -2,
								scale: 1.02
							},
							whileTap: { scale: .94 },
							type: "button",
							onClick: () => onAction(item.id, item.route),
							className: "group flex flex-col items-center justify-center rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] px-2 py-3 text-center border border-transparent hover:border-accent-400/40 transition-colors cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-11 w-11 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105 ${item.accent}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 w-full text-xs font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
									children: item.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 w-full text-[10px] text-[#646A63] dark:text-[#9BA399] truncate",
									children: item.subtitle
								})
							]
						}, item.id);
					})
				})
			]
		}, "quick-actions-launcher")
	}, "quick-actions-backdrop") });
};
// src/components/onboarding/NameSetupScreen.tsx
var NameSetupScreen = ({ onNameSaved }) => {
	const [name, setName] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [phase, setPhase] = (0, import_react.useState)("form");
	const [progress, setProgress] = (0, import_react.useState)(0);
	const handleSubmit = (e) => {
		e.preventDefault();
		const trimmed = name.trim();
		if (!trimmed) {
			setError("Please enter your name to continue.");
			return;
		}
		if (trimmed.length < 2) {
			setError("Please enter at least 2 characters.");
			return;
		}
		setError("");
		setPhase("loading");
	};
	(0, import_react.useEffect)(() => {
		if (phase !== "loading") return;
		const start = performance.now();
		const duration = 1750;
		let frameId = 0;
		const tick = (now) => {
			const elapsed = now - start;
			const pct = Math.min(100, Math.round(elapsed / duration * 100));
			setProgress(pct);
			if (elapsed < duration) frameId = requestAnimationFrame(tick);
			else onNameSaved(name.trim());
		};
		frameId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frameId);
	}, [
		phase,
		name,
		onNameSaved
	]);
	if (phase === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col items-center justify-center p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .92
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			transition: {
				duration: .35,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-8 sm:p-10 shadow-[0_16px_48px_rgba(0,0,0,0.06)] border border-black/5 dark:border-white/10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						scale: .8,
						rotate: -8
					},
					animate: {
						scale: 1,
						rotate: 0
					},
					transition: {
						duration: .45,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "mx-auto h-20 w-20 rounded-3xl bg-[#111311] flex items-center justify-center shadow-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 64 64",
						className: "h-12 w-12",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "8",
								y: "8",
								width: "21",
								height: "21",
								rx: "6",
								fill: "var(--aio-accent-300)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "35",
								y: "8",
								width: "21",
								height: "21",
								rx: "10.5",
								fill: "#FFFFFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "8",
								y: "35",
								width: "21",
								height: "21",
								rx: "10.5",
								fill: "#FFFFFF",
								fillOpacity: "0.28"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "35",
								y: "35",
								width: "21",
								height: "21",
								rx: "6",
								fill: "var(--aio-accent-300)"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
					initial: {
						opacity: 0,
						y: 10
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						delay: .15,
						duration: .3
					},
					className: "mt-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
					children: [
						"Welcome, ",
						name.trim(),
						"!"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: {
						opacity: 0,
						y: 8
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						delay: .25,
						duration: .3
					},
					className: "mt-2 text-sm sm:text-base text-[#646A63] dark:text-[#9BA399]",
					children: "Your all-in-one experience starts now."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2.5 w-full overflow-hidden rounded-full bg-[#EFECE6] dark:bg-[#1E221D]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							className: "h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600",
							style: { width: `${progress}%` }
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2.5 text-xs font-medium font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
						children: [
							"Preparing offline workspace · ",
							progress,
							"%"
						]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]",
			children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col items-center justify-center p-5 sm:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 18
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: {
				duration: .3,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-7 sm:p-9 shadow-[0_16px_48px_rgba(0,0,0,0.06)] border border-black/5 dark:border-white/10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 flex items-center justify-center text-accent-700 dark:text-accent-300",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-7 w-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
					children: "What should we call you?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-[#646A63] dark:text-[#9BA399]",
					children: "Your name is saved privately on your device so your dashboard greets you personally offline."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "mt-6 space-y-4",
					noValidate: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "user-name-input",
							className: "block text-xs font-semibold text-[#646A63] dark:text-[#9BA399] mb-2",
							children: "Your Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "user-name-input",
							type: "text",
							value: name,
							onChange: (e) => {
								setName(e.target.value);
								if (error) setError("");
							},
							placeholder: "Enter your name",
							autoFocus: true,
							maxLength: 40,
							className: "w-full min-h-[50px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 text-base font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] border border-transparent focus:border-accent-400 focus:bg-white dark:focus:bg-[#151815] focus:outline-none transition"
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs font-semibold text-red-600 dark:text-red-400",
							role: "alert",
							children: error
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "submit",
						whileTap: { scale: .98 },
						className: "w-full min-h-[52px] rounded-2xl bg-accent-400 hover:bg-[#82C42A] text-[#111311] font-bold text-base flex items-center justify-center gap-2 shadow-sm transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]",
			children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
		})]
	});
};
// src/components/onboarding/OnboardingIllustrations.tsx
var PhoneIconsIllustration = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 320 260",
	fill: "none",
	className: "w-full max-w-[280px] h-auto mx-auto",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
			cx: "160",
			cy: "236",
			rx: "94",
			ry: "12",
			className: "fill-black/10 dark:fill-white/10"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "160",
			cy: "126",
			r: "100",
			className: "fill-accent-100 dark:fill-accent-900"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "242",
			cy: "72",
			r: "22",
			className: "fill-accent-400/30"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "76",
			cy: "176",
			r: "16",
			className: "fill-accent-400/25"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "96",
			y: "24",
			width: "128",
			height: "208",
			rx: "28",
			className: "fill-[#111311] dark:fill-[#222721]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "103",
			y: "31",
			width: "114",
			height: "194",
			rx: "22",
			className: "fill-white dark:fill-[#151815]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "140",
			y: "39",
			width: "40",
			height: "8",
			rx: "4",
			className: "fill-[#111311] dark:fill-[#2C332B]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "115",
			y: "58",
			width: "90",
			height: "44",
			rx: "12",
			fill: "url(#onb1Lime)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "123",
			y: "68",
			width: "46",
			height: "7",
			rx: "3.5",
			fill: "#111311",
			fillOpacity: "0.85"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "123",
			y: "80",
			width: "32",
			height: "5",
			rx: "2.5",
			fill: "#111311",
			fillOpacity: "0.5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "187",
			cy: "80",
			r: "10",
			fill: "#111311"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M184 80L186.5 82.5L191 77.5",
			stroke: "var(--aio-accent-300)",
			strokeWidth: "2.2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "115",
			y: "112",
			width: "26",
			height: "26",
			rx: "8",
			className: "fill-[#F1F3EE] dark:fill-[#242923]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "128",
			cy: "125",
			r: "6",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "147",
			y: "112",
			width: "26",
			height: "26",
			rx: "8",
			className: "fill-accent-100 dark:fill-[#263814]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "155",
			y: "120",
			width: "10",
			height: "10",
			rx: "2.5",
			fill: "var(--aio-accent-600)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "179",
			y: "112",
			width: "26",
			height: "26",
			rx: "8",
			className: "fill-[#F1F3EE] dark:fill-[#242923]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M192 119V131M187 125H197",
			stroke: "#111311",
			className: "dark:stroke-white",
			strokeWidth: "2.2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "115",
			y: "146",
			width: "26",
			height: "26",
			rx: "8",
			className: "fill-[#111311] dark:fill-[#2C332B]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "128",
			cy: "159",
			r: "5",
			fill: "var(--aio-accent-300)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "147",
			y: "146",
			width: "26",
			height: "26",
			rx: "8",
			className: "fill-[#F1F3EE] dark:fill-[#242923]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M155 162L160 154L165 162H155Z",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "179",
			y: "146",
			width: "26",
			height: "26",
			rx: "8",
			className: "fill-accent-100 dark:fill-[#263814]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "192",
			cy: "159",
			r: "5",
			fill: "var(--aio-accent-700)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "117",
			y: "188",
			width: "86",
			height: "22",
			rx: "11",
			className: "fill-[#F4F5F2] dark:fill-[#1E221D]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "123",
			y: "192",
			width: "28",
			height: "14",
			rx: "7",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "163",
			cy: "199",
			r: "3.5",
			className: "fill-[#9BA399]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "179",
			cy: "199",
			r: "3.5",
			className: "fill-[#9BA399]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "193",
			cy: "199",
			r: "3.5",
			className: "fill-[#9BA399]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "44",
			y: "88",
			width: "42",
			height: "42",
			rx: "14",
			className: "fill-white dark:fill-[#1E221D]",
			filter: "url(#shadow1)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M62 115V103L71 101V112",
			stroke: "var(--aio-accent-600)",
			strokeWidth: "2.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "59.5",
			cy: "115.5",
			r: "2.8",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "68.5",
			cy: "112.5",
			r: "2.8",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "234",
			y: "128",
			width: "42",
			height: "42",
			rx: "14",
			className: "fill-white dark:fill-[#1E221D]",
			filter: "url(#shadow1)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "246",
			y: "140",
			width: "18",
			height: "4",
			rx: "2",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "246",
			y: "148",
			width: "13",
			height: "3.5",
			rx: "1.75",
			className: "fill-[#111311]/40 dark:fill-white/40"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "246",
			y: "155",
			width: "15",
			height: "3.5",
			rx: "1.75",
			className: "fill-[#111311]/25 dark:fill-white/25"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "onb1Lime",
			x1: "115",
			y1: "58",
			x2: "205",
			y2: "102",
			gradientUnits: "userSpaceOnUse",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "var(--aio-accent-200)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "1",
				stopColor: "var(--aio-accent-500)"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
			id: "shadow1",
			x: "36",
			y: "84",
			width: "250",
			height: "100",
			filterUnits: "userSpaceOnUse",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
				dx: "0",
				dy: "6",
				stdDeviation: "6",
				floodColor: "#000000",
				floodOpacity: "0.08"
			})
		})] })
	]
});
var MusicNotesIllustration = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 320 260",
	fill: "none",
	className: "w-full max-w-[280px] h-auto mx-auto",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "160",
			cy: "128",
			r: "98",
			className: "fill-accent-100 dark:fill-accent-900"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "134",
			y: "38",
			width: "132",
			height: "162",
			rx: "22",
			transform: "rotate(6 134 38)",
			className: "fill-white dark:fill-[#1B201A]",
			stroke: "var(--aio-accent-400)",
			strokeWidth: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "152",
			y: "64",
			width: "54",
			height: "8",
			rx: "4",
			transform: "rotate(6 152 64)",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "150",
			y: "84",
			width: "88",
			height: "6",
			rx: "3",
			transform: "rotate(6 150 84)",
			className: "fill-[#111311]/20 dark:fill-white/20"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "148",
			y: "98",
			width: "76",
			height: "6",
			rx: "3",
			transform: "rotate(6 148 98)",
			className: "fill-[#111311]/15 dark:fill-white/15"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "146",
			y: "112",
			width: "84",
			height: "6",
			rx: "3",
			transform: "rotate(6 146 112)",
			className: "fill-[#111311]/15 dark:fill-white/15"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "144",
			y: "126",
			width: "60",
			height: "6",
			rx: "3",
			transform: "rotate(6 144 126)",
			className: "fill-[#111311]/15 dark:fill-white/15"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "232",
			cy: "166",
			r: "14",
			className: "fill-accent-100 dark:fill-[#263814]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M227 166L230.5 169.5L237.5 162.5",
			stroke: "var(--aio-accent-600)",
			strokeWidth: "2.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "52",
			y: "66",
			width: "144",
			height: "166",
			rx: "24",
			className: "fill-[#111311] dark:fill-[#151815]",
			stroke: "var(--aio-accent-300)",
			strokeOpacity: "0.35",
			strokeWidth: "1.5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "124",
			cy: "124",
			r: "38",
			fill: "url(#albumGrad)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "124",
			cy: "124",
			r: "14",
			fill: "#111311"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "124",
			cy: "124",
			r: "5",
			fill: "var(--aio-accent-300)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "74",
			y: "176",
			width: "70",
			height: "7",
			rx: "3.5",
			fill: "#FFFFFF"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "74",
			y: "188",
			width: "44",
			height: "5",
			rx: "2.5",
			fill: "#FFFFFF",
			fillOpacity: "0.45"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "74",
			y: "204",
			width: "100",
			height: "5",
			rx: "2.5",
			fill: "#FFFFFF",
			fillOpacity: "0.2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "74",
			y: "204",
			width: "64",
			height: "5",
			rx: "2.5",
			fill: "var(--aio-accent-300)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "164",
			cy: "183",
			r: "13",
			fill: "var(--aio-accent-300)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M161 178L169 183L161 188V178Z",
			fill: "#111311"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "albumGrad",
			x1: "86",
			y1: "86",
			x2: "162",
			y2: "162",
			gradientUnits: "userSpaceOnUse",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "var(--aio-accent-200)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "1",
				stopColor: "var(--aio-accent-700)"
			})]
		}) })
	]
});
var DashboardUtilitiesIllustration = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 320 260",
	fill: "none",
	className: "w-full max-w-[280px] h-auto mx-auto",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "160",
			cy: "128",
			r: "98",
			className: "fill-accent-100 dark:fill-accent-900"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "64",
			y: "40",
			width: "192",
			height: "176",
			rx: "26",
			className: "fill-white dark:fill-[#151815]",
			stroke: "#111311",
			strokeOpacity: "0.06",
			strokeWidth: "1.5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "80",
			y: "56",
			width: "160",
			height: "54",
			rx: "16",
			className: "fill-[#111311] dark:fill-[#222721]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: "96",
			y: "88",
			fill: "var(--aio-accent-300)",
			fontSize: "22",
			fontWeight: "700",
			fontFamily: "monospace",
			children: "09:41"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: "166",
			y: "88",
			fill: "#FFFFFF",
			fillOpacity: "0.65",
			fontSize: "11",
			fontWeight: "600",
			fontFamily: "sans-serif",
			children: "AM · FRI"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "222",
			cy: "83",
			r: "10",
			fill: "var(--aio-accent-300)",
			fillOpacity: "0.2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "222",
			cy: "83",
			r: "4",
			fill: "var(--aio-accent-300)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "80",
			y: "122",
			width: "74",
			height: "76",
			rx: "16",
			className: "fill-[#F4F5F2] dark:fill-[#1E221D]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "102",
			cy: "144",
			r: "12",
			fill: "var(--aio-accent-400)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M102 138V143M98 148H106",
			stroke: "#111311",
			strokeWidth: "2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "90",
			y: "166",
			width: "44",
			height: "6",
			rx: "3",
			className: "fill-[#111311]/75 dark:fill-white/80"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "90",
			y: "177",
			width: "30",
			height: "4",
			rx: "2",
			className: "fill-[#111311]/30 dark:fill-white/30"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "166",
			y: "122",
			width: "74",
			height: "76",
			rx: "16",
			className: "fill-accent-100 dark:fill-[#243414]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "188",
			cy: "144",
			r: "12",
			fill: "#111311"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M188 138L192 146L188 144L184 146L188 138Z",
			fill: "var(--aio-accent-300)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "176",
			y: "166",
			width: "44",
			height: "6",
			rx: "3",
			className: "fill-[#111311]/80 dark:fill-white/85"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "176",
			y: "177",
			width: "34",
			height: "4",
			rx: "2",
			className: "fill-accent-700/60 dark:fill-accent-300/60"
		})
	]
});
// src/components/onboarding/OnboardingFlow.tsx
var SLIDES = [
	{
		id: 0,
		title: "Welcome to ALL IN ONE APP",
		description: "Everything you need in one simple application.",
		Illustration: PhoneIconsIllustration
	},
	{
		id: 1,
		title: "Your Music, Your Notes",
		description: "Play your favourite songs and save important notes offline.",
		Illustration: MusicNotesIllustration
	},
	{
		id: 2,
		title: "Everything in One Place",
		description: "Enjoy flashlight, live clock, states and many more features.",
		Illustration: DashboardUtilitiesIllustration
	}
];
var OnboardingFlow = ({ onComplete }) => {
	const [step, setStep] = (0, import_react.useState)(0);
	const [direction, setDirection] = (0, import_react.useState)(1);
	const isLast = step === SLIDES.length - 1;
	const current = SLIDES[step];
	const Illustration = current.Illustration;
	const goNext = () => {
		if (isLast) {
			onComplete();
			return;
		}
		setDirection(1);
		setStep((s) => Math.min(SLIDES.length - 1, s + 1));
	};
	const goBack = () => {
		if (step === 0) return;
		setDirection(-1);
		setStep((s) => Math.max(0, s - 1));
	};
	useRegisterBackHandler(step > 0, goBack);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col justify-between p-5 sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-lg flex items-center justify-between pt-safe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-9 w-9 rounded-xl bg-[#111311] dark:bg-accent-300 flex items-center justify-center shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3.5 w-3.5 rounded-sm bg-accent-300 dark:bg-[#111311]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-bold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
						children: "ALL IN ONE APP"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onComplete,
					className: "min-h-[40px] px-4 rounded-full text-sm font-semibold text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors",
					children: "Skip"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-lg flex-1 flex flex-col justify-center py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					custom: direction,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						custom: direction,
						initial: {
							opacity: 0,
							x: direction * 36
						},
						animate: {
							opacity: 1,
							x: 0
						},
						exit: {
							opacity: 0,
							x: direction * -36
						},
						transition: {
							duration: .28,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.05)] border border-black/5 dark:border-white/5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Illustration, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] text-balance",
								children: current.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-base leading-relaxed text-[#646A63] dark:text-[#9BA399] max-w-sm mx-auto",
								children: current.description
							})
						]
					}, current.id)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-7 flex items-center justify-center gap-2.5",
					role: "tablist",
					"aria-label": "Onboarding steps",
					children: SLIDES.map((s, idx) => {
						const active = idx === step;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": `Go to step ${idx + 1}`,
							"aria-selected": active,
							onClick: () => {
								setDirection(idx > step ? 1 : -1);
								setStep(idx);
							},
							className: `h-2.5 rounded-full transition-all duration-200 ${active ? "w-8 bg-accent-400" : "w-2.5 bg-[#D4D8D0] dark:bg-[#2C332B] hover:bg-accent-400/60"}`
						}, s.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-lg pb-safe space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [step > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: goBack,
						className: "min-h-[50px] px-5 rounded-2xl bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] font-semibold text-sm flex items-center justify-center gap-2 shadow-sm border border-black/5 dark:border-white/10 active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back" })]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "button",
						whileTap: { scale: .98 },
						onClick: goNext,
						className: "flex-1 min-h-[50px] px-6 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-base flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLast ? "Get Started" : "Next" }), isLast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]",
					children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
				})]
			})
		]
	});
};
// src/components/onboarding/PermissionsSetupScreen.tsx
var PermissionsSetupScreen = ({ onComplete }) => {
	const [notifStatus, setNotifStatus] = (0, import_react.useState)(() => {
		const p = getLocalNotificationPermission();
		if (p === "granted") return "granted";
		if (p === "denied") return "denied";
		return "pending";
	});
	const [cameraStatus, setCameraStatus] = (0, import_react.useState)("pending");
	const [filesStatus, setFilesStatus] = (0, import_react.useState)(() => {
		const saved = getVaultPermissions();
		return saved.photos && saved.videos && saved.allFiles ? "granted" : "pending";
	});
	const [musicNotifStatus, setMusicNotifStatus] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("aio_music_notif_ready") === "true" ? "granted" : "pending";
		} catch {
			return "pending";
		}
	});
	const [isRequestingAll, setIsRequestingAll] = (0, import_react.useState)(false);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const advanceTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (advanceTimerRef.current !== null) window.clearTimeout(advanceTimerRef.current);
		};
	}, []);
	const [isNativeApp, setIsNativeApp] = (0, import_react.useState)(false);
	const [nativeSdkInt, setNativeSdkInt] = (0, import_react.useState)(void 0);
	const [notifBlockedInOs, setNotifBlockedInOs] = (0, import_react.useState)(false);
	const syncFromNativeStatus = (0, import_react.useCallback)((nativeStatus) => {
		if (!nativeStatus?.isNative) return;
		setIsNativeApp(true);
		setNativeSdkInt(nativeStatus.sdkInt);
		setNotifBlockedInOs(nativeStatus.notificationsEnabledInOs === false);
		if (nativeStatus.notifications) {
			setNotifStatus("granted");
			setMusicNotifStatus("granted");
			try {
				localStorage.setItem("aio_music_notif_ready", "true");
			} catch {}
		} else if (nativeStatus.notificationsEnabledInOs === false) setNotifStatus("denied");
		if (nativeStatus.camera) setCameraStatus("granted");
		if (nativeStatus.media) {
			setFilesStatus("granted");
			const prev = getVaultPermissions();
			saveVaultPermissions({
				...prev,
				photos: true,
				videos: true,
				allFiles: true,
				notificationsFallback: nativeStatus.notifications
			});
		}
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		const refreshNative = () => {
			if (!active) return;
			const nativeInitial = getNativePermissionsStatus();
			if (nativeInitial?.isNative) syncFromNativeStatus(nativeInitial);
		};
		refreshNative();
		const onNativeResult = (ev) => {
			if (active && ev?.detail) syncFromNativeStatus(ev.detail);
		};
		const onResume = () => {
			refreshNative();
		};
		window.addEventListener("aio-native-permissions-result", onNativeResult);
		window.addEventListener("focus", onResume);
		document.addEventListener("visibilitychange", onResume);
		const checkCamera = async () => {
			try {
				if (typeof navigator !== "undefined" && navigator.permissions?.query) {
					const res = await navigator.permissions.query({ name: "camera" });
					if (!active) return;
					if (res.state === "granted") setCameraStatus("granted");
					else if (res.state === "denied") setCameraStatus("denied");
				}
			} catch {}
		};
		checkCamera();
		return () => {
			active = false;
			window.removeEventListener("aio-native-permissions-result", onNativeResult);
			window.removeEventListener("focus", onResume);
			document.removeEventListener("visibilitychange", onResume);
		};
	}, [syncFromNativeStatus]);
	const requestNotifications = (0, import_react.useCallback)(async () => {
		const nativeNow = getNativePermissionsStatus();
		if (nativeNow?.isNative) {
			if (nativeNow.notifications) {
				setNotifStatus("granted");
				setMusicNotifStatus("granted");
				return "granted";
			}
			if (nativeNow.notificationsEnabledInOs === false || (nativeNow.sdkInt ?? 33) < 33) {
				openNativeNotificationSettings();
				return "denied";
			}
			const after = await requestNativeAllPermissions();
			syncFromNativeStatus(after);
			return after?.notifications ? "granted" : "denied";
		}
		const current = getLocalNotificationPermission();
		let next = "pending";
		if (current === "granted") next = "granted";
		else if (current === "unsupported") next = "granted";
		else {
			const res = await requestLocalNotificationPermission();
			next = res === "granted" ? "granted" : res === "denied" ? "denied" : "pending";
		}
		setNotifStatus(next);
		const prevVault = getVaultPermissions();
		saveVaultPermissions({
			...prevVault,
			notificationsFallback: next === "granted" || current === "unsupported"
		});
		if (next === "granted" && current !== "unsupported") sendLocalDeviceNotification("ALL IN ONE APP", "Alarms, Timers & Music Player notifications are now active.", "aio-permissions-ready");
		return next;
	}, [syncFromNativeStatus]);
	const requestMusicNotif = (0, import_react.useCallback)(async () => {
		try {
			localStorage.setItem("aio_music_notif_ready", "true");
		} catch {}
		if (typeof navigator !== "undefined" && "mediaSession" in navigator) try {
			const origin = typeof window !== "undefined" ? window.location.origin : "";
			navigator.mediaSession.metadata = new MediaMetadata({
				title: "ALL IN ONE APP",
				artist: "Offline Music Player Ready",
				album: "ALL IN ONE APP",
				artwork: [{
					src: `${origin}/pwa-192x192.png`,
					sizes: "192x192",
					type: "image/png"
				}, {
					src: `${origin}/pwa-512x512.png`,
					sizes: "512x512",
					type: "image/png"
				}]
			});
		} catch {}
		setMusicNotifStatus("granted");
		return "granted";
	}, []);
	const requestCamera = (0, import_react.useCallback)(async () => {
		const nativeStatus = getNativePermissionsStatus();
		if (nativeStatus?.isNative) {
			if (nativeStatus.camera) {
				setCameraStatus("granted");
				return "granted";
			}
			const res = await requestNativeAllPermissions();
			syncFromNativeStatus(res);
			if (res?.camera) {
				setCameraStatus("granted");
				return "granted";
			}
		}
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setCameraStatus("denied");
			return "denied";
		}
		try {
			(await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })).getTracks().forEach((track) => track.stop());
			setCameraStatus("granted");
			return "granted";
		} catch {
			try {
				(await navigator.mediaDevices.getUserMedia({ video: true })).getTracks().forEach((track) => track.stop());
				setCameraStatus("granted");
				return "granted";
			} catch {
				setCameraStatus("denied");
				return "denied";
			}
		}
	}, [syncFromNativeStatus]);
	const requestFilesAndStorage = (0, import_react.useCallback)(async () => {
		const nativeStatus = getNativePermissionsStatus();
		if (nativeStatus?.isNative && !nativeStatus.media) {
			const res = await requestNativeAllPermissions();
			syncFromNativeStatus(res);
		}
		try {
			if (typeof navigator !== "undefined" && navigator.storage?.persist) await navigator.storage.persist();
		} catch {}
		const prev = getVaultPermissions();
		saveVaultPermissions({
			...prev,
			photos: true,
			videos: true,
			allFiles: true
		});
		setFilesStatus("granted");
		return "granted";
	}, [syncFromNativeStatus]);
	const handleAllowAll = async () => {
		if (isRequestingAll) return;
		setIsRequestingAll(true);
		setStatusMessage("");
		try {
			if (getNativePermissionsStatus()?.isNative) {
				const nativeResult = await requestNativeAllPermissions();
				syncFromNativeStatus(nativeResult);
				await requestMusicNotif();
				await requestFilesAndStorage();
				if (nativeResult?.notifications) sendLocalDeviceNotification("ALL IN ONE APP", "All permissions allowed! Alarms & Music Player notifications are active.", "aio-permissions-ready");
				const everyNativeGranted = Boolean(nativeResult?.notifications && nativeResult?.camera && nativeResult?.media);
				setStatusMessage(everyNativeGranted ? "All Permissions Allowed! Notifications, Music Controls, Camera & Files ready." : "Permissions Updated! Continuing to app setup...");
			} else {
				const n = await requestNotifications();
				await requestMusicNotif();
				await requestFilesAndStorage();
				const c = await requestCamera();
				if (n === "granted" && c === "granted") setStatusMessage("All Permissions Allowed! Notifications, Music Controls, Camera & Files ready.");
				else setStatusMessage("Permissions Updated! Continuing to app setup...");
			}
			if (advanceTimerRef.current !== null) window.clearTimeout(advanceTimerRef.current);
			advanceTimerRef.current = window.setTimeout(() => {
				advanceTimerRef.current = null;
				onComplete();
			}, 1400);
		} finally {
			setIsRequestingAll(false);
		}
	};
	const allGranted = notifStatus === "granted" && musicNotifStatus === "granted" && cameraStatus === "granted" && filesStatus === "granted";
	const renderBadge = (status, onAllow, label) => {
		if (status === "granted") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "shrink-0 inline-flex items-center gap-1 rounded-xl bg-accent-100 dark:bg-accent-900 px-3 py-1.5 text-xs font-bold text-accent-700 dark:text-accent-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Allowed" })]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onAllow,
			"aria-label": `Allow ${label}`,
			className: `shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold transition active:scale-95 cursor-pointer ${status === "denied" ? "bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300" : "bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] hover:opacity-90"}`,
			children: status === "denied" ? "Retry" : "Allow"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col justify-between p-5 sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-lg flex items-center justify-between pt-safe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-9 w-9 rounded-xl bg-[#111311] dark:bg-accent-300 flex items-center justify-center shadow-sm overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/pwa-192x192.png",
							alt: "ALL IN ONE APP",
							className: "h-full w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-bold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
						children: "ALL IN ONE APP"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onComplete,
					className: "min-h-[40px] px-4 rounded-full text-sm font-semibold text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer",
					children: "Skip"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto w-full max-w-lg flex-1 flex flex-col justify-center py-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 18
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .28,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_14px_44px_rgba(0,0,0,0.06)] border border-black/5 dark:border-white/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-13 w-13 shrink-0 rounded-2xl bg-accent-100 dark:bg-accent-900 flex items-center justify-center text-accent-700 dark:text-accent-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-7 w-7" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
								children: "Allow App Permissions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
								children: "Enable device access once for every offline tool."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
												children: "Alarms & Notifications"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
												children: "Alarm clock, countdown timers & alerts"
											})]
										})]
									}), renderBadge(notifStatus, () => void requestNotifications(), "Alarms and Notifications")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
												children: "Music Player Controls"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
												children: "Show app name & icon in notification bar"
											})]
										})]
									}), renderBadge(musicNotifStatus, () => void requestMusicNotif(), "Music Player Controls")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
												children: "Camera & Torch Access"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
												children: "Flashlight hardware LED & QR Scanner"
											})]
										})]
									}), renderBadge(cameraStatus, () => void requestCamera(), "Camera and Torch")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
												children: "Files, Photos, Videos & Audio"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
												children: "Private Vault, I LOVE PDF & Music library"
											})]
										})]
									}), renderBadge(filesStatus, () => void requestFilesAndStorage(), "Files, Photos, Videos and Audio")]
								})
							]
						}),
						isNativeApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-3 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] leading-snug text-[#646A63] dark:text-[#9BA399]",
								children: notifBlockedInOs ? "Android notifications are currently disabled in system settings." : nativeSdkInt !== void 0 && nativeSdkInt < 33 ? "On Android 12 & below, OS App Permissions lists Camera & Storage. Notifications live in App Notification Settings." : "Manage Android notification channels & alert sound anytime."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openNativeNotificationSettings(),
								className: "shrink-0 rounded-xl bg-white dark:bg-[#151815] px-2.5 py-1.5 text-[11px] font-bold text-[#111311] dark:text-accent-300 shadow-xs hover:opacity-90 cursor-pointer",
								children: notifBlockedInOs ? "Enable" : "Notif Settings"
							})]
						}),
						statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "status",
							className: "mt-4 rounded-2xl bg-accent-100 dark:bg-accent-900 px-4 py-3 text-center text-xs sm:text-sm font-extrabold text-accent-700 dark:text-accent-300 flex items-center justify-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusMessage })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
								type: "button",
								whileTap: { scale: .98 },
								disabled: isRequestingAll,
								onClick: allGranted ? onComplete : () => void handleAllowAll(),
								className: "w-full min-h-[52px] rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-70 text-[#111311] font-extrabold text-base flex items-center justify-center gap-2 shadow-sm transition cursor-pointer",
								children: isRequestingAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Allowing Permissions..." })] }) : allGranted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Allowed · Continue" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Allow All Permissions" })] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onComplete,
								className: "w-full min-h-[44px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE7] dark:hover:bg-[#262B25] text-[#111311] dark:text-[#F4F6F3] font-bold text-sm inline-flex items-center justify-center gap-1.5 transition cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Continue to Profile Setup" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-lg pb-safe text-center space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "100% private & offline · Permissions stay on your device"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]",
					children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
				})]
			})
		]
	});
};
// src/data/worldCities.ts
var WORLD_CITIES = [
	{
		id: "new-delhi",
		city: "New Delhi",
		country: "India",
		timeZone: "Asia/Kolkata",
		region: "Asia"
	},
	{
		id: "mumbai",
		city: "Mumbai",
		country: "India",
		timeZone: "Asia/Kolkata",
		region: "Asia"
	},
	{
		id: "london",
		city: "London",
		country: "United Kingdom",
		timeZone: "Europe/London",
		region: "Europe"
	},
	{
		id: "new-york",
		city: "New York",
		country: "United States",
		timeZone: "America/New_York",
		region: "Americas"
	},
	{
		id: "los-angeles",
		city: "Los Angeles",
		country: "United States",
		timeZone: "America/Los_Angeles",
		region: "Americas"
	},
	{
		id: "chicago",
		city: "Chicago",
		country: "United States",
		timeZone: "America/Chicago",
		region: "Americas"
	},
	{
		id: "tokyo",
		city: "Tokyo",
		country: "Japan",
		timeZone: "Asia/Tokyo",
		region: "Asia"
	},
	{
		id: "dubai",
		city: "Dubai",
		country: "UAE",
		timeZone: "Asia/Dubai",
		region: "Middle East"
	},
	{
		id: "singapore",
		city: "Singapore",
		country: "Singapore",
		timeZone: "Asia/Singapore",
		region: "Asia"
	},
	{
		id: "sydney",
		city: "Sydney",
		country: "Australia",
		timeZone: "Australia/Sydney",
		region: "Oceania"
	},
	{
		id: "paris",
		city: "Paris",
		country: "France",
		timeZone: "Europe/Paris",
		region: "Europe"
	},
	{
		id: "berlin",
		city: "Berlin",
		country: "Germany",
		timeZone: "Europe/Berlin",
		region: "Europe"
	},
	{
		id: "toronto",
		city: "Toronto",
		country: "Canada",
		timeZone: "America/Toronto",
		region: "Americas"
	},
	{
		id: "vancouver",
		city: "Vancouver",
		country: "Canada",
		timeZone: "America/Vancouver",
		region: "Americas"
	},
	{
		id: "hong-kong",
		city: "Hong Kong",
		country: "China",
		timeZone: "Asia/Hong_Kong",
		region: "Asia"
	},
	{
		id: "shanghai",
		city: "Shanghai",
		country: "China",
		timeZone: "Asia/Shanghai",
		region: "Asia"
	},
	{
		id: "seoul",
		city: "Seoul",
		country: "South Korea",
		timeZone: "Asia/Seoul",
		region: "Asia"
	},
	{
		id: "bangkok",
		city: "Bangkok",
		country: "Thailand",
		timeZone: "Asia/Bangkok",
		region: "Asia"
	},
	{
		id: "jakarta",
		city: "Jakarta",
		country: "Indonesia",
		timeZone: "Asia/Jakarta",
		region: "Asia"
	},
	{
		id: "riyadh",
		city: "Riyadh",
		country: "Saudi Arabia",
		timeZone: "Asia/Riyadh",
		region: "Middle East"
	},
	{
		id: "doha",
		city: "Doha",
		country: "Qatar",
		timeZone: "Asia/Qatar",
		region: "Middle East"
	},
	{
		id: "istanbul",
		city: "Istanbul",
		country: "Turkey",
		timeZone: "Europe/Istanbul",
		region: "Europe"
	},
	{
		id: "zurich",
		city: "Zurich",
		country: "Switzerland",
		timeZone: "Europe/Zurich",
		region: "Europe"
	},
	{
		id: "amsterdam",
		city: "Amsterdam",
		country: "Netherlands",
		timeZone: "Europe/Amsterdam",
		region: "Europe"
	},
	{
		id: "madrid",
		city: "Madrid",
		country: "Spain",
		timeZone: "Europe/Madrid",
		region: "Europe"
	},
	{
		id: "rome",
		city: "Rome",
		country: "Italy",
		timeZone: "Europe/Rome",
		region: "Europe"
	},
	{
		id: "moscow",
		city: "Moscow",
		country: "Russia",
		timeZone: "Europe/Moscow",
		region: "Europe"
	},
	{
		id: "cairo",
		city: "Cairo",
		country: "Egypt",
		timeZone: "Africa/Cairo",
		region: "Africa"
	},
	{
		id: "johannesburg",
		city: "Johannesburg",
		country: "South Africa",
		timeZone: "Africa/Johannesburg",
		region: "Africa"
	},
	{
		id: "nairobi",
		city: "Nairobi",
		country: "Kenya",
		timeZone: "Africa/Nairobi",
		region: "Africa"
	},
	{
		id: "lagos",
		city: "Lagos",
		country: "Nigeria",
		timeZone: "Africa/Lagos",
		region: "Africa"
	},
	{
		id: "sao-paulo",
		city: "São Paulo",
		country: "Brazil",
		timeZone: "America/Sao_Paulo",
		region: "Americas"
	},
	{
		id: "mexico-city",
		city: "Mexico City",
		country: "Mexico",
		timeZone: "America/Mexico_City",
		region: "Americas"
	},
	{
		id: "buenos-aires",
		city: "Buenos Aires",
		country: "Argentina",
		timeZone: "America/Argentina/Buenos_Aires",
		region: "Americas"
	},
	{
		id: "auckland",
		city: "Auckland",
		country: "New Zealand",
		timeZone: "Pacific/Auckland",
		region: "Oceania"
	},
	{
		id: "melbourne",
		city: "Melbourne",
		country: "Australia",
		timeZone: "Australia/Melbourne",
		region: "Oceania"
	},
	{
		id: "kathmandu",
		city: "Kathmandu",
		country: "Nepal",
		timeZone: "Asia/Kathmandu",
		region: "Asia"
	},
	{
		id: "dhaka",
		city: "Dhaka",
		country: "Bangladesh",
		timeZone: "Asia/Dhaka",
		region: "Asia"
	},
	{
		id: "karachi",
		city: "Karachi",
		country: "Pakistan",
		timeZone: "Asia/Karachi",
		region: "Asia"
	},
	{
		id: "kuala-lumpur",
		city: "Kuala Lumpur",
		country: "Malaysia",
		timeZone: "Asia/Kuala_Lumpur",
		region: "Asia"
	},
	{
		id: "manila",
		city: "Manila",
		country: "Philippines",
		timeZone: "Asia/Manila",
		region: "Asia"
	},
	{
		id: "honolulu",
		city: "Honolulu",
		country: "United States",
		timeZone: "Pacific/Honolulu",
		region: "Oceania"
	}
];
var DEFAULT_WORLD_CITY_IDS = [
	"new-delhi",
	"london",
	"new-york",
	"tokyo",
	"dubai"
];
// src/contexts/TimeToolsContext.tsx
var STORAGE_KEY = "aio_time_tools_v1";
var DEFAULT_DATA = {
	stopwatch: {
		accumulatedMs: 0,
		startedAt: null,
		laps: [],
		showMilliseconds: false
	},
	timer: {
		presetDurationMs: 3e5,
		remainingBeforeRunMs: 3e5,
		endAt: null,
		status: "idle",
		soundEnabled: true,
		tone: "chime"
	},
	alarms: [{
		id: "default-morning",
		hour: 7,
		minute: 0,
		label: "Morning Wake Up",
		enabled: false,
		repeatDays: [
			1,
			2,
			3,
			4,
			5
		],
		tone: "chime",
		vibrate: true,
		snoozedUntil: null
	}],
	alarmSnoozeMinutes: 5,
	worldClock: {
		pinnedCityIds: DEFAULT_WORLD_CITY_IDS,
		showSeconds: true
	}
};
function loadPersistedData() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return DEFAULT_DATA;
		const parsed = JSON.parse(raw);
		const timer = {
			...DEFAULT_DATA.timer,
			...parsed.timer || {}
		};
		if (timer.status === "running" && timer.endAt && timer.endAt <= Date.now()) {
			timer.status = "completed";
			timer.remainingBeforeRunMs = 0;
			timer.endAt = null;
		}
		return {
			stopwatch: {
				...DEFAULT_DATA.stopwatch,
				...parsed.stopwatch || {}
			},
			timer,
			alarms: Array.isArray(parsed.alarms) ? parsed.alarms : DEFAULT_DATA.alarms,
			alarmSnoozeMinutes: typeof parsed.alarmSnoozeMinutes === "number" && parsed.alarmSnoozeMinutes >= 1 ? parsed.alarmSnoozeMinutes : 5,
			worldClock: {
				pinnedCityIds: Array.isArray(parsed.worldClock?.pinnedCityIds) && parsed.worldClock.pinnedCityIds.length > 0 ? parsed.worldClock.pinnedCityIds : DEFAULT_WORLD_CITY_IDS,
				showSeconds: typeof parsed.worldClock?.showSeconds === "boolean" ? parsed.worldClock.showSeconds : true
			}
		};
	} catch {
		return DEFAULT_DATA;
	}
}
var TimeToolsContext = (0, import_react.createContext)(null);
var TimeToolsProvider = ({ children }) => {
	const [data, setData] = (0, import_react.useState)(() => loadPersistedData());
	const [ringingAlert, setRingingAlert] = (0, import_react.useState)(null);
	const dataRef = (0, import_react.useRef)(data);
	dataRef.current = data;
	const scheduledNativeAlarmIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
		} catch {}
	}, [data]);
	(0, import_react.useEffect)(() => {
		if (!isAndroidNativeBridgeAvailable()) return;
		const nowMs = Date.now();
		const desired = /* @__PURE__ */ new Map();
		for (const alarm of data.alarms) {
			if (!alarm.enabled) continue;
			let triggerAtMs = null;
			if (alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs) triggerAtMs = alarm.snoozedUntil;
			else for (let offset = 0; offset <= 7; offset += 1) {
				const candidate = new Date(nowMs);
				candidate.setDate(candidate.getDate() + offset);
				candidate.setHours(alarm.hour, alarm.minute, 0, 0);
				const candidateMs = candidate.getTime();
				if (candidateMs <= nowMs) continue;
				const minuteKey = `${candidate.getFullYear()}-${candidate.getMonth()}-${candidate.getDate()}-${candidate.getHours()}:${candidate.getMinutes()}`;
				if (alarm.lastTriggeredKey === minuteKey) continue;
				if (alarm.repeatDays.length === 0 || alarm.repeatDays.includes(candidate.getDay())) {
					triggerAtMs = candidateMs;
					break;
				}
			}
			if (triggerAtMs !== null) {
				const hh = alarm.hour.toString().padStart(2, "0");
				const mm = alarm.minute.toString().padStart(2, "0");
				desired.set(`alarm-${alarm.id}`, {
					triggerAtMs,
					title: alarm.label.trim() || "ALL IN ONE APP Alarm",
					body: alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs ? `Snoozed alarm (${hh}:${mm})` : `Scheduled alarm for ${hh}:${mm}`
				});
			}
		}
		if (data.timer.status === "running" && data.timer.endAt !== null && data.timer.endAt > nowMs) desired.set("timer-countdown", {
			triggerAtMs: data.timer.endAt,
			title: "Timer Finished",
			body: "Your countdown timer has ended."
		});
		for (const prevId of scheduledNativeAlarmIdsRef.current) if (!desired.has(prevId)) cancelNativeAlarm(prevId);
		for (const [id, entry] of desired.entries()) scheduleNativeAlarm(id, entry.triggerAtMs, entry.title, entry.body);
		scheduledNativeAlarmIdsRef.current = new Set(desired.keys());
	}, [data.alarms, data.timer]);
	const stopAlertOutputs = (0, import_react.useCallback)(() => {
		timeAudio.stopLoop();
		stopDeviceVibration();
	}, []);
	const triggerRing = (0, import_react.useCallback)((alert, playAudio) => {
		setRingingAlert(alert);
		if (playAudio) timeAudio.startLoop(alert.tone);
		if (alert.vibrate) triggerDeviceVibration([
			320,
			140,
			320,
			140,
			320
		]);
		sendLocalDeviceNotification(alert.title, alert.subtitle, `aio-${alert.kind}-${alert.id}`);
	}, []);
	(0, import_react.useEffect)(() => {
		const checkTick = () => {
			const current = dataRef.current;
			const nowMs = Date.now();
			const nowDate = new Date(nowMs);
			if (current.timer.status === "running" && current.timer.endAt !== null && nowMs >= current.timer.endAt) {
				setData((prev) => {
					if (prev.timer.status !== "running") return prev;
					return {
						...prev,
						timer: {
							...prev.timer,
							remainingBeforeRunMs: 0,
							endAt: null,
							status: "completed"
						}
					};
				});
				triggerRing({
					kind: "timer",
					id: "countdown-timer",
					title: "Timer Finished",
					subtitle: "Your countdown timer has ended.",
					tone: current.timer.tone,
					vibrate: true
				}, current.timer.soundEnabled);
			}
			const minuteKey = `${nowDate.getFullYear()}-${nowDate.getMonth()}-${nowDate.getDate()}-${nowDate.getHours()}:${nowDate.getMinutes()}`;
			const dayOfWeek = nowDate.getDay();
			const hr = nowDate.getHours();
			const min = nowDate.getMinutes();
			for (const alarm of current.alarms) {
				if (!alarm.enabled) continue;
				const isSnoozeDue = alarm.snoozedUntil !== null && nowMs >= alarm.snoozedUntil;
				const isRegularDue = alarm.hour === hr && alarm.minute === min && alarm.lastTriggeredKey !== minuteKey && (alarm.repeatDays.length === 0 || alarm.repeatDays.includes(dayOfWeek));
				if (isSnoozeDue || isRegularDue) {
					const timeStr = `${hr.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
					setData((prev) => ({
						...prev,
						alarms: prev.alarms.map((a) => {
							if (a.id !== alarm.id) return a;
							const isOneTime = a.repeatDays.length === 0 && !isSnoozeDue;
							return {
								...a,
								snoozedUntil: null,
								lastTriggeredKey: minuteKey,
								enabled: isOneTime ? false : a.enabled
							};
						})
					}));
					triggerRing({
						kind: "alarm",
						id: alarm.id,
						title: alarm.label.trim() || "Alarm",
						subtitle: isSnoozeDue ? `Snoozed alarm (${timeStr})` : `Scheduled alarm for ${timeStr}`,
						tone: alarm.tone,
						vibrate: alarm.vibrate
					}, true);
					break;
				}
			}
		};
		const interval = window.setInterval(checkTick, 500);
		return () => window.clearInterval(interval);
	}, [triggerRing]);
	(0, import_react.useEffect)(() => {
		return () => {
			stopAlertOutputs();
		};
	}, [stopAlertOutputs]);
	const startStopwatch = (0, import_react.useCallback)(() => {
		setData((prev) => {
			if (prev.stopwatch.startedAt !== null) return prev;
			return {
				...prev,
				stopwatch: {
					...prev.stopwatch,
					startedAt: Date.now()
				}
			};
		});
	}, []);
	const pauseStopwatch = (0, import_react.useCallback)(() => {
		setData((prev) => {
			if (prev.stopwatch.startedAt === null) return prev;
			const elapsed = prev.stopwatch.accumulatedMs + (Date.now() - prev.stopwatch.startedAt);
			return {
				...prev,
				stopwatch: {
					...prev.stopwatch,
					accumulatedMs: elapsed,
					startedAt: null
				}
			};
		});
	}, []);
	const resumeStopwatch = (0, import_react.useCallback)(() => {
		startStopwatch();
	}, [startStopwatch]);
	const resetStopwatch = (0, import_react.useCallback)(() => {
		setData((prev) => ({
			...prev,
			stopwatch: {
				...prev.stopwatch,
				accumulatedMs: 0,
				startedAt: null,
				laps: []
			}
		}));
	}, []);
	const lapStopwatch = (0, import_react.useCallback)(() => {
		setData((prev) => {
			const now = Date.now();
			const totalMs = prev.stopwatch.accumulatedMs + (prev.stopwatch.startedAt !== null ? now - prev.stopwatch.startedAt : 0);
			if (totalMs <= 0) return prev;
			const previousTotal = prev.stopwatch.laps.length > 0 ? prev.stopwatch.laps[0].totalMs : 0;
			const lapMs = Math.max(0, totalMs - previousTotal);
			const nextLap = {
				id: `${now}_${Math.random().toString(36).slice(2, 6)}`,
				number: prev.stopwatch.laps.length + 1,
				lapMs,
				totalMs
			};
			return {
				...prev,
				stopwatch: {
					...prev.stopwatch,
					laps: [nextLap, ...prev.stopwatch.laps]
				}
			};
		});
	}, []);
	const toggleStopwatchPrecision = (0, import_react.useCallback)(() => {
		setData((prev) => ({
			...prev,
			stopwatch: {
				...prev.stopwatch,
				showMilliseconds: !prev.stopwatch.showMilliseconds
			}
		}));
	}, []);
	const setTimerDuration = (0, import_react.useCallback)((ms) => {
		const safeMs = Math.max(1e3, Math.min(ms, 86399e3));
		stopAlertOutputs();
		setRingingAlert((curr) => curr?.kind === "timer" ? null : curr);
		setData((prev) => ({
			...prev,
			timer: {
				...prev.timer,
				presetDurationMs: safeMs,
				remainingBeforeRunMs: safeMs,
				endAt: null,
				status: "idle"
			}
		}));
	}, [stopAlertOutputs]);
	const startTimer = (0, import_react.useCallback)(() => {
		stopAlertOutputs();
		setRingingAlert((curr) => curr?.kind === "timer" ? null : curr);
		setData((prev) => {
			const baseMs = prev.timer.status === "idle" || prev.timer.status === "completed" ? prev.timer.presetDurationMs : prev.timer.remainingBeforeRunMs;
			if (baseMs <= 0) return prev;
			return {
				...prev,
				timer: {
					...prev.timer,
					remainingBeforeRunMs: baseMs,
					endAt: Date.now() + baseMs,
					status: "running"
				}
			};
		});
	}, [stopAlertOutputs]);
	const pauseTimer = (0, import_react.useCallback)(() => {
		setData((prev) => {
			if (prev.timer.status !== "running" || prev.timer.endAt === null) return prev;
			const rem = Math.max(0, prev.timer.endAt - Date.now());
			return {
				...prev,
				timer: {
					...prev.timer,
					remainingBeforeRunMs: rem,
					endAt: null,
					status: "paused"
				}
			};
		});
	}, []);
	const resumeTimer = (0, import_react.useCallback)(() => {
		setData((prev) => {
			if (prev.timer.status !== "paused" || prev.timer.remainingBeforeRunMs <= 0) return prev;
			return {
				...prev,
				timer: {
					...prev.timer,
					endAt: Date.now() + prev.timer.remainingBeforeRunMs,
					status: "running"
				}
			};
		});
	}, []);
	const resetTimer = (0, import_react.useCallback)(() => {
		stopAlertOutputs();
		setRingingAlert((curr) => curr?.kind === "timer" ? null : curr);
		setData((prev) => ({
			...prev,
			timer: {
				...prev.timer,
				remainingBeforeRunMs: prev.timer.presetDurationMs,
				endAt: null,
				status: "idle"
			}
		}));
	}, [stopAlertOutputs]);
	const addOneMinuteToTimer = (0, import_react.useCallback)(() => {
		setData((prev) => {
			const addMs = 6e4;
			if (prev.timer.status === "running" && prev.timer.endAt !== null) return {
				...prev,
				timer: {
					...prev.timer,
					endAt: prev.timer.endAt + addMs,
					presetDurationMs: prev.timer.presetDurationMs + addMs
				}
			};
			if (prev.timer.status === "paused") return {
				...prev,
				timer: {
					...prev.timer,
					remainingBeforeRunMs: prev.timer.remainingBeforeRunMs + addMs,
					presetDurationMs: prev.timer.presetDurationMs + addMs
				}
			};
			return prev;
		});
	}, []);
	const setTimerSoundEnabled = (0, import_react.useCallback)((enabled) => {
		setData((prev) => ({
			...prev,
			timer: {
				...prev.timer,
				soundEnabled: enabled
			}
		}));
	}, []);
	const setTimerTone = (0, import_react.useCallback)((tone) => {
		setData((prev) => ({
			...prev,
			timer: {
				...prev.timer,
				tone
			}
		}));
	}, []);
	const addAlarm = (0, import_react.useCallback)((alarm) => {
		const newAlarm = {
			...alarm,
			id: `alarm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
			snoozedUntil: null
		};
		setData((prev) => ({
			...prev,
			alarms: [...prev.alarms, newAlarm].sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute))
		}));
	}, []);
	const updateAlarm = (0, import_react.useCallback)((id, patch) => {
		setData((prev) => ({
			...prev,
			alarms: prev.alarms.map((a) => a.id === id ? {
				...a,
				...patch,
				snoozedUntil: null
			} : a).sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute))
		}));
	}, []);
	const toggleAlarm = (0, import_react.useCallback)((id) => {
		setData((prev) => ({
			...prev,
			alarms: prev.alarms.map((a) => a.id === id ? {
				...a,
				enabled: !a.enabled,
				snoozedUntil: null
			} : a)
		}));
	}, []);
	const deleteAlarm = (0, import_react.useCallback)((id) => {
		setData((prev) => ({
			...prev,
			alarms: prev.alarms.filter((a) => a.id !== id)
		}));
	}, []);
	const setAlarmSnoozeMinutes = (0, import_react.useCallback)((mins) => {
		setData((prev) => ({
			...prev,
			alarmSnoozeMinutes: Math.max(1, Math.min(30, mins))
		}));
	}, []);
	const addWorldCity = (0, import_react.useCallback)((cityId) => {
		setData((prev) => {
			if (prev.worldClock.pinnedCityIds.includes(cityId)) return prev;
			return {
				...prev,
				worldClock: {
					...prev.worldClock,
					pinnedCityIds: [...prev.worldClock.pinnedCityIds, cityId]
				}
			};
		});
	}, []);
	const removeWorldCity = (0, import_react.useCallback)((cityId) => {
		setData((prev) => ({
			...prev,
			worldClock: {
				...prev.worldClock,
				pinnedCityIds: prev.worldClock.pinnedCityIds.filter((id) => id !== cityId)
			}
		}));
	}, []);
	const toggleWorldClockSeconds = (0, import_react.useCallback)(() => {
		setData((prev) => ({
			...prev,
			worldClock: {
				...prev.worldClock,
				showSeconds: !prev.worldClock.showSeconds
			}
		}));
	}, []);
	const dismissRinging = (0, import_react.useCallback)(() => {
		stopAlertOutputs();
		const active = ringingAlert;
		setRingingAlert(null);
		if (active?.kind === "timer") setData((prev) => ({
			...prev,
			timer: {
				...prev.timer,
				status: "idle",
				remainingBeforeRunMs: prev.timer.presetDurationMs,
				endAt: null
			}
		}));
	}, [ringingAlert, stopAlertOutputs]);
	const snoozeRinging = (0, import_react.useCallback)(() => {
		const active = ringingAlert;
		stopAlertOutputs();
		setRingingAlert(null);
		if (active?.kind === "alarm") {
			const snoozeMs = dataRef.current.alarmSnoozeMinutes * 60 * 1e3;
			setData((prev) => ({
				...prev,
				alarms: prev.alarms.map((a) => a.id === active.id ? {
					...a,
					enabled: true,
					snoozedUntil: Date.now() + snoozeMs
				} : a)
			}));
		}
	}, [ringingAlert, stopAlertOutputs]);
	const clearAllTimeToolsData = (0, import_react.useCallback)(() => {
		stopAlertOutputs();
		setRingingAlert(null);
		localStorage.removeItem(STORAGE_KEY);
		setData(DEFAULT_DATA);
	}, [stopAlertOutputs]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeToolsContext.Provider, {
		value: {
			data,
			ringingAlert,
			startStopwatch,
			pauseStopwatch,
			resumeStopwatch,
			resetStopwatch,
			lapStopwatch,
			toggleStopwatchPrecision,
			setTimerDuration,
			startTimer,
			pauseTimer,
			resumeTimer,
			resetTimer,
			addOneMinuteToTimer,
			setTimerSoundEnabled,
			setTimerTone,
			addAlarm,
			updateAlarm,
			toggleAlarm,
			deleteAlarm,
			setAlarmSnoozeMinutes,
			addWorldCity,
			removeWorldCity,
			toggleWorldClockSeconds,
			dismissRinging,
			snoozeRinging,
			clearAllTimeToolsData
		},
		children
	});
};
function useTimeTools() {
	const ctx = (0, import_react.useContext)(TimeToolsContext);
	if (!ctx) throw new Error("useTimeTools must be used inside TimeToolsProvider");
	return ctx;
}
// src/components/time/TimeAlertOverlay.tsx
var TimeAlertOverlay = () => {
	const { data, ringingAlert, dismissRinging, snoozeRinging } = useTimeTools();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: ringingAlert && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			y: -24,
			scale: .96
		},
		animate: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: {
			opacity: 0,
			y: -24,
			scale: .96
		},
		transition: { duration: .2 },
		className: "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md rounded-3xl bg-[#111311] dark:bg-[#1E221D] text-white p-4 sm:p-5 shadow-2xl border border-accent-300/40",
		role: "alertdialog",
		"aria-live": "assertive",
		"aria-label": ringingAlert.title,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-11 w-11 rounded-2xl bg-accent-300 text-[#111311] flex items-center justify-center shrink-0",
					children: ringingAlert.kind === "alarm" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlarmClock, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hourglass, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-[11px] font-bold text-accent-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ringingAlert.kind === "alarm" ? "Alarm Ringing" : "Timer Complete" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base font-extrabold truncate",
							children: ringingAlert.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-white/75 truncate",
							children: ringingAlert.subtitle
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: dismissRinging,
				"aria-label": "Dismiss alert",
				className: "h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex items-center gap-2.5",
			children: [ringingAlert.kind === "alarm" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: snoozeRinging,
				className: "flex-1 min-h-[42px] rounded-2xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-bold transition",
				children: [
					"Snooze (",
					data.alarmSnoozeMinutes,
					"m)"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: dismissRinging,
				className: "flex-1 min-h-[42px] rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold transition",
				children: "Dismiss"
			})]
		})]
	}) });
};
// src/hooks/useFlashlight.ts
function useFlashlight() {
	const [mode, setMode] = (0, import_react.useState)("off");
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const [screenBrightness, setScreenBrightness] = (0, import_react.useState)(100);
	const streamRef = (0, import_react.useRef)(null);
	const trackRef = (0, import_react.useRef)(null);
	const stopHardwareStream = (0, import_react.useCallback)(() => {
		if (trackRef.current) {
			try {
				trackRef.current.stop();
			} catch {}
			trackRef.current = null;
		}
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			streamRef.current = null;
		}
	}, []);
	const turnOff = (0, import_react.useCallback)(() => {
		stopHardwareStream();
		setMode("off");
		setStatusMessage("");
	}, [stopHardwareStream]);
	const turnOn = (0, import_react.useCallback)(async () => {
		if (typeof navigator !== "undefined" && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function") try {
			const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
			const videoTrack = stream.getVideoTracks()[0];
			if (videoTrack) {
				const capabilities = typeof videoTrack.getCapabilities === "function" ? videoTrack.getCapabilities() : null;
				if (capabilities && capabilities.torch) {
					await videoTrack.applyConstraints({ advanced: [{ torch: true }] });
					streamRef.current = stream;
					trackRef.current = videoTrack;
					setMode("hardware");
					setStatusMessage("Device camera torch is active.");
					return "hardware";
				}
			}
			stream.getTracks().forEach((t) => t.stop());
		} catch {}
		setMode("screen");
		setStatusMessage("Hardware torch unavailable on this device. Using Screen Light.");
		return "screen";
	}, []);
	const toggle = (0, import_react.useCallback)(async () => {
		if (mode !== "off") {
			turnOff();
			return "off";
		}
		return turnOn();
	}, [
		mode,
		turnOff,
		turnOn
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			stopHardwareStream();
		};
	}, [stopHardwareStream]);
	return {
		mode,
		isOn: mode !== "off",
		isHardwareTorch: mode === "hardware",
		isScreenLight: mode === "screen",
		statusMessage,
		screenBrightness,
		setScreenBrightness,
		turnOn,
		turnOff,
		toggle
	};
}
// src/hooks/useTheme.ts
function useTheme(themeMode, themeAccent = "lime", themeSoftness = "normal") {
	const [resolvedTheme, setResolvedTheme] = (0, import_react.useState)(() => {
		if (themeMode === "dark") return "dark";
		if (themeMode === "light") return "light";
		return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	});
	(0, import_react.useEffect)(() => {
		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		const apply = () => {
			const isDark = themeMode === "dark" || themeMode === "system" && mediaQuery.matches;
			setResolvedTheme(isDark ? "dark" : "light");
			document.documentElement.classList.toggle("dark", isDark);
			const tokens = getThemeAccentTokens(themeAccent, themeSoftness);
			const rootStyle = document.documentElement.style;
			rootStyle.setProperty("--aio-accent-50", tokens[50]);
			rootStyle.setProperty("--aio-accent-100", tokens[100]);
			rootStyle.setProperty("--aio-accent-200", tokens[200]);
			rootStyle.setProperty("--aio-accent-300", tokens[300]);
			rootStyle.setProperty("--aio-accent-400", tokens[400]);
			rootStyle.setProperty("--aio-accent-500", tokens[500]);
			rootStyle.setProperty("--aio-accent-600", tokens[600]);
			rootStyle.setProperty("--aio-accent-700", tokens[700]);
			rootStyle.setProperty("--aio-accent-900", tokens[900]);
			rootStyle.setProperty("--aio-accent-950", tokens[950]);
			rootStyle.setProperty("--aio-accent-shadow", tokens.shadowRgba);
			const metaThemeColor = document.querySelector("meta[name=\"theme-color\"]");
			if (metaThemeColor) metaThemeColor.setAttribute("content", isDark ? "#0C0E0C" : tokens[400]);
		};
		apply();
		if (themeMode === "system") {
			mediaQuery.addEventListener("change", apply);
			return () => mediaQuery.removeEventListener("change", apply);
		}
	}, [
		themeMode,
		themeAccent,
		themeSoftness
	]);
	return resolvedTheme;
}
// src/pages/DashboardPage.tsx
var DashboardPage = ({ notes, onNavigate }) => {
	const { songs } = useAudioPlayer();
	const [activities, setActivities] = (0, import_react.useState)([]);
	const [storageInfo, setStorageInfo] = (0, import_react.useState)({
		usedBytes: 0,
		quotaBytes: 0
	});
	(0, import_react.useEffect)(() => {
		let mounted = true;
		Promise.all([dbService.getActivities(), dbService.getStorageStats()]).then(([acts, stats]) => {
			if (!mounted) return;
			setActivities(acts);
			setStorageInfo({
				usedBytes: stats.usedBytes,
				quotaBytes: stats.quotaBytes
			});
		});
		return () => {
			mounted = false;
		};
	}, [songs.length, notes.length]);
	const favouriteSongsCount = songs.filter((s) => s.isFavorite).length;
	const stats = [
		{
			label: "Imported Songs",
			value: songs.length,
			Icon: Music2,
			bg: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
		},
		{
			label: "Saved Notes",
			value: notes.length,
			Icon: FileText,
			bg: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
		},
		{
			label: "Favourite Songs",
			value: favouriteSongsCount,
			Icon: Heart,
			bg: "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300"
		},
		{
			label: "Storage Used",
			value: formatBytes(storageInfo.usedBytes),
			Icon: HardDrive,
			bg: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
		}
	];
	const quickTools = [
		{
			id: "music",
			label: "Music Player",
			Icon: Music2
		},
		{
			id: "my-music",
			label: "My Music",
			Icon: MyMusicIcon
		},
		{
			id: "notes",
			label: "Notes",
			Icon: FileText
		},
		{
			id: "flashlight",
			label: "Flashlight",
			Icon: Flashlight
		},
		{
			id: "clock",
			label: "Live Clock",
			Icon: Clock
		},
		{
			id: "time-tools",
			label: "Time Tools",
			Icon: AlarmClock
		},
		{
			id: "states",
			label: "States",
			Icon: MapPin
		},
		{
			id: "timber-calculator",
			label: "Timber Calculator",
			Icon: Trees
		},
		{
			id: "timber-gallery",
			label: "Timber Gallery",
			Icon: Images
		},
		{
			id: "ilovepdf",
			label: "I LOVE PDF",
			Icon: FileType2
		},
		{
			id: "all-calculator",
			label: "ALL Calculator",
			Icon: Calculator
		},
		{
			id: "qr-code",
			label: "QR Code",
			Icon: QrCode
		},
		{
			id: "typing",
			label: "Typing Test",
			Icon: Keyboard
		},
		{
			id: "fancy-text",
			label: "Fancy Text",
			Icon: Sparkles
		},
		{
			id: "vault",
			label: "Private Vault",
			Icon: ShieldCheck
		},
		{
			id: "profile",
			label: "Profile",
			Icon: User
		},
		{
			id: "settings",
			label: "Settings",
			Icon: Settings
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
				children: "Offline activity summary, device storage usage, and quick launch"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3.5",
				children: stats.map((item, idx) => {
					const Icon = item.Icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 10
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: idx * .04,
							duration: .22
						},
						className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-10 w-10 rounded-2xl flex items-center justify-center ${item.bg}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
								children: item.value
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs font-medium text-[#646A63] dark:text-[#9BA399]",
								children: item.label
							})
						]
					}, item.label);
				})
			}),
			storageInfo.quotaBytes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Offline IndexedDB Storage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono-tabular text-xs text-[#646A63] dark:text-[#9BA399]",
						children: [
							formatBytes(storageInfo.usedBytes),
							" / ",
							formatBytes(storageInfo.quotaBytes)
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 h-2.5 w-full rounded-full bg-[#EFECE6] dark:bg-[#1E221D] overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-accent-400",
						style: { width: `${Math.min(100, Math.max(2, storageInfo.usedBytes / storageInfo.quotaBytes * 100))}%` }
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] mb-3",
				children: "Quick Access"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2.5",
				children: quickTools.map((tool) => {
					const Icon = tool.Icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "button",
						whileTap: { scale: .96 },
						onClick: () => onNavigate(tool.id),
						className: "min-h-[44px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] shadow-sm flex items-center gap-2 text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] hover:border-accent-400 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tool.label })]
					}, tool.id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-5 w-5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "Recent Activities"
					})]
				}), activities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center text-sm text-[#646A63] dark:text-[#9BA399]",
					children: "Your recent offline actions (music playback, notes created, flashlight usage) will appear here."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-black/[0.05] dark:divide-white/[0.06]",
					children: activities.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] truncate",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
								children: item.detail
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-[#646A63] dark:text-[#9BA399] shrink-0",
							children: formatRelativeTime(item.timestamp)
						})]
					}, item.id))
				})]
			})
		]
	});
};
// src/utils/fancyTextGenerators.ts
var UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var LOWER = "abcdefghijklmnopqrstuvwxyz";
var DIGITS = "0123456789";
function buildRangeMap(upperStartCodePoint, lowerStartCodePoint, digitStartCodePoint, overrides = {}) {
	const map = {};
	for (let i = 0; i < 26; i += 1) {
		const uChar = UPPER[i];
		const lChar = LOWER[i];
		map[uChar] = overrides[uChar] ?? String.fromCodePoint(upperStartCodePoint + i);
		map[lChar] = overrides[lChar] ?? String.fromCodePoint(lowerStartCodePoint + i);
	}
	if (typeof digitStartCodePoint === "number") for (let i = 0; i < 10; i += 1) {
		const dChar = DIGITS[i];
		map[dChar] = overrides[dChar] ?? String.fromCodePoint(digitStartCodePoint + i);
	}
	else for (let i = 0; i < 10; i += 1) {
		const dChar = DIGITS[i];
		if (overrides[dChar]) map[dChar] = overrides[dChar];
	}
	for (const [k, v] of Object.entries(overrides)) map[k] = v;
	return map;
}
function mapText(text, map) {
	return Array.from(text).map((ch) => map[ch] ?? ch).join("");
}
var STYLISH_MAP = buildRangeMap(119912, 119938, 120782);
var FANCY_FULLWIDTH_MAP = buildRangeMap(65313, 65345, 65296, {
	"!": "！",
	"?": "？",
	"@": "＠",
	"#": "＃",
	"$": "＄",
	"%": "％",
	"&": "＆",
	"(": "（",
	")": "）",
	"+": "＋",
	"-": "－",
	"=": "＝",
	".": "．",
	",": "，",
	":": "：",
	";": "；"
});
var BOLD_MAP = buildRangeMap(120276, 120302, 120812);
var ITALIC_MAP = buildRangeMap(120328, 120354);
var CURSIVE_MAP = buildRangeMap(120016, 120042);
var BUBBLE_MAP = (() => {
	const map = {};
	const filledDigits = [
		"⓿",
		"❶",
		"❷",
		"❸",
		"❹",
		"❺",
		"❻",
		"❼",
		"❽",
		"❾"
	];
	for (let i = 0; i < 26; i += 1) {
		const bubbleChar = String.fromCodePoint(127312 + i);
		map[UPPER[i]] = bubbleChar;
		map[LOWER[i]] = bubbleChar;
	}
	for (let i = 0; i < 10; i += 1) map[DIGITS[i]] = filledDigits[i];
	return map;
})();
var SMALL_CAPS_MAP = (() => {
	const smallCaps = Array.from("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ");
	const supDigits = [
		"⁰",
		"¹",
		"²",
		"³",
		"⁴",
		"⁵",
		"⁶",
		"⁷",
		"⁸",
		"⁹"
	];
	const map = {};
	for (let i = 0; i < 26; i += 1) {
		map[UPPER[i]] = smallCaps[i];
		map[LOWER[i]] = smallCaps[i];
	}
	for (let i = 0; i < 10; i += 1) map[DIGITS[i]] = supDigits[i];
	return map;
})();
var UPSIDE_DOWN_MAP = {
	a: "ɐ",
	b: "q",
	c: "ɔ",
	d: "p",
	e: "ǝ",
	f: "ɟ",
	g: "ƃ",
	h: "ɥ",
	i: "ᴉ",
	j: "ɾ",
	k: "ʞ",
	l: "l",
	m: "ɯ",
	n: "u",
	o: "o",
	p: "d",
	q: "b",
	r: "ɹ",
	s: "s",
	t: "ʇ",
	u: "n",
	v: "ʌ",
	w: "ʍ",
	x: "x",
	y: "ʎ",
	z: "z",
	A: "∀",
	B: "ᗺ",
	C: "Ɔ",
	D: "ᗡ",
	E: "Ǝ",
	F: "Ⅎ",
	G: "פ",
	H: "H",
	I: "I",
	J: "ſ",
	K: "ʞ",
	L: "˥",
	M: "W",
	N: "N",
	O: "O",
	P: "Ԁ",
	Q: "Ό",
	R: "ᴚ",
	S: "S",
	T: "⊥",
	U: "∩",
	V: "Λ",
	W: "M",
	X: "X",
	Y: "⅄",
	Z: "Z",
	"0": "0",
	"1": "Ɩ",
	"2": "ᄅ",
	"3": "Ɛ",
	"4": "ㄣ",
	"5": "ϛ",
	"6": "9",
	"7": "ㄥ",
	"8": "8",
	"9": "6",
	".": "˙",
	",": "'",
	"'": ",",
	"\"": "„",
	"`": ",",
	"?": "¿",
	"!": "¡",
	"(": ")",
	")": "(",
	"[": "]",
	"]": "[",
	"{": "}",
	"}": "{",
	"<": ">",
	">": "<",
	"&": "⅋",
	"_": "‾",
	"^": "v",
	"/": "\\",
	"\\": "/"
};
var MIRROR_MAP = {
	a: "ɒ",
	b: "d",
	c: "ɔ",
	d: "b",
	e: "ɘ",
	f: "ꟻ",
	g: "ǫ",
	h: "ʜ",
	i: "i",
	j: "ꞁ",
	k: "ʞ",
	l: "l",
	m: "m",
	n: "ᴎ",
	o: "o",
	p: "q",
	q: "p",
	r: "ɿ",
	s: "ꙅ",
	t: "ƚ",
	u: "u",
	v: "v",
	w: "w",
	x: "x",
	y: "ʏ",
	z: "z",
	A: "A",
	B: "ᗺ",
	C: "Ɔ",
	D: "ᗡ",
	E: "Ǝ",
	F: "ꟻ",
	G: "Ꭾ",
	H: "H",
	I: "I",
	J: "Ⴑ",
	K: "ꓘ",
	L: "⅃",
	M: "M",
	N: "И",
	O: "O",
	P: "ꟼ",
	Q: "Ọ",
	R: "Я",
	S: "Ꙅ",
	T: "T",
	U: "U",
	V: "V",
	W: "W",
	X: "X",
	Y: "Y",
	Z: "Z",
	"(": ")",
	")": "(",
	"[": "]",
	"]": "[",
	"{": "}",
	"}": "{",
	"<": ">",
	">": "<",
	"/": "\\",
	"\\": "/",
	"?": "⸮"
};
var UNICODE_BOLD_ITALIC_MAP = buildRangeMap(120380, 120406, 120812);
var GLITCH_ABOVE = [
	"̀",
	"́",
	"̂",
	"̃",
	"̄",
	"̈",
	"̊",
	"̋",
	"̍"
];
var GLITCH_MID = [
	"̴",
	"̵",
	"̶",
	"̷",
	"̸"
];
var GLITCH_BELOW = [
	"̖",
	"̗",
	"̜",
	"̞",
	"̣",
	"̤",
	"̥",
	"̦",
	"̭"
];
function toGlitchText(text) {
	return Array.from(text).map((ch, idx) => {
		if (/\s/.test(ch)) return ch;
		const seed = (ch.codePointAt(0) ?? 0) + idx * 7;
		return `${ch}${GLITCH_ABOVE[seed % GLITCH_ABOVE.length]}${GLITCH_MID[seed * 3 % GLITCH_MID.length]}${GLITCH_BELOW[seed * 5 % GLITCH_BELOW.length]}`;
	}).join("");
}
function addCombiningMark(text, mark) {
	return Array.from(text).map((ch) => ch === "\n" || ch === "\r" ? ch : `${ch}${mark}`).join("");
}
var DOUBLE_STRUCK_MAP = buildRangeMap(120120, 120146, 120792, {
	C: "ℂ",
	H: "ℍ",
	N: "ℕ",
	P: "ℙ",
	Q: "ℚ",
	R: "ℝ",
	Z: "ℤ"
});
var GOTHIC_MAP = buildRangeMap(120172, 120198);
var MONOSPACE_MAP = buildRangeMap(120432, 120458, 120822);
var SQUARE_MAP = (() => {
	const map = {};
	for (let i = 0; i < 26; i += 1) {
		const sq = String.fromCodePoint(127280 + i);
		map[UPPER[i]] = sq;
		map[LOWER[i]] = sq;
	}
	for (let i = 0; i < 10; i += 1) map[DIGITS[i]] = `${DIGITS[i]}\uFE0F\u20E3`;
	return map;
})();
var CIRCLED_MAP = (() => {
	const map = {};
	const circledDigits = [
		"⓪",
		"①",
		"②",
		"③",
		"④",
		"⑤",
		"⑥",
		"⑦",
		"⑧",
		"⑨"
	];
	for (let i = 0; i < 26; i += 1) {
		map[UPPER[i]] = String.fromCodePoint(9398 + i);
		map[LOWER[i]] = String.fromCodePoint(9424 + i);
	}
	for (let i = 0; i < 10; i += 1) map[DIGITS[i]] = circledDigits[i];
	return map;
})();
var DECORATOR_EMOJIS = [
	"✨",
	"🌟",
	"💫",
	"🔥",
	"💎",
	"🌸",
	"⚡",
	"🌈"
];
function decorateWithEmojis(text) {
	return text.split("\n").map((line, lineIdx) => {
		const trimmed = line.trim();
		if (!trimmed) return line;
		const words = trimmed.split(/\s+/);
		const startEmoji = DECORATOR_EMOJIS[lineIdx % DECORATOR_EMOJIS.length];
		const endEmoji = DECORATOR_EMOJIS[(lineIdx + 2) % DECORATOR_EMOJIS.length];
		if (words.length === 1) return `${startEmoji} ${words[0]} ${endEmoji}`;
		return `${startEmoji} ${words.map((w, idx) => {
			if (idx === words.length - 1) return w;
			return `${w} ${DECORATOR_EMOJIS[(idx + lineIdx + 1) % DECORATOR_EMOJIS.length]}`;
		}).join(" ")} ${endEmoji}`;
	}).join("\n");
}
var BOLD_SERIF_MAP = buildRangeMap(119808, 119834, 120782);
var DARK_SQUARE_MAP = (() => {
	const map = {};
	for (let i = 0; i < 26; i += 1) {
		const sq = String.fromCodePoint(127344 + i);
		map[UPPER[i]] = sq;
		map[LOWER[i]] = sq;
	}
	for (let i = 0; i < 10; i += 1) map[DIGITS[i]] = `${DIGITS[i]}\uFE0F\u20E3`;
	return map;
})();
var PARENTHESIZED_MAP = (() => {
	const map = {};
	const parenDigits = [
		"(0)",
		"⑴",
		"⑵",
		"⑶",
		"⑷",
		"⑸",
		"⑹",
		"⑺",
		"⑻",
		"⑼"
	];
	for (let i = 0; i < 26; i += 1) {
		const ch = String.fromCodePoint(9372 + i);
		map[UPPER[i]] = ch;
		map[LOWER[i]] = ch;
	}
	for (let i = 0; i < 10; i += 1) map[DIGITS[i]] = parenDigits[i];
	return map;
})();
var SUPERSCRIPT_MAP = {
	A: "ᴬ",
	B: "ᴮ",
	C: "ᶜ",
	D: "ᴰ",
	E: "ᴱ",
	F: "ᶠ",
	G: "ᴳ",
	H: "ᴴ",
	I: "ᴵ",
	J: "ᴶ",
	K: "ᴷ",
	L: "ᴸ",
	M: "ᴹ",
	N: "ᴺ",
	O: "ᴼ",
	P: "ᴾ",
	Q: "Q",
	R: "ᴿ",
	S: "ˢ",
	T: "ᵀ",
	U: "ᵁ",
	V: "ⱽ",
	W: "ᵂ",
	X: "ˣ",
	Y: "ʸ",
	Z: "ᶻ",
	a: "ᵃ",
	b: "ᵇ",
	c: "ᶜ",
	d: "ᵈ",
	e: "ᵉ",
	f: "ᶠ",
	g: "ᵍ",
	h: "ʰ",
	i: "ⁱ",
	j: "ʲ",
	k: "ᵏ",
	l: "ˡ",
	m: "ᵐ",
	n: "ⁿ",
	o: "ᵒ",
	p: "ᵖ",
	q: "q",
	r: "ʳ",
	s: "ˢ",
	t: "ᵗ",
	u: "ᵘ",
	v: "ᵛ",
	w: "ʷ",
	x: "ˣ",
	y: "ʸ",
	z: "ᶻ",
	"0": "⁰",
	"1": "¹",
	"2": "²",
	"3": "³",
	"4": "⁴",
	"5": "⁵",
	"6": "⁶",
	"7": "⁷",
	"8": "⁸",
	"9": "⁹",
	"+": "⁺",
	"-": "⁻",
	"=": "⁼",
	"(": "⁽",
	")": "⁾"
};
function toVaporwaveSpaced(text) {
	return text.split("\n").map((line) => Array.from(line).map((ch) => ch === " " ? "  " : FANCY_FULLWIDTH_MAP[ch] ?? ch).join(" ").trim()).join("\n");
}
function toAlternatingCase(text) {
	let letterIdx = 0;
	return Array.from(text).map((ch) => {
		if (!/[a-zA-Z]/.test(ch)) return ch;
		const out = letterIdx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase();
		letterIdx += 1;
		return out;
	}).join("");
}
function wrapFramedLines(text, prefix, suffix, innerTransform) {
	return text.split("\n").map((line) => {
		const trimmed = line.trim();
		if (!trimmed) return line;
		return `${prefix}${innerTransform(trimmed)}${suffix}`;
	}).join("\n");
}
function toWideSpacedText(text) {
	return text.split("\n").map((line) => Array.from(line).map((ch) => ch === " " ? "  " : ch).join(" ").trim()).join("\n");
}
var TINY_SUBSCRIPT_MAP = {
	A: "ₐ",
	B: "ʙ",
	C: "ᴄ",
	D: "ᴅ",
	E: "ₑ",
	F: "ꜰ",
	G: "ɢ",
	H: "ₕ",
	I: "ᵢ",
	J: "ⱼ",
	K: "ₖ",
	L: "ₗ",
	M: "ₘ",
	N: "ₙ",
	O: "ₒ",
	P: "ₚ",
	Q: "ǫ",
	R: "ᵣ",
	S: "ₛ",
	T: "ₜ",
	U: "ᵤ",
	V: "ᵥ",
	W: "ᴡ",
	X: "ₓ",
	Y: "ʏ",
	Z: "ᴢ",
	a: "ₐ",
	b: "b",
	c: "c",
	d: "d",
	e: "ₑ",
	f: "f",
	g: "g",
	h: "ₕ",
	i: "ᵢ",
	j: "ⱼ",
	k: "ₖ",
	l: "ₗ",
	m: "ₘ",
	n: "ₙ",
	o: "ₒ",
	p: "ₚ",
	q: "q",
	r: "ᵣ",
	s: "ₛ",
	t: "ₜ",
	u: "ᵤ",
	v: "ᵥ",
	w: "w",
	x: "ₓ",
	y: "y",
	z: "z",
	"0": "₀",
	"1": "₁",
	"2": "₂",
	"3": "₃",
	"4": "₄",
	"5": "₅",
	"6": "₆",
	"7": "₇",
	"8": "₈",
	"9": "₉",
	"+": "₊",
	"-": "₋",
	"=": "₌",
	"(": "₍",
	")": "₎"
};
var UPPER_PARENTHESIZED_MAP = (() => {
	const map = {};
	const parenDigits = [
		"(0)",
		"⑴",
		"⑵",
		"⑶",
		"⑷",
		"⑸",
		"⑹",
		"⑺",
		"⑻",
		"⑼"
	];
	for (let i = 0; i < 26; i += 1) {
		const ch = String.fromCodePoint(127248 + i);
		map[UPPER[i]] = ch;
		map[LOWER[i]] = ch;
	}
	for (let i = 0; i < 10; i += 1) map[DIGITS[i]] = parenDigits[i];
	return map;
})();
var SLANTED_SERIF_ITALIC_MAP = buildRangeMap(119860, 119886, void 0, { h: "ℎ" });
function toWavyText(text) {
	let waveIdx = 0;
	return Array.from(text).map((ch) => {
		if (ch === "\n" || ch === "\r") return ch;
		if (ch === " ") return " ";
		const mark = waveIdx % 2 === 0 ? "̃" : "̰";
		waveIdx += 1;
		return `${ch}${mark}`;
	}).join("");
}
var LIGHT_SCRIPT_MAP = buildRangeMap(119964, 119990, void 0, {
	B: "ℬ",
	E: "ℰ",
	F: "ℱ",
	H: "ℋ",
	I: "ℐ",
	L: "ℒ",
	M: "ℳ",
	R: "ℛ",
	e: "ℯ",
	g: "ℊ",
	o: "ℴ"
});
function toHeavyZalgoText(text) {
	return Array.from(text).map((ch, idx) => {
		if (/\s/.test(ch)) return ch;
		const seed = (ch.codePointAt(0) ?? 0) + idx * 11;
		return `${ch}${GLITCH_ABOVE[seed % GLITCH_ABOVE.length]}${GLITCH_ABOVE[(seed + 3) % GLITCH_ABOVE.length]}${GLITCH_MID[seed * 2 % GLITCH_MID.length]}${GLITCH_BELOW[seed * 5 % GLITCH_BELOW.length]}${GLITCH_BELOW[(seed * 7 + 2) % GLITCH_BELOW.length]}`;
	}).join("");
}
var CLASSIC_FRAKTUR_MAP = buildRangeMap(120068, 120094, void 0, {
	C: "ℭ",
	H: "ℌ",
	I: "ℑ",
	R: "ℜ",
	Z: "ℨ"
});
function toFullwidthFramed(text) {
	return wrapFramedLines(text, "【 ", " 】", (line) => mapText(line, {
		...FANCY_FULLWIDTH_MAP,
		" ": "　"
	}));
}
var FANCY_TEXT_STYLES = [
	{
		id: "stylish",
		name: "Stylish Text Generator",
		description: "Bold serif italic elegance",
		transform: (text) => mapText(text, STYLISH_MAP)
	},
	{
		id: "fancy",
		name: "Fancy Font Generator",
		description: "Wide aesthetic fullwidth font",
		transform: (text) => mapText(text, FANCY_FULLWIDTH_MAP)
	},
	{
		id: "bold",
		name: "Bold Text Generator",
		description: "Strong sans-serif bold letters",
		transform: (text) => mapText(text, BOLD_MAP)
	},
	{
		id: "italic",
		name: "Italic Text Generator",
		description: "Clean slanted italic characters",
		transform: (text) => mapText(text, ITALIC_MAP)
	},
	{
		id: "cursive",
		name: "Cursive Text Generator",
		description: "Flowing calligraphic script",
		transform: (text) => mapText(text, CURSIVE_MAP)
	},
	{
		id: "bubble",
		name: "Bubble Text Generator",
		description: "Dark filled bubble badges",
		transform: (text) => mapText(text, BUBBLE_MAP)
	},
	{
		id: "small",
		name: "Small Text Generator",
		description: "Compact small caps & numbers",
		transform: (text) => mapText(text, SMALL_CAPS_MAP)
	},
	{
		id: "upside-down",
		name: "Upside Down Text",
		description: "Flipped 180° upside-down text",
		transform: (text) => Array.from(text).map((ch) => UPSIDE_DOWN_MAP[ch] ?? ch).reverse().join("")
	},
	{
		id: "reverse",
		name: "Reverse Text",
		description: "Backwards character order",
		transform: (text) => Array.from(text).reverse().join("")
	},
	{
		id: "mirror",
		name: "Mirror Text",
		description: "Horizontally reflected glyphs",
		transform: (text) => text.split("\n").map((line) => Array.from(line).map((ch) => MIRROR_MAP[ch] ?? ch).reverse().join("")).join("\n")
	},
	{
		id: "unicode",
		name: "Unicode Text Styles",
		description: "Modern bold-italic Unicode",
		transform: (text) => mapText(text, UNICODE_BOLD_ITALIC_MAP)
	},
	{
		id: "glitch",
		name: "Glitch Text",
		description: "Cyberpunk Zalgo glitch marks",
		transform: toGlitchText
	},
	{
		id: "strikethrough",
		name: "Strikethrough Text",
		description: "Crossed-out line overlay",
		transform: (text) => addCombiningMark(text, "̶")
	},
	{
		id: "underline",
		name: "Underline Text",
		description: "Continuous underlined characters",
		transform: (text) => addCombiningMark(text, "̲")
	},
	{
		id: "double-struck",
		name: "Double Struck Text",
		description: "Blackboard hollow outline font",
		transform: (text) => mapText(text, DOUBLE_STRUCK_MAP)
	},
	{
		id: "gothic",
		name: "Gothic Text",
		description: "Classic blackletter Fraktur style",
		transform: (text) => mapText(text, GOTHIC_MAP)
	},
	{
		id: "monospace",
		name: "Monospace Text",
		description: "Fixed-width typewriter Unicode",
		transform: (text) => mapText(text, MONOSPACE_MAP)
	},
	{
		id: "square",
		name: "Square Text",
		description: "Boxed block letter tiles",
		transform: (text) => mapText(text, SQUARE_MAP)
	},
	{
		id: "circled",
		name: "Circled Text",
		description: "Outlined circle letters & digits",
		transform: (text) => mapText(text, CIRCLED_MAP)
	},
	{
		id: "emoji-decorator",
		name: "Emoji Text Decorator",
		description: "Sparkling emoji accents & frames",
		transform: decorateWithEmojis
	},
	{
		id: "bold-serif",
		name: "Bold Serif Text",
		description: "Classic heavy serif bold Unicode",
		transform: (text) => mapText(text, BOLD_SERIF_MAP)
	},
	{
		id: "dark-square",
		name: "Dark Square Text",
		description: "Solid filled dark block tiles",
		transform: (text) => mapText(text, DARK_SQUARE_MAP)
	},
	{
		id: "parenthesized",
		name: "Parenthesized Text",
		description: "Letters & numbers inside brackets",
		transform: (text) => mapText(text, PARENTHESIZED_MAP)
	},
	{
		id: "superscript",
		name: "Superscript Text",
		description: "Tiny raised superscript letters",
		transform: (text) => mapText(text, SUPERSCRIPT_MAP)
	},
	{
		id: "double-underline",
		name: "Double Underline Text",
		description: "Bold double line underneath text",
		transform: (text) => addCombiningMark(text, "̳")
	},
	{
		id: "slash-through",
		name: "Slash Through Text",
		description: "Diagonal slash across characters",
		transform: (text) => addCombiningMark(text, "̷")
	},
	{
		id: "vaporwave-spaced",
		name: "Vaporwave Spaced Text",
		description: "Wide aesthetic spaced lettering",
		transform: toVaporwaveSpaced
	},
	{
		id: "alternating-case",
		name: "Alternating Case Text",
		description: "Playful mixed upper & lower case",
		transform: toAlternatingCase
	},
	{
		id: "starry-frame",
		name: "Starry Frame Text",
		description: "Iconic ★彡 gaming & bio border",
		transform: (text) => wrapFramedLines(text, "★彡 ", " 彡★", (line) => mapText(line, STYLISH_MAP))
	},
	{
		id: "fancy-bracket",
		name: "Fancy Bracket Text",
		description: "Clean 『✦ 』 decorative banner",
		transform: (text) => wrapFramedLines(text, "『✦ ", " ✦』", (line) => mapText(line, BOLD_MAP))
	},
	{
		id: "wide-spaced",
		name: "Wide Spaced Text",
		description: "Airy letter-by-letter spacing",
		transform: toWideSpacedText
	},
	{
		id: "tiny-subscript",
		name: "Tiny Subscript Text",
		description: "Low-baseline miniature characters",
		transform: (text) => mapText(text, TINY_SUBSCRIPT_MAP)
	},
	{
		id: "upper-parenthesized",
		name: "Upper Parenthesized Text",
		description: "Uppercase letters in parentheses",
		transform: (text) => mapText(text, UPPER_PARENTHESIZED_MAP)
	},
	{
		id: "slanted-serif",
		name: "Slanted Serif Italic",
		description: "Classic editorial slanted serif",
		transform: (text) => mapText(text, SLANTED_SERIF_ITALIC_MAP)
	},
	{
		id: "wavy-text",
		name: "Wavy Text",
		description: "Rippling tilde wave accents",
		transform: toWavyText
	},
	{
		id: "light-script",
		name: "Light Script Text",
		description: "Delicate handwritten calligraphy",
		transform: (text) => mapText(text, LIGHT_SCRIPT_MAP)
	},
	{
		id: "zalgo-heavy",
		name: "Heavy Zalgo Text",
		description: "Dense multi-stack corrupted glyphs",
		transform: toHeavyZalgoText
	},
	{
		id: "classic-fraktur",
		name: "Classic Fraktur Text",
		description: "Light medieval blackletter script",
		transform: (text) => mapText(text, CLASSIC_FRAKTUR_MAP)
	},
	{
		id: "fullwidth-framed",
		name: "Fullwidth Framed Text",
		description: "Aesthetic 【 】 framed wide text",
		transform: toFullwidthFramed
	},
	{
		id: "overline",
		name: "Overline Text",
		description: "Continuous top bar over letters",
		transform: (text) => addCombiningMark(text, "̅")
	}
];
async function copyTextToClipboard(value) {
	if (!value) return false;
	try {
		if (navigator.clipboard && window.isSecureContext) {
			await navigator.clipboard.writeText(value);
			return true;
		}
	} catch {}
	try {
		const textarea = document.createElement("textarea");
		textarea.value = value;
		textarea.setAttribute("readonly", "");
		textarea.style.position = "fixed";
		textarea.style.top = "-9999px";
		textarea.style.left = "-9999px";
		document.body.appendChild(textarea);
		textarea.focus();
		textarea.select();
		const ok = document.execCommand("copy");
		document.body.removeChild(textarea);
		return ok;
	} catch {
		return false;
	}
}
// src/pages/FancyTextPage.tsx
var FancyTextPage = () => {
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const [copiedAll, setCopiedAll] = (0, import_react.useState)(false);
	const copyTimerRef = (0, import_react.useRef)(null);
	const copyAllTimerRef = (0, import_react.useRef)(null);
	const hasText = inputText.trim().length > 0;
	const generatedStyles = (0, import_react.useMemo)(() => {
		if (!hasText) return [];
		return FANCY_TEXT_STYLES.map((style, index) => ({
			...style,
			index: index + 1,
			output: style.transform(inputText)
		}));
	}, [hasText, inputText]);
	const handleCopyOne = async (id, value) => {
		if (!await copyTextToClipboard(value)) return;
		setCopiedId(id);
		if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
		copyTimerRef.current = window.setTimeout(() => {
			setCopiedId((prev) => prev === id ? null : prev);
		}, 1800);
	};
	const handleCopyAll = async () => {
		if (!hasText || generatedStyles.length === 0) return;
		if (!await copyTextToClipboard(generatedStyles.map((item) => `${item.name}:\n${item.output}`).join("\n\n"))) return;
		setCopiedAll(true);
		if (copyAllTimerRef.current) window.clearTimeout(copyAllTimerRef.current);
		copyAllTimerRef.current = window.setTimeout(() => {
			setCopiedAll(false);
		}, 2e3);
	};
	const handleClear = () => {
		setInputText("");
		setCopiedId(null);
		setCopiedAll(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-accent-600 dark:text-accent-300",
							children: [
								"Offline Unicode Studio · ",
								FANCY_TEXT_STYLES.length,
								" Styles"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
							children: "Fancy Text"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-2xl",
							children: [
								"Type or paste your text below to instantly generate ",
								FANCY_TEXT_STYLES.length,
								" stylish Unicode fonts, flipped text, symbols, and emoji decorations — 100% offline."
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6" })
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "fancy-text-input",
							className: "text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
							children: "Enter Your Text"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-mono-tabular font-semibold text-[#646A63] dark:text-[#9BA399]",
							children: [
								inputText.length,
								" ",
								inputText.length === 1 ? "character" : "characters"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "fancy-text-input",
						rows: 3,
						value: inputText,
						onChange: (e) => setInputText(e.target.value),
						placeholder: "Type or paste any text, name, caption, or numbers here...",
						className: "w-full p-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.05] dark:border-white/[0.08] text-sm sm:text-base font-semibold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] focus:border-accent-400 focus:outline-none resize-y transition"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !inputText,
							onClick: handleClear,
							className: "min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] disabled:opacity-45 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] inline-flex items-center gap-2 transition active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: !hasText,
							onClick: handleCopyAll,
							className: "min-h-[44px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-45 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-sm transition active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed",
							children: copiedAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copied All!" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Copy All (",
								FANCY_TEXT_STYLES.length,
								" Styles)"
							] })] })
						})]
					})
				]
			}),
			!hasText ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-8 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, { className: "h-7 w-7" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md mx-auto space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Ready to Style Your Text"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
							children: [
								"Type or paste anything in the box above to see all ",
								FANCY_TEXT_STYLES.length,
								" fancy, bold, cursive, bubble, upside-down, and emoji-decorated styles right here."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setInputText("Hello World 2026!"),
						className: "min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Try Sample Text" })]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Generated Fancy Text Styles",
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [
							"Generated Styles (",
							generatedStyles.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold text-[#646A63] dark:text-[#9BA399]",
						children: "Tap Copy on any style"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
					children: generatedStyles.map((item) => {
						const isCopied = copiedId === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
							initial: {
								opacity: 0,
								y: 6
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: { duration: .16 },
							className: "rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-col justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-6 min-w-[24px] px-1.5 rounded-lg bg-accent-100 dark:bg-accent-900 text-[11px] font-extrabold font-mono-tabular text-accent-700 dark:text-accent-300 inline-flex items-center justify-center shrink-0",
											children: item.index
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
											children: item.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[11px] text-[#646A63] dark:text-[#9BA399]",
										children: item.description
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleCopyOne(item.id, item.output),
									"aria-label": `Copy ${item.name}`,
									className: `min-h-[38px] px-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition active:scale-[0.97] cursor-pointer ${isCopied ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#262C24]"}`,
									children: isCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copied!" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })] })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 text-sm sm:text-base font-medium text-[#111311] dark:text-[#F4F6F3] break-words whitespace-pre-wrap select-all",
								children: item.output
							})]
						}, item.id);
					})
				})]
			})
		]
	});
};
// src/pages/FlashlightPage.tsx
var FlashlightPage = ({ mode, statusMessage, onToggle }) => {
	const [darkBackdrop, setDarkBackdrop] = (0, import_react.useState)(true);
	const isOn = mode !== "off";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-3xl p-5 sm:p-8 min-h-[72vh] flex flex-col justify-between transition-colors duration-300 ${darkBackdrop ? "bg-[#0E110E] text-white border border-white/10 shadow-2xl" : "bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border border-black/[0.05] dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.05)]"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-xs font-bold ${darkBackdrop ? "text-white/70" : "text-[#646A63] dark:text-[#9BA399]"}`,
					children: mode === "hardware" ? "Camera LED Torch" : mode === "screen" ? "Screen Light Mode" : "Ready"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setDarkBackdrop((d) => !d),
					className: `min-h-[42px] px-4 rounded-2xl text-xs font-bold inline-flex items-center gap-2 transition ${darkBackdrop ? "bg-white/10 text-white hover:bg-white/15" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3]"}`,
					children: [darkBackdrop ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: darkBackdrop ? "Standard View" : "Dark Studio" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "my-10 flex flex-col items-center text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex items-center justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						animate: isOn ? {
							scale: [
								1,
								1.14,
								1
							],
							opacity: [
								.55,
								.2,
								.55
							]
						} : {
							scale: 1,
							opacity: .25
						},
						transition: isOn ? {
							repeat: Infinity,
							duration: 2.2,
							ease: "easeInOut"
						} : { duration: .3 },
						className: `absolute h-56 w-56 rounded-full ${isOn ? "bg-accent-300" : "bg-zinc-500/30"}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						animate: isOn ? { scale: 1.04 } : { scale: 1 },
						transition: { duration: .25 },
						className: `relative h-44 w-44 rounded-full p-2.5 transition-colors duration-300 ${isOn ? "bg-accent-300/25 ring-4 ring-accent-300" : "bg-zinc-500/15 ring-4 ring-zinc-500/30"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
							type: "button",
							whileTap: { scale: .93 },
							onClick: onToggle,
							"aria-label": isOn ? "Turn flashlight OFF" : "Turn flashlight ON",
							className: `h-full w-full rounded-full flex flex-col items-center justify-center gap-2 shadow-xl transition-colors duration-300 ${isOn ? "bg-accent-300 text-[#111311]" : darkBackdrop ? "bg-[#1D221D] text-zinc-300 hover:bg-[#252C25]" : "bg-[#111311] text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-11 w-11 stroke-[2.2]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-extrabold tracking-wider",
								children: isOn ? "ON" : "OFF"
							})]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 text-base font-extrabold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-3 w-3 rounded-full ${isOn ? "bg-accent-300" : "bg-zinc-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mode === "hardware" ? "Hardware Torch Active" : mode === "screen" ? "Screen Light Active" : "Flashlight is Off" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `text-sm max-w-xs mx-auto ${darkBackdrop ? "text-white/65" : "text-[#646A63] dark:text-[#9BA399]"}`,
						children: statusMessage || "Uses your rear camera LED torch when supported by hardware, or switches to a high-brightness white Screen Light fallback."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-2xl p-4 flex items-center gap-3 text-xs ${darkBackdrop ? "bg-white/5 text-white/70" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
				children: [mode === "hardware" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flashlight, { className: "h-5 w-5 text-accent-300 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-5 w-5 text-accent-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "If your browser or device does not expose rear camera torch hardware, tapping power opens a dedicated full-screen Screen Light instead." })]
			})
		]
	});
};
// src/pages/HomePage.tsx
var FEATURE_CARDS = [
	{
		id: "music",
		name: "Music Player",
		description: "Import & play audio offline",
		Icon: Music2,
		iconBg: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
	},
	{
		id: "my-music",
		name: "My Music",
		description: "Bundled offline MP3 library & player",
		Icon: MyMusicIcon,
		iconBg: "bg-gradient-to-br from-accent-200 to-accent-500 text-[#111311]"
	},
	{
		id: "notes",
		name: "Notes",
		description: "Color notes & pinned ideas",
		Icon: FileText,
		iconBg: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
	},
	{
		id: "flashlight",
		name: "Flashlight",
		description: "Torch & bright screen light",
		Icon: Flashlight,
		iconBg: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
	},
	{
		id: "clock",
		name: "Live Clock",
		description: "Digital & analog timepieces",
		Icon: Clock,
		iconBg: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
	},
	{
		id: "time-tools",
		name: "Time Tools",
		description: "Stopwatch, timer, alarm & world clock",
		Icon: AlarmClock,
		iconBg: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300"
	},
	{
		id: "states",
		name: "States",
		description: "28 Indian states & capitals",
		Icon: MapPin,
		iconBg: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
	},
	{
		id: "timber-calculator",
		name: "Timber Calculator",
		description: "Mass-timber carbon footprint",
		Icon: Trees,
		iconBg: "bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300"
	},
	{
		id: "timber-gallery",
		name: "Timber Gallery",
		description: "Portland & Zurich passive timber builds",
		Icon: Images,
		iconBg: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
	},
	{
		id: "ilovepdf",
		name: "I LOVE PDF",
		description: "Image to PDF & Text to PDF",
		Icon: FileType2,
		iconBg: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
	},
	{
		id: "all-calculator",
		name: "ALL Calculator",
		description: "Scientific, EMI, GST, BMI & units",
		Icon: Calculator,
		iconBg: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
	},
	{
		id: "qr-code",
		name: "QR Code",
		description: "Generate & scan QR codes offline",
		Icon: QrCode,
		iconBg: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300"
	},
	{
		id: "typing",
		name: "Typing Test",
		description: "1-min speed & accuracy practice",
		Icon: Keyboard,
		iconBg: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
	},
	{
		id: "fancy-text",
		name: "Fancy Text",
		description: "40 offline Unicode & stylish fonts",
		Icon: Sparkles,
		iconBg: "bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300"
	},
	{
		id: "profile",
		name: "Profile",
		description: "Preferences & offline data",
		Icon: User,
		iconBg: "bg-[#EFECE6] text-[#111311] dark:bg-[#242923] dark:text-[#F4F6F3]"
	},
	{
		id: "vault",
		name: "Private Vault",
		description: "Secure your private photos, videos and files.",
		Icon: ShieldCheck,
		iconBg: "bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white"
	}
];
var HomePage = ({ userName, clockFormat, notes, onNavigate, onSelectNote }) => {
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const { songs, currentSong, isPlaying, playSong, togglePlayPause, setIsNowPlayingOpen } = useAudioPlayer();
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(timer);
	}, []);
	const formattedDate = now.toLocaleDateString(void 0, {
		weekday: "long",
		month: "short",
		day: "numeric"
	});
	const formattedTime = now.toLocaleTimeString(void 0, {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: clockFormat === "12h"
	});
	const recentSongs = [...songs].sort((a, b) => (b.lastPlayedAt || b.addedAt) - (a.lastPlayedAt || a.addedAt)).slice(0, 3);
	const recentNotes = [...notes].sort((a, b) => Number(b.isPinned) - Number(a.isPinned) || b.updatedAt - a.updatedAt).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
						children: formattedDate
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-0.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] truncate",
						children: ["Hello, ", userName]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("clock"),
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] shadow-sm text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formattedTime })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.section, {
				initial: {
					opacity: 0,
					y: 12
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { duration: .28 },
				className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-5 sm:p-7 text-[#111311] shadow-[0_12px_32px_var(--aio-accent-shadow)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-[#111311]/75",
								children: [
									"Offline Utility Suite · ",
									songs.length,
									" ",
									songs.length === 1 ? "Song" : "Songs",
									" · ",
									notes.length,
									" ",
									notes.length === 1 ? "Note" : "Notes"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-balance",
								children: currentSong ? `Playing: ${currentSong.title}` : "Your Everyday Tools, Ready Offline"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-[#111311]/80",
								children: currentSong ? `${currentSong.artist} · Tap to expand player` : "Listen to local music, capture notes, check live time, and explore 28 states."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-2.5 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (currentSong) setIsNowPlayingOpen(true);
								else onNavigate("dashboard");
							},
							className: "min-h-[46px] px-5 rounded-full bg-[#111311] text-white text-sm font-bold inline-flex items-center gap-2 shadow-md hover:opacity-90 active:scale-[0.98] transition whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentSong ? "Open Player" : "View Dashboard" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-6 w-6 rounded-full bg-white/15 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })
							})]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "tools-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "tools-heading",
						className: "text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "All Features"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate("dashboard"),
						className: "text-xs font-bold text-accent-600 dark:text-accent-300 hover:underline whitespace-nowrap",
						children: "See Dashboard"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 md:grid-cols-3 gap-3.5",
					children: FEATURE_CARDS.map((card, idx) => {
						const Icon = card.Icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
							type: "button",
							initial: {
								opacity: 0,
								y: 10
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: idx * .03,
								duration: .22
							},
							whileHover: { y: -2 },
							whileTap: { scale: .97 },
							onClick: () => onNavigate(card.id),
							className: `group rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/60 transition ${card.id === "vault" ? "col-span-2 md:col-span-3" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-11 w-11 rounded-2xl flex items-center justify-center ${card.iconBg}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-accent-300 transition" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3.5 text-sm sm:text-base font-bold text-[#111311] dark:text-[#F4F6F3]",
									children: card.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399] line-clamp-2",
									children: card.description
								})
							]
						}, card.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Recently Played Music"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("music"),
							className: "text-xs font-bold text-accent-600 dark:text-accent-300 hover:underline",
							children: "Open Music"
						})]
					}), recentSongs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-[#111311] dark:text-[#F4F6F3]",
								children: "No offline songs imported yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Import MP3, WAV, M4A, AAC, or OGG tracks from your device to play offline."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onNavigate("music"),
								className: "mt-3.5 min-h-[40px] px-4 rounded-xl bg-accent-300 text-[#111311] text-xs font-bold hover:bg-accent-400 transition",
								children: "Import Music"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-black/[0.05] dark:divide-white/[0.06]",
						children: recentSongs.map((song) => {
							const isActive = currentSong?.id === song.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (isActive) togglePlayPause();
									else playSong(song.id);
								},
								className: "w-full py-2.5 first:pt-0 last:pb-0 flex items-center gap-3 text-left group",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArtworkThumb, {
										src: song.artworkDataUrl,
										title: song.title,
										sizeClass: "h-11 w-11"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-sm font-bold truncate ${isActive ? "text-accent-700 dark:text-accent-300" : "text-[#111311] dark:text-[#F4F6F3]"}`,
											children: song.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
											children: [
												song.artist,
												" · ",
												formatDuration(song.duration)
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `h-9 w-9 rounded-full flex items-center justify-center shrink-0 transition ${isActive && isPlaying ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] group-hover:bg-accent-300 group-hover:text-[#111311]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current ml-0.5" })
									})
								]
							}, song.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Recent Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("notes"),
							className: "text-xs font-bold text-accent-600 dark:text-accent-300 hover:underline",
							children: "All Notes"
						})]
					}), recentNotes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-[#111311] dark:text-[#F4F6F3]",
								children: "No notes saved yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Create colourful offline notes, checklists, or pinned reminders anytime."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onNavigate("notes"),
								className: "mt-3.5 min-h-[40px] px-4 rounded-xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-bold transition",
								children: "Create Note"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: recentNotes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectNote(note.id),
							className: "w-full rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] p-3.5 text-left transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
									children: note.title || "Untitled Note"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-[#646A63] dark:text-[#9BA399] shrink-0",
									children: [note.isPinned ? "Pinned · " : "", formatRelativeTime(note.updatedAt)]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399] line-clamp-1",
								children: note.content || "Empty note"
							})]
						}, note.id))
					})]
				})]
			})
		]
	});
};
// src/pages/LiveClockPage.tsx
var AnalogClockFace = ({ date, dark }) => {
	const seconds = date.getSeconds();
	const minutes = date.getMinutes() + seconds / 60;
	const hours = date.getHours() % 12 + minutes / 60;
	const secDeg = seconds * 6;
	const minDeg = minutes * 6;
	const hrDeg = hours * 30;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 240 240",
		className: "w-64 h-64 sm:w-72 sm:h-72 mx-auto drop-shadow-md",
		"aria-label": `Analog clock showing ${date.toLocaleTimeString()}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "120",
				cy: "120",
				r: "112",
				className: dark ? "fill-[#151815] stroke-white/15" : "fill-white stroke-black/10",
				strokeWidth: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "120",
				cy: "120",
				r: "100",
				className: "fill-none stroke-accent-400/20",
				strokeWidth: "1.5"
			}),
			Array.from({ length: 12 }).map((_, i) => {
				const angle = i * 30;
				const isCardinal = i % 3 === 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "120",
					y1: isCardinal ? "20" : "24",
					x2: "120",
					y2: "34",
					transform: `rotate(${angle} 120 120)`,
					stroke: isCardinal ? "var(--aio-accent-400)" : dark ? "#646A63" : "#9BA399",
					strokeWidth: isCardinal ? "3.5" : "2",
					strokeLinecap: "round"
				}, i);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "120",
				y1: "128",
				x2: "120",
				y2: "68",
				transform: `rotate(${hrDeg} 120 120)`,
				stroke: dark ? "#F4F6F3" : "#111311",
				strokeWidth: "6",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "120",
				y1: "130",
				x2: "120",
				y2: "46",
				transform: `rotate(${minDeg} 120 120)`,
				stroke: dark ? "#D6DCD4" : "#30362F",
				strokeWidth: "4",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "120",
				y1: "138",
				x2: "120",
				y2: "36",
				transform: `rotate(${secDeg} 120 120)`,
				stroke: "var(--aio-accent-400)",
				strokeWidth: "2.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "120",
				cy: "120",
				r: "6",
				fill: "var(--aio-accent-400)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "120",
				cy: "120",
				r: "2.5",
				className: dark ? "fill-[#151815]" : "fill-white"
			})
		]
	});
};
var LiveClockPage = ({ clockFormat, resolvedTheme, onChangeClockFormat, onChangeThemeMode }) => {
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const [design, setDesign] = (0, import_react.useState)("digital");
	const [isFullscreen, setIsFullscreen] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	const enteredNativeFsRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(timer);
	}, []);
	const toggleFullscreen = async () => {
		const next = !isFullscreen;
		setIsFullscreen(next);
		try {
			if (next && containerRef.current && containerRef.current.requestFullscreen) {
				await containerRef.current.requestFullscreen();
				enteredNativeFsRef.current = Boolean(document.fullscreenElement);
			} else if (!next && document.fullscreenElement && document.exitFullscreen) {
				enteredNativeFsRef.current = false;
				await document.exitFullscreen();
			}
		} catch {
			enteredNativeFsRef.current = false;
		}
	};
	useRegisterBackHandler(isFullscreen, () => {
		toggleFullscreen();
	});
	(0, import_react.useEffect)(() => {
		const onFsChange = () => {
			if (document.fullscreenElement) enteredNativeFsRef.current = true;
			else if (enteredNativeFsRef.current) {
				enteredNativeFsRef.current = false;
				setIsFullscreen(false);
			}
		};
		document.addEventListener("fullscreenchange", onFsChange);
		return () => document.removeEventListener("fullscreenchange", onFsChange);
	}, []);
	const rawHours = now.getHours();
	const isPM = rawHours >= 12;
	const displayHours = clockFormat === "12h" ? (rawHours % 12 || 12).toString().padStart(2, "0") : rawHours.toString().padStart(2, "0");
	const displayMins = now.getMinutes().toString().padStart(2, "0");
	const displaySecs = now.getSeconds().toString().padStart(2, "0");
	const dayName = now.toLocaleDateString(void 0, { weekday: "long" });
	const dateLine = now.toLocaleDateString(void 0, {
		month: "long",
		day: "numeric",
		year: "numeric"
	});
	const isDark = resolvedTheme === "dark";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: isFullscreen ? "fixed inset-0 z-50 bg-[#F4F5F2] dark:bg-[#0C0E0C] p-5 sm:p-10 flex flex-col justify-between" : "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-8 min-h-[72vh] flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.08]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2.5",
				children: [isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: toggleFullscreen,
					className: "min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-semibold text-sm inline-flex items-center gap-2 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit Full Screen" })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setDesign("digital"),
						className: `min-h-[34px] px-3.5 rounded-xl text-xs font-bold transition ${design === "digital" ? "bg-accent-300 text-[#111311]" : "text-[#646A63] dark:text-[#9BA399]"}`,
						children: "Digital"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setDesign("analog"),
						className: `min-h-[34px] px-3.5 rounded-xl text-xs font-bold transition ${design === "analog" ? "bg-accent-300 text-[#111311]" : "text-[#646A63] dark:text-[#9BA399]"}`,
						children: "Analog"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 ml-auto",
					children: [
						isFullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDesign("digital"),
								className: `min-h-[34px] px-3 rounded-xl text-xs font-bold transition ${design === "digital" ? "bg-accent-300 text-[#111311]" : "text-[#646A63] dark:text-[#9BA399]"}`,
								children: "Digital"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDesign("analog"),
								className: `min-h-[34px] px-3 rounded-xl text-xs font-bold transition ${design === "analog" ? "bg-accent-300 text-[#111311]" : "text-[#646A63] dark:text-[#9BA399]"}`,
								children: "Analog"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChangeClockFormat(clockFormat === "12h" ? "24h" : "12h"),
							className: "min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
							children: clockFormat.toUpperCase()
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChangeThemeMode(isDark ? "light" : "dark"),
							"aria-label": "Toggle Light/Dark theme",
							className: "h-[42px] w-[42px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center",
							children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: toggleFullscreen,
							"aria-label": isFullscreen ? "Exit fullscreen" : "Enter fullscreen",
							className: "h-[42px] w-[42px] rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] flex items-center justify-center",
							children: isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "h-4 w-4" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					scale: .96
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				transition: { duration: .2 },
				className: "my-10 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base font-bold text-accent-600 dark:text-accent-300",
						children: dayName
					}),
					design === "digital" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-col items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-baseline gap-2 sm:gap-3 font-mono-tabular",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-6xl sm:text-8xl font-bold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
								children: [
									displayHours,
									":",
									displayMins
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-2xl sm:text-4xl font-bold text-accent-400",
									children: [":", displaySecs]
								}), clockFormat === "12h" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm sm:text-base font-extrabold text-[#646A63] dark:text-[#9BA399]",
									children: isPM ? "PM" : "AM"
								})]
							})]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalogClockFace, {
							date: now,
							dark: isDark
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-lg font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
							children: [
								displayHours,
								":",
								displayMins,
								":",
								displaySecs,
								" ",
								clockFormat === "12h" ? isPM ? "PM" : "AM" : ""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base sm:text-lg font-semibold text-[#646A63] dark:text-[#9BA399]",
						children: dateLine
					})
				]
			}, design),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center text-xs text-[#646A63] dark:text-[#9BA399] space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Synchronized with device local time · Works 100% offline" }), isFullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-extrabold tracking-wide",
					children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
				})]
			})
		]
	});
};
// src/pages/StatesPage.tsx
var REGIONS = [
	"All",
	"North",
	"South",
	"East",
	"West",
	"Central",
	"Northeast"
];
var StatesPage = () => {
	const [search, setSearch] = (0, import_react.useState)("");
	const [region, setRegion] = (0, import_react.useState)("All");
	const [selectedState, setSelectedState] = (0, import_react.useState)(null);
	useRegisterBackHandler(Boolean(selectedState), () => setSelectedState(null));
	const filtered = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return INDIAN_STATES.filter((st) => {
			const matchesRegion = region === "All" || st.region === region;
			const matchesQuery = !q || st.name.toLowerCase().includes(q) || st.capital.toLowerCase().includes(q) || st.region.toLowerCase().includes(q);
			return matchesRegion && matchesQuery;
		});
	}, [search, region]);
	if (selectedState) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			x: 16
		},
		animate: {
			opacity: 1,
			x: 0
		},
		transition: { duration: .2 },
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setSelectedState(null),
				className: "min-h-[44px] px-4 rounded-2xl bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] font-semibold text-sm inline-flex items-center gap-2 shadow-sm border border-black/5 dark:border-white/10 active:scale-95 transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All 28 States" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-6 sm:p-8 text-[#111311] shadow-lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold text-[#111311]/75",
						children: [
							selectedState.region,
							" India · Formed ",
							selectedState.formed
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight",
						children: selectedState.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#111311] text-white px-4 py-2 text-sm font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Capital: ", selectedState.capital] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 gap-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-[#646A63] dark:text-[#9BA399]",
							children: "Area"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
							children: [selectedState.areaKm2, " km²"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-[#646A63] dark:text-[#9BA399]",
							children: "Region"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: selectedState.region
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2 sm:col-span-1 rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-[#646A63] dark:text-[#9BA399]",
							children: "Languages"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
							children: selectedState.languages.join(", ")
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: selectedState.highlight
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]",
					children: selectedState.description
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-4 border-t border-black/[0.06] dark:border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Notable Places" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2.5 flex flex-wrap gap-2",
						children: selectedState.famousPlaces.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-1.5 text-xs font-semibold text-[#111311] dark:text-[#F4F6F3]",
							children: place
						}, place))
					})]
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
				children: [
					"Complete offline directory of all ",
					INDIAN_STATES.length,
					" Indian states & capitals"
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-[#8E948C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "search",
					value: search,
					onChange: (e) => setSearch(e.target.value),
					placeholder: "Search by state name or capital...",
					className: "w-full min-h-[48px] rounded-2xl bg-white dark:bg-[#151815] pl-11 pr-4 text-sm font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] shadow-sm border border-black/[0.04] dark:border-white/[0.06] focus:border-accent-400 focus:outline-none transition"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1",
				children: REGIONS.map((reg) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRegion(reg),
						className: `min-h-[38px] px-4 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition ${region === reg ? "bg-accent-300 text-[#111311] shadow-sm" : "bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.04] dark:border-white/[0.06]"}`,
						children: reg
					}, reg);
				})
			}),
			filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-8 w-8 mx-auto text-[#8E948C]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
					children: [
						"No states matched \"",
						search,
						"\""
					]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5",
				children: filtered.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
					type: "button",
					whileHover: { y: -2 },
					whileTap: { scale: .98 },
					onClick: () => setSelectedState(st),
					className: "rounded-3xl bg-white dark:bg-[#151815] p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-accent-600 dark:text-accent-300",
								children: [
									st.region,
									" · Capital: ",
									st.capital
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
								children: st.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399] truncate",
								children: st.highlight
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center shrink-0 text-[#111311] dark:text-[#F4F6F3]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
					})]
				}, st.id))
			})
		]
	});
};
// src/pages/TimeToolsPage.tsx
function formatCompactDuration(ms) {
	const totalSec = Math.max(0, Math.floor(ms / 1e3));
	const hrs = Math.floor(totalSec / 3600);
	const mins = Math.floor(totalSec % 3600 / 60);
	const secs = totalSec % 60;
	if (hrs > 0) return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
	return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}
var TimeToolsPage = ({ clockFormat, onNavigate }) => {
	const { data } = useTimeTools();
	const [tickNow, setTickNow] = (0, import_react.useState)(() => Date.now());
	const hasLiveTicker = data.stopwatch.startedAt !== null || data.timer.status === "running";
	(0, import_react.useEffect)(() => {
		const interval = window.setInterval(() => setTickNow(Date.now()), hasLiveTicker ? 250 : 1e3);
		return () => window.clearInterval(interval);
	}, [hasLiveTicker]);
	const stopwatchMs = data.stopwatch.accumulatedMs + (data.stopwatch.startedAt !== null ? Math.max(0, tickNow - data.stopwatch.startedAt) : 0);
	const timerMs = data.timer.status === "running" && data.timer.endAt !== null ? Math.max(0, data.timer.endAt - tickNow) : data.timer.status === "paused" ? data.timer.remainingBeforeRunMs : data.timer.status === "completed" ? 0 : data.timer.presetDurationMs;
	const enabledAlarms = data.alarms.filter((a) => a.enabled);
	const nextAlarmLabel = (() => {
		if (enabledAlarms.length === 0) return "No active alarms";
		const first = enabledAlarms[0];
		const d = /* @__PURE__ */ new Date();
		d.setHours(first.hour, first.minute, 0, 0);
		const t = d.toLocaleTimeString(void 0, {
			hour: "2-digit",
			minute: "2-digit",
			hour12: clockFormat === "12h"
		});
		return `${enabledAlarms.length} active · ${t}`;
	})();
	const localTimeStr = new Date(tickNow).toLocaleTimeString(void 0, {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: clockFormat === "12h"
	});
	const options = [
		{
			id: "time-stopwatch",
			name: "Stopwatch",
			description: "Precise elapsed timer with lap splits",
			status: data.stopwatch.startedAt !== null ? `Running · ${formatCompactDuration(stopwatchMs)}` : stopwatchMs > 0 ? `Paused · ${formatCompactDuration(stopwatchMs)}` : "Ready at 00:00",
			isLive: data.stopwatch.startedAt !== null,
			Icon: Timer,
			iconBg: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
		},
		{
			id: "time-timer",
			name: "Timer",
			description: "Countdown timer with offline sound alert",
			status: data.timer.status === "running" ? `Counting · ${formatCompactDuration(timerMs)}` : data.timer.status === "paused" ? `Paused · ${formatCompactDuration(timerMs)}` : data.timer.status === "completed" ? "Time is up" : `Preset · ${formatCompactDuration(timerMs)}`,
			isLive: data.timer.status === "running",
			Icon: Hourglass,
			iconBg: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
		},
		{
			id: "time-alarm",
			name: "Alarm Clock",
			description: "Local alerts, repeat days & snooze",
			status: nextAlarmLabel,
			isLive: enabledAlarms.length > 0,
			Icon: AlarmClock,
			iconBg: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
		},
		{
			id: "time-world-clock",
			name: "World Clock",
			description: "Offline global city timezones",
			status: `${data.worldClock.pinnedCityIds.length} pinned ${data.worldClock.pinnedCityIds.length === 1 ? "city" : "cities"}`,
			Icon: Globe,
			iconBg: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold text-accent-600 dark:text-accent-300",
					children: "Offline Time Utilities"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-0.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
					children: "Time Tools"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
					children: "Choose a tool to open it on its own screen. All settings save locally."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-2.5 text-right shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]",
					children: "Local Time"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
					children: localTimeStr
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
			children: options.map((item, idx) => {
				const Icon = item.Icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
					type: "button",
					initial: {
						opacity: 0,
						y: 8
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						delay: idx * .04,
						duration: .2
					},
					whileHover: { y: -2 },
					whileTap: { scale: .98 },
					onClick: () => onNavigate(item.id),
					className: "group rounded-3xl bg-white dark:bg-[#151815] p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/70 transition flex flex-col justify-between min-h-[164px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-accent-300 transition" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]",
								children: item.description
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 pt-3 border-t border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs font-bold font-mono-tabular ${item.isLive ? "text-accent-700 dark:text-accent-300" : "text-[#646A63] dark:text-[#9BA399]"}`,
								children: item.status
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[#111311] dark:text-[#F4F6F3] group-hover:text-accent-600 dark:group-hover:text-accent-300 transition",
								children: "Open"
							})]
						})
					]
				}, item.id);
			})
		})]
	});
};
// src/pages/time/AlarmClockPage.tsx
var WEEKDAYS = [
	{
		id: 0,
		short: "Su"
	},
	{
		id: 1,
		short: "Mo"
	},
	{
		id: 2,
		short: "Tu"
	},
	{
		id: 3,
		short: "We"
	},
	{
		id: 4,
		short: "Th"
	},
	{
		id: 5,
		short: "Fr"
	},
	{
		id: 6,
		short: "Sa"
	}
];
var TONES = [
	{
		id: "chime",
		label: "Gentle Chime"
	},
	{
		id: "bell",
		label: "Classic Bell"
	},
	{
		id: "pulse",
		label: "Crisp Pulse"
	}
];
function formatAlarmTime(hour, minute, clockFormat) {
	(/* @__PURE__ */ new Date()).setHours(hour, minute, 0, 0);
	if (clockFormat === "24h") return {
		time: `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`,
		period: ""
	};
	const period = hour >= 12 ? "PM" : "AM";
	return {
		time: `${(hour % 12 || 12).toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`,
		period
	};
}
function formatRepeatSummary(days) {
	if (days.length === 0) return "Once";
	if (days.length === 7) return "Every day";
	const sorted = [...days].sort((a, b) => a - b);
	if (sorted.join(",") === "1,2,3,4,5") return "Weekdays";
	if (sorted.join(",") === "0,6") return "Weekends";
	return sorted.map((d) => WEEKDAYS.find((w) => w.id === d)?.short || "").join(" ");
}
function getNextAlarmMs(alarm, nowMs) {
	if (!alarm.enabled) return null;
	if (alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs) return alarm.snoozedUntil;
	const now = new Date(nowMs);
	for (let offset = 0; offset <= 7; offset += 1) {
		const candidate = new Date(now);
		candidate.setDate(now.getDate() + offset);
		candidate.setHours(alarm.hour, alarm.minute, 0, 0);
		if (candidate.getTime() <= nowMs) continue;
		if (alarm.repeatDays.length === 0 || alarm.repeatDays.includes(candidate.getDay())) return candidate.getTime();
	}
	return null;
}
function formatCountdownUntil(targetMs, nowMs) {
	const diffMin = Math.max(1, Math.ceil((targetMs - nowMs) / 6e4));
	const days = Math.floor(diffMin / 1440);
	const hrs = Math.floor(diffMin % 1440 / 60);
	const mins = diffMin % 60;
	const parts = [];
	if (days > 0) parts.push(`${days}d`);
	if (hrs > 0) parts.push(`${hrs}h`);
	if (mins > 0 || parts.length === 0) parts.push(`${mins}m`);
	return `in ${parts.join(" ")}`;
}
var AlarmClockPage = ({ clockFormat, onBack }) => {
	const { data, addAlarm, updateAlarm, toggleAlarm, deleteAlarm, setAlarmSnoozeMinutes } = useTimeTools();
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const [notifPermission, setNotifPermission] = (0, import_react.useState)(() => getLocalNotificationPermission());
	const [editorOpen, setEditorOpen] = (0, import_react.useState)(false);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [timeInput, setTimeInput] = (0, import_react.useState)("07:30");
	const [labelInput, setLabelInput] = (0, import_react.useState)("");
	const [repeatDays, setRepeatDays] = (0, import_react.useState)([]);
	const [toneInput, setToneInput] = (0, import_react.useState)("chime");
	const [vibrateInput, setVibrateInput] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => setNowMs(Date.now()), 15e3);
		return () => window.clearInterval(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		if (getLocalNotificationPermission() === "default") requestLocalNotificationPermission().then((res) => setNotifPermission(res));
		const syncPerm = () => setNotifPermission(getLocalNotificationPermission());
		window.addEventListener("focus", syncPerm);
		return () => window.removeEventListener("focus", syncPerm);
	}, []);
	const ensureNotificationPermission = async () => {
		if (getLocalNotificationPermission() === "default") {
			const res = await requestLocalNotificationPermission();
			setNotifPermission(res);
		}
	};
	const openCreateModal = () => {
		ensureNotificationPermission();
		const soon = new Date(Date.now() + 36e5);
		const hh = soon.getHours().toString().padStart(2, "0");
		const mm = soon.getMinutes().toString().padStart(2, "0");
		setEditingId(null);
		setTimeInput(`${hh}:${mm}`);
		setLabelInput("");
		setRepeatDays([]);
		setToneInput("chime");
		setVibrateInput(true);
		setEditorOpen(true);
	};
	const openEditModal = (alarm) => {
		setEditingId(alarm.id);
		setTimeInput(`${alarm.hour.toString().padStart(2, "0")}:${alarm.minute.toString().padStart(2, "0")}`);
		setLabelInput(alarm.label);
		setRepeatDays(alarm.repeatDays);
		setToneInput(alarm.tone);
		setVibrateInput(alarm.vibrate);
		setEditorOpen(true);
	};
	const handleSaveAlarm = async (e) => {
		e.preventDefault();
		await ensureNotificationPermission();
		const [hStr, mStr] = timeInput.split(":");
		const parsedH = parseInt(hStr ?? "", 10);
		const parsedM = parseInt(mStr ?? "", 10);
		const hour = Number.isFinite(parsedH) ? Math.max(0, Math.min(23, parsedH)) : 7;
		const minute = Number.isFinite(parsedM) ? Math.max(0, Math.min(59, parsedM)) : 0;
		if (editingId) updateAlarm(editingId, {
			hour,
			minute,
			label: labelInput.trim(),
			repeatDays,
			tone: toneInput,
			vibrate: vibrateInput,
			enabled: true
		});
		else addAlarm({
			hour,
			minute,
			label: labelInput.trim(),
			enabled: true,
			repeatDays,
			tone: toneInput,
			vibrate: vibrateInput
		});
		if (getLocalNotificationPermission() === "granted") {
			const { time, period } = formatAlarmTime(hour, minute, clockFormat);
			sendLocalDeviceNotification("Alarm Set", `${labelInput.trim() || "Alarm"} scheduled for ${time}${period ? ` ${period}` : ""}`, "aio-alarm-scheduled");
		}
		setEditorOpen(false);
	};
	const handleToggleAlarm = (alarm) => {
		if (!alarm.enabled) ensureNotificationPermission();
		toggleAlarm(alarm.id);
	};
	const toggleRepeatDay = (dayId) => {
		setRepeatDays((prev) => prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId].sort((a, b) => a - b));
	};
	const handleRequestNotifications = async () => {
		const res = await requestLocalNotificationPermission();
		setNotifPermission(res);
		if (res === "granted") sendLocalDeviceNotification("Alarm Notifications Enabled", "Your alarms will show directly on your phone.", "aio-alarm-notif-ready");
	};
	const handleTestPhoneNotification = () => {
		sendLocalDeviceNotification("Alarm Notification Test", "Direct phone notification is working for your alarms.", `aio-alarm-test-${Date.now()}`);
	};
	const nextUpcomingMs = data.alarms.map((a) => getNextAlarmMs(a, nowMs)).filter((v) => v !== null).sort((a, b) => a - b)[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 shadow-sm hover:border-accent-400 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Time Tools" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: openCreateModal,
					className: "min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 stroke-[2.5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Alarm" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlarmClock, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-[#646A63] dark:text-[#9BA399]",
							children: "Next Scheduled Alarm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: nextUpcomingMs ? `Rings ${formatCountdownUntil(nextUpcomingMs, nowMs)}` : "All alarms are off"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold text-[#646A63] dark:text-[#9BA399]",
							children: "Snooze:"
						}), [
							5,
							10,
							15
						].map((mins) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAlarmSnoozeMinutes(mins),
							className: `min-h-[34px] px-2.5 rounded-xl text-xs font-bold font-mono-tabular transition ${data.alarmSnoozeMinutes === mins ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
							children: [mins, "m"]
						}, mins))]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [notifPermission === "granted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#646A63] dark:text-[#9BA399]",
							children: notifPermission === "granted" ? "Local device notifications & offline alarm sound are active." : notifPermission === "denied" ? "Browser notifications blocked. In-app sound & vibration remain active while open." : notifPermission === "unsupported" ? "In-app sound & vibration alarms work offline while app is open." : "Allow local device notifications for alarm alerts."
						})]
					}), notifPermission === "granted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleTestPhoneNotification,
						className: "min-h-[36px] px-3.5 rounded-xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-xs font-bold shrink-0",
						children: "Test Notification"
					}) : notifPermission === "denied" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setNotifPermission(getLocalNotificationPermission()),
						className: "min-h-[36px] px-3.5 rounded-xl bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.1] text-xs font-bold shrink-0",
						children: "Re-check"
					}) : notifPermission === "default" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleRequestNotifications,
						className: "min-h-[36px] px-3.5 rounded-xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-bold shrink-0",
						children: "Enable Notifications"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "space-y-3",
				children: data.alarms.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
							children: "No alarms set"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Tap Add Alarm above to create a local offline alarm."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: openCreateModal,
							className: "mt-4 min-h-[42px] px-5 rounded-2xl bg-accent-300 text-[#111311] text-xs font-extrabold",
							children: "Add Alarm"
						})
					]
				}) : data.alarms.map((alarm) => {
					const { time, period } = formatAlarmTime(alarm.hour, alarm.minute, clockFormat);
					const isSnoozed = alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border transition ${alarm.enabled ? "border-accent-400/50" : "border-black/[0.04] dark:border-white/[0.06] opacity-80"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openEditModal(alarm),
								className: "text-left min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1.5 font-mono-tabular",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
										children: time
									}), period && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold text-[#646A63] dark:text-[#9BA399]",
										children: period
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap items-center gap-2 text-xs text-[#646A63] dark:text-[#9BA399]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[#111311] dark:text-[#F4F6F3]",
											children: alarm.label || "Alarm"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatRepeatSummary(alarm.repeatDays) }),
										isSnoozed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-lg bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 font-bold",
											children: "Snoozed"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openEditModal(alarm),
										"aria-label": "Edit alarm",
										className: "h-10 w-10 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white flex items-center justify-center transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => deleteAlarm(alarm.id),
										"aria-label": "Delete alarm",
										className: "h-10 w-10 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "switch",
										"aria-checked": alarm.enabled,
										"aria-label": `Toggle ${alarm.label || "alarm"}`,
										onClick: () => handleToggleAlarm(alarm),
										className: `relative h-8 w-14 rounded-full p-1 transition-colors ${alarm.enabled ? "bg-accent-300" : "bg-[#D8DCD4] dark:bg-[#2E352D]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${alarm.enabled ? "translate-x-6" : "translate-x-0"}` })
									})
								]
							})]
						})
					}, alarm.id);
				})
			}),
			editorOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4",
				onClick: () => setEditorOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveAlarm,
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-2xl border border-black/5 dark:border-white/10 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: editingId ? "Edit Alarm" : "New Alarm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditorOpen(false),
								"aria-label": "Close alarm dialog",
								className: "h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1.5",
							children: "Alarm Time"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "time",
							required: true,
							value: timeInput,
							onChange: (e) => setTimeInput(e.target.value),
							className: "w-full min-h-[54px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-300"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1.5",
							children: "Label"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 40,
							placeholder: "e.g. Morning Walk, Medicine",
							value: labelInput,
							onChange: (e) => setLabelInput(e.target.value),
							className: "w-full min-h-[46px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] focus:outline-none focus:ring-2 focus:ring-accent-300"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1.5",
							children: [
								"Repeat Days (",
								formatRepeatSummary(repeatDays),
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-7 gap-1.5",
							children: WEEKDAYS.map((day) => {
								const active = repeatDays.includes(day.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleRepeatDay(day.id),
									className: `min-h-[40px] rounded-xl text-xs font-bold transition ${active ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
									children: day.short
								}, day.id);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
								children: "Alarm Sound"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => timeAudio.playPattern(toneInput),
								className: "text-xs font-bold text-accent-600 dark:text-accent-300 inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preview" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2",
							children: TONES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setToneInput(t.id);
									timeAudio.playPattern(t.id);
								},
								className: `min-h-[40px] px-2 rounded-xl text-xs font-bold transition ${toneInput === t.id ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
								children: t.label
							}, t.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vibrate, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[#111311] dark:text-[#F4F6F3]",
									children: "Vibrate on ring"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": vibrateInput,
								onClick: () => setVibrateInput((v) => !v),
								className: `relative h-7 w-12 rounded-full p-0.5 transition-colors ${vibrateInput ? "bg-accent-300" : "bg-[#D8DCD4] dark:bg-[#2E352D]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${vibrateInput ? "translate-x-5" : "translate-x-0"}` })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditorOpen(false),
								className: "flex-1 min-h-[46px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "flex-1 min-h-[46px] rounded-2xl bg-accent-300 hover:bg-accent-400 text-sm font-extrabold text-[#111311]",
								children: "Save Alarm"
							})]
						})
					]
				})
			})
		]
	});
};
// src/pages/time/StopwatchPage.tsx
function formatStopwatchParts(ms, showMilliseconds) {
	const safeMs = Math.max(0, Math.floor(ms));
	const hours = Math.floor(safeMs / 36e5);
	const minutes = Math.floor(safeMs % 36e5 / 6e4);
	const seconds = Math.floor(safeMs % 6e4 / 1e3);
	const remainderMs = safeMs % 1e3;
	return {
		main: hours > 0 ? `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}` : `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`,
		fraction: showMilliseconds ? `.${remainderMs.toString().padStart(3, "0")}` : `.${Math.floor(remainderMs / 10).toString().padStart(2, "0")}`
	};
}
function formatInlineStopwatch(ms, showMilliseconds) {
	const { main, fraction } = formatStopwatchParts(ms, showMilliseconds);
	return `${main}${fraction}`;
}
var StopwatchPage = ({ onBack }) => {
	const { data, startStopwatch, pauseStopwatch, resumeStopwatch, resetStopwatch, lapStopwatch, toggleStopwatchPrecision } = useTimeTools();
	const { accumulatedMs, startedAt, laps, showMilliseconds } = data.stopwatch;
	const isRunning = startedAt !== null;
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		if (!isRunning) return;
		let rafId = 0;
		const update = () => {
			setNow(Date.now());
			rafId = window.requestAnimationFrame(update);
		};
		rafId = window.requestAnimationFrame(update);
		return () => window.cancelAnimationFrame(rafId);
	}, [isRunning]);
	const elapsedMs = accumulatedMs + (startedAt !== null ? Math.max(0, now - startedAt) : 0);
	const isIdle = !isRunning && elapsedMs === 0;
	const isPaused = !isRunning && elapsedMs > 0;
	const { main, fraction } = formatStopwatchParts(elapsedMs, showMilliseconds);
	const fastestLapId = laps.length >= 2 ? laps.reduce((best, cur) => cur.lapMs < best.lapMs ? cur : best, laps[0]).id : null;
	const slowestLapId = laps.length >= 2 ? laps.reduce((worst, cur) => cur.lapMs > worst.lapMs ? cur : worst, laps[0]).id : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 shadow-sm hover:border-accent-400 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Time Tools" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: toggleStopwatchPrecision,
					className: "min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] shadow-sm hover:border-accent-400 transition",
					children: ["Precision: ", showMilliseconds ? "0.001s (ms)" : "0.01s"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.08] text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-accent-600 dark:text-accent-300",
						children: isRunning ? "Running" : isPaused ? "Paused" : "Ready"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 mb-8 flex items-baseline justify-center font-mono-tabular",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-5xl sm:text-7xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
							children: main
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-2xl sm:text-4xl font-bold text-accent-400",
							children: fraction
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-3",
						children: [
							isIdle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: startStopwatch,
								className: "min-h-[50px] min-w-[140px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start" })]
							}),
							isRunning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: pauseStopwatch,
								className: "min-h-[50px] min-w-[132px] px-6 rounded-2xl bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: lapStopwatch,
								className: "min-h-[50px] min-w-[120px] px-5 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lap" })]
							})] }),
							isPaused && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: resumeStopwatch,
								className: "min-h-[50px] min-w-[140px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resume" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: lapStopwatch,
								className: "min-h-[50px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lap" })]
							})] }),
							!isIdle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: resetStopwatch,
								className: "min-h-[50px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [
							"Lap Times (",
							laps.length,
							")"
						]
					}), laps.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]",
						children: "Fastest & slowest marked"
					})]
				}), laps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
					children: "Start the stopwatch and tap Lap to record split times."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-72 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06]",
					children: laps.map((lap) => {
						const isFastest = lap.id === fastestLapId;
						const isSlowest = lap.id === slowestLapId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-2.5 px-1 flex items-center justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold font-mono-tabular text-[#646A63] dark:text-[#9BA399] w-12",
										children: ["Lap #", lap.number]
									}),
									isFastest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-lg bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-[11px] font-bold",
										children: "Fastest"
									}),
									isSlowest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 text-[11px] font-bold",
										children: "Slowest"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 font-mono-tabular text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-[#646A63] dark:text-[#9BA399]",
									children: ["+", formatInlineStopwatch(lap.lapMs, showMilliseconds)]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#111311] dark:text-[#F4F6F3] min-w-[84px]",
									children: formatInlineStopwatch(lap.totalMs, showMilliseconds)
								})]
							})]
						}, lap.id);
					})
				})]
			})
		]
	});
};
// src/pages/time/TimerPage.tsx
var PRESETS = [
	{
		label: "1m",
		ms: 6e4
	},
	{
		label: "3m",
		ms: 18e4
	},
	{
		label: "5m",
		ms: 3e5
	},
	{
		label: "10m",
		ms: 6e5
	},
	{
		label: "15m",
		ms: 9e5
	},
	{
		label: "30m",
		ms: 18e5
	}
];
var TONE_LABELS = [
	{
		id: "chime",
		label: "Gentle Chime"
	},
	{
		id: "bell",
		label: "Classic Bell"
	},
	{
		id: "pulse",
		label: "Crisp Pulse"
	}
];
function formatCountdown(ms) {
	const totalSec = Math.max(0, Math.ceil(ms / 1e3));
	const hrs = Math.floor(totalSec / 3600);
	const mins = Math.floor(totalSec % 3600 / 60);
	const secs = totalSec % 60;
	return {
		hrs,
		mins,
		secs,
		formatted: hrs > 0 ? `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}` : `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
	};
}
var TimerPage = ({ onBack }) => {
	const { data, setTimerDuration, startTimer, pauseTimer, resumeTimer, resetTimer, addOneMinuteToTimer, setTimerSoundEnabled, setTimerTone, dismissRinging } = useTimeTools();
	const { presetDurationMs, remainingBeforeRunMs, endAt, status, soundEnabled, tone } = data.timer;
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const [notifPermission, setNotifPermission] = (0, import_react.useState)(() => getLocalNotificationPermission());
	const presetHrs = Math.floor(presetDurationMs / 36e5);
	const presetMins = Math.floor(presetDurationMs % 36e5 / 6e4);
	const presetSecs = Math.floor(presetDurationMs % 6e4 / 1e3);
	const [hoursInput, setHoursInput] = (0, import_react.useState)(String(presetHrs));
	const [minutesInput, setMinutesInput] = (0, import_react.useState)(String(presetMins));
	const [secondsInput, setSecondsInput] = (0, import_react.useState)(String(presetSecs));
	(0, import_react.useEffect)(() => {
		setHoursInput(String(presetHrs));
		setMinutesInput(String(presetMins));
		setSecondsInput(String(presetSecs));
	}, [
		presetHrs,
		presetMins,
		presetSecs
	]);
	(0, import_react.useEffect)(() => {
		if (status !== "running") return;
		const interval = window.setInterval(() => setNow(Date.now()), 100);
		return () => window.clearInterval(interval);
	}, [status]);
	const remainingMs = status === "running" && endAt !== null ? Math.max(0, endAt - now) : status === "paused" ? remainingBeforeRunMs : status === "completed" ? 0 : presetDurationMs;
	const progressPct = presetDurationMs > 0 ? Math.max(0, Math.min(100, remainingMs / presetDurationMs * 100)) : 0;
	const { formatted } = formatCountdown(remainingMs);
	const clampNum = (raw, max) => {
		const parsed = parseInt(raw, 10);
		return Number.isFinite(parsed) ? Math.max(0, Math.min(max, parsed)) : 0;
	};
	const applyCustomInputs = (hRaw, mRaw, sRaw, commitZeroFallback = false) => {
		setHoursInput(hRaw);
		setMinutesInput(mRaw);
		setSecondsInput(sRaw);
		const safeH = clampNum(hRaw, 23);
		const safeM = clampNum(mRaw, 59);
		const safeS = clampNum(sRaw, 59);
		const totalMs = (safeH * 3600 + safeM * 60 + safeS) * 1e3;
		if (totalMs >= 1e3) setTimerDuration(totalMs);
		else if (commitZeroFallback) {
			setHoursInput(String(presetHrs));
			setMinutesInput(String(presetMins));
			setSecondsInput(String(presetSecs));
		}
	};
	const handleEnableNotifications = async () => {
		const res = await requestLocalNotificationPermission();
		setNotifPermission(res);
	};
	const radius = 104;
	const circumference = 2 * Math.PI * radius;
	const strokeOffset = circumference * (1 - progressPct / 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 shadow-sm hover:border-accent-400 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Time Tools" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [notifPermission !== "unsupported" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleEnableNotifications,
						className: `min-h-[42px] px-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 border transition ${notifPermission === "granted" ? "bg-accent-100 dark:bg-accent-900 border-transparent text-accent-700 dark:text-accent-300" : "bg-white dark:bg-[#151815] border-black/[0.05] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3]"}`,
						children: [notifPermission === "granted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notifPermission === "granted" ? "Alerts On" : notifPermission === "denied" ? "Alerts Blocked" : "Enable Alerts" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTimerSoundEnabled(!soundEnabled),
						"aria-label": soundEnabled ? "Mute timer sound" : "Unmute timer sound",
						className: "h-[42px] w-[42px] rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center shadow-sm",
						children: soundEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4 text-[#646A63]" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.08] text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						className: "w-full h-full -rotate-90",
						viewBox: "0 0 240 240",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "120",
							cy: "120",
							r: radius,
							className: "fill-none stroke-[#F4F5F2] dark:stroke-[#1E221D]",
							strokeWidth: "12"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "120",
							cy: "120",
							r: radius,
							className: `fill-none transition-all duration-200 ${status === "completed" ? "stroke-rose-500" : "stroke-accent-400"}`,
							strokeWidth: "12",
							strokeLinecap: "round",
							strokeDasharray: circumference,
							strokeDashoffset: strokeOffset
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 flex flex-col items-center justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-xs font-bold mb-1 ${status === "completed" ? "text-rose-600 dark:text-rose-400" : status === "running" ? "text-accent-600 dark:text-accent-300" : "text-[#646A63] dark:text-[#9BA399]"}`,
							children: status === "completed" ? "Time is up" : status === "running" ? "Counting down" : status === "paused" ? "Paused" : "Ready"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-4xl sm:text-5xl font-extrabold font-mono-tabular tracking-tight text-[#111311] dark:text-[#F4F6F3]",
							children: formatted
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap items-center justify-center gap-3",
					children: [
						status === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: startTimer,
							className: "min-h-[50px] min-w-[144px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start" })]
						}),
						status === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: pauseTimer,
							className: "min-h-[50px] min-w-[134px] px-6 rounded-2xl bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: addOneMinuteToTimer,
							className: "min-h-[50px] px-4 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-sm font-bold inline-flex items-center gap-1.5 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1 min" })]
						})] }),
						status === "paused" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: resumeTimer,
							className: "min-h-[50px] min-w-[144px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resume" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: addOneMinuteToTimer,
							className: "min-h-[50px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center gap-1.5 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1 min" })]
						})] }),
						status === "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								dismissRinging();
								resetTimer();
							},
							className: "min-h-[50px] min-w-[160px] px-6 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stop & Reset" })]
						}),
						(status === "running" || status === "paused") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: resetTimer,
							className: "min-h-[50px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
						})
					]
				})]
			}),
			status === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: "Quick Presets"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2.5 flex flex-wrap gap-2",
					children: PRESETS.map((p) => {
						const active = presetDurationMs === p.ms;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTimerDuration(p.ms),
							className: `min-h-[40px] px-4 rounded-2xl text-xs sm:text-sm font-bold font-mono-tabular transition ${active ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#262C24]"}`,
							children: p.label
						}, p.label);
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-black/[0.05] dark:border-white/[0.06]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] mb-2.5",
						children: "Custom Duration"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]",
									children: "Hours"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									max: 23,
									value: hoursInput,
									onChange: (e) => applyCustomInputs(e.target.value, minutesInput, secondsInput),
									onBlur: () => applyCustomInputs(String(clampNum(hoursInput, 23)), String(clampNum(minutesInput, 59)), String(clampNum(secondsInput, 59)), true),
									className: "mt-1 w-full bg-transparent text-center text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]",
									children: "Minutes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									max: 59,
									value: minutesInput,
									onChange: (e) => applyCustomInputs(hoursInput, e.target.value, secondsInput),
									onBlur: () => applyCustomInputs(String(clampNum(hoursInput, 23)), String(clampNum(minutesInput, 59)), String(clampNum(secondsInput, 59)), true),
									className: "mt-1 w-full bg-transparent text-center text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]",
									children: "Seconds"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									max: 59,
									value: secondsInput,
									onChange: (e) => applyCustomInputs(hoursInput, minutesInput, e.target.value),
									onBlur: () => applyCustomInputs(String(clampNum(hoursInput, 23)), String(clampNum(minutesInput, 59)), String(clampNum(secondsInput, 59)), true),
									className: "mt-1 w-full bg-transparent text-center text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none"
								})]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "Completion Alert Tone"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Saved locally · Plays offline when timer ends"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => timeAudio.playPattern(tone),
						className: "min-h-[36px] px-3.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]",
						children: "Test Sound"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: TONE_LABELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setTimerTone(item.id);
							timeAudio.playPattern(item.id);
						},
						className: `min-h-[40px] px-4 rounded-2xl text-xs font-bold transition ${tone === item.id ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
						children: item.label
					}, item.id))
				})]
			})
		]
	});
};
// src/pages/time/WorldClockPage.tsx
function getZoneParts(date, timeZone) {
	const formatter = new Intl.DateTimeFormat("en-US", {
		timeZone,
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric",
		hourCycle: "h23"
	});
	const map = {};
	for (const part of formatter.formatToParts(date)) if (part.type !== "literal") map[part.type] = parseInt(part.value, 10);
	return {
		year: map.year,
		month: map.month,
		day: map.day,
		hour: map.hour === 24 ? 0 : map.hour,
		minute: map.minute,
		second: map.second
	};
}
function getRelativeOffsetText(now, timeZone) {
	const localParts = {
		year: now.getFullYear(),
		month: now.getMonth() + 1,
		day: now.getDate(),
		hour: now.getHours(),
		minute: now.getMinutes()
	};
	const targetParts = getZoneParts(now, timeZone);
	const localUtcGuess = Date.UTC(localParts.year, localParts.month - 1, localParts.day, localParts.hour, localParts.minute);
	const targetUtcGuess = Date.UTC(targetParts.year, targetParts.month - 1, targetParts.day, targetParts.hour, targetParts.minute);
	const diffMinutes = Math.round((targetUtcGuess - localUtcGuess) / 6e4);
	let offsetLabel = "Same as local";
	if (diffMinutes !== 0) {
		const sign = diffMinutes > 0 ? "+" : "-";
		const absMins = Math.abs(diffMinutes);
		const hrs = Math.floor(absMins / 60);
		const mins = absMins % 60;
		offsetLabel = mins > 0 ? `${sign}${hrs}h ${mins}m` : `${sign}${hrs}h`;
	}
	const localDayUtc = Date.UTC(localParts.year, localParts.month - 1, localParts.day);
	const targetDayUtc = Date.UTC(targetParts.year, targetParts.month - 1, targetParts.day);
	const dayDelta = Math.round((targetDayUtc - localDayUtc) / 864e5);
	return {
		offsetLabel,
		dayDiffLabel: dayDelta === 0 ? "Today" : dayDelta > 0 ? "Tomorrow" : "Yesterday"
	};
}
var WorldClockPage = ({ clockFormat, onBack }) => {
	const { data, addWorldCity, removeWorldCity, toggleWorldClockSeconds } = useTimeTools();
	const { pinnedCityIds, showSeconds } = data.worldClock;
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const [cityPickerOpen, setCityPickerOpen] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const interval = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(interval);
	}, []);
	const localTimeZone = (0, import_react.useMemo)(() => Intl.DateTimeFormat().resolvedOptions().timeZone || "Local Time", []);
	const localTimeText = now.toLocaleTimeString(void 0, {
		hour: "2-digit",
		minute: "2-digit",
		second: showSeconds ? "2-digit" : void 0,
		hour12: clockFormat === "12h"
	});
	const localDateText = now.toLocaleDateString(void 0, {
		weekday: "long",
		month: "short",
		day: "numeric"
	});
	const pinnedCities = (0, import_react.useMemo)(() => pinnedCityIds.map((id) => WORLD_CITIES.find((c) => c.id === id)).filter((c) => Boolean(c)), [pinnedCityIds]);
	const filteredCatalog = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return WORLD_CITIES;
		return WORLD_CITIES.filter((c) => c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q) || c.region.toLowerCase().includes(q) || c.timeZone.toLowerCase().includes(q));
	}, [searchQuery]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 shadow-sm hover:border-accent-400 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Time Tools" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: toggleWorldClockSeconds,
						className: `min-h-[42px] px-3.5 rounded-2xl text-xs font-bold border transition ${showSeconds ? "bg-accent-100 dark:bg-accent-900 border-transparent text-accent-700 dark:text-accent-300" : "bg-white dark:bg-[#151815] border-black/[0.05] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3]"}`,
						children: showSeconds ? "Seconds: ON" : "Seconds: OFF"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setSearchQuery("");
							setCityPickerOpen(true);
						},
						className: "min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 stroke-[2.5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add City" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-accent-600 dark:text-accent-300",
							children: "Current Device Timezone"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-0.5 text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
							children: localTimeZone.replace(/_/g, " ")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#646A63] dark:text-[#9BA399]",
							children: localDateText
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-3xl sm:text-4xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] shrink-0",
					children: localTimeText
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "space-y-3",
				children: pinnedCities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-8 w-8 mx-auto text-accent-400" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
							children: "No world cities pinned"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Tap Add City to track international times offline."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCityPickerOpen(true),
							className: "mt-4 min-h-[42px] px-5 rounded-2xl bg-accent-300 text-[#111311] text-xs font-extrabold",
							children: "Add City"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
					children: pinnedCities.map((city) => {
						const formattedTime = now.toLocaleTimeString(void 0, {
							timeZone: city.timeZone,
							hour: "2-digit",
							minute: "2-digit",
							second: showSeconds ? "2-digit" : void 0,
							hour12: clockFormat === "12h"
						});
						const formattedDate = now.toLocaleDateString(void 0, {
							timeZone: city.timeZone,
							weekday: "short",
							month: "short",
							day: "numeric"
						});
						const parts = getZoneParts(now, city.timeZone);
						const isDaytime = parts.hour >= 6 && parts.hour < 18;
						const { offsetLabel, dayDiffLabel } = getRelativeOffsetText(now, city.timeZone);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-col justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [isDaytime ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-amber-500 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4 text-sky-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
											children: city.city
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399] truncate",
										children: [
											city.country,
											" · ",
											dayDiffLabel,
											" (",
											offsetLabel,
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => removeWorldCity(city.id),
									"aria-label": `Remove ${city.city}`,
									className: "h-9 w-9 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center shrink-0 transition",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-2 pt-2 border-t border-black/[0.05] dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-[#646A63] dark:text-[#9BA399]",
									children: formattedDate
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: formattedTime
								})]
							})]
						}, city.id);
					})
				})
			}),
			cityPickerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4",
				onClick: () => setCityPickerOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/5 dark:border-white/10 flex flex-col max-h-[82vh]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: "Add World City"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399]",
								children: [
									"Offline timezone directory (",
									WORLD_CITIES.length,
									" cities)"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCityPickerOpen(false),
								"aria-label": "Close city picker",
								className: "h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-[#9BA399] absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								autoFocus: true,
								placeholder: "Search city, country, or region...",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								className: "w-full min-h-[44px] pl-10 pr-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] focus:outline-none focus:ring-2 focus:ring-accent-300"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06] pr-1",
							children: filteredCatalog.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-8 text-center text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "No matching cities found."
							}) : filteredCatalog.map((city) => {
								const isAdded = pinnedCityIds.includes(city.id);
								const previewTime = now.toLocaleTimeString(void 0, {
									timeZone: city.timeZone,
									hour: "2-digit",
									minute: "2-digit",
									hour12: clockFormat === "12h"
								});
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										if (isAdded) removeWorldCity(city.id);
										else addWorldCity(city.id);
									},
									className: "w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F4F5F2]/60 dark:hover:bg-[#1E221D]/60 px-2 rounded-xl transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
											children: city.city
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
											children: [
												city.country,
												" · ",
												city.region
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
											children: previewTime
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `h-8 w-8 rounded-xl flex items-center justify-center ${isAdded ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
											children: isAdded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
										})]
									})]
								}, city.id);
							})
						})
					]
				})
			})
		]
	});
};
// src/App.tsx
/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/
var SHORTCUT_ROUTES = /* @__PURE__ */ new Set([
	"home",
	"dashboard",
	"notes",
	"music",
	"my-music",
	"flashlight",
	"clock",
	"time-tools",
	"states",
	"timber-calculator",
	"timber-gallery",
	"all-calculator",
	"qr-code",
	"typing",
	"fancy-text",
	"ilovepdf",
	"vault",
	"profile",
	"settings"
]);
var TimberCalculatorPage = import_react.lazy(() => __vitePreload(() => import("./feature-timber-DN2UPJC0.js").then((n) => n.t).then((m) => ({ default: m.TimberCalculatorPage })), __vite__mapDeps([3,1,4,5,6])));
function getInitialRoute() {
	if (typeof window === "undefined") return "home";
	const param = new URLSearchParams(window.location.search).get("route");
	if (param && SHORTCUT_ROUTES.has(param)) return param;
	return "home";
}
var AppContent = () => {
	const [showSplash, setShowSplash] = (0, import_react.useState)(true);
	const [prefs, setPrefs] = (0, import_react.useState)(() => preferencesService.getPreferences());
	const [activeRoute, setActiveRoute] = (0, import_react.useState)(getInitialRoute);
	const [routeStack, setRouteStack] = (0, import_react.useState)([getInitialRoute()]);
	const [notes, setNotes] = (0, import_react.useState)([]);
	const [quickSheetOpen, setQuickSheetOpen] = (0, import_react.useState)(false);
	const [selectedNoteId, setSelectedNoteId] = (0, import_react.useState)(null);
	const [entryNotifPromptOpen, setEntryNotifPromptOpen] = (0, import_react.useState)(false);
	const isOnline = useOnlineStatus();
	const [installedVersion] = (0, import_react.useState)(() => getInstalledAppVersion());
	const [pendingUpdate, setPendingUpdate] = (0, import_react.useState)(null);
	const [checkingUpdate, setCheckingUpdate] = (0, import_react.useState)(false);
	const lastUpdateCheckRef = import_react.useRef(0);
	const resolvedTheme = useTheme(prefs.themeMode, prefs.themeAccent, prefs.themeSoftness);
	const flashlight = useFlashlight();
	const { currentSong, stopAndReset } = useAudioPlayer();
	const { currentTrack: myMusicTrack, isActiveMiniPlayer: isMyMusicMiniActive, stopMyMusic } = useMyMusic();
	const { clearAllTimeToolsData } = useTimeTools();
	const { handlerCount, invokeTopHandler } = useBackNavigation();
	useRegisterBackHandler(quickSheetOpen, () => setQuickSheetOpen(false));
	useRegisterBackHandler(entryNotifPromptOpen, () => {
		markEntryNotifPromptSeen();
		setEntryNotifPromptOpen(false);
	});
	const activeRouteRef = import_react.useRef(activeRoute);
	activeRouteRef.current = activeRoute;
	const routeStackRef = import_react.useRef(routeStack);
	routeStackRef.current = routeStack;
	const handleNavigate = (0, import_react.useCallback)((route) => {
		if (activeRouteRef.current === route) return;
		activeRouteRef.current = route;
		setActiveRoute(route);
		setRouteStack((prev) => {
			if (route === "home") {
				const next = ["home"];
				routeStackRef.current = next;
				return next;
			}
			if (prev.length >= 2 && prev[prev.length - 2] === route) {
				const next = prev.slice(0, -1);
				routeStackRef.current = next;
				return next;
			}
			const combined = [...prev, route];
			const next = combined.length > 30 ? combined.slice(combined.length - 30) : combined;
			routeStackRef.current = next;
			return next;
		});
	}, []);
	const handleBackNavigation = (0, import_react.useCallback)(() => {
		if (invokeTopHandler()) return true;
		const stack = routeStackRef.current;
		if (stack.length > 1) {
			const nextStack = stack.slice(0, -1);
			const target = nextStack[nextStack.length - 1];
			activeRouteRef.current = target;
			routeStackRef.current = nextStack;
			setRouteStack(nextStack);
			setActiveRoute(target);
			return true;
		}
		return false;
	}, [invokeTopHandler]);
	const handleBackNavigationRef = import_react.useRef(handleBackNavigation);
	handleBackNavigationRef.current = handleBackNavigation;
	const totalNavDepth = Math.max(0, routeStack.length - 1) + handlerCount;
	const browserDepthRef = import_react.useRef(0);
	const ignorePopstateCountRef = import_react.useRef(0);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (Boolean(window.Capacitor?.isNativePlatform?.() || window.AndroidNative)) return;
		const currentBrowserDepth = browserDepthRef.current;
		if (totalNavDepth > currentBrowserDepth) {
			const diff = totalNavDepth - currentBrowserDepth;
			for (let i = 0; i < diff; i += 1) window.history.pushState({ aioDepth: currentBrowserDepth + i + 1 }, "");
			browserDepthRef.current = totalNavDepth;
		} else if (totalNavDepth < currentBrowserDepth) {
			const diff = currentBrowserDepth - totalNavDepth;
			browserDepthRef.current = totalNavDepth;
			ignorePopstateCountRef.current += diff;
			window.history.go(-diff);
		}
	}, [totalNavDepth]);
	(0, import_react.useEffect)(() => {
		const handlePopState = () => {
			if (Boolean(window.Capacitor?.isNativePlatform?.() || window.AndroidNative)) return;
			if (ignorePopstateCountRef.current > 0) {
				ignorePopstateCountRef.current -= 1;
				return;
			}
			browserDepthRef.current = Math.max(0, browserDepthRef.current - 1);
			handleBackNavigationRef.current();
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		let handle = null;
		__vitePreload(async () => {
			const { App: CapApp } = await import("./vendor-capacitor-C-QbASlS.js").then((n) => n.t);
			return { App: CapApp };
		}, __vite__mapDeps([7,1,3,4,5,6])).then(({ App: CapApp }) => {
			if (!active) return;
			return CapApp.addListener("backButton", () => {
				if (!handleBackNavigationRef.current()) CapApp.exitApp();
			}).then((res) => {
				if (active) handle = res;
				else if (res && typeof res.remove === "function") res.remove();
			});
		}).catch(() => {});
		return () => {
			active = false;
			if (handle && typeof handle.remove === "function") handle.remove();
		};
	}, []);
	const runOnlineUpdateCheck = (0, import_react.useCallback)(async (force = false) => {
		if (!installedVersion.isNativeOrBuiltApk) return;
		if (typeof navigator !== "undefined" && !navigator.onLine) {
			setPendingUpdate(null);
			return;
		}
		const now = Date.now();
		if (!force && now - lastUpdateCheckRef.current < 3e4) return;
		lastUpdateCheckRef.current = now;
		setCheckingUpdate(true);
		try {
			const result = await checkForOnlineAppUpdate();
			if (result.status === "update-available") setPendingUpdate(result);
			else setPendingUpdate(null);
		} finally {
			setCheckingUpdate(false);
		}
	}, [installedVersion.isNativeOrBuiltApk]);
	(0, import_react.useEffect)(() => {
		if (!isOnline) {
			setPendingUpdate(null);
			return;
		}
		runOnlineUpdateCheck(true);
	}, [isOnline, runOnlineUpdateCheck]);
	(0, import_react.useEffect)(() => {
		if (!installedVersion.isNativeOrBuiltApk) return;
		const handleVisibilityChange = () => {
			if (document.visibilityState === "visible") {
				if (!navigator.onLine) setPendingUpdate(null);
				else runOnlineUpdateCheck(false);
			}
		};
		document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
	}, [installedVersion.isNativeOrBuiltApk, runOnlineUpdateCheck]);
	const isUpdateBlocked = Boolean(isOnline && pendingUpdate && installedVersion.isNativeOrBuiltApk);
	(0, import_react.useEffect)(() => {
		if (!isUpdateBlocked) return;
		document.querySelectorAll("audio").forEach((el) => {
			try {
				el.pause();
			} catch {}
		});
	}, [isUpdateBlocked]);
	const refreshNotes = (0, import_react.useCallback)(async () => {
		try {
			const list = await dbService.getAllNotes();
			setNotes(list);
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		refreshNotes();
	}, [refreshNotes]);
	(0, import_react.useEffect)(() => {
		if (!prefs.onboardingCompleted || !prefs.permissionsCompleted || !prefs.userName) return;
		if (hasSeenEntryNotifPrompt()) return;
		if (getLocalNotificationPermission() !== "default") return;
		let cancelled = false;
		requestLocalNotificationPermission().then((res) => {
			if (cancelled) return;
			if (res === "default" && !hasSeenEntryNotifPrompt()) setEntryNotifPromptOpen(true);
		});
		return () => {
			cancelled = true;
		};
	}, [
		prefs.onboardingCompleted,
		prefs.permissionsCompleted,
		prefs.userName
	]);
	const handleCompleteOnboarding = () => {
		preferencesService.setOnboardingCompleted(true);
		setPrefs((p) => ({
			...p,
			onboardingCompleted: true
		}));
	};
	const handleCompletePermissions = () => {
		preferencesService.setPermissionsCompleted(true);
		markEntryNotifPromptSeen();
		setPrefs((p) => ({
			...p,
			permissionsCompleted: true
		}));
	};
	const handleNameSaved = async (name) => {
		preferencesService.setUserName(name);
		setPrefs((p) => ({
			...p,
			userName: name
		}));
		handleNavigate("home");
		await dbService.logActivity({
			type: "profile",
			title: `Profile set up for ${name}`,
			detail: "Saved locally on device"
		});
	};
	const handleUpdateName = async (name) => {
		preferencesService.setUserName(name);
		setPrefs((p) => ({
			...p,
			userName: name
		}));
		await dbService.logActivity({
			type: "profile",
			title: "Updated profile name",
			detail: name
		});
	};
	const handleUpdateAvatar = (dataUrl) => {
		preferencesService.setAvatarDataUrl(dataUrl);
		setPrefs((p) => ({
			...p,
			avatarDataUrl: dataUrl
		}));
	};
	const handleChangeThemeMode = (themeMode) => {
		preferencesService.setThemeMode(themeMode);
		setPrefs((p) => ({
			...p,
			themeMode
		}));
	};
	const handleChangeThemeAccent = (themeAccent) => {
		preferencesService.setThemeAccent(themeAccent);
		setPrefs((p) => ({
			...p,
			themeAccent
		}));
	};
	const handleChangeThemeSoftness = (themeSoftness) => {
		preferencesService.setThemeSoftness(themeSoftness);
		setPrefs((p) => ({
			...p,
			themeSoftness
		}));
	};
	const handleChangeClockFormat = (clockFormat) => {
		preferencesService.setClockFormat(clockFormat);
		setPrefs((p) => ({
			...p,
			clockFormat
		}));
	};
	const handleSaveNote = async (note) => {
		const exists = notes.some((n) => n.id === note.id);
		await dbService.saveNote(note);
		await refreshNotes();
		if (!exists) await dbService.logActivity({
			type: "note",
			title: `Created note "${note.title || "Untitled Note"}"`,
			detail: "Saved in IndexedDB"
		});
	};
	const handleDeleteNote = async (noteId) => {
		await dbService.deleteNote(noteId);
		await refreshNotes();
		await dbService.logActivity({
			type: "note",
			title: "Deleted a note",
			detail: "Removed from device storage"
		});
	};
	const handleToggleFlashlight = async () => {
		const nextMode = await flashlight.toggle();
		await dbService.logActivity({
			type: "flashlight",
			title: nextMode === "off" ? "Flashlight turned OFF" : `Flashlight ON (${nextMode === "hardware" ? "Torch" : "Screen Light"})`,
			detail: nextMode === "hardware" ? "Hardware camera LED" : nextMode === "screen" ? "White-screen fallback" : "Standby"
		});
		return nextMode;
	};
	const handleQuickAction = (_action, targetRoute) => {
		setQuickSheetOpen(false);
		handleNavigate(targetRoute);
	};
	const handleClearAllAppData = async () => {
		flashlight.turnOff();
		stopAndReset();
		stopMyMusic();
		clearMyMusicLocalState();
		clearAllTimeToolsData();
		clearVaultPermissions();
		clearTypingHistory();
		try {
			[
				"aio_music_notif_ready",
				"all_in_one_saved_pdfs_v1",
				"aio_unit_conv_history_v1",
				"aio_qr_scan_history_v1",
				"aio_currency_pair_v1",
				"aio_audio_volume",
				"aio_my_music_manifest_v1"
			].forEach((key) => localStorage.removeItem(key));
		} catch {}
		await Promise.all([dbService.clearAllData(), vaultDbService.clearEntireVault()]);
		preferencesService.clearAllPreferences();
		setNotes([]);
		setPrefs(preferencesService.getPreferences());
		handleNavigate("home");
	};
	const handleResetOnboarding = () => {
		preferencesService.setOnboardingCompleted(false);
		preferencesService.setPermissionsCompleted(false);
		setPrefs((p) => ({
			...p,
			onboardingCompleted: false,
			permissionsCompleted: false
		}));
	};
	const handleResetSettings = () => {
		preferencesService.resetSettingsOnly();
		setPrefs((p) => ({
			...p,
			themeMode: "light",
			themeAccent: "lime",
			themeSoftness: "normal",
			clockFormat: "12h"
		}));
	};
	const handleToggleGuideCompleted = (completed) => {
		preferencesService.setGuideCompleted(completed);
		setPrefs((p) => ({
			...p,
			guideCompleted: completed
		}));
	};
	const handleDeleteNotesBatch = async (noteIds) => {
		for (const id of noteIds) await dbService.deleteNote(id);
		await refreshNotes();
		await dbService.logActivity({
			type: "note",
			title: `Deleted ${noteIds.length} ${noteIds.length === 1 ? "note" : "notes"}`,
			detail: "Removed via Storage & Data"
		});
	};
	(0, import_react.useEffect)(() => {
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, [activeRoute]);
	if (showSplash) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplashScreen, { onFinished: () => setShowSplash(false) });
	if (isUpdateBlocked && pendingUpdate) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppUpdateModal, {
		open: true,
		currentVersionName: pendingUpdate.currentVersionName,
		currentVersionCode: pendingUpdate.currentVersionCode,
		latestVersionName: pendingUpdate.latestVersionName,
		latestVersionCode: pendingUpdate.latestVersionCode,
		apkUrl: pendingUpdate.apkUrl,
		checking: checkingUpdate,
		onRecheck: () => void runOnlineUpdateCheck(true)
	});
	if (!prefs.onboardingCompleted) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnboardingFlow, { onComplete: handleCompleteOnboarding });
	if (!prefs.permissionsCompleted) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PermissionsSetupScreen, { onComplete: handleCompletePermissions });
	if (!prefs.userName) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NameSetupScreen, { onNameSaved: handleNameSaved });
	const bottomPadding = Boolean(currentSong) && !isMyMusicMiniActive || Boolean(myMusicTrack) && isMyMusicMiniActive ? "pb-52 sm:pb-48" : "pb-32";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] text-[#111311] dark:text-[#F4F6F3] transition-colors duration-200",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHeader, {
				activeRoute,
				userName: prefs.userName,
				avatarDataUrl: prefs.avatarDataUrl,
				flashlightMode: flashlight.mode,
				onToggleFlashlight: handleToggleFlashlight,
				onNavigate: handleNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: `mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 ${bottomPadding}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					onExitComplete: () => {
						window.scrollTo({
							top: 0,
							behavior: "instant"
						});
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							y: 8
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -6
						},
						transition: {
							duration: .16,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ErrorBoundary, { children: [
							activeRoute === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {
								userName: prefs.userName,
								clockFormat: prefs.clockFormat,
								notes,
								onNavigate: handleNavigate,
								onSelectNote: (noteId) => {
									setSelectedNoteId(noteId);
									handleNavigate("notes");
								}
							}),
							activeRoute === "dashboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardPage, {
								notes,
								onNavigate: handleNavigate
							}),
							activeRoute === "notes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesPage, {
								notes,
								initialSelectedNoteId: selectedNoteId,
								onClearInitialSelection: () => setSelectedNoteId(null),
								onSaveNote: handleSaveNote,
								onDeleteNote: handleDeleteNote
							}),
							activeRoute === "music" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicPlayerPage, {}),
							activeRoute === "my-music" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyMusicPage, {}),
							activeRoute === "flashlight" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashlightPage, {
								mode: flashlight.mode,
								statusMessage: flashlight.statusMessage,
								onToggle: handleToggleFlashlight
							}),
							activeRoute === "clock" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveClockPage, {
								clockFormat: prefs.clockFormat,
								resolvedTheme,
								onChangeClockFormat: handleChangeClockFormat,
								onChangeThemeMode: handleChangeThemeMode
							}),
							activeRoute === "time-tools" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeToolsPage, {
								clockFormat: prefs.clockFormat,
								onNavigate: handleNavigate
							}),
							activeRoute === "time-stopwatch" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StopwatchPage, { onBack: () => handleNavigate("time-tools") }),
							activeRoute === "time-timer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimerPage, { onBack: () => handleNavigate("time-tools") }),
							activeRoute === "time-alarm" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlarmClockPage, {
								clockFormat: prefs.clockFormat,
								onBack: () => handleNavigate("time-tools")
							}),
							activeRoute === "time-world-clock" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldClockPage, {
								clockFormat: prefs.clockFormat,
								onBack: () => handleNavigate("time-tools")
							}),
							activeRoute === "states" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatesPage, {}),
							(activeRoute === "timber-calculator" || activeRoute === "timber-gallery") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-3xl bg-white dark:bg-[#151815] p-8 text-center text-sm font-semibold text-[#646A63] dark:text-[#9BA399]",
									children: "Loading Mass-Timber Explorer..."
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimberCalculatorPage, { initialView: activeRoute === "timber-gallery" ? "gallery" : "calculator" })
							}),
							activeRoute === "all-calculator" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AllCalculatorPage, {}),
							activeRoute === "qr-code" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCodePage, {}),
							activeRoute === "typing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypingPage, {}),
							activeRoute === "fancy-text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FancyTextPage, {}),
							activeRoute === "ilovepdf" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ILovePdfPage, {}),
							activeRoute === "vault" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VaultPage, {
								userName: prefs.userName,
								onExitVault: () => handleNavigate("home")
							}),
							activeRoute === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfilePage, {
								userName: prefs.userName,
								avatarDataUrl: prefs.avatarDataUrl,
								themeMode: prefs.themeMode,
								themeAccent: prefs.themeAccent,
								themeSoftness: prefs.themeSoftness,
								guideCompleted: prefs.guideCompleted,
								notes,
								onChangeThemeMode: handleChangeThemeMode,
								onChangeThemeAccent: handleChangeThemeAccent,
								onChangeThemeSoftness: handleChangeThemeSoftness,
								onNavigate: handleNavigate
							}),
							activeRoute === "edit-profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditProfilePage, {
								userName: prefs.userName,
								avatarDataUrl: prefs.avatarDataUrl,
								themeMode: prefs.themeMode,
								themeAccent: prefs.themeAccent,
								themeSoftness: prefs.themeSoftness,
								onUpdateName: handleUpdateName,
								onUpdateAvatar: handleUpdateAvatar,
								onChangeThemeMode: handleChangeThemeMode,
								onChangeThemeAccent: handleChangeThemeAccent,
								onChangeThemeSoftness: handleChangeThemeSoftness,
								onBack: () => handleNavigate("profile")
							}),
							activeRoute === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutAppPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "version" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppVersionPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "faq" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "guide" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowToUsePage, {
								guideCompleted: prefs.guideCompleted,
								onToggleGuideCompleted: handleToggleGuideCompleted,
								onBack: () => handleNavigate("profile")
							}),
							activeRoute === "privacy" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyPolicyPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "terms" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TermsPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "storage" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorageDataPage, {
								notes,
								onDeleteNotesBatch: handleDeleteNotesBatch,
								onClearAllAppData: handleClearAllAppData,
								onBack: () => handleNavigate("profile")
							}),
							activeRoute === "download-app" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadAppPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "share" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareAppPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "rate" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateAppPage, { onBack: () => handleNavigate("profile") }),
							activeRoute === "reset-app" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResetAppPage, {
								onResetSettings: handleResetSettings,
								onResetOnboarding: handleResetOnboarding,
								onClearAllAppData: handleClearAllAppData,
								onBack: () => handleNavigate("profile")
							}),
							activeRoute === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, {
								themeMode: prefs.themeMode,
								themeAccent: prefs.themeAccent,
								themeSoftness: prefs.themeSoftness,
								clockFormat: prefs.clockFormat,
								onChangeThemeMode: handleChangeThemeMode,
								onChangeThemeAccent: handleChangeThemeAccent,
								onChangeThemeSoftness: handleChangeThemeSoftness,
								onChangeClockFormat: handleChangeClockFormat,
								onResetSettings: handleResetSettings,
								onOpenResetApp: () => handleNavigate("reset-app"),
								onBack: () => handleNavigate("home")
							})
						] }, `route-eb-${activeRoute}`)
					}, activeRoute)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "w-full pt-10 pb-4 text-center border-t border-black/[0.04] dark:border-white/[0.06] mt-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]",
						children: "ALL IN ONE APP · MADE BY ❤️ DIPANSHU"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniPlayer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyMusicMiniPlayer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NowPlayingModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyMusicNowPlayingModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {
				activeRoute,
				quickActionsOpen: quickSheetOpen,
				onNavigate: handleNavigate,
				onToggleQuickActions: () => setQuickSheetOpen((prev) => !prev)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickActionsSheet, {
				open: quickSheetOpen,
				onClose: () => setQuickSheetOpen(false),
				onAction: handleQuickAction
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenLightOverlay, {
				open: flashlight.isScreenLight,
				brightness: flashlight.screenBrightness,
				onBrightnessChange: flashlight.setScreenBrightness,
				onTurnOff: flashlight.turnOff
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeAlertOverlay, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationEntryPrompt, {
				open: entryNotifPromptOpen,
				onResolved: () => {
					markEntryNotifPromptSeen();
					setEntryNotifPromptOpen(false);
				},
				onDismiss: () => {
					markEntryNotifPromptSeen();
					setEntryNotifPromptOpen(false);
				}
			})
		]
	});
};
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackNavigationProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayerProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyMusicProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeToolsProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppContent, {}) }) }) }) }) });
}
// src/main.tsx
var isNativeAppRuntime = typeof window !== "undefined" && Boolean(window.Capacitor?.isNativePlatform?.() || window.AndroidNative);
function stripInjectedHostOverlays() {
	const root = document.getElementById("root");
	if (!document.body) return;
	const isInjectedNetlifyNode = (el) => {
		if (el === root || root && root.contains(el)) return false;
		const tag = el.tagName;
		if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META") return false;
		const id = (el.id || "").toLowerCase();
		const cls = typeof el.className === "string" ? el.className.toLowerCase() : "";
		const href = (el.getAttribute("href") || "").toLowerCase();
		const src = (el.getAttribute("src") || "").toLowerCase();
		if (id.includes("netlify") || cls.includes("netlify") || href.includes("netlify.com") || src.includes("netlify")) return true;
		return (el.textContent || "").toLowerCase().includes("powered by netlify");
	};
	document.querySelectorAll("body > *").forEach((child) => {
		if (isInjectedNetlifyNode(child)) child.remove();
	});
}
if (!isNativeAppRuntime && typeof document !== "undefined" && document.body) {
	stripInjectedHostOverlays();
	let scheduled = false;
	new MutationObserver((mutations) => {
		if (!mutations.some((m) => m.addedNodes.length > 0) || scheduled) return;
		scheduled = true;
		requestAnimationFrame(() => {
			scheduled = false;
			stripInjectedHostOverlays();
		});
	}).observe(document.body, {
		childList: true,
		subtree: false
	});
}
if (isNativeAppRuntime) {
	if (typeof navigator !== "undefined" && "serviceWorker" in navigator) navigator.serviceWorker.getRegistrations().then((regs) => Promise.all(regs.map((r) => r.unregister()))).catch(() => {});
} else registerSW({
	immediate: true,
	onOfflineReady() {}
});
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
