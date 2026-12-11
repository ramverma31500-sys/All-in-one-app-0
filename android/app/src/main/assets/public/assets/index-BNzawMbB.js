const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-misc-B6UCUb3L.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-jspdf-YhTa3Xcg.js","assets/feature-timber-DRyIVyzE.js","assets/feature-music-CktxBnTu.js","assets/feature-profile-D8ldM8_s.js","assets/feature-productivity-DcfXK3Aw.js","assets/vendor-capacitor-DCupJJfO.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as Layers, A as openNativeAppPermissionsSettings, B as TriangleAlert, C as BackNavigationProvider, E as cancelNativeAlarm, Ft as require_jsx_runtime, G as RotateCcw, I as X, It as require_react, J as Play, K as Power, L as VolumeX, M as requestNativeAllPermissions, N as requestNativeMicrophonePermission, O as getNativePermissionsStatus, P as scheduleNativeAlarm, Q as LoaderCircle, R as Volume2, S as MyMusicIcon, T as useRegisterBackHandler, U as Shuffle, V as Trash2, W as Search, X as Music2, Y as Pause, Z as Maximize2, _ as useAudioPlayer, a as MyMusicNowPlayingModal, d as MiniPlayer, et as Heart, f as ArtworkThumb, g as AudioPlayerProvider, h as useMyMusic, i as NowPlayingModal, j as openNativeNotificationSettings, k as isAndroidNativeBridgeAvailable, l as formatRelativeTime, lt as motion, m as clearMyMusicLocalState, n as MusicPlayerPage, nt as Download, o as formatBytes, p as MyMusicProvider, q as Plus, rt as Clock, s as formatDuration, t as MyMusicPage, tt as FolderOpen, u as MyMusicMiniPlayer, ut as AnimatePresence, w as useBackNavigation, x as dbService } from "./feature-music-CktxBnTu.js";
import { t as require_client } from "./vendor-react-C6_2XDGa.js";
import { i as __vitePreload, n as Images } from "./feature-timber-DRyIVyzE.js";
import { A as Share2, B as ArrowRight, C as WifiOff, D as Sun, E as Trees, F as Flashlight, I as FileType2, L as Compass, M as Moon, N as Mic, O as Sparkles, P as MapPin, R as Camera, S as Wifi, T as UserCheck, V as AlarmClock, a as ResetAppPage, b as PWAInstallButton, c as PrivacyPolicyPage, d as EditProfilePage, f as DownloadAppPage, g as getInstalledAppVersion, h as checkForOnlineAppUpdate, i as ShareAppPage, j as QrCode, k as Smartphone, l as HowToUsePage, m as AboutAppPage, n as TermsPage, o as RateAppPage, p as AppVersionPage, r as StorageDataPage, s as preferencesService, t as SettingsPage, u as FaqPage, v as ProfilePage, w as User, x as useOnlineStatus, y as getThemeAccentTokens, z as Calculator } from "./feature-profile-D8ldM8_s.js";
import { i as useMotionValueEvent, n as useTransform, r as useScroll, t as useSpring } from "./vendor-motion-C6aP6Bjd.js";
import { A as Keyboard, B as Check, C as ShieldAlert, D as Palette, E as PenLine, F as FileText, H as ArrowLeft, N as House, O as Minimize2, P as HardDrive, R as Copy, S as ShieldCheck, T as RefreshCw, V as BellRing, _ as triggerDeviceVibration, a as NotesPage, b as Square, c as hasSeenEntryNotifPrompt, d as saveVaultPermissions, f as getLocalNotificationPermission, g as timeAudio, h as stopDeviceVibration, i as clearTypingHistory, m as sendLocalDeviceNotification, n as vaultDbService, o as clearVaultPermissions, p as requestLocalNotificationPermission, r as TypingPage, s as getVaultPermissions, t as VaultPage, u as markEntryNotifPromptSeen, w as Settings, y as Timer, z as ChevronRight } from "./feature-productivity-DcfXK3Aw.js";
import { _ as AudioWaveform, a as Pipette, c as MicOff, d as Flag, f as Ellipsis, g as BellOff, h as Bell, i as RotateCw, l as Hourglass, m as Blend, n as Vibrate, o as Pencil, p as CopyCheck, r as SunMoon, s as Monitor, t as WandSparkles, u as Globe, v as Activity } from "./vendor-icons-BGPtUwCJ.js";
import { n as ArrowUpRight } from "./feature-timber-gallery-Dr7Fq73O.js";
import { a as ArrowLeftRight, i as Type, n as ILovePdfPage, r as AllCalculatorPage, t as QrCodePage } from "./feature-tools-eIsK_c1G.js";
import { t as INDIAN_STATES } from "./data-states-BkJj-ZOG.js";
import { b as Sr } from "./vendor-misc-B6UCUb3L.js";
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
				const { Workbox } = await import("./vendor-misc-B6UCUb3L.js").then((n) => n.t);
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
// src/components/common/SplashScreen.tsx
var SplashScreen = ({ onFinished }) => {
	const onFinishedRef = (0, import_react.useRef)(onFinished);
	onFinishedRef.current = onFinished;
	(0, import_react.useEffect)(() => {
		const timer = window.setTimeout(() => {
			onFinishedRef.current();
		}, 3e3);
		return () => window.clearTimeout(timer);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .35 },
		className: "fixed inset-0 z-50 bg-[#0C0E0C] text-[#F4F6F3] flex flex-col items-center justify-between px-6 py-8 select-none overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#9CE23F]/12 blur-3xl"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-safe" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex flex-col items-center text-center space-y-6 w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						scale: .85,
						opacity: 0
					},
					animate: {
						scale: 1,
						opacity: 1
					},
					transition: {
						duration: .55,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "relative h-32 w-32 sm:h-36 sm:w-36 rounded-[34px] bg-[#141714] border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.65),0_0_40px_rgba(156,226,63,0.18)] flex items-center justify-center p-2 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/icon.svg",
						alt: "ALL IN ONE APP",
						referrerPolicy: "no-referrer",
						className: "h-full w-full object-contain rounded-[28px]"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h1, {
						initial: {
							y: 12,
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
							y: 10,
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
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: { delay: .3 },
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
	"color-studio": "Color Studio",
	"voice-recorder": "Voice Recorder Pro",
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
	"color-studio",
	"voice-recorder",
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
		id: "open-color-studio",
		route: "color-studio",
		label: "Color Studio",
		subtitle: "Picker & palettes",
		Icon: Palette,
		accent: "bg-pink-50 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300"
	},
	{
		id: "open-voice-recorder",
		route: "voice-recorder",
		label: "Voice Pro",
		subtitle: "Noise-free mic",
		Icon: Mic,
		accent: "bg-orange-50 text-[#FF3B1D] dark:bg-orange-950/50 dark:text-orange-400"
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
	const [micStatus, setMicStatus] = (0, import_react.useState)("pending");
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
		if (nativeStatus.microphone) setMicStatus("granted");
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
		const checkMicrophone = async () => {
			try {
				if (typeof navigator !== "undefined" && navigator.permissions?.query) {
					const res = await navigator.permissions.query({ name: "microphone" });
					if (!active) return;
					if (res.state === "granted") setMicStatus("granted");
					else if (res.state === "denied") setMicStatus("denied");
				}
			} catch {}
		};
		checkCamera();
		checkMicrophone();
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
	const requestMicrophone = (0, import_react.useCallback)(async () => {
		const nativeStatus = getNativePermissionsStatus();
		if (nativeStatus?.isNative) {
			if (nativeStatus.microphone) {
				setMicStatus("granted");
				return "granted";
			}
			const res = await requestNativeMicrophonePermission();
			syncFromNativeStatus(res);
			if (res?.microphone) {
				setMicStatus("granted");
				return "granted";
			}
		}
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setMicStatus("denied");
			return "denied";
		}
		try {
			(await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach((track) => track.stop());
			setMicStatus("granted");
			return "granted";
		} catch {
			setMicStatus("denied");
			return "denied";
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
				const everyNativeGranted = Boolean(nativeResult?.notifications && nativeResult?.camera && nativeResult?.microphone && nativeResult?.media);
				setStatusMessage(everyNativeGranted ? "All Permissions Allowed! Notifications, Music, Camera, Microphone & Files ready." : "Permissions Updated! Continuing to app setup...");
			} else {
				const n = await requestNotifications();
				await requestMusicNotif();
				await requestFilesAndStorage();
				const c = await requestCamera();
				const m = await requestMicrophone();
				if (n === "granted" && c === "granted" && m === "granted") setStatusMessage("All Permissions Allowed! Notifications, Music, Camera, Microphone & Files ready.");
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
	const allGranted = notifStatus === "granted" && musicNotifStatus === "granted" && cameraStatus === "granted" && micStatus === "granted" && filesStatus === "granted";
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
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
												children: "Microphone Access"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
												children: "Voice Recorder Pro & noise reduction"
											})]
										})]
									}), renderBadge(micStatus, () => void requestMicrophone(), "Microphone Access")]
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
// src/utils/colorStudio.ts
var COLOR_STUDIO_FAVORITES_KEY = "aio_color_studio_favorites_v1";
function clamp(value, min, max) {
	if (!Number.isFinite(value)) return min;
	return Math.min(max, Math.max(min, value));
}
function normalizeHex(input) {
	let clean = input.trim().replace(/^#/, "");
	if (/^[0-9a-fA-F]{3}$/.test(clean)) clean = clean.split("").map((c) => c + c).join("");
	if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
	return `#${clean.toUpperCase()}`;
}
function hexToRgb(hexInput) {
	const hex = normalizeHex(hexInput) || "#9CE23F";
	const num = parseInt(hex.slice(1), 16);
	return {
		r: num >> 16 & 255,
		g: num >> 8 & 255,
		b: num & 255
	};
}
function rgbToHex({ r, g, b }) {
	return `#${clamp(Math.round(r), 0, 255).toString(16).padStart(2, "0")}${clamp(Math.round(g), 0, 255).toString(16).padStart(2, "0")}${clamp(Math.round(b), 0, 255).toString(16).padStart(2, "0")}`.toUpperCase();
}
function rgbToHsl({ r, g, b }) {
	const rn = clamp(r, 0, 255) / 255;
	const gn = clamp(g, 0, 255) / 255;
	const bn = clamp(b, 0, 255) / 255;
	const max = Math.max(rn, gn, bn);
	const min = Math.min(rn, gn, bn);
	const delta = max - min;
	let h = 0;
	let s = 0;
	const l = (max + min) / 2;
	if (delta !== 0) {
		s = l > .5 ? delta / (2 - max - min) : delta / (max + min);
		switch (max) {
			case rn:
				h = (gn - bn) / delta + (gn < bn ? 6 : 0);
				break;
			case gn:
				h = (bn - rn) / delta + 2;
				break;
			default: h = (rn - gn) / delta + 4;
		}
		h /= 6;
	}
	return {
		h: Math.round(h * 360) % 360,
		s: Math.round(s * 100),
		l: Math.round(l * 100)
	};
}
function hslToRgb({ h, s, l }) {
	const hue = (h % 360 + 360) % 360 / 360;
	const sat = clamp(s, 0, 100) / 100;
	const light = clamp(l, 0, 100) / 100;
	if (sat === 0) {
		const val = Math.round(light * 255);
		return {
			r: val,
			g: val,
			b: val
		};
	}
	const hue2rgb = (p, q, tInput) => {
		let t = tInput;
		if (t < 0) t += 1;
		if (t > 1) t -= 1;
		if (t < 1 / 6) return p + (q - p) * 6 * t;
		if (t < 1 / 2) return q;
		if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
		return p;
	};
	const q = light < .5 ? light * (1 + sat) : light + sat - light * sat;
	const p = 2 * light - q;
	return {
		r: Math.round(hue2rgb(p, q, hue + 1 / 3) * 255),
		g: Math.round(hue2rgb(p, q, hue) * 255),
		b: Math.round(hue2rgb(p, q, hue - 1 / 3) * 255)
	};
}
function hslToHex(hsl) {
	return rgbToHex(hslToRgb(hsl));
}
function hexToHsl(hex) {
	return rgbToHsl(hexToRgb(hex));
}
function rgbToHsv({ r, g, b }) {
	const rn = clamp(r, 0, 255) / 255;
	const gn = clamp(g, 0, 255) / 255;
	const bn = clamp(b, 0, 255) / 255;
	const max = Math.max(rn, gn, bn);
	const d = max - Math.min(rn, gn, bn);
	let h = 0;
	const s = max === 0 ? 0 : d / max;
	const v = max;
	if (d !== 0) {
		switch (max) {
			case rn:
				h = (gn - bn) / d + (gn < bn ? 6 : 0);
				break;
			case gn:
				h = (bn - rn) / d + 2;
				break;
			default: h = (rn - gn) / d + 4;
		}
		h /= 6;
	}
	return {
		h: Math.round(h * 360) % 360,
		s: Math.round(s * 100),
		v: Math.round(v * 100)
	};
}
function hsvToRgb({ h, s, v }) {
	const hue = (h % 360 + 360) % 360;
	const sat = clamp(s, 0, 100) / 100;
	const val = clamp(v, 0, 100) / 100;
	const c = val * sat;
	const x = c * (1 - Math.abs(hue / 60 % 2 - 1));
	const m = val - c;
	let r1 = 0;
	let g1 = 0;
	let b1 = 0;
	if (hue < 60) {
		r1 = c;
		g1 = x;
	} else if (hue < 120) {
		r1 = x;
		g1 = c;
	} else if (hue < 180) {
		g1 = c;
		b1 = x;
	} else if (hue < 240) {
		g1 = x;
		b1 = c;
	} else if (hue < 300) {
		r1 = x;
		b1 = c;
	} else {
		r1 = c;
		b1 = x;
	}
	return {
		r: Math.round((r1 + m) * 255),
		g: Math.round((g1 + m) * 255),
		b: Math.round((b1 + m) * 255)
	};
}
function hsvToHex(hsv) {
	return rgbToHex(hsvToRgb(hsv));
}
function formatRgbString(rgb) {
	return `rgb(${clamp(Math.round(rgb.r), 0, 255)}, ${clamp(Math.round(rgb.g), 0, 255)}, ${clamp(Math.round(rgb.b), 0, 255)})`;
}
function formatHslString(hsl) {
	return `hsl(${Math.round((hsl.h % 360 + 360) % 360)}, ${clamp(Math.round(hsl.s), 0, 100)}%, ${clamp(Math.round(hsl.l), 0, 100)}%)`;
}
function isLightColor(hexInput) {
	const { r, g, b } = hexToRgb(hexInput);
	return (r * 299 + g * 587 + b * 114) / 1e3 >= 145;
}
function generateRandomHex(mood = "all") {
	if (mood === "vibrant") return hslToHex({
		h: Math.floor(Math.random() * 360),
		s: 72 + Math.floor(Math.random() * 25),
		l: 45 + Math.floor(Math.random() * 18)
	});
	if (mood === "pastel") return hslToHex({
		h: Math.floor(Math.random() * 360),
		s: 55 + Math.floor(Math.random() * 30),
		l: 74 + Math.floor(Math.random() * 16)
	});
	if (mood === "deep") return hslToHex({
		h: Math.floor(Math.random() * 360),
		s: 45 + Math.floor(Math.random() * 40),
		l: 16 + Math.floor(Math.random() * 22)
	});
	return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0").toUpperCase()}`;
}
function generatePalette(baseHex, harmony) {
	const base = hexToHsl(baseHex);
	const make = (dh, ds = 0, dl = 0) => hslToHex({
		h: (base.h + dh + 360) % 360,
		s: clamp(base.s + ds, 8, 98),
		l: clamp(base.l + dl, 10, 92)
	});
	switch (harmony) {
		case "complementary": return [
			make(0, 0, -16),
			make(0, 0, 0),
			make(0, -10, 18),
			make(180, 0, 0),
			make(180, -8, -16)
		];
		case "analogous": return [
			make(-40, 0, 4),
			make(-20, 0, 0),
			make(0, 0, 0),
			make(20, 0, 0),
			make(40, 0, -4)
		];
		case "triadic": return [
			make(0, 0, 0),
			make(0, -8, 16),
			make(120, 0, 0),
			make(240, 0, 0),
			make(240, -8, -14)
		];
		case "split-complementary": return [
			make(0, 0, 0),
			make(0, -6, 16),
			make(150, 0, 0),
			make(210, 0, 0),
			make(210, -8, -14)
		];
		case "tetradic": return [
			make(0, 0, 0),
			make(90, 0, 0),
			make(180, 0, 0),
			make(270, 0, 0),
			make(0, -10, 18)
		];
		default: return [
			hslToHex({
				h: base.h,
				s: clamp(base.s - 10, 10, 100),
				l: 88
			}),
			hslToHex({
				h: base.h,
				s: base.s,
				l: 70
			}),
			hslToHex({
				h: base.h,
				s: base.s,
				l: clamp(base.l, 22, 78)
			}),
			hslToHex({
				h: base.h,
				s: clamp(base.s + 6, 10, 100),
				l: 36
			}),
			hslToHex({
				h: base.h,
				s: clamp(base.s + 8, 10, 100),
				l: 18
			})
		];
	}
}
function mixColors(hexA, hexB, ratioPercent) {
	const t = clamp(ratioPercent, 0, 100) / 100;
	const a = hexToRgb(hexA);
	const b = hexToRgb(hexB);
	return rgbToHex({
		r: a.r * (1 - t) + b.r * t,
		g: a.g * (1 - t) + b.g * t,
		b: a.b * (1 - t) + b.b * t
	});
}
function generateLightAndDarkShades(baseHex) {
	const normalized = normalizeHex(baseHex) || "#9CE23F";
	const tints = [
		{
			label: "90% Light",
			factor: .88
		},
		{
			label: "75% Light",
			factor: .72
		},
		{
			label: "60% Light",
			factor: .56
		},
		{
			label: "45% Light",
			factor: .4
		},
		{
			label: "30% Light",
			factor: .26
		},
		{
			label: "15% Light",
			factor: .13
		}
	].map((step) => ({
		label: step.label,
		hex: mixColors(normalized, "#FFFFFF", step.factor * 100),
		kind: "tint"
	}));
	const shades = [
		{
			label: "15% Dark",
			factor: .15
		},
		{
			label: "30% Dark",
			factor: .3
		},
		{
			label: "45% Dark",
			factor: .45
		},
		{
			label: "60% Dark",
			factor: .6
		},
		{
			label: "75% Dark",
			factor: .75
		},
		{
			label: "88% Dark",
			factor: .88
		}
	].map((step) => ({
		label: step.label,
		hex: mixColors(normalized, "#000000", step.factor * 100),
		kind: "shade"
	}));
	return [
		...tints,
		{
			label: "Base Color",
			hex: normalized,
			kind: "base"
		},
		...shades
	];
}
function parseHexStrict(input) {
	const trimmed = input.trim();
	if (!trimmed) return {
		value: null,
		error: "Enter a HEX color (e.g. #9CE23F or 9CE23F)"
	};
	const clean = trimmed.replace(/^#/, "");
	if (!/^[0-9a-fA-F]+$/.test(clean)) return {
		value: null,
		error: "HEX can only contain characters 0–9 and A–F"
	};
	if (clean.length !== 3 && clean.length !== 6) return {
		value: null,
		error: "Use 3 or 6 hex characters (e.g. #9CE or #9CE23F)"
	};
	return { value: `#${(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean).toUpperCase()}` };
}
function parseRgbStrict(input) {
	const trimmed = input.trim();
	if (!trimmed) return {
		value: null,
		error: "Enter R, G, B values between 0 and 255"
	};
	let body = trimmed;
	const fnMatch = /^rgba?\(\s*(.+)\s*\)$/i.exec(trimmed);
	if (fnMatch) body = fnMatch[1];
	else if (/^rgb/i.test(trimmed)) return {
		value: null,
		error: "Finish rgb(r, g, b) with closing parenthesis"
	};
	const parts = body.split(/[\s,/]+/).map((p) => p.trim()).filter(Boolean);
	if (parts.length !== 3) return {
		value: null,
		error: "Provide exactly 3 values: R, G, B (0–255)"
	};
	const nums = parts.map((p) => /^-?\d+(?:\.\d+)?$/.test(p) ? Number(p) : NaN);
	if (nums.some((n) => !Number.isFinite(n))) return {
		value: null,
		error: "RGB channels must be numeric values (0–255)"
	};
	const [r, g, b] = nums;
	if (r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) return {
		value: null,
		error: "Each R, G, B channel must stay within 0–255"
	};
	return { value: {
		r: Math.round(r),
		g: Math.round(g),
		b: Math.round(b)
	} };
}
function parseHslStrict(input) {
	const trimmed = input.trim();
	if (!trimmed) return {
		value: null,
		error: "Enter H (0–360), S (0–100%), L (0–100%)"
	};
	let body = trimmed;
	const fnMatch = /^hsla?\(\s*(.+)\s*\)$/i.exec(trimmed);
	if (fnMatch) body = fnMatch[1];
	else if (/^hsl/i.test(trimmed)) return {
		value: null,
		error: "Finish hsl(h, s%, l%) with closing parenthesis"
	};
	const parts = body.split(/[\s,/]+/).map((p) => p.trim()).filter(Boolean);
	if (parts.length !== 3) return {
		value: null,
		error: "Provide exactly 3 values: H (0–360), S%, L%"
	};
	const hMatch = /^(-?\d+(?:\.\d+)?)(?:deg)?$/i.exec(parts[0]);
	const sMatch = /^(-?\d+(?:\.\d+)?)%?$/.exec(parts[1]);
	const lMatch = /^(-?\d+(?:\.\d+)?)%?$/.exec(parts[2]);
	if (!hMatch || !sMatch || !lMatch) return {
		value: null,
		error: "Use numeric H, S%, L% (e.g. 86, 74%, 57%)"
	};
	const h = Number(hMatch[1]);
	const s = Number(sMatch[1]);
	const l = Number(lMatch[1]);
	if (h < 0 || h > 360) return {
		value: null,
		error: "Hue (H) must be between 0° and 360°"
	};
	if (s < 0 || s > 100 || l < 0 || l > 100) return {
		value: null,
		error: "Saturation (S) and Lightness (L) must be 0–100%"
	};
	return { value: {
		h: (Math.round(h) % 360 + 360) % 360,
		s: Math.round(s),
		l: Math.round(l)
	} };
}
function detectAndParseColor(input) {
	const trimmed = input.trim();
	if (!trimmed) return null;
	if (/^rgba?\(/i.test(trimmed)) {
		const res = parseRgbStrict(trimmed);
		if (res.value) return {
			hex: rgbToHex(res.value),
			rgb: res.value,
			hsl: rgbToHsl(res.value),
			detectedFormat: "RGB"
		};
		return null;
	}
	if (/^hsla?\(/i.test(trimmed)) {
		const res = parseHslStrict(trimmed);
		if (res.value) {
			const hex = hslToHex(res.value);
			return {
				hex,
				rgb: hexToRgb(hex),
				hsl: res.value,
				detectedFormat: "HSL"
			};
		}
		return null;
	}
	if (trimmed.startsWith("#") || /^[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/.test(trimmed)) {
		const res = parseHexStrict(trimmed);
		if (res.value) {
			const rgb = hexToRgb(res.value);
			return {
				hex: res.value,
				rgb,
				hsl: rgbToHsl(rgb),
				detectedFormat: "HEX"
			};
		}
	}
	if (trimmed.includes("%") || /deg/i.test(trimmed)) {
		const res = parseHslStrict(trimmed);
		if (res.value) {
			const hex = hslToHex(res.value);
			return {
				hex,
				rgb: hexToRgb(hex),
				hsl: res.value,
				detectedFormat: "HSL"
			};
		}
	}
	const rgbRes = parseRgbStrict(trimmed);
	if (rgbRes.value) return {
		hex: rgbToHex(rgbRes.value),
		rgb: rgbRes.value,
		hsl: rgbToHsl(rgbRes.value),
		detectedFormat: "RGB"
	};
	return null;
}
function getRelativeLuminance(hexInput) {
	const { r, g, b } = hexToRgb(hexInput);
	const toLinear = (c) => {
		const srgb = clamp(c, 0, 255) / 255;
		return srgb <= .03928 ? srgb / 12.92 : Math.pow((srgb + .055) / 1.055, 2.4);
	};
	return .2126 * toLinear(r) + .7152 * toLinear(g) + .0722 * toLinear(b);
}
function getContrastRatio(hexA, hexB) {
	const l1 = getRelativeLuminance(hexA);
	const l2 = getRelativeLuminance(hexB);
	const lighter = Math.max(l1, l2);
	const darker = Math.min(l1, l2);
	return Math.round((lighter + .05) / (darker + .05) * 100) / 100;
}
function loadFavoriteColors() {
	try {
		const raw = localStorage.getItem(COLOR_STUDIO_FAVORITES_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => Boolean(item) && typeof item.id === "string" && typeof item.hex === "string" && typeof item.createdAt === "number");
	} catch {
		return [];
	}
}
function saveFavoriteColors(items) {
	try {
		localStorage.setItem(COLOR_STUDIO_FAVORITES_KEY, JSON.stringify(items));
	} catch {}
}
async function copyColorCode(text) {
	try {
		if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch {}
	try {
		const textarea = document.createElement("textarea");
		textarea.value = text;
		textarea.setAttribute("readonly", "true");
		textarea.style.position = "fixed";
		textarea.style.opacity = "0";
		document.body.appendChild(textarea);
		textarea.select();
		const ok = document.execCommand("copy");
		document.body.removeChild(textarea);
		return ok;
	} catch {
		return false;
	}
}
// src/pages/ColorStudioPage.tsx
var STUDIO_CARDS = [
	{
		id: "picker",
		name: "Color Picker",
		subtitle: "Visual canvas, HEX, RGB & HSL",
		Icon: Pipette,
		iconClass: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
	},
	{
		id: "palette",
		name: "Palette Generator",
		subtitle: "Complementary, triadic & mono",
		Icon: Palette,
		iconClass: "bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300"
	},
	{
		id: "gradient",
		name: "Gradient Maker",
		subtitle: "Multi-stop linear & radial CSS",
		Icon: Layers,
		iconClass: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
	},
	{
		id: "mixer",
		name: "Color Mixer",
		subtitle: "Blend two colors by ratio",
		Icon: Blend,
		iconClass: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
	},
	{
		id: "shades",
		name: "Color Shades",
		subtitle: "Light tints & dark shade steps",
		Icon: SunMoon,
		iconClass: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
	},
	{
		id: "converter",
		name: "Color Converter",
		subtitle: "Convert HEX, RGB & HSL live",
		Icon: ArrowLeftRight,
		iconClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
	},
	{
		id: "random",
		name: "Random Colors",
		subtitle: "Vibrant, pastel & deep generator",
		Icon: Shuffle,
		iconClass: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
	},
	{
		id: "favorites",
		name: "Favorite Colors",
		subtitle: "Saved offline color library",
		Icon: Heart,
		iconClass: "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300"
	}
];
var HARMONY_OPTIONS = [
	{
		id: "complementary",
		label: "Complementary"
	},
	{
		id: "analogous",
		label: "Analogous"
	},
	{
		id: "triadic",
		label: "Triadic"
	},
	{
		id: "split-complementary",
		label: "Split"
	},
	{
		id: "tetradic",
		label: "Tetradic"
	},
	{
		id: "monochromatic",
		label: "Shades"
	}
];
var PRESET_SWATCHES = [
	"#9CE23F",
	"#111311",
	"#2563EB",
	"#7C3AED",
	"#EC4899",
	"#EF4444",
	"#F59E0B",
	"#10B981",
	"#06B6D4",
	"#FFFFFF"
];
var ColorStudioPage = () => {
	const [activeTool, setActiveTool] = (0, import_react.useState)("hub");
	useRegisterBackHandler(activeTool !== "hub", () => setActiveTool("hub"));
	const [activeHex, setActiveHex] = (0, import_react.useState)("#9CE23F");
	const [copiedKey, setCopiedKey] = (0, import_react.useState)(null);
	const copyTimerRef = (0, import_react.useRef)(null);
	const [favorites, setFavorites] = (0, import_react.useState)(() => loadFavoriteColors());
	const [harmony, setHarmony] = (0, import_react.useState)("analogous");
	const [gradientType, setGradientType] = (0, import_react.useState)("linear");
	const [gradientAngle, setGradientAngle] = (0, import_react.useState)(135);
	const [gradientStops, setGradientStops] = (0, import_react.useState)([
		"#9CE23F",
		"#10B981",
		"#2563EB"
	]);
	const [mixColorA, setMixColorA] = (0, import_react.useState)("#9CE23F");
	const [mixColorB, setMixColorB] = (0, import_react.useState)("#7C3AED");
	const [mixRatio, setMixRatio] = (0, import_react.useState)(50);
	const [convQuickInput, setConvQuickInput] = (0, import_react.useState)("");
	const [convDetectedLabel, setConvDetectedLabel] = (0, import_react.useState)("");
	const [convQuickError, setConvQuickError] = (0, import_react.useState)("");
	const [convHexInput, setConvHexInput] = (0, import_react.useState)("#9CE23F");
	const [convRgbInput, setConvRgbInput] = (0, import_react.useState)("156, 226, 63");
	const [convHslInput, setConvHslInput] = (0, import_react.useState)("86, 74%, 57%");
	const [convHexError, setConvHexError] = (0, import_react.useState)("");
	const [convRgbError, setConvRgbError] = (0, import_react.useState)("");
	const [convHslError, setConvHslError] = (0, import_react.useState)("");
	const [randomMood, setRandomMood] = (0, import_react.useState)("all");
	const [randomHeroHex, setRandomHeroHex] = (0, import_react.useState)(() => generateRandomHex("vibrant"));
	const [randomBatch, setRandomBatch] = (0, import_react.useState)(() => Array.from({ length: 6 }, () => generateRandomHex("all")));
	const svCanvasRef = (0, import_react.useRef)(null);
	const isDraggingSvRef = (0, import_react.useRef)(false);
	const eyeDropperSupported = typeof window !== "undefined" && "EyeDropper" in window;
	(0, import_react.useEffect)(() => {
		return () => {
			if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
		};
	}, []);
	const syncConverterInputsFromHex = (0, import_react.useCallback)((hex) => {
		const rgb = hexToRgb(hex);
		const hsl = rgbToHsl(rgb);
		setConvHexInput(hex);
		setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
		setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
		setConvHexError("");
		setConvRgbError("");
		setConvHslError("");
	}, []);
	const applyStudioColor = (0, import_react.useCallback)((hex) => {
		const normalized = normalizeHex(hex);
		if (!normalized) return;
		setActiveHex(normalized);
		syncConverterInputsFromHex(normalized);
	}, [syncConverterInputsFromHex]);
	const handleCopy = (0, import_react.useCallback)(async (text, keyId) => {
		if (!await copyColorCode(text)) return;
		setCopiedKey(keyId);
		if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
		copyTimerRef.current = window.setTimeout(() => {
			copyTimerRef.current = null;
			setCopiedKey((curr) => curr === keyId ? null : curr);
		}, 1800);
	}, []);
	const isFavoriteHex = (0, import_react.useCallback)((hex) => {
		const normalized = normalizeHex(hex) || hex.toUpperCase();
		return favorites.some((f) => f.hex.toUpperCase() === normalized);
	}, [favorites]);
	const toggleFavoriteHex = (0, import_react.useCallback)((hex) => {
		const normalized = normalizeHex(hex);
		if (!normalized) return;
		setFavorites((prev) => {
			const next = prev.some((item) => item.hex.toUpperCase() === normalized) ? prev.filter((item) => item.hex.toUpperCase() !== normalized) : [{
				id: `fav_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
				hex: normalized,
				createdAt: Date.now()
			}, ...prev];
			saveFavoriteColors(next);
			return next;
		});
	}, []);
	const clearAllFavorites = (0, import_react.useCallback)(() => {
		setFavorites([]);
		saveFavoriteColors([]);
	}, []);
	const activeRgb = (0, import_react.useMemo)(() => hexToRgb(activeHex), [activeHex]);
	const activeHsl = (0, import_react.useMemo)(() => rgbToHsl(activeRgb), [activeRgb]);
	const activeHsv = (0, import_react.useMemo)(() => rgbToHsv(activeRgb), [activeRgb]);
	const activeRgbStr = (0, import_react.useMemo)(() => formatRgbString(activeRgb), [activeRgb]);
	const activeHslStr = (0, import_react.useMemo)(() => formatHslString(activeHsl), [activeHsl]);
	const activeIsLight = (0, import_react.useMemo)(() => isLightColor(activeHex), [activeHex]);
	const updateFromSvPointer = (0, import_react.useCallback)((clientX, clientY) => {
		const el = svCanvasRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		const s = clamp((clientX - rect.left) / rect.width * 100, 0, 100);
		const v = clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100);
		applyStudioColor(hsvToHex({
			h: activeHsv.h,
			s,
			v
		}));
	}, [activeHsv.h, applyStudioColor]);
	const handleEyeDropper = async () => {
		if (!eyeDropperSupported) return;
		try {
			const EyeDropperCtor = window.EyeDropper;
			const result = await new EyeDropperCtor().open();
			if (result?.sRGBHex) applyStudioColor(result.sRGBHex);
		} catch {}
	};
	const paletteColors = (0, import_react.useMemo)(() => generatePalette(activeHex, harmony), [activeHex, harmony]);
	const gradientCssValue = (0, import_react.useMemo)(() => {
		const stops = gradientStops.join(", ");
		if (gradientType === "radial") return `radial-gradient(circle, ${stops})`;
		return `linear-gradient(${gradientAngle}deg, ${stops})`;
	}, [
		gradientType,
		gradientAngle,
		gradientStops
	]);
	const mixedHex = (0, import_react.useMemo)(() => mixColors(mixColorA, mixColorB, mixRatio), [
		mixColorA,
		mixColorB,
		mixRatio
	]);
	const mixedRgb = (0, import_react.useMemo)(() => hexToRgb(mixedHex), [mixedHex]);
	const mixedHsl = (0, import_react.useMemo)(() => rgbToHsl(mixedRgb), [mixedRgb]);
	const shadeSteps = (0, import_react.useMemo)(() => generateLightAndDarkShades(activeHex), [activeHex]);
	const handleConverterQuickChange = (val) => {
		setConvQuickInput(val);
		if (!val.trim()) {
			setConvDetectedLabel("");
			setConvQuickError("");
			return;
		}
		const detected = detectAndParseColor(val);
		if (detected) {
			setActiveHex(detected.hex);
			setConvHexInput(detected.hex);
			setConvRgbInput(`${detected.rgb.r}, ${detected.rgb.g}, ${detected.rgb.b}`);
			setConvHslInput(`${detected.hsl.h}, ${detected.hsl.s}%, ${detected.hsl.l}%`);
			setConvHexError("");
			setConvRgbError("");
			setConvHslError("");
			setConvQuickError("");
			setConvDetectedLabel(`Detected ${detected.detectedFormat}`);
		} else {
			setConvDetectedLabel("");
			setConvQuickError("Paste a valid HEX (#9CE23F), RGB (156, 226, 63), or HSL (86, 74%, 57%)");
		}
	};
	const handleConverterHexChange = (val) => {
		setConvHexInput(val);
		const parsed = parseHexStrict(val);
		if (parsed.value) {
			const rgb = hexToRgb(parsed.value);
			const hsl = rgbToHsl(rgb);
			setActiveHex(parsed.value);
			setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
			setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
			setConvHexError("");
			setConvRgbError("");
			setConvHslError("");
		} else setConvHexError(parsed.error || "Enter a valid HEX code");
	};
	const handleConverterRgbChange = (val) => {
		setConvRgbInput(val);
		const parsed = parseRgbStrict(val);
		if (parsed.value) {
			const hex = rgbToHex(parsed.value);
			const hsl = rgbToHsl(parsed.value);
			setActiveHex(hex);
			setConvHexInput(hex);
			setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
			setConvHexError("");
			setConvRgbError("");
			setConvHslError("");
		} else setConvRgbError(parsed.error || "Enter R, G, B values between 0 and 255");
	};
	const handleConverterRgbChannelChange = (channel, rawValue) => {
		const safeVal = Number.isFinite(rawValue) ? clamp(Math.round(rawValue), 0, 255) : 0;
		const nextRgb = {
			...activeRgb,
			[channel]: safeVal
		};
		const hex = rgbToHex(nextRgb);
		const hsl = rgbToHsl(nextRgb);
		setActiveHex(hex);
		setConvHexInput(hex);
		setConvRgbInput(`${nextRgb.r}, ${nextRgb.g}, ${nextRgb.b}`);
		setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
		setConvHexError("");
		setConvRgbError("");
		setConvHslError("");
	};
	const handleConverterHslChange = (val) => {
		setConvHslInput(val);
		const parsed = parseHslStrict(val);
		if (parsed.value) {
			const hex = hslToHex(parsed.value);
			const rgb = hexToRgb(hex);
			setActiveHex(hex);
			setConvHexInput(hex);
			setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
			setConvHexError("");
			setConvRgbError("");
			setConvHslError("");
		} else setConvHslError(parsed.error || "Enter H (0–360), S (0–100%), L (0–100%)");
	};
	const handleConverterHslChannelChange = (channel, rawValue) => {
		const maxVal = channel === "h" ? 360 : 100;
		const safeVal = Number.isFinite(rawValue) ? clamp(Math.round(rawValue), 0, maxVal) : 0;
		const nextHsl = {
			...activeHsl,
			[channel]: channel === "h" ? safeVal % 360 : safeVal
		};
		const hex = hslToHex(nextHsl);
		const rgb = hexToRgb(hex);
		setActiveHex(hex);
		setConvHexInput(hex);
		setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
		setConvHslInput(`${nextHsl.h}, ${nextHsl.s}%, ${nextHsl.l}%`);
		setConvHexError("");
		setConvRgbError("");
		setConvHslError("");
	};
	const handleRegenerateRandom = (mood = randomMood) => {
		setRandomHeroHex(generateRandomHex(mood));
		setRandomBatch(Array.from({ length: 6 }, () => generateRandomHex(mood)));
	};
	const renderCopyRow = (label, value, copyId) => {
		const copied = copiedKey === copyId;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-2.5 flex items-center justify-between gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] truncate",
					children: value
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => void handleCopy(value, copyId),
				"aria-label": `Copy ${label}`,
				className: `shrink-0 min-h-[36px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${copied ? "bg-accent-300 text-[#111311]" : "bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/10"}`,
				children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "Copied" : "Copy" })]
			})]
		});
	};
	if (activeTool === "hub") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-16 w-16 shrink-0 rounded-2xl shadow-md border border-black/10 dark:border-white/15 flex items-center justify-center",
						style: { backgroundColor: activeHex },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: `h-7 w-7 ${activeIsLight ? "text-[#111311]" : "text-white"}` })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-accent-600 dark:text-accent-300",
								children: [
									"100% Offline Color Tools · ",
									favorites.length,
									" Saved"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-0.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]",
								children: "Color Studio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs sm:text-sm font-mono-tabular text-[#646A63] dark:text-[#9BA399] truncate",
								children: [
									"Active: ",
									activeHex,
									" · ",
									activeRgbStr
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => applyStudioColor(generateRandomHex("vibrant")),
						className: "min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:bg-[#EAECE6] dark:hover:bg-[#262C24] active:scale-95 transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Random" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => toggleFavoriteHex(activeHex),
						"aria-label": "Favorite active color",
						className: `h-[42px] w-[42px] rounded-2xl flex items-center justify-center transition active:scale-95 cursor-pointer ${isFavoriteHex(activeHex) ? "bg-rose-500 text-white shadow-sm" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${isFavoriteHex(activeHex) ? "fill-current" : ""}` })
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "grid grid-cols-2 sm:grid-cols-4 gap-3.5",
			children: STUDIO_CARDS.map((card, idx) => {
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
						delay: idx * .025,
						duration: .2
					},
					whileHover: { y: -2 },
					whileTap: { scale: .97 },
					onClick: () => setActiveTool(card.id),
					className: "group rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/70 transition cursor-pointer flex flex-col justify-between min-h-[144px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-11 w-11 rounded-2xl flex items-center justify-center ${card.iconClass}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
						}), card.id === "favorites" && favorites.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 px-2 py-0.5 text-[11px] font-extrabold font-mono-tabular",
							children: favorites.length
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: card.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399] line-clamp-2",
							children: card.subtitle
						})]
					})]
				}, card.id);
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveTool("hub"),
					className: "min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Color Studio" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5",
					children: STUDIO_CARDS.map((item) => {
						const active = activeTool === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActiveTool(item.id),
							className: `min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${active ? "bg-accent-300 text-[#111311] shadow-xs" : "bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.05] dark:border-white/[0.08]"}`,
							children: item.name
						}, item.id);
					})
				})]
			}),
			activeTool === "picker" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3 border border-black/10 dark:border-white/10 transition-colors",
							style: { backgroundColor: activeHex },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: activeIsLight ? "text-[#111311]" : "text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold opacity-80",
										children: "Live Color Preview"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-2xl sm:text-3xl font-extrabold font-mono-tabular",
										children: activeHex
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs font-semibold opacity-85 font-mono-tabular",
										children: [
											activeRgbStr,
											" · ",
											activeHslStr
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => applyStudioColor(generateRandomHex("all")),
									className: "min-h-[40px] px-3.5 rounded-xl bg-black/20 hover:bg-black/30 backdrop-blur-xs text-white text-xs font-bold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Random" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleFavoriteHex(activeHex),
									"aria-label": "Toggle favorite color",
									className: `min-h-[40px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${isFavoriteHex(activeHex) ? "bg-rose-500 text-white shadow-sm" : "bg-black/20 hover:bg-black/30 backdrop-blur-xs text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 ${isFavoriteHex(activeHex) ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFavoriteHex(activeHex) ? "Saved" : "Favorite" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: svCanvasRef,
							onPointerDown: (e) => {
								isDraggingSvRef.current = true;
								e.currentTarget.setPointerCapture(e.pointerId);
								updateFromSvPointer(e.clientX, e.clientY);
							},
							onPointerMove: (e) => {
								if (!isDraggingSvRef.current) return;
								updateFromSvPointer(e.clientX, e.clientY);
							},
							onPointerUp: () => {
								isDraggingSvRef.current = false;
							},
							onPointerCancel: () => {
								isDraggingSvRef.current = false;
							},
							style: { backgroundColor: `hsl(${activeHsv.h}, 100%, 50%)` },
							className: "relative h-52 sm:h-60 w-full rounded-2xl overflow-hidden cursor-crosshair touch-none select-none border border-black/10 dark:border-white/10",
							role: "slider",
							"aria-label": "Pick saturation and brightness",
							"aria-valuetext": activeHex,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0",
									style: { background: "linear-gradient(to right, #FFFFFF, rgba(255,255,255,0))" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0",
									style: { background: "linear-gradient(to top, #000000, rgba(0,0,0,0))" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.45)]",
									style: {
										left: `${activeHsv.s}%`,
										top: `${100 - activeHsv.v}%`,
										backgroundColor: activeHex
									}
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Hue (",
									activeHsv.h,
									"°)"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-1.5 text-xs font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "color",
											value: activeHex,
											onChange: (e) => applyStudioColor(e.target.value),
											className: "h-4 w-4 rounded border-0 bg-transparent p-0 cursor-pointer",
											"aria-label": "System color picker"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "System Picker" })]
									}), eyeDropperSupported && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleEyeDropper(),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-1.5 text-xs font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pipette, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Screen Pick" })]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 359,
								value: activeHsv.h,
								onChange: (e) => applyStudioColor(hsvToHex({
									h: Number(e.target.value),
									s: activeHsv.s,
									v: activeHsv.v
								})),
								"aria-label": "Hue angle",
								style: { background: "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)" },
								className: "w-full h-3.5 rounded-full appearance-none cursor-pointer"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: PRESET_SWATCHES.map((swatch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => applyStudioColor(swatch),
								"aria-label": `Select color ${swatch}`,
								className: `h-8 w-8 rounded-xl border transition active:scale-90 cursor-pointer ${activeHex === swatch ? "ring-2 ring-accent-400 ring-offset-2 dark:ring-offset-[#151815] border-black/20" : "border-black/15 dark:border-white/20"}`,
								style: { backgroundColor: swatch }
							}, swatch))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Color Codes & Fine Sliders"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
							children: [
								renderCopyRow("HEX Color", activeHex, "picker-hex"),
								renderCopyRow("RGB Color", activeRgbStr, "picker-rgb"),
								renderCopyRow("HSL Color", activeHslStr, "picker-hsl")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
									children: "RGB Channels"
								}), [
									"r",
									"g",
									"b"
								].map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-xs font-semibold font-mono-tabular",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "uppercase text-[#646A63] dark:text-[#9BA399]",
											children: channel
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeRgb[channel] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 255,
										value: activeRgb[channel],
										onChange: (e) => applyStudioColor(rgbToHex({
											...activeRgb,
											[channel]: Number(e.target.value)
										})),
										className: "lime-range w-full h-1.5 rounded-full",
										"aria-label": `RGB ${channel.toUpperCase()}`
									})]
								}, channel))]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
									children: "HSL Channels"
								}), [
									{
										key: "h",
										label: "Hue",
										max: 360,
										unit: "°"
									},
									{
										key: "s",
										label: "Saturation",
										max: 100,
										unit: "%"
									},
									{
										key: "l",
										label: "Lightness",
										max: 100,
										unit: "%"
									}
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-xs font-semibold font-mono-tabular",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#646A63] dark:text-[#9BA399]",
											children: item.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [activeHsl[item.key], item.unit] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: item.max,
										value: activeHsl[item.key],
										onChange: (e) => applyStudioColor(hslToHex({
											...activeHsl,
											[item.key]: Number(e.target.value)
										})),
										className: "lime-range w-full h-1.5 rounded-full",
										"aria-label": `HSL ${item.label}`
									})]
								}, item.key))]
							})]
						})
					]
				})]
			}),
			activeTool === "palette" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Color Palette Generator"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Generate harmonious palettes offline from any base color"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-2 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-2 text-xs font-bold cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "color",
									value: activeHex,
									onChange: (e) => applyStudioColor(e.target.value),
									className: "h-5 w-5 rounded border-0 bg-transparent cursor-pointer",
									"aria-label": "Palette base color"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular",
									children: activeHex
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => applyStudioColor(generateRandomHex("vibrant")),
								className: "min-h-[40px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generate" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: HARMONY_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setHarmony(opt.id),
							className: `min-h-[38px] px-3.5 rounded-2xl text-xs font-bold transition cursor-pointer ${harmony === opt.id ? "bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
							children: opt.label
						}, opt.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-24 w-full rounded-2xl overflow-hidden flex border border-black/10 dark:border-white/10 shadow-sm",
						children: paletteColors.map((hex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 h-full flex items-end justify-center p-2 transition-colors",
							style: { backgroundColor: hex },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[10px] sm:text-xs font-extrabold font-mono-tabular ${isLightColor(hex) ? "text-[#111311]" : "text-white"}`,
								children: hex
							})
						}, `${hex}-${idx}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
						children: paletteColors.map((hex, idx) => {
							const rgbStr = formatRgbString(hexToRgb(hex));
							const hslStr = formatHslString(hexToHsl(hex));
							const fav = isFavoriteHex(hex);
							const copyId = `pal-${idx}-${hex}`;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => applyStudioColor(hex),
										className: "flex items-center gap-3 min-w-0 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-11 w-11 rounded-xl shrink-0 border border-black/10 dark:border-white/15 shadow-xs",
											style: { backgroundColor: hex }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
												children: hex
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399] truncate",
												children: rgbStr
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => toggleFavoriteHex(hex),
										"aria-label": `Favorite ${hex}`,
										className: `h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition cursor-pointer ${fav ? "bg-rose-500 text-white" : "bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${fav ? "fill-current" : ""}` })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleCopy(hex, `${copyId}-h`),
											className: "flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
											children: copiedKey === `${copyId}-h` ? "Copied!" : "Copy HEX"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleCopy(rgbStr, `${copyId}-r`),
											className: "flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
											children: copiedKey === `${copyId}-r` ? "Copied!" : "Copy RGB"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleCopy(hslStr, `${copyId}-l`),
											className: "flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
											children: copiedKey === `${copyId}-l` ? "Copied!" : "Copy HSL"
										})
									]
								})]
							}, `${hex}-${idx}`);
						})
					})
				]
			}),
			activeTool === "gradient" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Gradient Maker"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Combine 2 or more colors into custom CSS gradients"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGradientStops([
								generateRandomHex("vibrant"),
								generateRandomHex("vibrant"),
								...gradientStops.length > 2 ? [generateRandomHex("vibrant")] : []
							]),
							className: "min-h-[40px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Random Gradient" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-44 sm:h-52 w-full rounded-2xl border border-black/10 dark:border-white/10 shadow-inner",
						style: { background: gradientCssValue }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]",
							children: ["linear", "radial"].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setGradientType(t),
								className: `min-h-[36px] px-4 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${gradientType === t ? "bg-accent-300 text-[#111311]" : "text-[#646A63] dark:text-[#9BA399]"}`,
								children: t
							}, t))
						}), gradientType === "linear" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-[200px] flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold font-mono-tabular text-[#646A63] dark:text-[#9BA399] whitespace-nowrap",
								children: [
									"Angle ",
									gradientAngle,
									"°"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 360,
								value: gradientAngle,
								onChange: (e) => setGradientAngle(Number(e.target.value)),
								className: "lime-range flex-1 h-1.5 rounded-full",
								"aria-label": "Gradient angle"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: [
									"Color Stops (",
									gradientStops.length,
									")"
								]
							}), gradientStops.length < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setGradientStops((prev) => [...prev, generateRandomHex("vibrant")]),
								className: "min-h-[34px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Color" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5",
							children: gradientStops.map((stopHex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-2.5 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2.5 cursor-pointer min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "color",
										value: stopHex,
										onChange: (e) => {
											const next = [...gradientStops];
											next[index] = e.target.value.toUpperCase();
											setGradientStops(next);
										},
										className: "h-8 w-8 rounded-lg border-0 bg-transparent cursor-pointer shrink-0",
										"aria-label": `Gradient stop ${index + 1}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
										children: stopHex
									})]
								}), gradientStops.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGradientStops((prev) => prev.filter((_, i) => i !== index)),
									"aria-label": `Remove stop ${index + 1}`,
									className: "h-8 w-8 rounded-xl text-[#646A63] hover:text-red-500 flex items-center justify-center cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}, index))
						})]
					}),
					renderCopyRow("CSS Gradient Code", `background: ${gradientCssValue};`, "grad-css")
				]
			}),
			activeTool === "mixer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "Color Mixer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Blend two colors together at any ratio to create a new shade"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-3 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "color",
									value: mixColorA,
									onChange: (e) => setMixColorA(e.target.value.toUpperCase()),
									className: "h-11 w-11 rounded-xl border-0 bg-transparent cursor-pointer",
									"aria-label": "First mix color"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]",
									children: [
										"Color 1 (",
										100 - mixRatio,
										"%)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: mixColorA
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMixColorA(generateRandomHex("vibrant")),
								"aria-label": "Random Color 1",
								className: "h-9 w-9 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#646A63] dark:text-[#9BA399] cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-4 w-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-3 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "color",
									value: mixColorB,
									onChange: (e) => setMixColorB(e.target.value.toUpperCase()),
									className: "h-11 w-11 rounded-xl border-0 bg-transparent cursor-pointer",
									"aria-label": "Second mix color"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]",
									children: [
										"Color 2 (",
										mixRatio,
										"%)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: mixColorB
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMixColorB(generateRandomHex("vibrant")),
								"aria-label": "Random Color 2",
								className: "h-9 w-9 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#646A63] dark:text-[#9BA399] cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-4 w-4" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mix Balance" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular",
								children: [
									100 - mixRatio,
									"% / ",
									mixRatio,
									"%"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 100,
							value: mixRatio,
							onChange: (e) => setMixRatio(Number(e.target.value)),
							className: "lime-range w-full h-2 rounded-full",
							"aria-label": "Color mix ratio"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 border border-black/10 dark:border-white/10",
						style: { backgroundColor: mixedHex },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: isLightColor(mixedHex) ? "text-[#111311]" : "text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold opacity-80",
								children: "Mixed Color Result"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-2xl font-extrabold font-mono-tabular",
								children: mixedHex
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => applyStudioColor(mixedHex),
								className: "min-h-[38px] px-3 rounded-xl bg-black/20 text-white text-xs font-bold cursor-pointer",
								children: "Use in Picker"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => toggleFavoriteHex(mixedHex),
								className: `min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${isFavoriteHex(mixedHex) ? "bg-rose-500 text-white" : "bg-black/20 text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 ${isFavoriteHex(mixedHex) ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFavoriteHex(mixedHex) ? "Saved" : "Favorite" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
						children: [
							renderCopyRow("Mixed HEX", mixedHex, "mix-hex"),
							renderCopyRow("Mixed RGB", formatRgbString(mixedRgb), "mix-rgb"),
							renderCopyRow("Mixed HSL", formatHslString(mixedHsl), "mix-hsl")
						]
					})
				]
			}),
			activeTool === "shades" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "Light & Dark Shades"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Tints and darker shades generated locally from your color"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "inline-flex items-center gap-2 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-2 text-xs font-bold cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "color",
								value: activeHex,
								onChange: (e) => applyStudioColor(e.target.value),
								className: "h-5 w-5 rounded border-0 bg-transparent cursor-pointer",
								"aria-label": "Shades base color"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular",
								children: activeHex
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => applyStudioColor(generateRandomHex("vibrant")),
							className: "min-h-[40px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Random" })]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: shadeSteps.map((step, idx) => {
						const rgbStr = formatRgbString(hexToRgb(step.hex));
						const fav = isFavoriteHex(step.hex);
						const copyId = `shade-${idx}-${step.hex}`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 border ${step.kind === "base" ? "bg-accent-50 dark:bg-accent-950/40 border-accent-400" : "bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => applyStudioColor(step.hex),
								className: "flex items-center gap-3 text-left min-w-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-10 w-14 rounded-xl shrink-0 border border-black/10 dark:border-white/15",
									style: { backgroundColor: step.hex }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs sm:text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
										children: [step.hex, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 text-[11px] font-sans font-semibold text-[#646A63] dark:text-[#9BA399]",
											children: step.label
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
										children: rgbStr
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleCopy(step.hex, copyId),
									className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1 cursor-pointer",
									children: [copiedKey === copyId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-accent-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === copyId ? "Copied" : "Copy" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleFavoriteHex(step.hex),
									"aria-label": `Favorite shade ${step.hex}`,
									className: `h-[34px] w-[34px] rounded-xl flex items-center justify-center cursor-pointer ${fav ? "bg-rose-500 text-white" : "bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399]"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 ${fav ? "fill-current" : ""}` })
								})]
							})]
						}, `${step.label}-${step.hex}`);
					})
				})]
			}),
			activeTool === "converter" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Color Converter"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Live HEX, RGB & HSL conversion with instant copy buttons"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => applyStudioColor(generateRandomHex("vibrant")),
								className: "min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:bg-[#EAECE6] dark:hover:bg-[#262C24] active:scale-95 transition cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Random" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleCopy(`HEX: ${activeHex}\nRGB: ${activeRgbStr}\nHSL: ${activeHslStr}`, "conv-all"),
								className: "min-h-[42px] px-3.5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer",
								children: [copiedKey === "conv-all" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-all" ? "Copied All" : "Copy All" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-black/10 dark:border-white/10",
						style: { backgroundColor: activeHex },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: activeIsLight ? "text-[#111311]" : "text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold opacity-80",
									children: "Live Converted Color"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl sm:text-3xl font-extrabold font-mono-tabular tracking-tight",
									children: activeHex
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs font-mono-tabular opacity-90",
									children: [
										activeRgbStr,
										" · ",
										activeHslStr
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-[11px] font-semibold font-mono-tabular opacity-80",
									children: [
										"Contrast vs White ",
										getContrastRatio(activeHex, "#FFFFFF"),
										":1 · vs Dark",
										" ",
										getContrastRatio(activeHex, "#111311"),
										":1"
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: `min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${activeIsLight ? "bg-black/10 text-[#111311]" : "bg-white/20 text-white"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pipette, { className: "h-3.5 w-3.5" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pick" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "color",
											value: activeHex,
											onChange: (e) => {
												setConvQuickInput("");
												setConvDetectedLabel("");
												setConvQuickError("");
												applyStudioColor(e.target.value);
											},
											className: "sr-only"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleCopy(activeHex, "conv-banner-hex"),
									className: `min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${activeIsLight ? "bg-black/10 text-[#111311]" : "bg-white/20 text-white"}`,
									children: [copiedKey === "conv-banner-hex" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-banner-hex" ? "Copied" : "Copy" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleFavoriteHex(activeHex),
									className: `min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${isFavoriteHex(activeHex) ? "bg-rose-500 text-white" : activeIsLight ? "bg-black/10 text-[#111311]" : "bg-white/20 text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 ${isFavoriteHex(activeHex) ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFavoriteHex(activeHex) ? "Saved" : "Save" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 sm:p-4 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "conv-quick-input",
									className: "text-xs font-bold text-[#111311] dark:text-[#F4F6F3]",
									children: "Quick Paste (Auto-Detect HEX, RGB or HSL)"
								}), convDetectedLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-accent-700 dark:text-accent-300",
									children: convDetectedLabel
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "conv-quick-input",
									type: "text",
									value: convQuickInput,
									onChange: (e) => handleConverterQuickChange(e.target.value),
									placeholder: "Paste #FF5733, rgb(255, 87, 51), or hsl(11, 100%, 60%)",
									className: "flex-1 min-w-0 min-h-[44px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 px-3.5 text-sm font-semibold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
								}), convQuickInput && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setConvQuickInput("");
										setConvDetectedLabel("");
										setConvQuickError("");
									},
									"aria-label": "Clear quick paste",
									className: "min-h-[44px] min-w-[44px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-[#646A63] dark:text-[#9BA399] flex items-center justify-center cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							}),
							convQuickError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-rose-600 dark:text-rose-400",
								children: convQuickError
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "conv-hex-input",
											className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
											children: "HEX Color Code"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
											children: "3 or 6 digit hex"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "conv-hex-input",
											type: "text",
											value: convHexInput,
											onChange: (e) => handleConverterHexChange(e.target.value),
											placeholder: "#9CE23F",
											className: `flex-1 min-w-0 min-h-[46px] rounded-xl bg-white dark:bg-[#151815] border px-3.5 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 ${convHexError ? "border-rose-400 focus:ring-rose-400" : "border-black/[0.06] dark:border-white/10 focus:ring-accent-400"}`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopy(activeHex, "conv-hex"),
												className: "flex-1 sm:flex-none min-h-[46px] px-4 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer",
												children: [copiedKey === "conv-hex" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-hex" ? "Copied" : "Copy #HEX" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopy(activeHex.slice(1), "conv-hex-raw"),
												className: "min-h-[46px] px-3.5 rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer",
												children: [copiedKey === "conv-hex-raw" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-hex-raw" ? "Copied" : "No #" })]
											})]
										})]
									}),
									convHexError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-rose-600 dark:text-rose-400",
										children: convHexError
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "conv-rgb-input",
											className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
											children: "RGB Color Values"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
											children: "0 – 255 per channel"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "conv-rgb-input",
											type: "text",
											value: convRgbInput,
											onChange: (e) => handleConverterRgbChange(e.target.value),
											placeholder: "156, 226, 63",
											className: `flex-1 min-w-0 min-h-[46px] rounded-xl bg-white dark:bg-[#151815] border px-3.5 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 ${convRgbError ? "border-rose-400 focus:ring-rose-400" : "border-black/[0.06] dark:border-white/10 focus:ring-accent-400"}`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopy(activeRgbStr, "conv-rgb"),
												className: "flex-1 sm:flex-none min-h-[46px] px-4 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer",
												children: [copiedKey === "conv-rgb" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-rgb" ? "Copied" : "Copy rgb()" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopy(`${activeRgb.r}, ${activeRgb.g}, ${activeRgb.b}`, "conv-rgb-raw"),
												className: "min-h-[46px] px-3.5 rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer",
												children: [copiedKey === "conv-rgb-raw" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-rgb-raw" ? "Copied" : "Values" })]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-2",
										children: [
											{
												key: "r",
												label: "Red (R)"
											},
											{
												key: "g",
												label: "Green (G)"
											},
											{
												key: "b",
												label: "Blue (B)"
											}
										].map((ch) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: `conv-ch-${ch.key}`,
											className: "block text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] mb-1",
											children: ch.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: `conv-ch-${ch.key}`,
											type: "number",
											min: 0,
											max: 255,
											value: activeRgb[ch.key],
											onChange: (e) => handleConverterRgbChannelChange(ch.key, Number(e.target.value)),
											className: "w-full min-h-[42px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 px-3 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
										})] }, ch.key))
									}),
									convRgbError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-rose-600 dark:text-rose-400",
										children: convRgbError
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "conv-hsl-input",
											className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
											children: "HSL Color Values"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
											children: "H 0–360° · S & L 0–100%"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "conv-hsl-input",
											type: "text",
											value: convHslInput,
											onChange: (e) => handleConverterHslChange(e.target.value),
											placeholder: "86, 74%, 57%",
											className: `flex-1 min-w-0 min-h-[46px] rounded-xl bg-white dark:bg-[#151815] border px-3.5 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 ${convHslError ? "border-rose-400 focus:ring-rose-400" : "border-black/[0.06] dark:border-white/10 focus:ring-accent-400"}`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopy(activeHslStr, "conv-hsl"),
												className: "flex-1 sm:flex-none min-h-[46px] px-4 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer",
												children: [copiedKey === "conv-hsl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-hsl" ? "Copied" : "Copy hsl()" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopy(`${activeHsl.h}, ${activeHsl.s}%, ${activeHsl.l}%`, "conv-hsl-raw"),
												className: "min-h-[46px] px-3.5 rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer",
												children: [copiedKey === "conv-hsl-raw" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedKey === "conv-hsl-raw" ? "Copied" : "Values" })]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-2",
										children: [
											{
												key: "h",
												label: "Hue (°)",
												max: 360
											},
											{
												key: "s",
												label: "Sat (%)",
												max: 100
											},
											{
												key: "l",
												label: "Light (%)",
												max: 100
											}
										].map((ch) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: `conv-hsl-${ch.key}`,
											className: "block text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] mb-1",
											children: ch.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: `conv-hsl-${ch.key}`,
											type: "number",
											min: 0,
											max: ch.max,
											value: activeHsl[ch.key],
											onChange: (e) => handleConverterHslChannelChange(ch.key, Number(e.target.value)),
											className: "w-full min-h-[42px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 px-3 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
										})] }, ch.key))
									}),
									convHslError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-rose-600 dark:text-rose-400",
										children: convHslError
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-2",
						children: "Quick Preset Swatches"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: PRESET_SWATCHES.map((swatch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setConvQuickInput("");
								setConvDetectedLabel("");
								setConvQuickError("");
								applyStudioColor(swatch);
							},
							"aria-label": `Convert preset ${swatch}`,
							className: `h-10 w-10 rounded-xl border transition active:scale-95 cursor-pointer ${activeHex === swatch ? "ring-2 ring-accent-500 ring-offset-2 dark:ring-offset-[#151815] border-black/20" : "border-black/15 dark:border-white/20"}`,
							style: { backgroundColor: swatch }
						}, swatch))
					})] })
				]
			}),
			activeTool === "random" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Random Color Generator"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Discover fresh random colors offline by mood"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleRegenerateRandom(),
							className: "min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generate New" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							{
								id: "all",
								label: "Any Color"
							},
							{
								id: "vibrant",
								label: "Vibrant"
							},
							{
								id: "pastel",
								label: "Pastel"
							},
							{
								id: "deep",
								label: "Deep & Dark"
							}
						].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setRandomMood(m.id);
								handleRegenerateRandom(m.id);
							},
							className: `min-h-[36px] px-3.5 rounded-2xl text-xs font-bold capitalize transition cursor-pointer ${randomMood === m.id ? "bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
							children: m.label
						}, m.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 border border-black/10 dark:border-white/10",
						style: { backgroundColor: randomHeroHex },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: isLightColor(randomHeroHex) ? "text-[#111311]" : "text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold opacity-80",
									children: "Spotlight Color"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl sm:text-3xl font-extrabold font-mono-tabular",
									children: randomHeroHex
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs font-mono-tabular opacity-85",
									children: [
										formatRgbString(hexToRgb(randomHeroHex)),
										" ·",
										" ",
										formatHslString(hexToHsl(randomHeroHex))
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									applyStudioColor(randomHeroHex);
									setActiveTool("picker");
								},
								className: "min-h-[38px] px-3 rounded-xl bg-black/20 text-white text-xs font-bold cursor-pointer",
								children: "Open Picker"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => toggleFavoriteHex(randomHeroHex),
								className: `min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${isFavoriteHex(randomHeroHex) ? "bg-rose-500 text-white" : "bg-black/20 text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 ${isFavoriteHex(randomHeroHex) ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFavoriteHex(randomHeroHex) ? "Saved" : "Favorite" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
						children: [
							renderCopyRow("HEX", randomHeroHex, "rand-hero-hex"),
							renderCopyRow("RGB", formatRgbString(hexToRgb(randomHeroHex)), "rand-hero-rgb"),
							renderCopyRow("HSL", formatHslString(hexToHsl(randomHeroHex)), "rand-hero-hsl")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
						children: randomBatch.map((hex, i) => {
							const fav = isFavoriteHex(hex);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										applyStudioColor(hex);
										setRandomHeroHex(hex);
									},
									className: "w-full h-20 rounded-xl border border-black/10 dark:border-white/15 flex items-end justify-between p-2.5 cursor-pointer",
									style: { backgroundColor: hex },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-extrabold font-mono-tabular ${isLightColor(hex) ? "text-[#111311]" : "text-white"}`,
										children: hex
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleCopy(hex, `rand-b-${i}`),
										className: "flex-1 min-h-[32px] rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
										children: copiedKey === `rand-b-${i}` ? "Copied!" : "Copy"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => toggleFavoriteHex(hex),
										"aria-label": `Favorite ${hex}`,
										className: `h-[32px] w-[32px] rounded-xl flex items-center justify-center cursor-pointer ${fav ? "bg-rose-500 text-white" : "bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 ${fav ? "fill-current" : ""}` })
									})]
								})]
							}, `${hex}-${i}`);
						})
					})
				]
			}),
			activeTool === "favorites" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [
							"Favorite Colors (",
							favorites.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Your saved colors stay stored offline on this device"
					})] }), favorites.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: clearAllFavorites,
						className: "min-h-[38px] px-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear All" })]
					})]
				}), favorites.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-8 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-8 w-8 mx-auto text-[#8E948C]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
							children: "No favorite colors saved yet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Tap the Heart button on any color in Picker, Palette, Mixer, or Shades to save it here."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActiveTool("picker"),
							className: "min-h-[40px] px-4 rounded-2xl bg-accent-300 text-[#111311] text-xs font-extrabold cursor-pointer",
							children: "Open Color Picker"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
					children: favorites.map((item) => {
						const rgbStr = formatRgbString(hexToRgb(item.hex));
						const hslStr = formatHslString(hexToHsl(item.hex));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										applyStudioColor(item.hex);
										setActiveTool("picker");
									},
									className: "flex items-center gap-3 text-left min-w-0 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-12 w-12 rounded-xl shrink-0 border border-black/10 dark:border-white/15",
										style: { backgroundColor: item.hex }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
											children: item.hex
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399] truncate",
											children: rgbStr
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleFavoriteHex(item.hex),
									"aria-label": `Remove ${item.hex} from favorites`,
									className: "h-9 w-9 rounded-xl bg-white dark:bg-[#151815] text-rose-500 flex items-center justify-center shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleCopy(item.hex, `fav-h-${item.id}`),
										className: "flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
										children: copiedKey === `fav-h-${item.id}` ? "Copied!" : "Copy HEX"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleCopy(rgbStr, `fav-r-${item.id}`),
										className: "flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
										children: copiedKey === `fav-r-${item.id}` ? "Copied!" : "Copy RGB"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleCopy(hslStr, `fav-l-${item.id}`),
										className: "flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer",
										children: copiedKey === `fav-l-${item.id}` ? "Copied!" : "Copy HSL"
									})
								]
							})]
						}, item.id);
					})
				})]
			})
		]
	});
};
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
			id: "color-studio",
			label: "Color Studio",
			Icon: Palette
		},
		{
			id: "voice-recorder",
			label: "Voice Recorder Pro",
			Icon: Mic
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
		id: "color-studio",
		name: "Color Studio",
		description: "Picker, palettes, gradients & shades",
		Icon: Palette,
		iconBg: "bg-pink-50 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300"
	},
	{
		id: "voice-recorder",
		name: "Voice Recorder Pro",
		description: "Noise reduction & MP3, WAV, AAC, M4A",
		Icon: Mic,
		iconBg: "bg-orange-50 text-[#FF3B1D] dark:bg-orange-950/50 dark:text-orange-400"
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
// src/services/voiceRecorderDb.ts
var VOICE_DB_NAME = "aio_voice_recorder_db";
var VOICE_DB_VERSION = 1;
var STORE_RECORDINGS = "recordings";
function openVoiceDB() {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(VOICE_DB_NAME, VOICE_DB_VERSION);
		request.onupgradeneeded = () => {
			const db = request.result;
			if (!db.objectStoreNames.contains(STORE_RECORDINGS)) db.createObjectStore(STORE_RECORDINGS, { keyPath: "id" }).createIndex("createdAt", "createdAt", { unique: false });
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error || /* @__PURE__ */ new Error("Failed to open Voice Recorder database"));
	});
}
function runTx(mode, executor) {
	return openVoiceDB().then((db) => new Promise((resolve, reject) => {
		let settled = false;
		let resultValue;
		let hasResult = false;
		const tx = db.transaction(STORE_RECORDINGS, mode);
		const req = executor(tx.objectStore(STORE_RECORDINGS));
		const fail = (err) => {
			if (settled) return;
			settled = true;
			try {
				db.close();
			} catch {}
			reject(err instanceof Error ? err : /* @__PURE__ */ new Error("Voice Recorder IndexedDB error"));
		};
		req.onsuccess = () => {
			resultValue = req.result;
			hasResult = true;
		};
		req.onerror = () => fail(req.error);
		tx.oncomplete = () => {
			if (settled) return;
			settled = true;
			try {
				db.close();
			} catch {}
			resolve(hasResult ? resultValue : void 0);
		};
		tx.onerror = () => fail(tx.error);
		tx.onabort = () => fail(tx.error || /* @__PURE__ */ new Error("Voice Recorder transaction aborted"));
	}));
}
var voiceRecorderDbService = {
	async getAllRecordings() {
		return (await runTx("readonly", (s) => s.getAll()) || []).sort((a, b) => b.createdAt - a.createdAt);
	},
	async saveRecording(record) {
		await runTx("readwrite", (s) => s.put(record));
	},
	async updateRecording(id, patch) {
		const existing = await runTx("readonly", (s) => s.get(id));
		if (!existing) return void 0;
		const next = {
			...existing,
			...patch,
			updatedAt: patch.updatedAt ?? Date.now()
		};
		await runTx("readwrite", (s) => s.put(next));
		return next;
	},
	async deleteRecording(id) {
		await runTx("readwrite", (s) => s.delete(id));
	},
	async clearAllRecordings() {
		await runTx("readwrite", (s) => s.clear());
	}
};
// src/utils/voiceAudioProcessor.ts
/**
* Picks the best supported MIME type for MediaRecorder in the current browser/WebView.
*/
function pickBestRecorderMimeType() {
	if (typeof MediaRecorder === "undefined") return "";
	for (const mime of [
		"audio/webm;codecs=opus",
		"audio/webm",
		"audio/mp4;codecs=mp4a.40.2",
		"audio/mp4",
		"audio/ogg;codecs=opus"
	]) try {
		if (MediaRecorder.isTypeSupported(mime)) return mime;
	} catch {}
	return "";
}
/**
* Requests microphone access with optional WebRTC hardware DSP constraints
* and builds a real-time Web Audio graph for live noise reduction + waveform analysis.
*/
async function requestMicrophoneStream(noiseReductionEnabled) {
	if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("Microphone recording is not supported on this device or browser.");
	return navigator.mediaDevices.getUserMedia({
		audio: {
			channelCount: 1,
			echoCancellation: noiseReductionEnabled,
			noiseSuppression: noiseReductionEnabled,
			autoGainControl: noiseReductionEnabled
		},
		video: false
	});
}
function createLiveRecordingChain(micStream, initialNoiseReduction) {
	const ctx = new (window.AudioContext || window.webkitAudioContext)();
	if (ctx.state === "suspended") ctx.resume();
	const source = ctx.createMediaStreamSource(micStream);
	const analyser = ctx.createAnalyser();
	analyser.fftSize = 256;
	analyser.smoothingTimeConstant = .72;
	const rawGain = ctx.createGain();
	const highPass = ctx.createBiquadFilter();
	highPass.type = "highpass";
	highPass.frequency.value = 92;
	highPass.Q.value = .8;
	const lowCut = ctx.createBiquadFilter();
	lowCut.type = "lowshelf";
	lowCut.frequency.value = 175;
	lowCut.gain.value = -4.5;
	const voicePresence = ctx.createBiquadFilter();
	voicePresence.type = "peaking";
	voicePresence.frequency.value = 2600;
	voicePresence.Q.value = 1.1;
	voicePresence.gain.value = 3.5;
	const lowPass = ctx.createBiquadFilter();
	lowPass.type = "lowpass";
	lowPass.frequency.value = 8400;
	lowPass.Q.value = .7;
	const compressor = ctx.createDynamicsCompressor();
	compressor.threshold.value = -24;
	compressor.knee.value = 18;
	compressor.ratio.value = 3.5;
	compressor.attack.value = .008;
	compressor.release.value = .16;
	const gateGain = ctx.createGain();
	gateGain.gain.value = 1;
	const processedGain = ctx.createGain();
	const destination = ctx.createMediaStreamDestination();
	source.connect(rawGain);
	rawGain.connect(analyser);
	rawGain.connect(destination);
	source.connect(highPass);
	highPass.connect(lowCut);
	lowCut.connect(voicePresence);
	voicePresence.connect(lowPass);
	lowPass.connect(compressor);
	compressor.connect(gateGain);
	gateGain.connect(processedGain);
	processedGain.connect(analyser);
	processedGain.connect(destination);
	let nrActive = initialNoiseReduction;
	const applyMode = (enabled) => {
		nrActive = enabled;
		const now = ctx.currentTime;
		rawGain.gain.setTargetAtTime(enabled ? 0 : 1, now, .02);
		processedGain.gain.setTargetAtTime(enabled ? 1 : 0, now, .02);
		micStream.getAudioTracks().forEach((track) => {
			if (typeof track.applyConstraints === "function") track.applyConstraints({
				echoCancellation: enabled,
				noiseSuppression: enabled,
				autoGainControl: enabled
			}).catch(() => {});
		});
	};
	applyMode(initialNoiseReduction);
	const timeBuf = new Float32Array(analyser.fftSize);
	let rafId = 0;
	let noiseFloor = .008;
	let closed = false;
	const updateGate = () => {
		if (closed) return;
		if (nrActive) {
			analyser.getFloatTimeDomainData(timeBuf);
			let sum = 0;
			for (let i = 0; i < timeBuf.length; i += 1) {
				const v = timeBuf[i];
				sum += v * v;
			}
			const rms = Math.sqrt(sum / timeBuf.length);
			if (rms < noiseFloor * 1.8) noiseFloor = noiseFloor * .96 + rms * .04;
			else noiseFloor = noiseFloor * .998 + rms * .002;
			const threshold = Math.max(.012, noiseFloor * 2.1);
			const targetGate = rms >= threshold ? 1 : Math.max(.22, rms / threshold * .7);
			gateGain.gain.setTargetAtTime(targetGate, ctx.currentTime, rms >= threshold ? .012 : .09);
		} else gateGain.gain.setTargetAtTime(1, ctx.currentTime, .02);
		rafId = window.requestAnimationFrame(updateGate);
	};
	rafId = window.requestAnimationFrame(updateGate);
	return {
		outputStream: destination.stream,
		analyser,
		setNoiseReduction: applyMode,
		cleanup: async () => {
			closed = true;
			if (rafId) window.cancelAnimationFrame(rafId);
			try {
				source.disconnect();
				destination.disconnect();
			} catch {}
			if (ctx.state !== "closed") await ctx.close().catch(() => {});
		}
	};
}
/**
* Decodes an audio Blob into an AudioBuffer offline using Web Audio API.
*/
async function decodeAudioBlob(blob) {
	const ctx = new (window.AudioContext || window.webkitAudioContext)();
	try {
		const arrayBuffer = await blob.arrayBuffer();
		return await ctx.decodeAudioData(arrayBuffer.slice(0));
	} finally {
		if (ctx.state !== "closed") await ctx.close().catch(() => {});
	}
}
/**
* Extracts normalized amplitude bars (0..1) from a recorded audio Blob.
*/
async function extractWaveformPeaks(blob, barCount = 64) {
	try {
		const data = (await decodeAudioBlob(blob)).getChannelData(0);
		const step = Math.max(1, Math.floor(data.length / barCount));
		const peaks = [];
		let maxPeak = .001;
		for (let i = 0; i < barCount; i += 1) {
			const start = i * step;
			const end = Math.min(data.length, start + step);
			let peak = 0;
			for (let j = start; j < end; j += 1) {
				const abs = Math.abs(data[j]);
				if (abs > peak) peak = abs;
			}
			if (peak > maxPeak) maxPeak = peak;
			peaks.push(peak);
		}
		return peaks.map((p) => Math.max(.08, Math.min(1, p / maxPeak)));
	} catch {
		return Array.from({ length: barCount }, () => .25);
	}
}
function fftInPlace(re, im, inverse) {
	const n = re.length;
	let j = 0;
	for (let i = 0; i < n; i += 1) {
		if (i < j) {
			const tr = re[i];
			const ti = im[i];
			re[i] = re[j];
			im[i] = im[j];
			re[j] = tr;
			im[j] = ti;
		}
		let m = n >> 1;
		while (m >= 1 && j >= m) {
			j -= m;
			m >>= 1;
		}
		j += m;
	}
	const sign = inverse ? 1 : -1;
	for (let len = 2; len <= n; len <<= 1) {
		const half = len >> 1;
		const angle = sign * 2 * Math.PI / len;
		const wStepRe = Math.cos(angle);
		const wStepIm = Math.sin(angle);
		for (let i = 0; i < n; i += len) {
			let wRe = 1;
			let wIm = 0;
			for (let k = 0; k < half; k += 1) {
				const evenIdx = i + k;
				const oddIdx = evenIdx + half;
				const oddRe = re[oddIdx] * wRe - im[oddIdx] * wIm;
				const oddIm = re[oddIdx] * wIm + im[oddIdx] * wRe;
				re[oddIdx] = re[evenIdx] - oddRe;
				im[oddIdx] = im[evenIdx] - oddIm;
				re[evenIdx] += oddRe;
				im[evenIdx] += oddIm;
				const nextWRe = wRe * wStepRe - wIm * wStepIm;
				wIm = wRe * wStepIm + wIm * wStepRe;
				wRe = nextWRe;
			}
		}
	}
	if (inverse) for (let i = 0; i < n; i += 1) {
		re[i] /= n;
		im[i] /= n;
	}
}
/**
* Applies real offline spectral noise reduction + voice clarity EQ + normalization
* to a mono channel buffer using STFT minimum-statistics noise estimation & Wiener filtering.
*/
function denoiseMonoChannel(input, sampleRate) {
	const len = input.length;
	if (len < 2048) return input.slice();
	const fftSize = 1024;
	const hop = 256;
	const bins = 513;
	const win = new Float32Array(fftSize);
	for (let i = 0; i < fftSize; i += 1) win[i] = .5 * (1 - Math.cos(2 * Math.PI * i / fftSize));
	const paddedLen = len + fftSize;
	const padded = new Float32Array(paddedLen);
	padded.set(input, 0);
	const frameCount = Math.max(1, Math.floor((paddedLen - fftSize) / hop) + 1);
	const frameReList = new Array(frameCount);
	const frameImList = new Array(frameCount);
	const frameEnergies = new Float32Array(frameCount);
	for (let f = 0; f < frameCount; f += 1) {
		const offset = f * hop;
		const re = new Float32Array(fftSize);
		const im = new Float32Array(fftSize);
		let energy = 0;
		for (let i = 0; i < fftSize; i += 1) {
			const sample = padded[offset + i] * win[i];
			re[i] = sample;
			energy += sample * sample;
		}
		fftInPlace(re, im, false);
		frameReList[f] = re;
		frameImList[f] = im;
		frameEnergies[f] = energy / fftSize;
	}
	const sortedIdx = Array.from({ length: frameCount }, (_, idx) => idx).sort((a, b) => frameEnergies[a] - frameEnergies[b]);
	const noiseSampleCount = Math.max(2, Math.min(frameCount, Math.ceil(frameCount * .18)));
	const noisePower = new Float32Array(bins);
	for (let n = 0; n < noiseSampleCount; n += 1) {
		const idx = sortedIdx[n];
		const re = frameReList[idx];
		const im = frameImList[idx];
		for (let k = 0; k < bins; k += 1) noisePower[k] += re[k] * re[k] + im[k] * im[k];
	}
	for (let k = 0; k < bins; k += 1) noisePower[k] /= noiseSampleCount;
	const freqGain = new Float32Array(bins);
	for (let k = 0; k < bins; k += 1) {
		const hz = k * sampleRate / fftSize;
		let g = 1;
		if (hz < 85) g *= Math.max(.08, hz / 85);
		else if (hz > 1400 && hz < 4200) {
			const bell = Math.sin((hz - 1400) / 2800 * Math.PI);
			g *= 1 + .18 * bell;
		} else if (hz > 8500) {
			const roll = Math.max(.25, 1 - (hz - 8500) / 6e3);
			g *= roll;
		}
		freqGain[k] = g;
	}
	const output = new Float32Array(paddedLen);
	const norm = new Float32Array(paddedLen);
	const prevGain = new Float32Array(bins).fill(1);
	const oversubtract = 1.65;
	const spectralFloor = .085;
	for (let f = 0; f < frameCount; f += 1) {
		const re = frameReList[f];
		const im = frameImList[f];
		for (let k = 0; k < bins; k += 1) {
			const magSq = re[k] * re[k] + im[k] * im[k];
			const nSq = noisePower[k] * oversubtract;
			const snrClean = Math.max(0, magSq - nSq);
			const rawGain = magSq > 1e-12 ? Math.max(spectralFloor, snrClean / (snrClean + nSq + 1e-12)) : spectralFloor;
			const smoothed = prevGain[k] * .45 + rawGain * .55;
			prevGain[k] = smoothed;
			const finalGain = smoothed * freqGain[k];
			re[k] *= finalGain;
			im[k] *= finalGain;
			if (k > 0 && k < fftSize / 2) {
				const conjIdx = fftSize - k;
				re[conjIdx] *= finalGain;
				im[conjIdx] *= finalGain;
			}
		}
		fftInPlace(re, im, true);
		const offset = f * hop;
		for (let i = 0; i < fftSize; i += 1) {
			output[offset + i] += re[i] * win[i];
			norm[offset + i] += win[i] * win[i];
		}
	}
	const trimmed = new Float32Array(len);
	let maxAbs = 1e-4;
	for (let i = 0; i < len; i += 1) {
		const val = norm[i] > 1e-6 ? output[i] / norm[i] : output[i];
		trimmed[i] = val;
		const abs = Math.abs(val);
		if (abs > maxAbs) maxAbs = abs;
	}
	const scale = maxAbs > .05 ? Math.min(2.4, .89 / maxAbs) : 1;
	for (let i = 0; i < len; i += 1) trimmed[i] = Math.max(-.98, Math.min(.98, trimmed[i] * scale));
	return trimmed;
}
/**
* Post-recording offline noise reduction: takes any recorded Blob, cleans background noise,
* boosts voice clarity, and returns a clean lossless WAV Blob.
*/
async function applyOfflineNoiseReduction(inputBlob) {
	const decoded = await decodeAudioBlob(inputBlob);
	const channelCount = decoded.numberOfChannels;
	const sampleRate = decoded.sampleRate;
	const length = decoded.length;
	const offline = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(channelCount, length, sampleRate);
	const src = offline.createBufferSource();
	src.buffer = decoded;
	const hp = offline.createBiquadFilter();
	hp.type = "highpass";
	hp.frequency.value = 85;
	const presence = offline.createBiquadFilter();
	presence.type = "peaking";
	presence.frequency.value = 2500;
	presence.Q.value = 1;
	presence.gain.value = 2.5;
	src.connect(hp);
	hp.connect(presence);
	presence.connect(offline.destination);
	src.start(0);
	const preFiltered = await offline.startRendering();
	const denoisedChannels = [];
	for (let ch = 0; ch < preFiltered.numberOfChannels; ch += 1) denoisedChannels.push(denoiseMonoChannel(preFiltered.getChannelData(ch), sampleRate));
	return encodeChannelsToWavBlob(denoisedChannels, sampleRate);
}
function encodeChannelsToWavBlob(channels, sampleRate) {
	const numChannels = Math.max(1, channels.length);
	const length = channels[0]?.length || 0;
	const blockAlign = numChannels * 2;
	const byteRate = sampleRate * blockAlign;
	const dataSize = length * blockAlign;
	const buffer = new ArrayBuffer(44 + dataSize);
	const view = new DataView(buffer);
	const writeStr = (offset, str) => {
		for (let i = 0; i < str.length; i += 1) view.setUint8(offset + i, str.charCodeAt(i));
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + dataSize, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, numChannels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, byteRate, true);
	view.setUint16(32, blockAlign, true);
	view.setUint16(34, 16, true);
	writeStr(36, "data");
	view.setUint32(40, dataSize, true);
	let offset = 44;
	for (let i = 0; i < length; i += 1) for (let ch = 0; ch < numChannels; ch += 1) {
		const s = Math.max(-1, Math.min(1, channels[ch][i] || 0));
		view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
		offset += 2;
	}
	return new Blob([buffer], { type: "audio/wav" });
}
async function encodeAudioBlobToWav(blob) {
	if (blob.type === "audio/wav" || blob.type === "audio/wave") return blob;
	const buffer = await decodeAudioBlob(blob);
	const channels = [];
	for (let ch = 0; ch < buffer.numberOfChannels; ch += 1) channels.push(buffer.getChannelData(ch));
	return encodeChannelsToWavBlob(channels, buffer.sampleRate);
}
function floatToInt16Pcm(input) {
	const out = new Int16Array(input.length);
	for (let i = 0; i < input.length; i += 1) {
		const s = Math.max(-1, Math.min(1, input[i]));
		out[i] = s < 0 ? Math.round(s * 32768) : Math.round(s * 32767);
	}
	return out;
}
async function encodeAudioBlobToMp3(blob, kbps = 128) {
	const buffer = await decodeAudioBlob(blob);
	const numChannels = Math.min(2, buffer.numberOfChannels);
	const sampleRate = buffer.sampleRate;
	const encoder = new Sr(numChannels, sampleRate, kbps);
	const left = floatToInt16Pcm(buffer.getChannelData(0));
	const right = numChannels > 1 ? floatToInt16Pcm(buffer.getChannelData(1)) : void 0;
	const mp3Parts = [];
	const blockSize = 1152;
	for (let i = 0; i < left.length; i += blockSize) {
		const leftChunk = left.subarray(i, i + blockSize);
		const rightChunk = right ? right.subarray(i, i + blockSize) : void 0;
		const encoded = encoder.encodeBuffer(leftChunk, rightChunk);
		if (encoded.length > 0) mp3Parts.push(new Uint8Array(encoded));
	}
	const tail = encoder.flush();
	if (tail.length > 0) mp3Parts.push(new Uint8Array(tail));
	const blobParts = mp3Parts.map((chunk) => {
		const copy = new Uint8Array(chunk.byteLength);
		copy.set(chunk);
		return copy.buffer;
	});
	return new Blob(blobParts, { type: "audio/mpeg" });
}
var AAC_SAMPLE_RATES = [
	96e3,
	88200,
	64e3,
	48e3,
	44100,
	32e3,
	24e3,
	22050,
	16e3,
	12e3,
	11025,
	8e3,
	7350
];
function getAacSampleRateIndex(sampleRate) {
	const exact = AAC_SAMPLE_RATES.indexOf(sampleRate);
	if (exact !== -1) return exact;
	let bestIdx = 4;
	let bestDiff = Infinity;
	for (let i = 0; i < AAC_SAMPLE_RATES.length; i += 1) {
		const diff = Math.abs(AAC_SAMPLE_RATES[i] - sampleRate);
		if (diff < bestDiff) {
			bestDiff = diff;
			bestIdx = i;
		}
	}
	return bestIdx;
}
async function normalizeBufferForAac(buffer) {
	const numChannels = Math.min(2, Math.max(1, buffer.numberOfChannels));
	const targetRate = AAC_SAMPLE_RATES.includes(buffer.sampleRate) ? buffer.sampleRate : 44100;
	if (buffer.sampleRate === targetRate && buffer.numberOfChannels === numChannels) return buffer;
	const offline = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(numChannels, Math.max(1, Math.ceil(buffer.length * targetRate / buffer.sampleRate)), targetRate);
	const src = offline.createBufferSource();
	src.buffer = buffer;
	src.connect(offline.destination);
	src.start(0);
	return offline.startRendering();
}
function buildAdtsHeader(frameByteLen, sampleRate, channels) {
	const packetLen = frameByteLen + 7;
	const freqIdx = getAacSampleRateIndex(sampleRate);
	const header = /* @__PURE__ */ new Uint8Array(7);
	header[0] = 255;
	header[1] = 241;
	header[2] = 64 | (freqIdx & 15) << 2 | channels >> 2 & 1;
	header[3] = (channels & 3) << 6 | packetLen >> 11 & 3;
	header[4] = packetLen >> 3 & 255;
	header[5] = (packetLen & 7) << 5 | 31;
	header[6] = 252;
	return header;
}
function stripAdtsIfPresent(chunk) {
	if (chunk.length > 7 && chunk[0] === 255 && (chunk[1] & 240) === 240) {
		const headerLen = (chunk[1] & 1) === 0 ? 9 : 7;
		if (chunk.length > headerLen) return chunk.subarray(headerLen);
	}
	return chunk;
}
async function encodeAudioBufferToAacFrames(inputBuffer, bitrate = 128e3) {
	if (typeof AudioEncoder === "undefined" || typeof AudioData === "undefined") throw new Error("AAC/M4A hardware encoding is not supported in this browser. Try Android/Chrome/Safari or export as MP3/WAV.");
	const buffer = await normalizeBufferForAac(inputBuffer);
	const sampleRate = buffer.sampleRate;
	const channels = Math.min(2, Math.max(1, buffer.numberOfChannels));
	const config = {
		codec: "mp4a.40.2",
		sampleRate,
		numberOfChannels: channels,
		bitrate
	};
	if (!(await AudioEncoder.isConfigSupported(config).catch(() => ({ supported: false }))).supported) throw new Error("AAC/M4A encoding is unavailable on this browser engine. Please export as MP3 or WAV.");
	const rawFrames = [];
	let audioSpecificConfig = null;
	let encodeError = null;
	const encoder = new AudioEncoder({
		output: (chunk, meta) => {
			const bytes = new Uint8Array(chunk.byteLength);
			chunk.copyTo(bytes);
			rawFrames.push(stripAdtsIfPresent(bytes));
			if (!audioSpecificConfig && meta?.decoderConfig?.description) {
				const desc = meta.decoderConfig.description;
				if (desc instanceof ArrayBuffer) audioSpecificConfig = new Uint8Array(desc.slice(0));
				else if (ArrayBuffer.isView(desc)) audioSpecificConfig = new Uint8Array(desc.buffer.slice(desc.byteOffset, desc.byteOffset + desc.byteLength));
			}
		},
		error: (err) => {
			encodeError = err instanceof Error ? err : /* @__PURE__ */ new Error("AAC encoder error");
		}
	});
	encoder.configure(config);
	const chunkFrames = 1024;
	const ch0 = buffer.getChannelData(0);
	const ch1 = channels > 1 ? buffer.getChannelData(1) : null;
	for (let offset = 0; offset < buffer.length; offset += chunkFrames) {
		if (encodeError) break;
		const count = Math.min(chunkFrames, buffer.length - offset);
		const planar = new Float32Array(count * channels);
		planar.set(ch0.subarray(offset, offset + count), 0);
		if (ch1) planar.set(ch1.subarray(offset, offset + count), count);
		const audioData = new AudioData({
			format: "f32-planar",
			sampleRate,
			numberOfFrames: count,
			numberOfChannels: channels,
			timestamp: Math.round(offset / sampleRate * 1e6),
			data: planar
		});
		encoder.encode(audioData);
		audioData.close();
	}
	await encoder.flush();
	encoder.close();
	if (encodeError) throw encodeError;
	if (rawFrames.length === 0) throw new Error("Could not encode AAC audio frames.");
	if (!audioSpecificConfig) {
		const cfg = 4096 | (getAacSampleRateIndex(sampleRate) & 15) << 7 | (channels & 15) << 3;
		audioSpecificConfig = new Uint8Array([cfg >> 8 & 255, cfg & 255]);
	}
	return {
		rawFrames,
		sampleRate,
		channels,
		audioSpecificConfig,
		bitrate
	};
}
function concatBytes(chunks) {
	let total = 0;
	for (const c of chunks) total += c.length;
	const out = new Uint8Array(total);
	let pos = 0;
	for (const c of chunks) {
		out.set(c, pos);
		pos += c.length;
	}
	return out;
}
function u32be(val) {
	const b = /* @__PURE__ */ new Uint8Array(4);
	new DataView(b.buffer).setUint32(0, val >>> 0, false);
	return b;
}
function u16be(val) {
	const b = /* @__PURE__ */ new Uint8Array(2);
	new DataView(b.buffer).setUint16(0, val & 65535, false);
	return b;
}
function asciiBytes(str) {
	const out = new Uint8Array(str.length);
	for (let i = 0; i < str.length; i += 1) out[i] = str.charCodeAt(i) & 255;
	return out;
}
function makeBox(type, ...payloads) {
	let payloadLen = 0;
	for (const p of payloads) payloadLen += p.length;
	const total = 8 + payloadLen;
	const out = new Uint8Array(total);
	new DataView(out.buffer).setUint32(0, total >>> 0, false);
	out.set(asciiBytes(type), 4);
	let pos = 8;
	for (const p of payloads) {
		out.set(p, pos);
		pos += p.length;
	}
	return out;
}
function makeFullBox(type, version, flags, ...payloads) {
	const vf = /* @__PURE__ */ new Uint8Array(4);
	vf[0] = version & 255;
	vf[1] = flags >> 16 & 255;
	vf[2] = flags >> 8 & 255;
	vf[3] = flags & 255;
	return makeBox(type, vf, ...payloads);
}
function encodeDescriptor(tag, content) {
	const out = new Uint8Array(2 + content.length);
	out[0] = tag & 255;
	out[1] = content.length & 127;
	out.set(content, 2);
	return out;
}
function buildEsdsBox(audioSpecificConfig, bitrate) {
	const decSpecific = encodeDescriptor(5, audioSpecificConfig);
	const decConfigPayload = new Uint8Array(13 + decSpecific.length);
	decConfigPayload[0] = 64;
	decConfigPayload[1] = 21;
	decConfigPayload[2] = 0;
	decConfigPayload[3] = 24;
	decConfigPayload[4] = 0;
	const dv = new DataView(decConfigPayload.buffer);
	dv.setUint32(5, bitrate >>> 0, false);
	dv.setUint32(9, bitrate >>> 0, false);
	decConfigPayload.set(decSpecific, 13);
	const decConfig = encodeDescriptor(4, decConfigPayload);
	const slConfig = encodeDescriptor(6, new Uint8Array([2]));
	return makeFullBox("esds", 0, 0, encodeDescriptor(3, concatBytes([
		new Uint8Array([
			0,
			1,
			0
		]),
		decConfig,
		slConfig
	])));
}
function buildIdentityMatrix() {
	const m = /* @__PURE__ */ new Uint8Array(36);
	const dv = new DataView(m.buffer);
	dv.setUint32(0, 65536, false);
	dv.setUint32(16, 65536, false);
	dv.setUint32(32, 1073741824, false);
	return m;
}
function muxAacFramesToM4a(encoded) {
	const { rawFrames, sampleRate, channels, audioSpecificConfig, bitrate } = encoded;
	const frameCount = rawFrames.length;
	const totalSamples = frameCount * 1024;
	const ftyp = makeBox("ftyp", asciiBytes("M4A "), u32be(0), asciiBytes("M4A "), asciiBytes("mp42"), asciiBytes("isom"));
	const mvhd = makeFullBox("mvhd", 0, 0, u32be(0), u32be(0), u32be(sampleRate), u32be(totalSamples), u32be(65536), u16be(256), /* @__PURE__ */ new Uint8Array(10), buildIdentityMatrix(), /* @__PURE__ */ new Uint8Array(24), u32be(2));
	const tkhd = makeFullBox("tkhd", 0, 7, u32be(0), u32be(0), u32be(1), u32be(0), u32be(totalSamples), /* @__PURE__ */ new Uint8Array(8), u16be(0), u16be(0), u16be(256), u16be(0), buildIdentityMatrix(), u32be(0), u32be(0));
	const mdhd = makeFullBox("mdhd", 0, 0, u32be(0), u32be(0), u32be(sampleRate), u32be(totalSamples), u16be(21956), u16be(0));
	const hdlr = makeFullBox("hdlr", 0, 0, u32be(0), asciiBytes("soun"), /* @__PURE__ */ new Uint8Array(12), asciiBytes("SoundHandler\0"));
	const smhd = makeFullBox("smhd", 0, 0, u16be(0), u16be(0));
	const urlBox = makeFullBox("url ", 0, 1);
	const dinf = makeBox("dinf", makeFullBox("dref", 0, 0, u32be(1), urlBox));
	const mp4aEntry = makeBox("mp4a", /* @__PURE__ */ new Uint8Array(6), u16be(1), /* @__PURE__ */ new Uint8Array(8), u16be(channels), u16be(16), u16be(0), u16be(0), u32be((sampleRate & 65535) << 16), buildEsdsBox(audioSpecificConfig, bitrate));
	const stsd = makeFullBox("stsd", 0, 0, u32be(1), mp4aEntry);
	const stts = makeFullBox("stts", 0, 0, u32be(1), u32be(frameCount), u32be(1024));
	const stsc = makeFullBox("stsc", 0, 0, u32be(1), u32be(1), u32be(frameCount), u32be(1));
	const stszSizes = new Uint8Array(frameCount * 4);
	const stszDv = new DataView(stszSizes.buffer);
	for (let i = 0; i < frameCount; i += 1) stszDv.setUint32(i * 4, rawFrames[i].length >>> 0, false);
	const stsz = makeFullBox("stsz", 0, 0, u32be(0), u32be(frameCount), stszSizes);
	const placeholderStco = makeFullBox("stco", 0, 0, u32be(1), u32be(0));
	const measureMoov = (stcoBox) => {
		const stbl = makeBox("stbl", stsd, stts, stsc, stsz, stcoBox);
		const minf = makeBox("minf", smhd, dinf, stbl);
		const mdia = makeBox("mdia", mdhd, hdlr, minf);
		const trak = makeBox("trak", tkhd, mdia);
		return makeBox("moov", mvhd, trak);
	};
	const moovSize = measureMoov(placeholderStco).length;
	const mdatPayloadOffset = ftyp.length + moovSize + 8;
	const finalBytes = concatBytes([
		ftyp,
		measureMoov(makeFullBox("stco", 0, 0, u32be(1), u32be(mdatPayloadOffset))),
		makeBox("mdat", concatBytes(rawFrames))
	]);
	const out = new ArrayBuffer(finalBytes.byteLength);
	new Uint8Array(out).set(finalBytes);
	return out;
}
async function encodeAudioBlobToAac(blob, bitrate = 128e3) {
	const encoded = await encodeAudioBufferToAacFrames(await decodeAudioBlob(blob), bitrate);
	const parts = [];
	for (const frame of encoded.rawFrames) {
		const hdr = buildAdtsHeader(frame.length, encoded.sampleRate, encoded.channels);
		const out = new ArrayBuffer(hdr.length + frame.length);
		const view = new Uint8Array(out);
		view.set(hdr, 0);
		view.set(frame, hdr.length);
		parts.push(out);
	}
	return new Blob(parts, { type: "audio/aac" });
}
async function encodeAudioBlobToM4a(blob, bitrate = 128e3) {
	const m4aBuffer = muxAacFramesToM4a(await encodeAudioBufferToAacFrames(await decodeAudioBlob(blob), bitrate));
	return new Blob([m4aBuffer], { type: "audio/mp4" });
}
function getMimeForExt(ext) {
	switch (ext) {
		case "mp3": return "audio/mpeg";
		case "aac": return "audio/aac";
		case "m4a": return "audio/mp4";
		default: return "audio/wav";
	}
}
function getExtFromFilename(filename) {
	const lower = filename.toLowerCase();
	if (lower.endsWith(".mp3")) return "mp3";
	if (lower.endsWith(".aac")) return "aac";
	if (lower.endsWith(".m4a")) return "m4a";
	return "wav";
}
function sanitizeAudioFileName(title, ext) {
	return `${title.trim().replace(/[^a-zA-Z0-9_\-\s]/g, "").replace(/\s+/g, "_").slice(0, 64) || "Voice_Recording"}.${ext}`;
}
async function saveAudioToDevice(blob, filename, options) {
	const ext = getExtFromFilename(filename);
	const mime = getMimeForExt(ext);
	const descriptionMap = {
		mp3: "MP3 Audio",
		wav: "WAV Audio",
		aac: "AAC Audio",
		m4a: "M4A Audio"
	};
	const winPicker = window.showSaveFilePicker;
	if (options?.pickFolder && typeof winPicker === "function") try {
		const writable = await (await winPicker({
			suggestedName: filename,
			types: [{
				description: descriptionMap[ext],
				accept: { [mime]: [`.${ext}`] }
			}]
		})).createWritable();
		await writable.write(blob);
		await writable.close();
		return "folder";
	} catch (err) {
		if (err instanceof DOMException && err.name === "AbortError") return "cancelled";
	}
	const native = window.AndroidNative;
	if (native && typeof native.saveBase64File === "function") {
		const dataUrl = await new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onloadend = () => typeof reader.result === "string" ? resolve(reader.result) : reject(/* @__PURE__ */ new Error("Read failed"));
			reader.onerror = () => reject(reader.error || /* @__PURE__ */ new Error("File read error"));
			reader.readAsDataURL(blob);
		});
		if (native.saveBase64File(filename, mime, dataUrl)) return "android";
	}
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = filename;
	document.body.appendChild(anchor);
	anchor.click();
	document.body.removeChild(anchor);
	window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
	return "downloads";
}
async function shareAudioRecording(blob, filename, title) {
	const mime = getMimeForExt(getExtFromFilename(filename));
	const file = new File([blob], filename, { type: mime });
	if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
		const shareData = {
			title,
			text: `Voice recording: ${title}`,
			files: [file]
		};
		if (typeof navigator.canShare !== "function" || navigator.canShare({ files: [file] })) try {
			await navigator.share(shareData);
			return "shared";
		} catch (err) {
			if (err instanceof DOMException && err.name === "AbortError") return "cancelled";
			throw err;
		}
	}
	return "unsupported";
}
// src/pages/VoiceRecorderPage.tsx
var TICK_COUNT = 96;
var WAVE_BAR_COUNT = 48;
function formatTimerClock(seconds) {
	if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
	const totalSec = Math.floor(seconds);
	const hrs = Math.floor(totalSec / 3600);
	const mins = Math.floor(totalSec % 3600 / 60);
	const secs = totalSec % 60;
	if (hrs > 0) return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function formatRecordDate(ts) {
	try {
		return new Date(ts).toLocaleString(void 0, {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
var VoiceRecorderPage = () => {
	const [recordings, setRecordings] = (0, import_react.useState)([]);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [recorderStatus, setRecorderStatus] = (0, import_react.useState)("idle");
	const [noiseReductionOn, setNoiseReductionOn] = (0, import_react.useState)(true);
	const [recordElapsedSec, setRecordElapsedSec] = (0, import_react.useState)(0);
	const [liveWaveBars, setLiveWaveBars] = (0, import_react.useState)(() => Array.from({ length: WAVE_BAR_COUNT }, () => .12));
	const [micPermissionState, setMicPermissionState] = (0, import_react.useState)("unknown");
	const [micError, setMicError] = (0, import_react.useState)(null);
	const [playingId, setPlayingId] = (0, import_react.useState)(null);
	const [isAudioPlaying, setIsAudioPlaying] = (0, import_react.useState)(false);
	const [playbackTime, setPlaybackTime] = (0, import_react.useState)(0);
	const [playbackDuration, setPlaybackDuration] = (0, import_react.useState)(0);
	const [cleaningIds, setCleaningIds] = (0, import_react.useState)({});
	const [exportBusyKey, setExportBusyKey] = (0, import_react.useState)(null);
	const [statusNotice, setStatusNotice] = (0, import_react.useState)(null);
	const [menuRecordingId, setMenuRecordingId] = (0, import_react.useState)(null);
	const [renameTargetId, setRenameTargetId] = (0, import_react.useState)(null);
	const [renameDraft, setRenameDraft] = (0, import_react.useState)("");
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const micStreamRef = (0, import_react.useRef)(null);
	const liveChainRef = (0, import_react.useRef)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const recordedChunksRef = (0, import_react.useRef)([]);
	const recordTimerRef = (0, import_react.useRef)(null);
	const accumulatedMsRef = (0, import_react.useRef)(0);
	const segmentStartMsRef = (0, import_react.useRef)(0);
	const waveRafRef = (0, import_react.useRef)(0);
	const discardOnStopRef = (0, import_react.useRef)(false);
	const audioElRef = (0, import_react.useRef)(null);
	const audioObjectUrlRef = (0, import_react.useRef)(null);
	const activeVersionLoadedRef = (0, import_react.useRef)(null);
	const menuRecording = (0, import_react.useMemo)(() => recordings.find((r) => r.id === menuRecordingId) || null, [recordings, menuRecordingId]);
	useRegisterBackHandler(Boolean(menuRecordingId), () => setMenuRecordingId(null));
	useRegisterBackHandler(Boolean(renameTargetId), () => setRenameTargetId(null));
	useRegisterBackHandler(Boolean(confirmDeleteId), () => setConfirmDeleteId(null));
	const showToast = (0, import_react.useCallback)((type, message) => {
		setStatusNotice({
			type,
			message
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (!statusNotice) return;
		const t = window.setTimeout(() => setStatusNotice(null), 4200);
		return () => window.clearTimeout(t);
	}, [statusNotice]);
	(0, import_react.useEffect)(() => {
		let mounted = true;
		const syncNativeMic = () => {
			const nativeStatus = getNativePermissionsStatus();
			if (nativeStatus?.isNative && mounted) {
				if (nativeStatus.microphone) {
					setMicPermissionState("granted");
					setMicError(null);
				} else setMicPermissionState((prev) => prev === "denied" ? "denied" : "prompt");
			}
		};
		syncNativeMic();
		const onNativeResult = (ev) => {
			if (!mounted || !ev?.detail?.isNative) return;
			if (ev.detail.microphone) {
				setMicPermissionState("granted");
				setMicError(null);
			}
		};
		window.addEventListener("aio-native-permissions-result", onNativeResult);
		window.addEventListener("focus", syncNativeMic);
		document.addEventListener("visibilitychange", syncNativeMic);
		if (typeof navigator !== "undefined" && navigator.permissions?.query) navigator.permissions.query({ name: "microphone" }).then((permStatus) => {
			if (!mounted) return;
			const nativeStatus = getNativePermissionsStatus();
			if (!nativeStatus?.isNative || nativeStatus.microphone) setMicPermissionState(permStatus.state);
			permStatus.onchange = () => {
				setMicPermissionState(permStatus.state);
			};
		}).catch(() => {});
		return () => {
			mounted = false;
			window.removeEventListener("aio-native-permissions-result", onNativeResult);
			window.removeEventListener("focus", syncNativeMic);
			document.removeEventListener("visibilitychange", syncNativeMic);
		};
	}, []);
	const loadRecordings = (0, import_react.useCallback)(async () => {
		try {
			const list = await voiceRecorderDbService.getAllRecordings();
			setRecordings(list);
			setSelectedId((prev) => {
				if (prev && list.some((r) => r.id === prev)) return prev;
				return list[0]?.id ?? null;
			});
		} catch {
			showToast("error", "Could not load saved voice recordings from device storage.");
		}
	}, [showToast]);
	(0, import_react.useEffect)(() => {
		loadRecordings();
	}, [loadRecordings]);
	(0, import_react.useEffect)(() => {
		const audio = new Audio();
		audio.preload = "metadata";
		audioElRef.current = audio;
		const handleTimeUpdate = () => {
			setPlaybackTime(audio.currentTime || 0);
			if (Number.isFinite(audio.duration) && audio.duration > 0) setPlaybackDuration(audio.duration);
		};
		const handlePlay = () => setIsAudioPlaying(true);
		const handlePause = () => setIsAudioPlaying(false);
		const handleEnded = () => {
			setIsAudioPlaying(false);
			setPlaybackTime(0);
		};
		audio.addEventListener("timeupdate", handleTimeUpdate);
		audio.addEventListener("loadedmetadata", handleTimeUpdate);
		audio.addEventListener("play", handlePlay);
		audio.addEventListener("pause", handlePause);
		audio.addEventListener("ended", handleEnded);
		return () => {
			audio.pause();
			audio.removeEventListener("timeupdate", handleTimeUpdate);
			audio.removeEventListener("loadedmetadata", handleTimeUpdate);
			audio.removeEventListener("play", handlePlay);
			audio.removeEventListener("pause", handlePause);
			audio.removeEventListener("ended", handleEnded);
			if (audioObjectUrlRef.current) {
				URL.revokeObjectURL(audioObjectUrlRef.current);
				audioObjectUrlRef.current = null;
			}
		};
	}, []);
	const cleanupRecordingHardware = (0, import_react.useCallback)(async () => {
		if (recordTimerRef.current !== null) {
			window.clearInterval(recordTimerRef.current);
			recordTimerRef.current = null;
		}
		if (waveRafRef.current) {
			window.cancelAnimationFrame(waveRafRef.current);
			waveRafRef.current = 0;
		}
		if (liveChainRef.current) {
			await liveChainRef.current.cleanup().catch(() => {});
			liveChainRef.current = null;
		}
		if (micStreamRef.current) {
			micStreamRef.current.getTracks().forEach((t) => {
				try {
					t.stop();
				} catch {}
			});
			micStreamRef.current = null;
		}
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
				discardOnStopRef.current = true;
				try {
					mediaRecorderRef.current.stop();
				} catch {}
			}
			cleanupRecordingHardware();
		};
	}, [cleanupRecordingHardware]);
	const handleToggleNoiseReduction = (next) => {
		setNoiseReductionOn(next);
		if (liveChainRef.current) {
			liveChainRef.current.setNoiseReduction(next);
			showToast("info", next ? "Noise Reduction ON — suppressing fan, wind & background hiss." : "Noise Reduction OFF — capturing natural raw microphone audio.");
		}
	};
	const stopAudioPlayback = (0, import_react.useCallback)(() => {
		const audio = audioElRef.current;
		if (audio && !audio.paused) audio.pause();
		setIsAudioPlaying(false);
	}, []);
	const playOrToggleRecording = (0, import_react.useCallback)(async (rec, forceRestart = false, seekOffsetSec) => {
		if (recorderStatus === "recording" || recorderStatus === "paused") {
			showToast("info", "Stop or finish your active recording before playing memos.");
			return;
		}
		const audio = audioElRef.current;
		if (!audio) return;
		const activeBlob = rec.activeVersion === "cleaned" && rec.cleanedBlob ? rec.cleanedBlob : rec.originalBlob;
		const needsReload = forceRestart || activeVersionLoadedRef.current?.id !== rec.id || activeVersionLoadedRef.current?.version !== rec.activeVersion;
		setSelectedId(rec.id);
		setPlayingId(rec.id);
		if (needsReload) {
			if (audioObjectUrlRef.current) URL.revokeObjectURL(audioObjectUrlRef.current);
			const url = URL.createObjectURL(activeBlob);
			audioObjectUrlRef.current = url;
			activeVersionLoadedRef.current = {
				id: rec.id,
				version: rec.activeVersion
			};
			audio.src = url;
			setPlaybackDuration(rec.duration || 0);
			if (typeof seekOffsetSec === "number") {
				audio.currentTime = Math.max(0, seekOffsetSec);
				setPlaybackTime(Math.max(0, seekOffsetSec));
			} else setPlaybackTime(0);
			try {
				await audio.play();
			} catch {
				showToast("error", "Tap Play again to start audio playback.");
			}
			return;
		}
		if (typeof seekOffsetSec === "number") {
			audio.currentTime = Math.max(0, Math.min(audio.duration || rec.duration, seekOffsetSec));
			setPlaybackTime(audio.currentTime);
			if (audio.paused) await audio.play().catch(() => {});
			return;
		}
		if (audio.paused) await audio.play().catch(() => {
			showToast("error", "Playback could not start on this device.");
		});
		else audio.pause();
	}, [recorderStatus, showToast]);
	const handleSelectRecordingCard = (rec) => {
		if (recorderStatus === "recording" || recorderStatus === "paused") return;
		if (selectedId === rec.id) return;
		stopAudioPlayback();
		setSelectedId(rec.id);
		setPlayingId(rec.id);
		setPlaybackTime(0);
		setPlaybackDuration(rec.duration || 0);
		activeVersionLoadedRef.current = null;
	};
	const handleAllowMicPermission = async () => {
		setMicError(null);
		const nativeStatus = getNativePermissionsStatus();
		if (nativeStatus?.isNative && !nativeStatus.microphone) {
			if (!(await requestNativeMicrophonePermission())?.microphone) {
				setMicPermissionState("denied");
				setMicError("Microphone permission is required for Voice Recorder Pro. Enable Microphone in App Settings or allow the prompt.");
				return;
			}
		}
		try {
			(await requestMicrophoneStream(noiseReductionOn)).getTracks().forEach((t) => t.stop());
			setMicPermissionState("granted");
			setMicError(null);
			showToast("success", "Microphone permission allowed! Tap the red mic button to record.");
		} catch (err) {
			const domErr = err;
			if (domErr?.name === "NotAllowedError" || domErr?.name === "PermissionDeniedError") {
				setMicPermissionState("denied");
				setMicError("Microphone permission was denied. Please allow microphone access in your browser or Android App Settings.");
			} else if (domErr?.name === "NotFoundError" || domErr?.name === "DevicesNotFoundError") setMicError("No microphone device was detected on this device.");
			else setMicError(domErr?.message || "Unable to access the microphone right now.");
		}
	};
	const handleStartRecording = async () => {
		if (recorderStatus !== "idle") return;
		stopAudioPlayback();
		setMicError(null);
		setRecorderStatus("requesting");
		try {
			const nativeStatus = getNativePermissionsStatus();
			if (nativeStatus?.isNative && !nativeStatus.microphone) {
				if (!(await requestNativeMicrophonePermission())?.microphone) throw new DOMException("Microphone permission denied", "NotAllowedError");
			}
			const stream = await requestMicrophoneStream(noiseReductionOn);
			setMicPermissionState("granted");
			micStreamRef.current = stream;
			const chain = createLiveRecordingChain(stream, noiseReductionOn);
			liveChainRef.current = chain;
			const preferredMime = pickBestRecorderMimeType();
			const recorder = preferredMime ? new MediaRecorder(chain.outputStream, {
				mimeType: preferredMime,
				audioBitsPerSecond: 128e3
			}) : new MediaRecorder(chain.outputStream);
			recordedChunksRef.current = [];
			discardOnStopRef.current = false;
			recorder.ondataavailable = (ev) => {
				if (ev.data && ev.data.size > 0) recordedChunksRef.current.push(ev.data);
			};
			recorder.onstop = async () => {
				const shouldDiscard = discardOnStopRef.current;
				const mime = recorder.mimeType || preferredMime || "audio/webm";
				const finalDurationSec = Math.max(.5, (accumulatedMsRef.current + (segmentStartMsRef.current > 0 ? Date.now() - segmentStartMsRef.current : 0)) / 1e3);
				const chunks = recordedChunksRef.current.slice();
				recordedChunksRef.current = [];
				await cleanupRecordingHardware();
				setLiveWaveBars(Array.from({ length: WAVE_BAR_COUNT }, () => .12));
				if (shouldDiscard || chunks.length === 0) {
					setRecorderStatus("idle");
					setRecordElapsedSec(0);
					return;
				}
				setRecorderStatus("saving");
				try {
					const rawBlob = new Blob(chunks, { type: mime });
					const peaks = await extractWaveformPeaks(rawBlob, WAVE_BAR_COUNT);
					const count = recordings.length + 1;
					const now = Date.now();
					const newRec = {
						id: `voice_${now}_${Math.random().toString(36).slice(2, 7)}`,
						title: `Voice Memo ${count}`,
						createdAt: now,
						updatedAt: now,
						duration: Math.round(finalDurationSec * 10) / 10,
						originalBlob: rawBlob,
						cleanedBlob: null,
						noiseReducedOnRecord: noiseReductionOn,
						activeVersion: "original",
						waveformPeaks: peaks
					};
					await voiceRecorderDbService.saveRecording(newRec);
					await dbService.logActivity({
						type: "voice",
						title: `Recorded "${newRec.title}"`,
						detail: noiseReductionOn ? "Saved with Noise Reduction" : "Saved original audio"
					});
					setRecordings((prev) => [newRec, ...prev]);
					setSelectedId(newRec.id);
					setPlayingId(newRec.id);
					setPlaybackTime(0);
					setPlaybackDuration(newRec.duration);
					activeVersionLoadedRef.current = null;
					showToast("success", `"${newRec.title}" saved offline.`);
				} catch {
					showToast("error", "Failed to save recording to device storage.");
				} finally {
					setRecorderStatus("idle");
					setRecordElapsedSec(0);
				}
			};
			mediaRecorderRef.current = recorder;
			accumulatedMsRef.current = 0;
			segmentStartMsRef.current = Date.now();
			setRecordElapsedSec(0);
			recorder.start(250);
			setRecorderStatus("recording");
			recordTimerRef.current = window.setInterval(() => {
				if (segmentStartMsRef.current > 0) {
					const totalMs = accumulatedMsRef.current + (Date.now() - segmentStartMsRef.current);
					setRecordElapsedSec(totalMs / 1e3);
				}
			}, 100);
			const freqData = new Uint8Array(chain.analyser.frequencyBinCount);
			const drawWave = () => {
				if (!liveChainRef.current) return;
				chain.analyser.getByteFrequencyData(freqData);
				const nextBars = [];
				const usableBins = Math.max(WAVE_BAR_COUNT, Math.floor(freqData.length * .72));
				const step = Math.max(1, Math.floor(usableBins / WAVE_BAR_COUNT));
				for (let i = 0; i < WAVE_BAR_COUNT; i += 1) {
					let sum = 0;
					for (let j = 0; j < step; j += 1) sum += freqData[Math.min(freqData.length - 1, i * step + j)] || 0;
					const avg = sum / (step * 255);
					nextBars.push(Math.max(.1, Math.min(1, avg * 1.45)));
				}
				setLiveWaveBars(nextBars);
				waveRafRef.current = window.requestAnimationFrame(drawWave);
			};
			waveRafRef.current = window.requestAnimationFrame(drawWave);
		} catch (err) {
			await cleanupRecordingHardware();
			setRecorderStatus("idle");
			const domErr = err;
			if (domErr?.name === "NotAllowedError" || domErr?.name === "PermissionDeniedError") {
				setMicPermissionState("denied");
				setMicError("Microphone permission was denied. Please allow microphone access in your browser or Android App Settings and try again.");
			} else if (domErr?.name === "NotFoundError" || domErr?.name === "DevicesNotFoundError") setMicError("No microphone device was detected. Connect a microphone and try again.");
			else setMicError(domErr?.message || "Unable to access the microphone right now.");
		}
	};
	const handlePauseRecording = () => {
		const rec = mediaRecorderRef.current;
		if (!rec || rec.state !== "recording") return;
		if (segmentStartMsRef.current > 0) {
			accumulatedMsRef.current += Date.now() - segmentStartMsRef.current;
			segmentStartMsRef.current = 0;
		}
		setRecordElapsedSec(accumulatedMsRef.current / 1e3);
		rec.pause();
		setRecorderStatus("paused");
	};
	const handleResumeRecording = () => {
		const rec = mediaRecorderRef.current;
		if (!rec || rec.state !== "paused") return;
		segmentStartMsRef.current = Date.now();
		rec.resume();
		setRecorderStatus("recording");
	};
	const handleStopAndSaveRecording = () => {
		const rec = mediaRecorderRef.current;
		if (!rec || rec.state === "inactive") return;
		discardOnStopRef.current = false;
		rec.stop();
	};
	const handleCancelRecording = () => {
		const rec = mediaRecorderRef.current;
		if (!rec || rec.state === "inactive") return;
		discardOnStopRef.current = true;
		rec.stop();
		showToast("info", "Recording discarded.");
	};
	const handleSkipSeconds = (delta) => {
		if (recorderStatus === "recording" || recorderStatus === "paused") return;
		const focused = selectedRecording;
		if (!focused) return;
		const audio = audioElRef.current;
		const baseTime = playingId === focused.id && audio ? audio.currentTime : playbackTime;
		const dur = playingId === focused.id && playbackDuration > 0 ? playbackDuration : focused.duration;
		const target = Math.max(0, Math.min(dur, baseTime + delta));
		playOrToggleRecording(focused, false, target);
	};
	const handleCleanRecording = async (rec) => {
		if (cleaningIds[rec.id]) return;
		setCleaningIds((prev) => ({
			...prev,
			[rec.id]: true
		}));
		try {
			const cleanedBlob = await applyOfflineNoiseReduction(rec.originalBlob);
			const cleanedPeaks = await extractWaveformPeaks(cleanedBlob, WAVE_BAR_COUNT);
			const updated = await voiceRecorderDbService.updateRecording(rec.id, {
				cleanedBlob,
				activeVersion: "cleaned",
				waveformPeaks: cleanedPeaks
			});
			if (updated) {
				setRecordings((prev) => prev.map((item) => item.id === rec.id ? updated : item));
				if (playingId === rec.id) {
					const audio = audioElRef.current;
					const wasPlaying = Boolean(audio && !audio.paused);
					const curTime = audio?.currentTime || 0;
					activeVersionLoadedRef.current = null;
					if (wasPlaying) await playOrToggleRecording(updated, true, curTime);
				}
				showToast("success", `Noise reduction applied to "${rec.title}". Switch between Original & Cleaned anytime.`);
			}
		} catch {
			showToast("error", "Could not clean audio on this recording.");
		} finally {
			setCleaningIds((prev) => {
				const next = { ...prev };
				delete next[rec.id];
				return next;
			});
		}
	};
	const handleSwitchVersion = async (rec, version) => {
		if (version === "cleaned" && !rec.cleanedBlob) {
			await handleCleanRecording(rec);
			return;
		}
		if (rec.activeVersion === version) return;
		const updated = await voiceRecorderDbService.updateRecording(rec.id, { activeVersion: version });
		if (!updated) return;
		setRecordings((prev) => prev.map((item) => item.id === rec.id ? updated : item));
		if (playingId === rec.id && audioElRef.current) {
			const wasPlaying = !audioElRef.current.paused;
			const resumeAt = audioElRef.current.currentTime || 0;
			activeVersionLoadedRef.current = null;
			if (wasPlaying) await playOrToggleRecording(updated, true, resumeAt);
			else {
				const url = URL.createObjectURL(version === "cleaned" && updated.cleanedBlob ? updated.cleanedBlob : updated.originalBlob);
				if (audioObjectUrlRef.current) URL.revokeObjectURL(audioObjectUrlRef.current);
				audioObjectUrlRef.current = url;
				audioElRef.current.src = url;
				audioElRef.current.currentTime = resumeAt;
				activeVersionLoadedRef.current = {
					id: updated.id,
					version
				};
			}
		}
	};
	const handleOpenRename = (rec) => {
		setMenuRecordingId(null);
		setRenameTargetId(rec.id);
		setRenameDraft(rec.title);
	};
	const handleSaveRename = async (e) => {
		e.preventDefault();
		if (!renameTargetId) return;
		const clean = renameDraft.trim();
		if (!clean) return;
		const updated = await voiceRecorderDbService.updateRecording(renameTargetId, { title: clean });
		if (updated) {
			setRecordings((prev) => prev.map((r) => r.id === renameTargetId ? updated : r));
			showToast("success", `Renamed to "${clean}".`);
		}
		setRenameTargetId(null);
	};
	const handleDeleteRecording = async (id) => {
		if (playingId === id) {
			stopAudioPlayback();
			setPlayingId(null);
			setPlaybackTime(0);
		}
		await voiceRecorderDbService.deleteRecording(id);
		setRecordings((prev) => {
			const next = prev.filter((r) => r.id !== id);
			if (selectedId === id) setSelectedId(next[0]?.id ?? null);
			return next;
		});
		setConfirmDeleteId(null);
		setMenuRecordingId(null);
		showToast("info", "Recording deleted.");
	};
	const encodeForExportFormat = async (blob, format) => {
		switch (format) {
			case "mp3": return encodeAudioBlobToMp3(blob, 128);
			case "aac": return encodeAudioBlobToAac(blob, 128e3);
			case "m4a": return encodeAudioBlobToM4a(blob, 128e3);
			default: return encodeAudioBlobToWav(blob);
		}
	};
	const handleExportRecording = async (rec, format, pickFolder = false) => {
		const busyKey = `${rec.id}_${format}_${pickFolder ? "folder" : "dl"}`;
		setExportBusyKey(busyKey);
		try {
			const activeBlob = rec.activeVersion === "cleaned" && rec.cleanedBlob ? rec.cleanedBlob : rec.originalBlob;
			const versionSuffix = rec.activeVersion === "cleaned" && rec.cleanedBlob ? "_Cleaned" : "";
			const outBlob = await encodeForExportFormat(activeBlob, format);
			const fileName = sanitizeAudioFileName(`${rec.title}${versionSuffix}`, format);
			const mode = await saveAudioToDevice(outBlob, fileName, { pickFolder });
			if (mode === "folder") showToast("success", `Saved ${fileName} to selected folder.`);
			else if (mode === "android" || mode === "downloads") showToast("success", `${fileName} saved to Downloads.`);
		} catch (err) {
			const msg = err instanceof Error && err.message ? err.message : `Could not export ${format.toUpperCase()} right now.`;
			showToast("error", msg);
		} finally {
			setExportBusyKey(null);
		}
	};
	const handleShareRecording = async (rec, format = "mp3") => {
		const busyKey = `${rec.id}_share`;
		setExportBusyKey(busyKey);
		try {
			const activeBlob = rec.activeVersion === "cleaned" && rec.cleanedBlob ? rec.cleanedBlob : rec.originalBlob;
			const outBlob = await encodeForExportFormat(activeBlob, format);
			const fileName = sanitizeAudioFileName(rec.title, format);
			const result = await shareAudioRecording(outBlob, fileName, rec.title);
			if (result === "shared") showToast("success", `Shared "${rec.title}".`);
			else if (result === "unsupported") {
				await saveAudioToDevice(outBlob, fileName);
				showToast("info", "Direct file sharing is not supported in this browser — file downloaded so you can share it from Downloads.");
			}
		} catch {
			showToast("error", "Unable to share this recording on the current device.");
		} finally {
			setExportBusyKey(null);
		}
	};
	const selectedRecording = (0, import_react.useMemo)(() => recordings.find((r) => r.id === selectedId) || recordings[0] || null, [recordings, selectedId]);
	const stackedBehindRecordings = (0, import_react.useMemo)(() => {
		if (!selectedRecording) return [];
		return recordings.filter((r) => r.id !== selectedRecording.id).slice(0, 2);
	}, [recordings, selectedRecording]);
	const isActivelyRecording = recorderStatus === "recording" || recorderStatus === "paused";
	const dialProgressRatio = (0, import_react.useMemo)(() => {
		if (isActivelyRecording) return 1;
		if (!selectedRecording) return 0;
		if (playingId !== selectedRecording.id) return 0;
		const total = playbackDuration > 0 ? playbackDuration : selectedRecording.duration;
		if (!total) return 0;
		return Math.max(0, Math.min(1, playbackTime / total));
	}, [
		isActivelyRecording,
		selectedRecording,
		playingId,
		playbackDuration,
		playbackTime
	]);
	const dialDisplayTimer = (0, import_react.useMemo)(() => {
		if (isActivelyRecording) return formatTimerClock(recordElapsedSec);
		if (selectedRecording) {
			if (playingId === selectedRecording.id && playbackTime > 0) return formatTimerClock(playbackTime);
			return formatTimerClock(selectedRecording.duration);
		}
		return "00:00";
	}, [
		isActivelyRecording,
		recordElapsedSec,
		selectedRecording,
		playingId,
		playbackTime
	]);
	const supportsFolderPicker = typeof window !== "undefined" && typeof window.showSaveFilePicker === "function";
	const radialTicks = (0, import_react.useMemo)(() => {
		const cx = 160;
		const cy = 160;
		return Array.from({ length: TICK_COUNT }, (_, idx) => {
			const rad = (idx / TICK_COUNT * 360 - 90) * Math.PI / 180;
			const isMajor = idx % 8 === 0;
			const outerR = 152;
			const innerR = isMajor ? 136 : 141;
			return {
				idx,
				rad,
				x1: cx + Math.cos(rad) * innerR,
				y1: cy + Math.sin(rad) * innerR,
				x2: cx + Math.cos(rad) * outerR,
				y2: cy + Math.sin(rad) * outerR,
				isMajor
			};
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: statusNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: -8
				},
				animate: {
					opacity: 1,
					y: 0
				},
				exit: {
					opacity: 0,
					y: -8
				},
				className: `rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 border shadow-sm ${statusNotice.type === "error" ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-200 border-rose-500/20" : statusNotice.type === "success" ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-500/25" : "bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border-black/[0.06] dark:border-white/[0.08]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusNotice.message }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStatusNotice(null),
					"aria-label": "Dismiss notification",
					className: "p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
				})]
			}) }),
			!micError && micPermissionState !== "granted" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[440px] rounded-3xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] p-4 shadow-sm flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-10 w-10 rounded-2xl bg-[#FF3B1D]/12 text-[#FF3B1D] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
							children: "Microphone Permission"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[#646A63] dark:text-[#9BA399] truncate",
							children: micPermissionState === "denied" ? "Blocked — tap Allow or App Settings" : "Allow mic access to record voice memos"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0",
					children: [Boolean(getNativePermissionsStatus()?.isNative) && micPermissionState === "denied" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => openNativeAppPermissionsSettings(),
						className: "min-h-[36px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]",
						children: "App Settings"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void handleAllowMicPermission(),
						className: "min-h-[36px] px-3.5 rounded-xl bg-[#FF3B1D] text-white text-xs font-bold hover:bg-[#E83215] transition active:scale-95",
						children: "Allow Mic"
					})]
				})]
			}),
			micError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-500/25 p-4 flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-10 w-10 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold text-rose-800 dark:text-rose-200",
							children: "Microphone Access Required"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-rose-700/90 dark:text-rose-200/80",
							children: micError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setMicError(null);
										handleAllowMicPermission();
									},
									className: "min-h-[36px] px-3.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition",
									children: "Allow Microphone"
								}),
								Boolean(getNativePermissionsStatus()?.isNative) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => openNativeAppPermissionsSettings(),
									className: "min-h-[36px] px-3.5 rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-rose-700 dark:text-rose-200 border border-rose-500/20",
									children: "Open App Settings"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMicError(null),
									className: "min-h-[36px] px-3 rounded-xl bg-white/80 dark:bg-black/30 text-xs font-semibold text-rose-800 dark:text-rose-200",
									children: "Dismiss"
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[440px] rounded-[36px] bg-[#FAFBF9] dark:bg-[#121512] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-6 pt-6 pb-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#646A63] dark:text-[#9BA399]",
								children: "Voice Recorder Pro · Offline"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-0.5 text-[34px] sm:text-[38px] font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#111311] dark:text-[#F4F6F3]",
								children: [
									"VOICE",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"MEMOS"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleToggleNoiseReduction(!noiseReductionOn),
								"aria-pressed": noiseReductionOn,
								className: `mt-1 px-3 py-2 rounded-2xl border text-left transition active:scale-[0.97] ${noiseReductionOn ? "bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] border-[#111311] dark:border-accent-400 shadow-sm" : "bg-[#EFF1EC] dark:bg-[#1B1F1B] text-[#646A63] dark:text-[#9BA399] border-black/[0.06] dark:border-white/[0.08]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-extrabold uppercase tracking-wider",
										children: ["NR ", noiseReductionOn ? "ON" : "OFF"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-[9px] font-medium mt-0.5 ${noiseReductionOn ? "text-white/75 dark:text-[#111311]/75" : "text-[#7A8078] dark:text-[#848C82]"}`,
									children: noiseReductionOn ? "Voice Clarity" : "Raw Mic"
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative px-4 pt-3 pb-4 flex flex-col items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								layout: true,
								className: "relative z-20 w-[292px] h-[292px] sm:w-[310px] sm:h-[310px] rounded-full bg-white dark:bg-[#191D19] shadow-[0_18px_46px_rgba(0,0,0,0.09)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.55)] border border-black/[0.05] dark:border-white/[0.07] flex items-center justify-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 320 320",
									className: "absolute inset-0 w-full h-full pointer-events-none",
									"aria-hidden": "true",
									children: radialTicks.map((tick) => {
										const waveSample = liveWaveBars[Math.floor(tick.idx / TICK_COUNT * WAVE_BAR_COUNT)] || .12;
										const liveActive = isActivelyRecording && waveSample > .24;
										const progressActive = !isActivelyRecording && tick.idx / TICK_COUNT <= dialProgressRatio && dialProgressRatio > 0;
										const cx = 160;
										const cy = 160;
										const dynamicInner = isActivelyRecording ? 144 - waveSample * 16 : progressActive ? 135 : tick.isMajor ? 138 : 142;
										const x1 = cx + Math.cos(tick.rad) * dynamicInner;
										const y1 = cy + Math.sin(tick.rad) * dynamicInner;
										let strokeClass = "stroke-[#D7DBD4] dark:stroke-[#2D332D]";
										if (liveActive) strokeClass = "stroke-[#FF3B1D]";
										else if (progressActive) strokeClass = "stroke-[#111311] dark:stroke-accent-400";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1,
											y1,
											x2: tick.x2,
											y2: tick.y2,
											strokeWidth: progressActive || liveActive ? 2 : 1.35,
											strokeLinecap: "round",
											className: `${strokeClass} transition-colors duration-100`
										}, tick.idx);
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 w-[212px] flex flex-col items-center text-center px-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-h-[42px] flex flex-col items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[15px] font-extrabold leading-tight text-[#111311] dark:text-[#F4F6F3] line-clamp-2",
												children: isActivelyRecording ? recorderStatus === "paused" ? "Recording Paused" : "New Recording" : selectedRecording ? selectedRecording.title : "Ready to Record"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 text-[10px] font-bold uppercase tracking-wider text-[#646A63] dark:text-[#9BA399]",
												children: isActivelyRecording ? noiseReductionOn ? "Noise Reduction Active" : "Raw Mic Capture" : selectedRecording ? selectedRecording.activeVersion === "cleaned" && selectedRecording.cleanedBlob ? "Cleaned Audio" : selectedRecording.noiseReducedOnRecord ? "Recorded w/ NR" : "Original Audio" : micPermissionState === "denied" ? "Mic Permission Blocked" : "Tap Red Mic Below"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex items-center justify-center gap-5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
													type: "button",
													whileTap: { scale: .9 },
													disabled: isActivelyRecording || !selectedRecording,
													onClick: () => handleSkipSeconds(-10),
													"aria-label": "Rewind 10 seconds",
													className: "relative h-10 w-10 rounded-full flex items-center justify-center text-[#3D423C] dark:text-[#C5CCC3] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-6 w-6 stroke-[1.75]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "absolute text-[9px] font-black tracking-tighter mt-0.5",
														children: "10"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
													type: "button",
													whileHover: { scale: 1.05 },
													whileTap: { scale: .92 },
													transition: {
														type: "spring",
														stiffness: 420,
														damping: 24
													},
													onClick: () => {
														if (recorderStatus === "recording") handlePauseRecording();
														else if (recorderStatus === "paused") handleResumeRecording();
														else if (selectedRecording) playOrToggleRecording(selectedRecording);
														else handleStartRecording();
													},
													"aria-label": recorderStatus === "recording" ? "Pause recording" : recorderStatus === "paused" ? "Resume recording" : selectedRecording && playingId === selectedRecording.id && isAudioPlaying ? "Pause memo playback" : selectedRecording ? "Play memo" : "Start recording",
													className: "h-[68px] w-[68px] rounded-full bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311] flex items-center justify-center shadow-[0_12px_26px_rgba(17,19,17,0.3)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.65)]",
													children: recorderStatus === "recording" || !isActivelyRecording && selectedRecording && playingId === selectedRecording.id && isAudioPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-7 w-7 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-7 w-7 fill-current ml-0.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
													type: "button",
													whileTap: { scale: .9 },
													disabled: isActivelyRecording || !selectedRecording,
													onClick: () => handleSkipSeconds(10),
													"aria-label": "Forward 10 seconds",
													className: "relative h-10 w-10 rounded-full flex items-center justify-center text-[#3D423C] dark:text-[#C5CCC3] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "h-6 w-6 stroke-[1.75]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "absolute text-[9px] font-black tracking-tighter mt-0.5",
														children: "10"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-base font-bold font-mono-tabular tracking-tight text-[#848A82] dark:text-[#9BA399]",
											children: dialDisplayTimer
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isActivelyRecording || !selectedRecording,
											onClick: () => {
												if (selectedRecording) setMenuRecordingId(selectedRecording.id);
											},
											"aria-label": "Recording options",
											className: "mt-1.5 h-8 px-3 rounded-full flex items-center justify-center text-[#111311] dark:text-[#F4F6F3] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] disabled:opacity-25 transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "h-5 w-5" })
										})
									]
								})]
							}),
							!isActivelyRecording && stackedBehindRecordings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full flex flex-col items-center pointer-events-auto",
								children: [stackedBehindRecordings[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSelectRecordingCard(stackedBehindRecordings[0]),
									className: "relative z-10 -mt-[156px] w-[248px] h-[220px] rounded-full bg-white/95 dark:bg-[#171B17] border border-black/[0.06] dark:border-white/[0.07] shadow-[0_12px_28px_rgba(0,0,0,0.06)] flex flex-col items-center justify-end pb-5 px-8 text-center hover:border-accent-400/60 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate max-w-[155px]",
										children: stackedBehindRecordings[0].title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
										children: formatTimerClock(stackedBehindRecordings[0].duration)
									})]
								}), stackedBehindRecordings[1] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleSelectRecordingCard(stackedBehindRecordings[1]),
									className: "relative z-[5] -mt-[146px] w-[204px] h-[190px] rounded-full bg-white/80 dark:bg-[#151815]/85 border border-black/[0.05] dark:border-white/[0.06] shadow-[0_8px_20px_rgba(0,0,0,0.04)] flex flex-col items-center justify-end pb-4 px-6 text-center hover:border-accent-400/60 transition",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] truncate max-w-[130px]",
										children: stackedBehindRecordings[1].title
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full px-3 mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#EFF1EC] dark:bg-[#1A1E1A] px-3 py-2.5 flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioWaveform, { className: "h-4 w-4 text-[#646A63] dark:text-[#9BA399] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-1 h-8 flex items-center justify-between gap-[2px]",
										children: (isActivelyRecording ? liveWaveBars : selectedRecording?.waveformPeaks || liveWaveBars).map((amp, i) => {
											const pct = Math.max(12, Math.min(100, Math.round(amp * 100)));
											const isBarPlayed = !isActivelyRecording && selectedRecording && playingId === selectedRecording.id && i / WAVE_BAR_COUNT <= dialProgressRatio;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isActivelyRecording || !selectedRecording,
												onClick: () => {
													if (!selectedRecording || isActivelyRecording) return;
													const dur = playbackDuration > 0 ? playbackDuration : selectedRecording.duration;
													playOrToggleRecording(selectedRecording, false, i / WAVE_BAR_COUNT * dur);
												},
												"aria-label": `Waveform segment ${i + 1}`,
												className: "flex-1 h-full flex items-center justify-center group disabled:cursor-default",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `w-full rounded-full transition-all duration-100 ${isActivelyRecording ? recorderStatus === "paused" ? "bg-amber-500/70" : "bg-[#FF3B1D]" : isBarPlayed ? "bg-[#111311] dark:bg-accent-400" : "bg-[#C4C9C0] dark:bg-[#353B34] group-hover:bg-[#8E948C]"}`,
													style: { height: `${pct}%` }
												})
											}, i);
										})
									})]
								})
							}),
							!isActivelyRecording && selectedRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full px-3 mt-2.5 flex flex-wrap items-center justify-between gap-2",
								children: selectedRecording.cleanedBlob ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-full rounded-2xl bg-[#EFF1EC] dark:bg-[#1A1E1A] p-1 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleSwitchVersion(selectedRecording, "original"),
										className: `flex-1 min-h-[34px] rounded-xl text-xs font-bold transition ${selectedRecording.activeVersion === "original" ? "bg-white dark:bg-[#262B25] text-[#111311] dark:text-[#F4F6F3] shadow-xs" : "text-[#646A63] dark:text-[#9BA399]"}`,
										children: "Original"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleSwitchVersion(selectedRecording, "cleaned"),
										className: `flex-1 min-h-[34px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${selectedRecording.activeVersion === "cleaned" ? "bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] shadow-xs" : "text-[#646A63] dark:text-[#9BA399]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cleaned (NR)" })]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: Boolean(cleaningIds[selectedRecording.id]),
									onClick: () => void handleCleanRecording(selectedRecording),
									className: "w-full min-h-[38px] rounded-2xl bg-[#EFF1EC] dark:bg-[#1A1E1A] hover:bg-[#E4E7E0] dark:hover:bg-[#232823] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-2 transition disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-3.5 w-3.5 text-[#FF3B1D]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cleaningIds[selectedRecording.id] ? "Removing Background Noise..." : "Clean Recording (Post-Noise Reduction)" })]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-2 bg-[#0E100E] text-white px-6 pt-5 pb-6 rounded-t-[30px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-6",
							children: [
								isActivelyRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
									initial: {
										opacity: 0,
										scale: .85
									},
									animate: {
										opacity: 1,
										scale: 1
									},
									type: "button",
									onClick: handleCancelRecording,
									"aria-label": "Discard recording",
									className: "h-12 px-4 rounded-full bg-white/10 hover:bg-white/15 text-xs font-bold text-white/85 inline-flex items-center gap-1.5 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Discard" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-[86px] w-[86px] flex items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 100 100",
										className: `absolute inset-0 w-full h-full pointer-events-none ${recorderStatus === "recording" ? "animate-spin" : ""}`,
										style: { animationDuration: "14s" },
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "50",
											cy: "50",
											r: "45",
											fill: "none",
											stroke: "rgba(255,255,255,0.6)",
											strokeWidth: "2.4",
											strokeDasharray: "2 4.2"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
										type: "button",
										whileHover: { scale: 1.05 },
										whileTap: { scale: .92 },
										transition: {
											type: "spring",
											stiffness: 420,
											damping: 24
										},
										disabled: recorderStatus === "requesting" || recorderStatus === "saving",
										onClick: () => {
											if (isActivelyRecording) handleStopAndSaveRecording();
											else handleStartRecording();
										},
										"aria-label": isActivelyRecording ? "Stop and save recording" : "Start voice recording",
										className: "relative z-10 h-[66px] w-[66px] rounded-full bg-[#FF3B1D] hover:bg-[#FF4F33] text-white flex items-center justify-center shadow-[0_0_26px_rgba(255,59,29,0.55)] disabled:opacity-60 transition",
										children: isActivelyRecording ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-6 w-6 fill-current rounded-sm" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-7 w-7" })
									})]
								}),
								isActivelyRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
									initial: {
										opacity: 0,
										scale: .85
									},
									animate: {
										opacity: 1,
										scale: 1
									},
									type: "button",
									onClick: () => recorderStatus === "recording" ? handlePauseRecording() : handleResumeRecording(),
									"aria-label": recorderStatus === "recording" ? "Pause recording" : "Resume recording",
									className: "h-12 px-4 rounded-full bg-white/10 hover:bg-white/15 text-xs font-bold text-white inline-flex items-center gap-1.5 transition",
									children: recorderStatus === "recording" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resume" })] })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-center text-xs font-medium text-white/65",
							children: recorderStatus === "requesting" ? "Requesting microphone permission..." : recorderStatus === "saving" ? "Saving recording locally..." : recorderStatus === "recording" ? `Recording live (${noiseReductionOn ? "Noise Reduction ON" : "Original Audio"}) · Tap red button to save` : recorderStatus === "paused" ? "Paused · Tap Resume or Stop to save" : "Tap to record a new voice memo"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [
							"My Recordings (",
							recordings.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Stored privately offline on your device · Export as MP3, WAV, AAC or M4A"
					})] }), recordings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% Offline" })]
					})]
				}), recordings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto h-12 w-12 rounded-2xl bg-[#FF3B1D]/15 text-[#FF3B1D] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-6 w-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "No voice recordings yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399] max-w-sm mx-auto",
							children: "Tap the red microphone button above to record crisp audio with real-time Noise Reduction."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: recordings.map((rec) => {
						const isSelected = selectedRecording?.id === rec.id;
						const isThisPlaying = playingId === rec.id && isAudioPlaying;
						const isCleaning = Boolean(cleaningIds[rec.id]);
						const isBusyExport = exportBusyKey?.startsWith(rec.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-2xl p-4 border transition ${isSelected ? "bg-[#FAFBF8] dark:bg-[#1A1E1A] border-[#111311]/20 dark:border-accent-400/40 shadow-sm" : "bg-[#F4F5F2] dark:bg-[#1B1F1B] border-transparent hover:border-black/[0.08] dark:hover:border-white/[0.1]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
										type: "button",
										whileTap: { scale: .92 },
										onClick: () => void playOrToggleRecording(rec),
										"aria-label": isThisPlaying ? `Pause ${rec.title}` : `Play ${rec.title}`,
										className: `h-11 w-11 rounded-full flex items-center justify-center shrink-0 transition ${isThisPlaying ? "bg-[#FF3B1D] text-white shadow-md" : "bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311]"}`,
										children: isThisPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current ml-0.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => handleSelectRecordingCard(rec),
										className: "flex-1 min-w-0 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
													children: rec.title
												}),
												rec.cleanedBlob && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
													children: rec.activeVersion === "cleaned" ? "Cleaned Active" : "Cleaned Ready"
												}),
												rec.noiseReducedOnRecord && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/[0.06] dark:bg-white/[0.1] text-[#646A63] dark:text-[#C5CCC3]",
													children: "NR Mic"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 text-xs font-medium text-[#646A63] dark:text-[#9BA399]",
											children: [
												formatRecordDate(rec.createdAt),
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular font-bold",
													children: formatTimerClock(rec.duration)
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleOpenRename(rec),
											"aria-label": `Rename ${rec.title}`,
											className: "h-9 w-9 rounded-xl flex items-center justify-center text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10 transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setConfirmDeleteId(rec.id),
											"aria-label": `Delete ${rec.title}`,
											className: "h-9 w-9 rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 pt-3 border-t border-black/[0.05] dark:border-white/[0.06] flex flex-wrap items-center gap-2",
								children: [
									rec.cleanedBlob ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex rounded-xl bg-black/[0.05] dark:bg-white/[0.07] p-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleSwitchVersion(rec, "original"),
											className: `px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${rec.activeVersion === "original" ? "bg-white dark:bg-[#282E27] text-[#111311] dark:text-white shadow-xs" : "text-[#646A63] dark:text-[#9BA399]"}`,
											children: "Original"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleSwitchVersion(rec, "cleaned"),
											className: `px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${rec.activeVersion === "cleaned" ? "bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] shadow-xs" : "text-[#646A63] dark:text-[#9BA399]"}`,
											children: "Cleaned ✨"
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isCleaning,
										onClick: () => void handleCleanRecording(rec),
										className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-[#FF3B1D]/50 disabled:opacity-60 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-3.5 w-3.5 text-[#FF3B1D]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCleaning ? "Cleaning..." : "Clean Noise" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: Boolean(isBusyExport),
										onClick: () => void handleExportRecording(rec, "mp3", false),
										className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportBusyKey === `${rec.id}_mp3_dl` ? "Encoding..." : "MP3" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: Boolean(isBusyExport),
										onClick: () => void handleExportRecording(rec, "wav", false),
										className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-sky-600 dark:text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportBusyKey === `${rec.id}_wav_dl` ? "Saving..." : "WAV" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: Boolean(isBusyExport),
										onClick: () => void handleExportRecording(rec, "aac", false),
										className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-violet-600 dark:text-violet-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportBusyKey === `${rec.id}_aac_dl` ? "Encoding..." : "AAC" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: Boolean(isBusyExport),
										onClick: () => void handleExportRecording(rec, "m4a", false),
										className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportBusyKey === `${rec.id}_m4a_dl` ? "Muxing..." : "M4A" })]
									}),
									supportsFolderPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: Boolean(isBusyExport),
										onClick: () => void handleExportRecording(rec, "mp3", true),
										className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#232823] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.08] inline-flex items-center gap-1.5 hover:border-accent-400 disabled:opacity-55 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Folder" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: Boolean(isBusyExport),
										onClick: () => void handleShareRecording(rec, "mp3"),
										className: "min-h-[34px] px-3 rounded-xl bg-[#111311] dark:bg-accent-400 text-[11px] font-bold text-white dark:text-[#111311] inline-flex items-center gap-1.5 hover:opacity-90 disabled:opacity-55 transition ml-auto",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportBusyKey === `${rec.id}_share` ? "Preparing..." : "Share" })]
									})
								]
							})]
						}, rec.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: menuRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: () => setMenuRecordingId(null),
				className: "fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 28,
						scale: .96
					},
					animate: {
						opacity: 1,
						y: 0,
						scale: 1
					},
					exit: {
						opacity: 0,
						y: 24,
						scale: .96
					},
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/[0.06] dark:border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
								children: menuRecording.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399]",
								children: [
									formatRecordDate(menuRecording.createdAt),
									" ·",
									" ",
									formatTimerClock(menuRecording.duration)
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMenuRecordingId(null),
							className: "h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleOpenRename(menuRecording),
								className: "min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rename Recording" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const target = menuRecording;
									setMenuRecordingId(null);
									handleCleanRecording(target);
								},
								className: "min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-4 w-4 text-[#FF3B1D]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: menuRecording.cleanedBlob ? "Re-apply Noise Reduction" : "Clean Recording (Remove Noise)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											const target = menuRecording;
											setMenuRecordingId(null);
											handleExportRecording(target, "mp3", false);
										},
										className: "min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export MP3" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											const target = menuRecording;
											setMenuRecordingId(null);
											handleExportRecording(target, "wav", false);
										},
										className: "min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export WAV" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											const target = menuRecording;
											setMenuRecordingId(null);
											handleExportRecording(target, "aac", false);
										},
										className: "min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export AAC" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											const target = menuRecording;
											setMenuRecordingId(null);
											handleExportRecording(target, "m4a", false);
										},
										className: "min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export M4A" })]
									})
								]
							}),
							supportsFolderPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const target = menuRecording;
									setMenuRecordingId(null);
									handleExportRecording(target, "mp3", true);
								},
								className: "min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center gap-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save to Selected Folder" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const target = menuRecording;
									setMenuRecordingId(null);
									handleShareRecording(target, "mp3");
								},
								className: "min-h-[44px] px-4 rounded-2xl bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] flex items-center gap-3 text-sm font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share Audio File" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const id = menuRecording.id;
									setMenuRecordingId(null);
									setConfirmDeleteId(id);
								},
								className: "min-h-[44px] px-4 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 flex items-center gap-3 text-sm font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delete Recording" })]
							})
						]
					})]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: renameTargetId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: () => setRenameTargetId(null),
				className: "fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
					initial: {
						opacity: 0,
						scale: .94
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					exit: {
						opacity: 0,
						scale: .94
					},
					onClick: (e) => e.stopPropagation(),
					onSubmit: (e) => void handleSaveRename(e),
					className: "w-full max-w-sm rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/[0.06] dark:border-white/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Rename Voice Memo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							autoFocus: true,
							maxLength: 60,
							value: renameDraft,
							onChange: (e) => setRenameDraft(e.target.value),
							placeholder: "Enter recording name",
							className: "mt-3 w-full rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/10 focus:outline-none focus:border-accent-400"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setRenameTargetId(null),
								className: "min-h-[40px] px-4 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "min-h-[40px] px-4 rounded-xl bg-[#111311] dark:bg-accent-400 text-white dark:text-[#111311] text-xs font-bold inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save" })]
							})]
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: confirmDeleteId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: () => setConfirmDeleteId(null),
				className: "fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						scale: .94
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					exit: {
						opacity: 0,
						scale: .94
					},
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/[0.06] dark:border-white/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Delete Recording?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "This will permanently remove this voice recording from your device storage."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmDeleteId(null),
								className: "min-h-[40px] px-4 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void handleDeleteRecording(confirmDeleteId),
								className: "min-h-[40px] px-4 rounded-xl bg-rose-600 text-white text-xs font-bold",
								children: "Delete"
							})]
						})
					]
				})
			}) })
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
	"color-studio",
	"voice-recorder",
	"ilovepdf",
	"vault",
	"profile",
	"settings"
]);
var TimberCalculatorPage = import_react.lazy(() => __vitePreload(() => import("./feature-timber-DRyIVyzE.js").then((n) => n.t).then((m) => ({ default: m.TimberCalculatorPage })), __vite__mapDeps([3,1,4,5,6])));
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
			const { App: CapApp } = await import("./vendor-capacitor-DCupJJfO.js").then((n) => n.t);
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
				"aio_my_music_manifest_v1",
				"aio_color_studio_favorites_v1"
			].forEach((key) => localStorage.removeItem(key));
		} catch {}
		await Promise.all([
			dbService.clearAllData(),
			vaultDbService.clearEntireVault(),
			voiceRecorderDbService.clearAllRecordings()
		]);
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
							activeRoute === "color-studio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorStudioPage, {}),
							activeRoute === "voice-recorder" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorderPage, {}),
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
