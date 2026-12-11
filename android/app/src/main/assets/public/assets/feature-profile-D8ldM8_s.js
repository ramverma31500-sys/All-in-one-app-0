import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { A as openNativeAppPermissionsSettings, B as TriangleAlert, Ft as require_jsx_runtime, G as RotateCcw, H as SlidersHorizontal, I as X, It as require_react, M as requestNativeAllPermissions, N as requestNativeMicrophonePermission, O as getNativePermissionsStatus, Q as LoaderCircle, V as Trash2, W as Search, X as Music2, _ as useAudioPlayer, at as CircleAlert, b as preloadAppLogoDataUrl, ct as createLucideIcon, et as Heart, it as CircleCheck, j as openNativeNotificationSettings, lt as motion, nt as Download, o as formatBytes, q as Plus, r as ConfirmDialog, rt as Clock, st as ChevronDown, tt as FolderOpen, ut as AnimatePresence, v as buildMediaArtwork, x as dbService, y as getActiveMediaOwner } from "./feature-music-CktxBnTu.js";
import { A as Keyboard, B as Check, D as Palette, E as PenLine, F as FileText, H as ArrowLeft, I as FileArchive, M as Image$1, N as House, P as HardDrive, R as Copy, S as ShieldCheck, T as RefreshCw, U as LayoutGroup, V as BellRing, b as Square, d as saveVaultPermissions, f as getLocalNotificationPermission, j as Info, k as Lock, l as isNotificationPermissionAllowed, m as sendLocalDeviceNotification, p as requestLocalNotificationPermission, s as getVaultPermissions, v as Video, w as Settings, x as SquareCheckBig, z as ChevronRight } from "./feature-productivity-DcfXK3Aw.js";
// src/hooks/usePWAInstall.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
if (typeof window !== "undefined") {
	window.addEventListener("beforeinstallprompt", (e) => {
		e.preventDefault();
		window.__aioDeferredInstallPrompt = e;
	});
	window.addEventListener("appinstalled", () => {
		window.__aioDeferredInstallPrompt = null;
	});
}
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(() => typeof window !== "undefined" ? window.__aioDeferredInstallPrompt ?? null : null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const checkStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(checkStandalone());
		const userAgent = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(userAgent));
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			const promptEvent = e;
			window.__aioDeferredInstallPrompt = promptEvent;
			setDeferredPrompt(promptEvent);
		};
		const handleAppInstalled = () => {
			window.__aioDeferredInstallPrompt = null;
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		const mediaQuery = window.matchMedia("(display-mode: standalone)");
		const handleDisplayModeChange = () => {
			setIsInstalled(checkStandalone());
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		mediaQuery.addEventListener?.("change", handleDisplayModeChange);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
			mediaQuery.removeEventListener?.("change", handleDisplayModeChange);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === "accepted") {
			window.__aioDeferredInstallPrompt = null;
			setIsInstalled(true);
			setDeferredPrompt(null);
			return true;
		}
		return false;
	};
	return {
		isInstallable: Boolean(deferredPrompt),
		isInstalled,
		isIOS,
		install
	};
}
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var AlarmClock = createLucideIcon("alarm-clock", [
	["circle", {
		cx: "12",
		cy: "13",
		r: "8",
		key: "3y4lt7"
	}],
	["path", {
		d: "M12 9v4l2 2",
		key: "1c63tq"
	}],
	["path", {
		d: "M5 3 2 6",
		key: "18tl5t"
	}],
	["path", {
		d: "m22 6-3-3",
		key: "1opdir"
	}],
	["path", {
		d: "M6.38 18.7 4 21",
		key: "17xu3x"
	}],
	["path", {
		d: "M17.64 18.67 20 21",
		key: "kv2oe2"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpen = createLucideIcon("book-open", [["path", {
	d: "M12 7v14",
	key: "1akyts"
}], ["path", {
	d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
	key: "ruj8y"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calculator = createLucideIcon("calculator", [
	["rect", {
		width: "16",
		height: "20",
		x: "4",
		y: "2",
		rx: "2",
		key: "1nb95v"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "6",
		y2: "6",
		key: "x4nwl0"
	}],
	["line", {
		x1: "16",
		x2: "16",
		y1: "14",
		y2: "18",
		key: "wjye3r"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Camera = createLucideIcon("camera", [["path", {
	d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
	key: "18u6gg"
}], ["circle", {
	cx: "12",
	cy: "13",
	r: "3",
	key: "1vg3eu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Database = createLucideIcon("database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileCheck2 = createLucideIcon("file-check-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "m3 15 2 2 4-4",
		key: "1lhrkk"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileType2 = createLucideIcon("file-type-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M2 13v-1h6v1",
		key: "1dh9dg"
	}],
	["path", {
		d: "M5 12v6",
		key: "150t9c"
	}],
	["path", {
		d: "M4 18h2",
		key: "1xrofg"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flashlight = createLucideIcon("flashlight", [
	["path", {
		d: "M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z",
		key: "1orkel"
	}],
	["line", {
		x1: "6",
		x2: "18",
		y1: "6",
		y2: "6",
		key: "1z11jq"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "12",
		y2: "12",
		key: "1f4yc1"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutGrid = createLucideIcon("layout-grid", [
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "3",
		rx: "1",
		key: "1g98yp"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "3",
		rx: "1",
		key: "6d4xhi"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "14",
		rx: "1",
		key: "nxv5o0"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "14",
		rx: "1",
		key: "1bb6yr"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquareHeart = createLucideIcon("message-square-heart", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}], ["path", {
	d: "M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5",
	key: "1faxuh"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mic = createLucideIcon("mic", [
	["path", {
		d: "M12 19v3",
		key: "npa21l"
	}],
	["path", {
		d: "M19 10v2a7 7 0 0 1-14 0v-2",
		key: "1vc78b"
	}],
	["rect", {
		x: "9",
		y: "2",
		width: "6",
		height: "13",
		rx: "3",
		key: "s6n7sd"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Moon = createLucideIcon("moon", [["path", {
	d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
	key: "kfwtm"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var QrCode = createLucideIcon("qr-code", [
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "3",
		rx: "1",
		key: "1tu5fj"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "16",
		y: "3",
		rx: "1",
		key: "1v8r4q"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "1x03jg"
	}],
	["path", {
		d: "M21 16h-3a2 2 0 0 0-2 2v3",
		key: "177gqh"
	}],
	["path", {
		d: "M21 21v.01",
		key: "ents32"
	}],
	["path", {
		d: "M12 7v3a2 2 0 0 1-2 2H7",
		key: "8crl2c"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M12 3h.01",
		key: "n36tog"
	}],
	["path", {
		d: "M12 16v.01",
		key: "133mhm"
	}],
	["path", {
		d: "M16 12h1",
		key: "1slzba"
	}],
	["path", {
		d: "M21 12v.01",
		key: "1lwtk9"
	}],
	["path", {
		d: "M12 21v-1",
		key: "1880an"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Share2 = createLucideIcon("share-2", [
	["circle", {
		cx: "18",
		cy: "5",
		r: "3",
		key: "gq8acd"
	}],
	["circle", {
		cx: "6",
		cy: "12",
		r: "3",
		key: "w7nqdw"
	}],
	["circle", {
		cx: "18",
		cy: "19",
		r: "3",
		key: "1xt0gg"
	}],
	["line", {
		x1: "8.59",
		x2: "15.42",
		y1: "13.51",
		y2: "17.49",
		key: "47mynk"
	}],
	["line", {
		x1: "15.41",
		x2: "8.59",
		y1: "6.51",
		y2: "10.49",
		key: "1n3mei"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Share = createLucideIcon("share", [
	["path", {
		d: "M12 2v13",
		key: "1km8f5"
	}],
	["path", {
		d: "m16 6-4-4-4 4",
		key: "13yo43"
	}],
	["path", {
		d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",
		key: "1b2hhj"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shield = createLucideIcon("shield", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Smartphone = createLucideIcon("smartphone", [["rect", {
	width: "14",
	height: "20",
	x: "5",
	y: "2",
	rx: "2",
	ry: "2",
	key: "1yt0o3"
}], ["path", {
	d: "M12 18h.01",
	key: "mhygvu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Star = createLucideIcon("star", [["path", {
	d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
	key: "r04s7s"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sun = createLucideIcon("sun", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "4",
		key: "4exip2"
	}],
	["path", {
		d: "M12 2v2",
		key: "tus03m"
	}],
	["path", {
		d: "M12 20v2",
		key: "1lh1kg"
	}],
	["path", {
		d: "m4.93 4.93 1.41 1.41",
		key: "149t6j"
	}],
	["path", {
		d: "m17.66 17.66 1.41 1.41",
		key: "ptbguv"
	}],
	["path", {
		d: "M2 12h2",
		key: "1t8f8n"
	}],
	["path", {
		d: "M20 12h2",
		key: "1q8mjw"
	}],
	["path", {
		d: "m6.34 17.66-1.41 1.41",
		key: "1m8zz5"
	}],
	["path", {
		d: "m19.07 4.93-1.41 1.41",
		key: "1shlcs"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trees = createLucideIcon("trees", [
	["path", {
		d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z",
		key: "1l6gj6"
	}],
	["path", {
		d: "M7 16v6",
		key: "1a82de"
	}],
	["path", {
		d: "M13 19v3",
		key: "13sx9i"
	}],
	["path", {
		d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",
		key: "1sj9kv"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserCheck = createLucideIcon("user-check", [
	["path", {
		d: "m16 11 2 2 4-4",
		key: "9rsbq5"
	}],
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserCog = createLucideIcon("user-cog", [
	["path", {
		d: "M10 15H6a4 4 0 0 0-4 4v2",
		key: "1nfge6"
	}],
	["path", {
		d: "m14.305 16.53.923-.382",
		key: "1itpsq"
	}],
	["path", {
		d: "m15.228 13.852-.923-.383",
		key: "eplpkm"
	}],
	["path", {
		d: "m16.852 12.228-.383-.923",
		key: "13v3q0"
	}],
	["path", {
		d: "m16.852 17.772-.383.924",
		key: "1i8mnm"
	}],
	["path", {
		d: "m19.148 12.228.383-.923",
		key: "1q8j1v"
	}],
	["path", {
		d: "m19.53 18.696-.382-.924",
		key: "vk1qj3"
	}],
	["path", {
		d: "m20.772 13.852.924-.383",
		key: "n880s0"
	}],
	["path", {
		d: "m20.772 16.148.924.383",
		key: "1g6xey"
	}],
	["circle", {
		cx: "18",
		cy: "15",
		r: "3",
		key: "gjjjvw"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var WifiOff = createLucideIcon("wifi-off", [
	["path", {
		d: "M12 20h.01",
		key: "zekei9"
	}],
	["path", {
		d: "M8.5 16.429a5 5 0 0 1 7 0",
		key: "1bycff"
	}],
	["path", {
		d: "M5 12.859a10 10 0 0 1 5.17-2.69",
		key: "1dl1wf"
	}],
	["path", {
		d: "M19 12.859a10 10 0 0 0-2.007-1.523",
		key: "4k23kn"
	}],
	["path", {
		d: "M2 8.82a15 15 0 0 1 4.177-2.643",
		key: "1grhjp"
	}],
	["path", {
		d: "M22 8.82a15 15 0 0 0-11.288-3.764",
		key: "z3jwby"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wifi = createLucideIcon("wifi", [
	["path", {
		d: "M12 20h.01",
		key: "zekei9"
	}],
	["path", {
		d: "M2 8.82a15 15 0 0 1 20 0",
		key: "dnpr2z"
	}],
	["path", {
		d: "M5 12.859a10 10 0 0 1 14 0",
		key: "1x1e6c"
	}],
	["path", {
		d: "M8.5 16.429a5 5 0 0 1 7 0",
		key: "1bycff"
	}]
]);
// src/hooks/useOnlineStatus.ts
var import_jsx_runtime = require_jsx_runtime();
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/common/PWAInstallButton.tsx
var PWAInstallButton = ({ variant = "header" }) => {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const [showIOSGuide, setShowIOSGuide] = (0, import_react.useState)(false);
	if (isInstalled) return null;
	const iosModal = showIOSGuide ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Install ALL IN ONE APP on iPhone or iPad",
		onClick: () => setShowIOSGuide(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-2xl border border-black/[0.06] dark:border-white/[0.1] space-y-4",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Install ALL IN ONE APP"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowIOSGuide(false),
						"aria-label": "Close install instructions",
						className: "h-8 w-8 rounded-full flex items-center justify-center text-[#646A63] hover:bg-black/5 dark:hover:bg-white/10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "space-y-2.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
								children: "1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Tap the ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share, { className: "h-3.5 w-3.5" }), " Share"]
								}),
								" button in the Safari toolbar."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
								children: "2"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Scroll down and tap ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#111311] dark:text-[#F4F6F3]",
									children: "Add to Home Screen"
								}),
								"."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
								children: "3"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Tap ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#111311] dark:text-[#F4F6F3]",
									children: "Add"
								}),
								" to launch offline like a native app."
							] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowIOSGuide(false),
					className: "w-full min-h-[44px] rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-sm font-bold transition active:scale-[0.98]",
					children: "Got It"
				})
			]
		})
	}) : null;
	if (variant === "card") {
		if (!isInstallable && !isIOS) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: "Install Offline App"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#646A63] dark:text-[#9BA399]",
					children: "Add ALL IN ONE APP to your home screen for instant offline launch."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					if (isInstallable) install();
					else setShowIOSGuide(true);
				},
				className: "min-h-[44px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isInstallable ? "Install App" : "Install on iOS" })]
			})]
		}), iosModal] });
	}
	if (isInstallable) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => void install(),
		"aria-label": "Install ALL IN ONE APP",
		title: "Install App for Offline Use",
		className: "h-10 px-3 sm:px-3.5 rounded-full bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden sm:inline",
			children: "Install"
		})]
	});
	if (isIOS) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setShowIOSGuide(true),
		"aria-label": "Install on iPhone or iPad",
		className: "h-10 px-3 rounded-full bg-white/90 dark:bg-[#151815]/90 border border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] text-xs font-bold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden sm:inline",
			children: "Install"
		})]
	}), iosModal] });
	return null;
};
// src/data/themeColors.ts
var THEME_ACCENT_PALETTES = [
	{
		id: "lime",
		name: "Lime Fresh",
		swatchNormal: "#9CE23F",
		swatchSoft: "#C5F285",
		normal: {
			50: "#F8FCF0",
			100: "#ECF8D8",
			200: "#B5EE5C",
			300: "#9CE23F",
			400: "#8ED134",
			500: "#7BC422",
			600: "#5F9914",
			700: "#4E840E",
			900: "#1E2D10",
			950: "#172013",
			shadowRgba: "rgba(142, 209, 52, 0.34)"
		},
		soft: {
			50: "#FAFDF5",
			100: "#F2FAE4",
			200: "#D6F6A3",
			300: "#C5F285",
			400: "#B2E66A",
			500: "#9CD84C",
			600: "#6EA826",
			700: "#56871A",
			900: "#212E16",
			950: "#192214",
			shadowRgba: "rgba(178, 230, 106, 0.28)"
		}
	},
	{
		id: "mint",
		name: "Soft Mint",
		swatchNormal: "#6EE7B7",
		swatchSoft: "#A7F3D0",
		normal: {
			50: "#F2FDF8",
			100: "#DCFCEB",
			200: "#99F6CC",
			300: "#6EE7B7",
			400: "#4ADEA3",
			500: "#28C78A",
			600: "#109C68",
			700: "#0D7D53",
			900: "#122E24",
			950: "#10211B",
			shadowRgba: "rgba(74, 222, 163, 0.32)"
		},
		soft: {
			50: "#F6FEFA",
			100: "#E8FDF2",
			200: "#C4F9DF",
			300: "#A7F3D0",
			400: "#8CEBC0",
			500: "#69DBA8",
			600: "#2FA677",
			700: "#20825B",
			900: "#163026",
			950: "#12231D",
			shadowRgba: "rgba(140, 235, 192, 0.28)"
		}
	},
	{
		id: "sky",
		name: "Sky Mist",
		swatchNormal: "#7DD3FC",
		swatchSoft: "#BAE6FD",
		normal: {
			50: "#F2FAFF",
			100: "#E0F2FE",
			200: "#A5E1FE",
			300: "#7DD3FC",
			400: "#54C0FA",
			500: "#35A7EA",
			600: "#177EC2",
			700: "#12649B",
			900: "#112838",
			950: "#0F1D28",
			shadowRgba: "rgba(84, 192, 250, 0.32)"
		},
		soft: {
			50: "#F6FBFF",
			100: "#EAF6FE",
			200: "#CBEBFD",
			300: "#BAE6FD",
			400: "#9AD8FA",
			500: "#74C4F4",
			600: "#338EC9",
			700: "#2371A4",
			900: "#162C3A",
			950: "#12202B",
			shadowRgba: "rgba(154, 216, 250, 0.28)"
		}
	},
	{
		id: "lavender",
		name: "Lavender",
		swatchNormal: "#C4B5FD",
		swatchSoft: "#DDD6FE",
		normal: {
			50: "#F8F6FF",
			100: "#EDE9FE",
			200: "#D6CCFE",
			300: "#C4B5FD",
			400: "#AB96FA",
			500: "#9275F4",
			600: "#6B4CD1",
			700: "#5538B0",
			900: "#231D3A",
			950: "#191529",
			shadowRgba: "rgba(171, 150, 250, 0.32)"
		},
		soft: {
			50: "#FAF8FF",
			100: "#F3F0FE",
			200: "#E7E1FE",
			300: "#DDD6FE",
			400: "#CCC1FD",
			500: "#B5A4FA",
			600: "#7E64D8",
			700: "#634CB4",
			900: "#26213B",
			950: "#1C182A",
			shadowRgba: "rgba(204, 193, 253, 0.28)"
		}
	},
	{
		id: "peach",
		name: "Soft Peach",
		swatchNormal: "#FDBA74",
		swatchSoft: "#FED7AA",
		normal: {
			50: "#FFF9F2",
			100: "#FFEDD5",
			200: "#FED19D",
			300: "#FDBA74",
			400: "#FA9F48",
			500: "#EE8426",
			600: "#C25E0C",
			700: "#9D480A",
			900: "#362314",
			950: "#25180E",
			shadowRgba: "rgba(250, 159, 72, 0.32)"
		},
		soft: {
			50: "#FFFAF5",
			100: "#FFF2E2",
			200: "#FEE2C2",
			300: "#FED7AA",
			400: "#FDC388",
			500: "#F7AC62",
			600: "#C97428",
			700: "#A35A1A",
			900: "#362618",
			950: "#251A11",
			shadowRgba: "rgba(253, 195, 136, 0.28)"
		}
	},
	{
		id: "rose",
		name: "Blush Rose",
		swatchNormal: "#FDA4AF",
		swatchSoft: "#FECDD3",
		normal: {
			50: "#FFF5F7",
			100: "#FFE4E8",
			200: "#FEC0C8",
			300: "#FDA4AF",
			400: "#FB7E8F",
			500: "#F0596E",
			600: "#C6344B",
			700: "#A12338",
			900: "#381B22",
			950: "#261318",
			shadowRgba: "rgba(251, 126, 143, 0.32)"
		},
		soft: {
			50: "#FFF8F9",
			100: "#FFECEF",
			200: "#FED9DE",
			300: "#FECDD3",
			400: "#FDB5BF",
			500: "#F892A0",
			600: "#CA4E61",
			700: "#A6384A",
			900: "#381F25",
			950: "#26161A",
			shadowRgba: "rgba(253, 181, 191, 0.28)"
		}
	},
	{
		id: "amber",
		name: "Warm Gold",
		swatchNormal: "#FDE047",
		swatchSoft: "#FEF08A",
		normal: {
			50: "#FEFDF2",
			100: "#FEF9C3",
			200: "#FEEB7E",
			300: "#FDE047",
			400: "#F7CE1F",
			500: "#E5B40A",
			600: "#A87D04",
			700: "#856003",
			900: "#312A10",
			950: "#221D0B",
			shadowRgba: "rgba(247, 206, 31, 0.32)"
		},
		soft: {
			50: "#FEFEF5",
			100: "#FEFBE0",
			200: "#FEF4AC",
			300: "#FEF08A",
			400: "#FCE562",
			500: "#F2D237",
			600: "#B08A13",
			700: "#8C6C0C",
			900: "#322C14",
			950: "#231F0E",
			shadowRgba: "rgba(252, 229, 98, 0.28)"
		}
	},
	{
		id: "teal",
		name: "Aqua Teal",
		swatchNormal: "#5EEAD4",
		swatchSoft: "#99F6E4",
		normal: {
			50: "#F1FDFB",
			100: "#CCFBF1",
			200: "#8DF4E3",
			300: "#5EEAD4",
			400: "#38D9C1",
			500: "#1DC0A7",
			600: "#0E8F7C",
			700: "#0B7062",
			900: "#122E2B",
			950: "#0F211F",
			shadowRgba: "rgba(56, 217, 193, 0.32)"
		},
		soft: {
			50: "#F5FEFC",
			100: "#E0FCF6",
			200: "#B8F9EC",
			300: "#99F6E4",
			400: "#76EED9",
			500: "#4DDDC5",
			600: "#229C89",
			700: "#197B6C",
			900: "#16302D",
			950: "#122321",
			shadowRgba: "rgba(118, 238, 217, 0.28)"
		}
	}
];
function getThemePalette(id) {
	return THEME_ACCENT_PALETTES.find((p) => p.id === id) || THEME_ACCENT_PALETTES[0];
}
function getThemeAccentTokens(id, softness) {
	const palette = getThemePalette(id);
	return softness === "soft" ? palette.soft : palette.normal;
}
// src/components/settings/SystemThemeColorTray.tsx
var SystemThemeColorTray = ({ open, themeAccent, themeSoftness, onChangeThemeAccent, onChangeThemeSoftness }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
		initial: false,
		children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				opacity: 0,
				height: 0
			},
			animate: {
				opacity: 1,
				height: "auto"
			},
			exit: {
				opacity: 0,
				height: 0
			},
			transition: {
				duration: .2,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "System Theme Color" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1 p-0.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onChangeThemeSoftness("normal"),
								className: `min-h-[30px] px-2.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${themeSoftness === "normal" ? "bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-xs" : "text-[#646A63] dark:text-[#9BA399]"}`,
								children: "Normal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onChangeThemeSoftness("soft"),
								className: `min-h-[30px] px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer ${themeSoftness === "soft" ? "bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-xs" : "text-[#646A63] dark:text-[#9BA399]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Soft Light" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 sm:grid-cols-8 gap-2",
						children: THEME_ACCENT_PALETTES.map((palette) => {
							const selected = themeAccent === palette.id;
							const swatchColor = themeSoftness === "soft" ? palette.swatchSoft : palette.swatchNormal;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onChangeThemeAccent(palette.id),
								"aria-label": `Apply ${palette.name} theme color`,
								"aria-pressed": selected,
								className: `flex flex-col items-center gap-1.5 rounded-2xl p-2 transition cursor-pointer ${selected ? "bg-accent-100/80 dark:bg-accent-900/70 ring-2 ring-accent-500/70" : "bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: { backgroundColor: swatchColor },
									className: "h-8 w-8 rounded-full flex items-center justify-center shadow-xs border border-black/10",
									children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-[#111311] stroke-[2.6]" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold text-[#111311] dark:text-[#F4F6F3] truncate w-full text-center",
									children: palette.name.split(" ").pop()
								})]
							}, palette.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[#646A63] dark:text-[#9BA399]",
						children: "Selected color automatically replaces green accents across every page, card, and button."
					})
				]
			})
		}, "system-theme-color-tray")
	});
};
// src/data/faqData.ts
var FAQ_CATEGORIES = [
	{
		id: "general",
		label: "Category A",
		title: "General",
		items: [
			{
				id: "gen-1",
				question: "Q1. What is ALL IN ONE APP?",
				answer: "It is an application that combines multiple useful features in one place."
			},
			{
				id: "gen-2",
				question: "Q2. Does this app work offline?",
				answer: "Yes, supported features work offline after installation and initial caching."
			},
			{
				id: "gen-3",
				question: "Q3. Is login required?",
				answer: "No login is required for the core features."
			},
			{
				id: "gen-4",
				question: "Q4. How can I change my name?",
				answer: "Open Profile, select Edit Profile and save your new name."
			}
		]
	},
	{
		id: "music",
		label: "Category B",
		title: "Music Player",
		items: [
			{
				id: "mus-1",
				question: "Q1. How do I add songs?",
				answer: "Open Music Player and tap Import Music to select audio files."
			},
			{
				id: "mus-2",
				question: "Q2. Where are imported songs saved?",
				answer: "Imported songs are stored locally in the device's application storage using IndexedDB."
			},
			{
				id: "mus-3",
				question: "Q3. Can I play songs offline?",
				answer: "Yes, imported and successfully saved songs can play offline."
			},
			{
				id: "mus-4",
				question: "Q4. How do I create a favourite song list?",
				answer: "Tap the heart icon on a song."
			},
			{
				id: "mus-5",
				question: "Q5. How do I delete a song?",
				answer: "Open the music library, select the song menu and tap Delete."
			}
		]
	},
	{
		id: "notes",
		label: "Category C",
		title: "Notes",
		items: [
			{
				id: "not-1",
				question: "Q1. How do I create a note?",
				answer: "Open Notes and tap the + button."
			},
			{
				id: "not-2",
				question: "Q2. Are notes automatically saved?",
				answer: "Yes, changes are automatically saved locally."
			},
			{
				id: "not-3",
				question: "Q3. Can I edit old notes?",
				answer: "Yes, open a note and edit its content."
			},
			{
				id: "not-4",
				question: "Q4. How do I delete notes?",
				answer: "Open the note menu and select Delete."
			}
		]
	},
	{
		id: "flashlight",
		label: "Category D",
		title: "Flashlight",
		items: [{
			id: "fla-1",
			question: "Q1. How do I turn on the flashlight?",
			answer: "Tap the flashlight icon and press ON."
		}, {
			id: "fla-2",
			question: "Q2. Why is my flashlight not working?",
			answer: "Your device or browser may not support hardware torch control. Use the screen-light fallback if available."
		}]
	},
	{
		id: "clock",
		label: "Category E",
		title: "Clock",
		items: [
			{
				id: "clk-1",
				question: "Q1. Does the clock update automatically?",
				answer: "Yes, it updates every second."
			},
			{
				id: "clk-2",
				question: "Q2. Can I change the clock format?",
				answer: "Yes, select 12-hour or 24-hour format in settings."
			},
			{
				id: "clk-3",
				question: "Q3. Can I use full-screen clock?",
				answer: "Yes, open Clock and select Full Screen."
			}
		]
	},
	{
		id: "profile",
		label: "Category F",
		title: "Profile & Settings",
		items: [
			{
				id: "pro-1",
				question: "Q1. How do I change the theme?",
				answer: "Open Settings and choose Light Mode or Dark Mode."
			},
			{
				id: "pro-2",
				question: "Q2. How do I change my profile picture?",
				answer: "Open Profile and select Edit Profile."
			},
			{
				id: "pro-3",
				question: "Q3. How do I reset the app?",
				answer: "Open Settings and choose Reset App. Confirm before deleting data."
			},
			{
				id: "pro-4",
				question: "Q4. Will resetting delete my notes and music?",
				answer: "Resetting app data can permanently delete locally stored notes and imported music. A confirmation warning is always shown first."
			}
		]
	},
	{
		id: "storage",
		label: "Category G",
		title: "Offline Storage",
		items: [
			{
				id: "sto-1",
				question: "Q1. Where is my data stored?",
				answer: "App data is stored locally in browser/device application storage."
			},
			{
				id: "sto-2",
				question: "Q2. Will my data remain after closing the app?",
				answer: "Yes, as long as the application storage is retained and not cleared by the user or operating system."
			},
			{
				id: "sto-3",
				question: "Q3. Does the app upload my personal music?",
				answer: "No, the core music import feature stores files locally and does not upload them."
			}
		]
	}
];
// src/pages/ProfilePage.tsx
var TOTAL_FAQ_COUNT = FAQ_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);
var ProfilePage = ({ userName, avatarDataUrl, themeMode, themeAccent, themeSoftness, guideCompleted, notes, onChangeThemeMode, onChangeThemeAccent, onChangeThemeSoftness, onNavigate }) => {
	const [colorTrayOpen, setColorTrayOpen] = (0, import_react.useState)(themeMode === "system");
	const { songs } = useAudioPlayer();
	const favouriteSongsCount = songs.filter((s) => s.isFavorite).length;
	const initials = userName.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "U";
	const accountItems = [
		{
			id: "edit-profile",
			route: "edit-profile",
			label: "Edit Profile",
			subtitle: "Update name & profile picture",
			Icon: PenLine,
			iconStyle: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
		},
		{
			id: "settings",
			route: "settings",
			label: "App Settings",
			subtitle: "Theme mode, clock format & cache",
			Icon: Settings,
			iconStyle: "bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]"
		},
		{
			id: "storage",
			route: "storage",
			label: "Storage & Data",
			subtitle: "Manage notes, music & browser cache",
			Icon: HardDrive,
			iconStyle: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
		},
		{
			id: "download-app",
			route: "download-app",
			label: "Download App",
			subtitle: "Download Android APK (ALL IN ONE.apk)",
			Icon: Download,
			iconStyle: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300",
			badgeText: "APK"
		}
	];
	const helpItems = [
		{
			id: "faq",
			route: "faq",
			label: "Frequently Asked Questions (FAQ)",
			subtitle: "Searchable answers for every tool",
			Icon: CircleQuestionMark,
			iconStyle: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300",
			badgeText: `${TOTAL_FAQ_COUNT} Q&As`
		},
		{
			id: "guide",
			route: "guide",
			label: "How to Use ALL IN ONE APP",
			subtitle: "9-step interactive app guide",
			Icon: BookOpen,
			iconStyle: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
			badgeText: guideCompleted ? "Completed" : void 0
		},
		{
			id: "about",
			route: "about",
			label: "About App",
			subtitle: "Everything You Need, In One Place.",
			Icon: Info,
			iconStyle: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
		},
		{
			id: "version",
			route: "version",
			label: "App Version",
			subtitle: "Current Version 1.0.0 · Build info",
			Icon: Smartphone,
			iconStyle: "bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]"
		}
	];
	const legalAndCommunityItems = [
		{
			id: "privacy",
			route: "privacy",
			label: "Privacy Policy",
			subtitle: "On-device storage & permissions",
			Icon: ShieldCheck,
			iconStyle: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
		},
		{
			id: "terms",
			route: "terms",
			label: "Terms & Conditions",
			subtitle: "Usage rules & local data terms",
			Icon: FileCheck2,
			iconStyle: "bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]"
		},
		{
			id: "share",
			route: "share",
			label: "Share App",
			subtitle: "Share link with friends",
			Icon: Share2,
			iconStyle: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
		},
		{
			id: "rate",
			route: "rate",
			label: "Rate App",
			subtitle: "Save rating & personal feedback",
			Icon: Star,
			iconStyle: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
		},
		{
			id: "reset-app",
			route: "reset-app",
			label: "Reset App",
			subtitle: "Reset settings, onboarding or data",
			Icon: RotateCcw,
			iconStyle: "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400",
			destructive: true
		}
	];
	const renderGroup = (title, items, groupOffset = 0) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "px-1 text-xs font-bold text-[#646A63] dark:text-[#9BA399]",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden",
			children: items.map((item, idx) => {
				const Icon = item.Icon;
				const isFaqHighlight = item.id === "faq";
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
						duration: .2,
						delay: Math.min((groupOffset + idx) * .03, .25),
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					whileHover: { x: 2 },
					whileTap: { scale: .985 },
					onClick: () => onNavigate(item.route),
					className: `w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors group ${isFaqHighlight ? "bg-accent-50 dark:bg-accent-950 hover:bg-accent-50 dark:hover:bg-accent-950" : "hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${item.iconStyle}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-sm font-bold truncate ${item.destructive ? "text-red-600 dark:text-red-400" : "text-[#111311] dark:text-[#F4F6F3]"}`,
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
								children: item.subtitle
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [item.badgeText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold font-mono-tabular text-accent-600 dark:text-accent-300",
							children: item.badgeText
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-[#9BA399] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#111311] dark:group-hover:text-[#F4F6F3]" })]
					})]
				}, item.id);
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-20 w-20 rounded-full overflow-hidden bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-2xl font-extrabold flex items-center justify-center shadow-md shrink-0",
							children: avatarDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: avatarDataUrl,
								alt: userName,
								referrerPolicy: "no-referrer",
								className: "h-full w-full object-cover"
							}) : initials
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-accent-600 dark:text-accent-300",
									children: "Personal Offline Workspace"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-0.5 text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
									children: userName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
									children: [
										"Welcome back, ",
										userName,
										"! Everything stays private on your device."
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("edit-profile"),
							className: "min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("settings"),
							className: "min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Settings" })]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-3 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: notes.length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#646A63] dark:text-[#9BA399] truncate",
									children: "Notes"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: songs.length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#646A63] dark:text-[#9BA399] truncate",
									children: "Songs"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-4 w-4 text-rose-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: favouriteSongsCount
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#646A63] dark:text-[#9BA399] truncate",
									children: "Favourites"
								})]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "Appearance Mode"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Switch between Light, Dark, and System — tap System for custom soft theme colors"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2 sm:w-64",
						children: [
							"light",
							"dark",
							"system"
						].map((mode) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (mode === "system") setColorTrayOpen((prev) => themeMode === "system" ? !prev : true);
									else setColorTrayOpen(false);
									onChangeThemeMode(mode);
								},
								className: `min-h-[38px] rounded-xl text-xs font-bold capitalize transition cursor-pointer ${themeMode === mode ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
								children: mode
							}, mode);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SystemThemeColorTray, {
					open: colorTrayOpen || themeMode === "system",
					themeAccent,
					themeSoftness,
					onChangeThemeAccent,
					onChangeThemeSoftness
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "card" }),
			renderGroup("Profile & Preferences", accountItems, 0),
			renderGroup("Help, Guide & App Info", helpItems, 3),
			renderGroup("Legal, Community & Reset", legalAndCommunityItems, 7),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {},
					className: "w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left select-none cursor-default",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-5 w-5 fill-current" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold tracking-wide text-[#111311] dark:text-[#F4F6F3] truncate",
								children: "MADE BY ❤️ DIPANSHU"
							})
						})]
					})
				})
			})
		]
	});
};
// src/components/common/DeveloperCredit.tsx
var DeveloperCredit = ({ className = "" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `pt-2 pb-1 text-center ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs sm:text-sm font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]",
			children: "MADE BY ❤️ DIPANSHU"
		})
	});
};
// src/services/appUpdate.ts
var env = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": false
};
var DEFAULT_REPO = "ramverma31500-sys/All-in-one-app-0";
function getInstalledAppVersion() {
	const rawCode = Number(env.VITE_APP_VERSION_CODE || "10");
	const versionCode = Number.isFinite(rawCode) && rawCode > 0 ? rawCode : 10;
	const versionName = (env.VITE_APP_VERSION_NAME || "1.0.0").trim() || "1.0.0";
	const githubRepo = (env.VITE_GITHUB_REPO || DEFAULT_REPO).trim() || DEFAULT_REPO;
	let capacitorNative = false;
	if (typeof window !== "undefined") {
		const cap = window.Capacitor;
		capacitorNative = Boolean(cap?.isNativePlatform?.());
	}
	return {
		versionCode,
		versionName,
		githubRepo,
		isNativeOrBuiltApk: env.VITE_ENABLE_APK_UPDATE_GATE === "true" || capacitorNative
	};
}
function parseVersionFromRelease(body, title) {
	const codeMatch = body?.match(/versionCode\s*:\s*(\d+)/i);
	const nameMatch = body?.match(/versionName\s*:\s*([0-9]+\.[0-9]+(?:\.[0-9]+)?)/i) || title?.match(/v?([0-9]+\.[0-9]+(?:\.[0-9]+)?)/i);
	return {
		versionCode: codeMatch ? Number(codeMatch[1]) : 0,
		versionName: nameMatch ? nameMatch[1] : ""
	};
}
async function checkForOnlineAppUpdate() {
	if (typeof navigator !== "undefined" && !navigator.onLine) return { status: "offline" };
	const info = getInstalledAppVersion();
	const apiUrl = `https://api.github.com/repos/${info.githubRepo}/releases/tags/latest`;
	const fallbackApkUrl = `https://github.com/${info.githubRepo}/releases/download/latest/ALL-IN-ONE-APP.apk`;
	const fallbackReleaseUrl = `https://github.com/${info.githubRepo}/releases/tag/latest`;
	const controller = new AbortController();
	const timer = window.setTimeout(() => controller.abort(), 5e3);
	try {
		const resp = await fetch(apiUrl, {
			cache: "no-store",
			headers: { Accept: "application/vnd.github+json" },
			signal: controller.signal
		});
		if (!resp.ok) return { status: "offline" };
		const release = await resp.json();
		const parsed = parseVersionFromRelease(release.body, release.name);
		const apkUrl = (release.assets?.find((a) => (a.name || "").toLowerCase().endsWith(".apk")))?.browser_download_url || fallbackApkUrl;
		if (parsed.versionCode > info.versionCode) return {
			status: "update-available",
			currentVersionCode: info.versionCode,
			currentVersionName: info.versionName,
			latestVersionCode: parsed.versionCode,
			latestVersionName: parsed.versionName || `build ${parsed.versionCode}`,
			apkUrl,
			releasePageUrl: release.html_url || fallbackReleaseUrl,
			publishedAt: release.published_at
		};
		return {
			status: "up-to-date",
			currentVersionCode: info.versionCode,
			currentVersionName: info.versionName,
			latestVersionCode: parsed.versionCode || info.versionCode,
			latestVersionName: parsed.versionName || info.versionName,
			apkUrl
		};
	} catch {
		return { status: "offline" };
	} finally {
		window.clearTimeout(timer);
	}
}
// src/pages/profile/AboutAppPage.tsx
var INCLUDED_FEATURES = [
	{
		label: "Music Player & My Music",
		detail: "MP3, WAV, M4A, OGG, FLAC & WebM offline",
		Icon: Music2
	},
	{
		label: "Notes",
		detail: "Colourful auto-saved notes & pins",
		Icon: FileText
	},
	{
		label: "Private Vault",
		detail: "PIN/biometric AES-256 encrypted files",
		Icon: Lock
	},
	{
		label: "Flashlight",
		detail: "Torch control & Screen Light fallback",
		Icon: Flashlight
	},
	{
		label: "Live Clock & Time Tools",
		detail: "Clock, alarm, timer, stopwatch & world",
		Icon: AlarmClock
	},
	{
		label: "ALL Calc & QR Code",
		detail: "Calculator, converters, QR maker/scanner",
		Icon: Calculator
	},
	{
		label: "I LOVE PDF",
		detail: "Offline Image & Text to PDF builder",
		Icon: FileType2
	},
	{
		label: "Typing & Fancy Text",
		detail: "Speed WPM test & 40 unicode styles",
		Icon: Keyboard
	},
	{
		label: "Indian States",
		detail: "All 28 states & capitals offline",
		Icon: MapPin
	},
	{
		label: "Timber Calc & Gallery",
		detail: "A1-A4 carbon math & studio renders",
		Icon: Trees
	},
	{
		label: "Dashboard",
		detail: "Storage stats & recent activity",
		Icon: LayoutGrid
	},
	{
		label: "Profile & Settings",
		detail: "Personalization, permissions & FAQ",
		Icon: User
	},
	{
		label: "Live Clock Fullscreen",
		detail: "Digital & analog dial display",
		Icon: Clock
	},
	{
		label: "QR Code Studio",
		detail: "Offline PNG/SVG export & camera scan",
		Icon: QrCode
	},
	{
		label: "Fancy Font Styles",
		detail: "One-tap stylish text generator",
		Icon: Sparkles
	}
];
var AboutAppPage = ({ onBack }) => {
	const { versionName } = getInstalledAppVersion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Product overview and offline architecture"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-6 sm:p-8 text-[#111311] shadow-[0_12px_32px_var(--aio-accent-shadow)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-20 w-20 rounded-3xl bg-[#111311] flex items-center justify-center shadow-xl shrink-0",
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-[#111311]/75",
							children: ["Productivity & Entertainment · Version ", versionName]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight",
							children: "ALL IN ONE APP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm sm:text-base font-bold text-[#111311]/85",
							children: "Everything You Need, In One Place."
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "About ALL IN ONE APP"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]",
						children: "ALL IN ONE APP is an all-in-one offline application designed to bring useful everyday tools into one simple experience."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]",
						children: "Enjoy music playback, notes, encrypted vault, flashlight, live clock, time tools, calculators, QR code studio, PDF builder, typing test, fancy text, Indian states, timber build explorer, and profile settings in one offline application."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] mb-4",
					children: "Included Modules"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
					children: INCLUDED_FEATURES.map(({ label, detail, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
								children: detail
							})]
						})]
					}, label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-accent-100 dark:bg-accent-900 p-4 flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-5 w-5 text-accent-700 dark:text-accent-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
						children: "Offline-First Application Status: Active"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-[#4B514A] dark:text-[#B8BFB6]",
						children: "Core tools, imported songs, notes, preferences, and the Indian states directory work locally via IndexedDB, LocalStorage, and Service Worker caching."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-[#646A63] dark:text-[#9BA399]",
								children: "Developer Information"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
								children: "ALL IN ONE APP Engineering"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[#646A63] dark:text-[#9BA399]",
								children: "Local-first Progressive Web App built with React, TypeScript & Tailwind CSS."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-[#646A63] dark:text-[#9BA399]",
								children: "Release Information"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3]",
								children: [
									"Version ",
									versionName,
									" · Stable"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[#646A63] dark:text-[#9BA399] flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Zero external login or cloud tracking" })]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeveloperCredit, {})
		]
	});
};
// src/pages/profile/AppVersionPage.tsx
var AppVersionPage = ({ onBack }) => {
	const isOnline = useOnlineStatus();
	const [installedVersion] = (0, import_react.useState)(() => getInstalledAppVersion());
	const [isStandalone, setIsStandalone] = (0, import_react.useState)(false);
	const [swStatus, setSwStatus] = (0, import_react.useState)("Checking service worker...");
	const [checkResult, setCheckResult] = (0, import_react.useState)("");
	const [onlineUpdate, setOnlineUpdate] = (0, import_react.useState)(null);
	const [checking, setChecking] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true || installedVersion.isNativeOrBuiltApk;
		setIsStandalone(standalone);
		if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistration().then((reg) => {
			if (reg?.active) setSwStatus("Active (Offline assets cached)");
			else setSwStatus("Registered / Initializing");
		}).catch(() => setSwStatus("Unavailable in this browser"));
		else setSwStatus("Native / Direct App Runtime");
	}, [installedVersion.isNativeOrBuiltApk]);
	const handleCheckAppInfo = async () => {
		setChecking(true);
		setCheckResult("");
		setOnlineUpdate(null);
		try {
			let swDetail = "Offline runtime verified.";
			if ("serviceWorker" in navigator) {
				const reg = await navigator.serviceWorker.getRegistration();
				if (reg) swDetail = reg.active ? "Offline cache active." : "Service worker preparing offline cache.";
			}
			if (!navigator.onLine) {
				setOnlineUpdate({ status: "offline" });
				setCheckResult(`${swDetail} Internet is OFF, so app is running in pure offline mode (v${installedVersion.versionName}, build ${installedVersion.versionCode}).`);
				return;
			}
			const remoteResult = await checkForOnlineAppUpdate();
			setOnlineUpdate(remoteResult);
			if (remoteResult.status === "update-available") setCheckResult(`New update v${remoteResult.latestVersionName} (build ${remoteResult.latestVersionCode}) is available! Download and install the APK to keep everything up to date.`);
			else if (remoteResult.status === "up-to-date") setCheckResult(`You are on the latest version (v${installedVersion.versionName}, build ${installedVersion.versionCode}). ${swDetail}`);
			else setCheckResult(`Verified local installation v${installedVersion.versionName} (build ${installedVersion.versionCode}). Could not reach release server right now.`);
		} catch {
			setCheckResult(`Verified local installation: ALL IN ONE APP v${installedVersion.versionName} (build ${installedVersion.versionCode}).`);
		} finally {
			setChecking(false);
		}
	};
	const rows = [
		{
			label: "App Name",
			value: "ALL IN ONE APP"
		},
		{
			label: "Current Version",
			value: `v${installedVersion.versionName}`
		},
		{
			label: "Build Code",
			value: String(installedVersion.versionCode)
		},
		{
			label: "Release Channel",
			value: "Stable · Rolling APK"
		},
		{
			label: "Installed App Status",
			value: isStandalone ? "Installed (Standalone App)" : "Running in Web Browser"
		},
		{
			label: "Offline Engine",
			value: swStatus
		},
		{
			label: "Network Status",
			value: isOnline ? "Online (Update Check Active)" : "Offline (Local Mode)"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Build details, offline status, and app updates"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-7 w-7" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-accent-600 dark:text-accent-300",
							children: "Current Version"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
							children: ["v", installedVersion.versionName]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-medium text-[#646A63] dark:text-[#9BA399]",
							children: ["Build ", installedVersion.versionCode]
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-flex items-center gap-1.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-2 text-xs font-bold text-[#111311] dark:text-[#F4F6F3]",
					children: isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-3.5 w-3.5 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Online" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-3.5 w-3.5 text-[#646A63] dark:text-[#9BA399]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Offline" })] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs sm:text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
						children: row.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] text-right",
						children: row.value
					})]
				}, row.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCheckAppInfo,
						disabled: checking,
						className: "w-full min-h-[48px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition disabled:opacity-60 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${checking ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checking ? "Checking for Updates..." : "Check for App Updates" })]
					}),
					onlineUpdate?.status === "update-available" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							window.location.href = onlineUpdate.apkUrl;
						},
						className: "w-full min-h-[48px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Download Update v",
							onlineUpdate.latestVersionName,
							" (APK)"
						] })]
					}),
					checkResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-accent-100 dark:bg-accent-900 p-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#111311] dark:text-[#F4F6F3]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-accent-700 dark:text-accent-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checkResult })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399] flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Update checks run automatically only when internet is ON; offline mode always runs locally." })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeveloperCredit, {})
		]
	});
};
// src/pages/profile/DownloadAppPage.tsx
var APK_DOWNLOAD_PATH = "/ALL-IN-ONE.apk";
var APK_FILE_NAME = "ALL IN ONE.apk";
var APK_SIZE_BYTES = 1083438;
var DownloadAppPage = ({ onBack }) => {
	const [downloadStarted, setDownloadStarted] = (0, import_react.useState)(false);
	const timerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (timerRef.current !== null) window.clearTimeout(timerRef.current);
		};
	}, []);
	const handleDownloadTrigger = () => {
		setDownloadStarted(true);
		if (timerRef.current !== null) window.clearTimeout(timerRef.current);
		timerRef.current = window.setTimeout(() => {
			timerRef.current = null;
			setDownloadStarted(false);
		}, 5e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Android APK installer package"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-6 sm:p-8 text-[#111311] shadow-[0_12px_32px_var(--aio-accent-shadow)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-20 w-20 rounded-3xl bg-[#111311] flex items-center justify-center shadow-xl shrink-0",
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-[#111311]/75",
								children: ["Android APK Package · ", formatBytes(APK_SIZE_BYTES)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight",
								children: "ALL IN ONE APP"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm sm:text-base font-bold text-[#111311]/85",
								children: "Install the standalone Android app directly on your phone."
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-6 w-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: "Download Android APK"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
								children: [
									"Official PWA Builder Android package (",
									APK_FILE_NAME,
									") ready for offline installation."
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[#646A63] dark:text-[#9BA399]",
									children: "File Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
									children: APK_FILE_NAME
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[#646A63] dark:text-[#9BA399]",
									children: "Package Size"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
									children: formatBytes(APK_SIZE_BYTES)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[#646A63] dark:text-[#9BA399]",
									children: "Version & Platform"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-bold text-[#111311] dark:text-[#F4F6F3]",
									children: "v1.0.0 · Android"
								})]
							})
						]
					}),
					downloadStarted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "status",
						className: "rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5 text-xs font-bold text-accent-700 dark:text-accent-300 flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Downloading ",
							APK_FILE_NAME,
							" (",
							formatBytes(APK_SIZE_BYTES),
							"). Open the file once the download completes to install on your Android device."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: APK_DOWNLOAD_PATH,
						download: APK_FILE_NAME,
						onClick: handleDownloadTrigger,
						className: "w-full min-h-[52px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2.5 shadow-sm active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Download App APK (",
							formatBytes(APK_SIZE_BYTES),
							")"
						] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileArchive, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "How to Install on Android" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "space-y-2.5 text-xs sm:text-sm text-[#4B514A] dark:text-[#B8BFB6]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
									children: "1"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Tap ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#111311] dark:text-[#F4F6F3]",
										children: "Download App APK"
									}),
									" ",
									"above to save ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#111311] dark:text-[#F4F6F3]",
										children: APK_FILE_NAME
									}),
									" to your phone."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
									children: "2"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open the downloaded file from your browser Downloads bar or phone Files app." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5",
									children: "3"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"If Android asks for permission to install from this source, allow it and tap",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#111311] dark:text-[#F4F6F3]",
										children: "Install"
									}),
									"."
								] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2 text-xs text-[#646A63] dark:text-[#9BA399]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Packaged directly with your local-first ALL IN ONE APP manifest and icon." })]
					})
				]
			})
		]
	});
};
// src/pages/profile/EditProfilePage.tsx
var EditProfilePage = ({ userName, avatarDataUrl, themeMode, themeAccent, themeSoftness, onUpdateName, onUpdateAvatar, onChangeThemeMode, onChangeThemeAccent, onChangeThemeSoftness, onBack }) => {
	const [colorTrayOpen, setColorTrayOpen] = (0, import_react.useState)(themeMode === "system");
	const [nameInput, setNameInput] = (0, import_react.useState)(userName);
	const [nameError, setNameError] = (0, import_react.useState)("");
	const [savedBanner, setSavedBanner] = (0, import_react.useState)(false);
	const avatarInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setNameInput(userName);
	}, [userName]);
	const handleSave = async (e) => {
		e.preventDefault();
		const trimmed = nameInput.trim();
		if (!trimmed) {
			setNameError("Please enter your name.");
			return;
		}
		if (trimmed.length < 2) {
			setNameError("Name must be at least 2 characters.");
			return;
		}
		setNameError("");
		await onUpdateName(trimmed);
		setSavedBanner(true);
		window.setTimeout(() => setSavedBanner(false), 2600);
	};
	const handleAvatarUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			const img = new Image();
			img.onload = () => {
				const canvas = document.createElement("canvas");
				const size = 256;
				canvas.width = size;
				canvas.height = size;
				const ctx = canvas.getContext("2d");
				if (!ctx) return;
				const minSide = Math.min(img.width, img.height);
				const sx = (img.width - minSide) / 2;
				const sy = (img.height - minSide) / 2;
				ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
				onUpdateAvatar(canvas.toDataURL("image/jpeg", .85));
			};
			if (typeof reader.result === "string") img.src = reader.result;
		};
		reader.readAsDataURL(file);
		e.target.value = "";
	};
	const initials = userName.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "U";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: avatarInputRef,
				type: "file",
				accept: "image/*",
				onChange: handleAvatarUpload,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Update your display name, photo, and appearance"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-fit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-24 w-24 rounded-full overflow-hidden bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-2xl font-extrabold flex items-center justify-center shadow-md",
							children: avatarDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: avatarDataUrl,
								alt: userName,
								referrerPolicy: "no-referrer",
								className: "h-full w-full object-cover"
							}) : initials
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => avatarInputRef.current?.click(),
							"aria-label": "Upload new profile photo",
							className: "absolute -bottom-1 -right-1 h-9 w-9 rounded-full bg-accent-300 text-[#111311] border-2 border-white dark:border-[#151815] flex items-center justify-center shadow-sm active:scale-95 transition",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: "Profile Picture"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Stored locally on your device in LocalStorage."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => avatarInputRef.current?.click(),
									className: "min-h-[40px] px-4 rounded-xl bg-accent-300 text-[#111311] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-accent-400 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Choose Photo" })]
								}), avatarDataUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onUpdateAvatar(""),
									className: "min-h-[40px] px-4 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-bold inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove" })]
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Display Name" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSave,
					className: "mt-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: nameInput,
							onChange: (e) => {
								setNameInput(e.target.value);
								if (nameError) setNameError("");
							},
							placeholder: "Enter your name",
							maxLength: 40,
							className: "w-full min-h-[48px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
						}),
						nameError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-red-600 dark:text-red-400",
							role: "alert",
							children: nameError
						}),
						savedBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-xl bg-accent-100 dark:bg-accent-900 px-3.5 py-2.5 text-xs font-bold text-accent-700 dark:text-accent-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Your name has been saved locally." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
							type: "submit",
							whileTap: { scale: .98 },
							className: "w-full sm:w-auto min-h-[46px] px-6 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Changes" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Theme Preference" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3.5 grid grid-cols-3 gap-2.5",
						children: [
							"light",
							"dark",
							"system"
						].map((mode) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (mode === "system") setColorTrayOpen((prev) => themeMode === "system" ? !prev : true);
									else setColorTrayOpen(false);
									onChangeThemeMode(mode);
								},
								className: `min-h-[42px] rounded-2xl text-xs sm:text-sm font-bold capitalize inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${themeMode === mode ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
								children: [mode === "dark" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mode })]
							}, mode);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SystemThemeColorTray, {
						open: colorTrayOpen || themeMode === "system",
						themeAccent,
						themeSoftness,
						onChangeThemeAccent,
						onChangeThemeSoftness
					})
				]
			})
		]
	});
};
// src/pages/profile/FaqPage.tsx
var CATEGORY_META = {
	general: {
		shortLabel: "General",
		Icon: Compass,
		accentClass: "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"
	},
	music: {
		shortLabel: "Music",
		Icon: Music2,
		accentClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
	},
	notes: {
		shortLabel: "Notes",
		Icon: FileText,
		accentClass: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
	},
	flashlight: {
		shortLabel: "Flashlight",
		Icon: Flashlight,
		accentClass: "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-300"
	},
	clock: {
		shortLabel: "Clock",
		Icon: Clock,
		accentClass: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
	},
	profile: {
		shortLabel: "Profile",
		Icon: UserCog,
		accentClass: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
	},
	storage: {
		shortLabel: "Storage",
		Icon: HardDrive,
		accentClass: "bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]"
	}
};
var ACCORDION_CONTAINER_VARIANTS = {
	collapsed: (bulkDelay) => ({
		height: 0,
		opacity: 0,
		transition: {
			delay: bulkDelay,
			when: "afterChildren",
			staggerChildren: .035,
			staggerDirection: -1,
			height: {
				duration: .24,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			opacity: {
				duration: .16,
				ease: "easeOut"
			}
		}
	}),
	expanded: (bulkDelay) => ({
		height: "auto",
		opacity: 1,
		transition: {
			delay: bulkDelay,
			height: {
				duration: .28,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			opacity: {
				duration: .2,
				ease: "easeOut"
			},
			staggerChildren: .06,
			delayChildren: .05 + bulkDelay
		}
	})
};
var ACCORDION_CHILD_VARIANTS = {
	collapsed: {
		opacity: 0,
		y: -8,
		transition: {
			duration: .14,
			ease: [
				.16,
				1,
				.3,
				1
			]
		}
	},
	expanded: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .22,
			ease: [
				.16,
				1,
				.3,
				1
			]
		}
	}
};
var FaqPage = ({ onBack }) => {
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("all");
	const [openIds, setOpenIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set(["gen-1", "gen-2"]));
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const [isBulkAnimating, setIsBulkAnimating] = (0, import_react.useState)(false);
	const totalAllQuestions = (0, import_react.useMemo)(() => FAQ_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0), []);
	const toggleItem = (id) => {
		setIsBulkAnimating(false);
		setOpenIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};
	const handleCopyAnswer = async (id, question, answer) => {
		const payload = `${question.replace(/^Q\d+\.\s*/, "")}\n${answer}`;
		try {
			if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(payload);
			else {
				const textarea = document.createElement("textarea");
				textarea.value = payload;
				textarea.style.position = "fixed";
				textarea.style.opacity = "0";
				document.body.appendChild(textarea);
				textarea.select();
				document.execCommand("copy");
				document.body.removeChild(textarea);
			}
			setCopiedId(id);
			window.setTimeout(() => {
				setCopiedId((curr) => curr === id ? null : curr);
			}, 1800);
		} catch {}
	};
	const filteredCategories = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return FAQ_CATEGORIES.filter((cat) => selectedCategory === "all" || cat.id === selectedCategory).map((cat) => {
			if (!q) return cat;
			return {
				...cat,
				items: cat.items.filter((item) => item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q))
			};
		}).filter((cat) => cat.items.length > 0);
	}, [search, selectedCategory]);
	const totalVisible = filteredCategories.reduce((acc, c) => acc + c.items.length, 0);
	const allVisibleOpen = (0, import_react.useMemo)(() => {
		if (totalVisible === 0) return false;
		return filteredCategories.every((cat) => cat.items.every((item) => openIds.has(item.id)));
	}, [
		filteredCategories,
		openIds,
		totalVisible
	]);
	const expandAll = () => {
		setIsBulkAnimating(true);
		const all = new Set(openIds);
		filteredCategories.forEach((c) => c.items.forEach((i) => all.add(i.id)));
		setOpenIds(all);
	};
	const collapseAll = () => {
		setIsBulkAnimating(true);
		if (selectedCategory === "all" && !search.trim()) {
			setOpenIds(/* @__PURE__ */ new Set());
			return;
		}
		const next = new Set(openIds);
		filteredCategories.forEach((c) => c.items.forEach((i) => next.delete(i.id)));
		setOpenIds(next);
	};
	const handleSelectCategory = (catId) => {
		setIsBulkAnimating(false);
		setSelectedCategory(catId);
		if (catId !== "all") {
			const target = FAQ_CATEGORIES.find((c) => c.id === catId);
			if (target?.items[0]) setOpenIds((prev) => {
				if (target.items.some((i) => prev.has(i.id))) return prev;
				const next = new Set(prev);
				next.add(target.items[0].id);
				return next;
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
				initial: {
					opacity: 0,
					y: 12
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .24,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-bold text-accent-600 dark:text-accent-300",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Help Center" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular",
										children: [totalAllQuestions, " Questions"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Offline Ready" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] text-balance",
								children: "Frequently Asked Questions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]",
								children: "Tap any topic or question below for instant offline answers across every tool."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "button",
						whileTap: { scale: .96 },
						onClick: onBack,
						className: "min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE7] dark:hover:bg-[#262B25] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 transition shrink-0 self-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative group",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-[#8E948C] group-focus-within:text-accent-600 dark:group-focus-within:text-accent-300 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search questions (e.g. music, offline, notes, flashlight)...",
							className: "w-full min-h-[48px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1C201B] pl-11 pr-11 text-sm font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] border border-transparent focus:bg-white dark:focus:bg-[#151815] focus:border-accent-400 focus:ring-4 focus:ring-accent-300/15 focus:outline-none transition"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
							type: "button",
							initial: {
								opacity: 0,
								scale: .8
							},
							animate: {
								opacity: 1,
								scale: 1
							},
							exit: {
								opacity: 0,
								scale: .8
							},
							transition: { duration: .14 },
							onClick: () => setSearch(""),
							"aria-label": "Clear FAQ search",
							className: "absolute right-2.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full flex items-center justify-center text-[#646A63] hover:bg-black/5 dark:hover:bg-white/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						}) })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGroup, {
				id: "faq-topics",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "button",
						whileTap: { scale: .96 },
						onClick: () => handleSelectCategory("all"),
						className: `relative min-h-[44px] px-4 rounded-2xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${selectedCategory === "all" ? "text-white dark:text-[#111311]" : "bg-white dark:bg-[#151815] text-[#4B514A] dark:text-[#B8BFB6] border border-black/[0.04] dark:border-white/[0.06] hover:text-[#111311] dark:hover:text-[#F4F6F3]"}`,
						children: [selectedCategory === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							layoutId: "faqCategoryHighlight",
							transition: {
								type: "spring",
								stiffness: 380,
								damping: 30
							},
							className: "absolute inset-0 rounded-2xl bg-[#111311] dark:bg-accent-300 shadow-sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative z-10 inline-flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "h-3.5 w-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Topics" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular opacity-75",
									children: totalAllQuestions
								})
							]
						})]
					}), FAQ_CATEGORIES.map((category) => {
						const meta = CATEGORY_META[category.id];
						const Icon = meta?.Icon ?? CircleQuestionMark;
						const active = selectedCategory === category.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
							type: "button",
							whileTap: { scale: .96 },
							onClick: () => handleSelectCategory(category.id),
							className: `relative min-h-[44px] px-4 rounded-2xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${active ? "text-white dark:text-[#111311]" : "bg-white dark:bg-[#151815] text-[#4B514A] dark:text-[#B8BFB6] border border-black/[0.04] dark:border-white/[0.06] hover:text-[#111311] dark:hover:text-[#F4F6F3]"}`,
							children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: "faqCategoryHighlight",
								transition: {
									type: "spring",
									stiffness: 380,
									damping: 30
								},
								className: "absolute inset-0 rounded-2xl bg-[#111311] dark:bg-accent-300 shadow-sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative z-10 inline-flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: meta?.shortLabel ?? category.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular opacity-75",
										children: category.items.length
									})
								]
							})]
						}, category.id);
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 px-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-bold text-[#646A63] dark:text-[#9BA399] font-mono-tabular",
					children: [
						"Showing ",
						totalVisible,
						" ",
						totalVisible === 1 ? "question" : "questions"
					]
				}), totalVisible > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
							type: "button",
							whileTap: { scale: .95 },
							onClick: expandAll,
							disabled: allVisibleOpen,
							className: `min-h-[40px] px-3 rounded-xl text-xs font-bold transition ${allVisibleOpen ? "text-[#9BA399] cursor-default" : "text-accent-700 dark:text-accent-300 hover:bg-accent-100 dark:hover:bg-accent-900"}`,
							children: "Expand All"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#9BA399]",
							"aria-hidden": "true",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
							type: "button",
							whileTap: { scale: .95 },
							onClick: collapseAll,
							className: "min-h-[40px] px-3 rounded-xl text-xs font-bold text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/5 transition",
							children: "Collapse All"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
				mode: "popLayout",
				children: filteredCategories.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						scale: .97
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					exit: {
						opacity: 0,
						scale: .97
					},
					transition: { duration: .2 },
					className: "rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-12 w-12 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center mx-auto text-[#8E948C]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-6 w-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: [
								"No questions matched “",
								search,
								"”"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Try searching a different keyword or switching back to All Topics."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
							type: "button",
							whileTap: { scale: .96 },
							onClick: () => {
								setSearch("");
								setSelectedCategory("all");
							},
							className: "mt-4 min-h-[44px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-bold inline-flex items-center justify-center transition shadow-sm",
							children: "Reset search & filters"
						})
					]
				}, "empty-faq") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: filteredCategories.map((category, categoryIdx) => {
						const meta = CATEGORY_META[category.id];
						const CategoryIcon = meta?.Icon ?? CircleQuestionMark;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
							layout: true,
							initial: {
								opacity: 0,
								y: 14
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: {
								opacity: 0,
								y: -10
							},
							transition: {
								duration: .24,
								delay: Math.min(categoryIdx * .04, .2),
								ease: [
									.16,
									1,
									.3,
									1
								]
							},
							className: "rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3.5 px-1 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 ${meta?.accentClass ?? "bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { className: "h-5 w-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-accent-600 dark:text-accent-300",
											children: category.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate",
											children: category.title
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono-tabular font-bold text-[#646A63] dark:text-[#9BA399] shrink-0",
									children: [
										category.items.length,
										" ",
										category.items.length === 1 ? "item" : "items"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: category.items.map((item, itemIdx) => {
									const isOpen = openIds.has(item.id) || search.trim().length > 0;
									const isCopied = copiedId === item.id;
									const match = item.question.match(/^(Q\d+)\.\s*(.*)$/);
									const qCode = match?.[1] ?? `Q${itemIdx + 1}`;
									const qText = match?.[2] ?? item.question;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
										layout: true,
										transition: { layout: {
											duration: .22,
											ease: [
												.16,
												1,
												.3,
												1
											]
										} },
										className: `rounded-2xl transition-colors duration-200 border ${isOpen ? "bg-[#F6FBE9] dark:bg-[#192412] border-accent-400/55 dark:border-accent-300/35 shadow-sm" : "bg-[#F9FAF8] dark:bg-[#1A1E19] border-black/[0.04] dark:border-white/[0.05] hover:bg-[#F3F5F0] dark:hover:bg-[#20251F]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
											type: "button",
											whileTap: { scale: .992 },
											onClick: () => toggleItem(item.id),
											"aria-expanded": isOpen,
											className: "w-full min-h-[52px] px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3 text-left group",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start sm:items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `mt-0.5 sm:mt-0 text-xs font-mono-tabular font-extrabold shrink-0 transition-colors ${isOpen ? "text-accent-700 dark:text-accent-300" : "text-[#8E948C] group-hover:text-[#111311] dark:group-hover:text-[#F4F6F3]"}`,
													children: qCode
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] group-hover:text-[#3E6D08] dark:group-hover:text-accent-300 transition-colors text-balance",
													children: qText
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
												animate: { rotate: isOpen ? 180 : 0 },
												transition: {
													type: "spring",
													stiffness: 360,
													damping: 24
												},
												className: `h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${isOpen ? "bg-accent-300 text-[#111311] shadow-sm" : "bg-white dark:bg-[#242923] text-[#646A63] dark:text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-[#F4F6F3]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
											initial: false,
											children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
												custom: isBulkAnimating ? Math.min(itemIdx * .035, .18) : 0,
												variants: ACCORDION_CONTAINER_VARIANTS,
												initial: "collapsed",
												animate: "expanded",
												exit: "collapsed",
												className: "overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "px-3.5 sm:px-4 pb-3.5 pt-0.5",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "pt-2.5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
															variants: ACCORDION_CHILD_VARIANTS,
															className: "text-sm leading-relaxed text-[#383E37] dark:text-[#C5CCC3]",
															children: item.answer
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
															type: "button",
															variants: ACCORDION_CHILD_VARIANTS,
															whileTap: { scale: .94 },
															onClick: () => handleCopyAnswer(item.id, item.question, item.answer),
															"aria-label": `Copy answer for ${qText}`,
															className: `min-h-[36px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 self-end sm:self-auto transition-colors whitespace-nowrap ${isCopied ? "bg-accent-300 text-[#111311]" : "bg-white/80 dark:bg-[#242923] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]"}`,
															children: isCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copied" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })] })
														})]
													})
												})
											}, `${item.id}-content`)
										})]
									}, item.id);
								})
							})]
						}, category.id);
					})
				})
			})
		]
	});
};
// src/pages/profile/HowToUsePage.tsx
var GUIDES = [
	{
		id: 1,
		badge: "Guide 1",
		title: "Home Dashboard",
		description: "Your personal command center greets you by name, shows the current date and live clock, and gives one-tap access to every feature card, recently played music, and recent notes.",
		tips: ["Tap the live clock pill in the greeting row to jump directly to the full-screen Live Clock.", "Use the top header Flashlight, Settings, and Profile buttons from any page."],
		Icon: House,
		accent: "from-accent-200 to-accent-500"
	},
	{
		id: 2,
		badge: "Guide 2",
		title: "Music Player & My Music",
		description: "Import MP3, WAV, M4A, AAC, OGG, FLAC, or WebM audio files directly from your device. Play, pause, skip tracks, shuffle, repeat, build your Favourites list, and save My Music tracks offline.",
		tips: ["Tap Import Music to select one or multiple audio files from device storage.", "Tap the persistent Mini-Player at the bottom anytime to open the spinning vinyl Now Playing screen."],
		Icon: Music2,
		accent: "from-accent-300 to-accent-700"
	},
	{
		id: 3,
		badge: "Guide 3",
		title: "Notes",
		description: "Create, edit, search, pin, favourite, and delete colourful offline notes. Every keystroke auto-saves locally to IndexedDB so your ideas stay safe without internet.",
		tips: ["Pick from 6 subtle colour themes at the bottom of the note editor.", "Pin important notes to keep them anchored at the top of your list."],
		Icon: FileText,
		accent: "from-amber-300 to-amber-500"
	},
	{
		id: 4,
		badge: "Guide 4",
		title: "Flashlight",
		description: "Toggle your device flashlight ON or OFF from the top header quick panel or open the full Flashlight page with a Dark Studio backdrop.",
		tips: ["On devices with camera torch support, the rear LED turns on directly.", "If hardware torch is unavailable, Screen Light illuminates your display cleanly as an honest fallback."],
		Icon: Flashlight,
		accent: "from-emerald-300 to-emerald-600"
	},
	{
		id: 5,
		badge: "Guide 5",
		title: "Live Clock",
		description: "Switch effortlessly between a crisp large Digital clock and a sweeping Analog clock face, toggle 12-hour or 24-hour format, switch Light/Dark themes, or enter Full Screen mode.",
		tips: ["Updates automatically every second using your device local time.", "Tap the expand icon in the top-right corner for distraction-free Full Screen mode."],
		Icon: Clock,
		accent: "from-sky-300 to-sky-600"
	},
	{
		id: 6,
		badge: "Guide 6",
		title: "Indian States Directory",
		description: "Browse all 28 Indian states and their capitals completely offline. Search instantly by state or capital name, filter by region, and tap any card to view state details.",
		tips: ["Filter by North, South, East, West, Central, or Northeast regions.", "Tap any state card to explore its capital, area, languages, and notable places."],
		Icon: MapPin,
		accent: "from-violet-300 to-violet-600"
	},
	{
		id: 7,
		badge: "Guide 7",
		title: "Profile & Settings",
		description: "Customize your display name, upload a profile photo, switch Light/Dark/System themes, read FAQs, inspect local storage, or manage app resets from the Profile Center.",
		tips: ["Open Edit Profile to crop and save your profile photo locally.", "Visit Storage & Data to delete selected songs or notes anytime."],
		Icon: User,
		accent: "from-lime-300 to-lime-600"
	},
	{
		id: 8,
		badge: "Guide 8",
		title: "Dashboard Overview",
		description: "Track your total imported songs, saved notes, favourite tracks, device storage usage, and recent activity timeline in one scannable summary.",
		tips: ["Use Quick Access chips on the Dashboard to jump to any utility in one tap.", "Monitor IndexedDB storage consumption directly on your device."],
		Icon: LayoutGrid,
		accent: "from-teal-300 to-teal-600"
	},
	{
		id: 9,
		badge: "Guide 9",
		title: "Center Plus (+) Quick Launcher",
		description: "Tap the raised lime-green + button in the center of the footer navigation bar to blur the screen and open the Quick Tool Launcher with every tool not shown on the footer bar (My Music, Private Vault, Flashlight, Clock, Time Tools, Calculators, QR Code, PDF, Typing, Fancy Text, States, Timber & Settings).",
		tips: ["Footer navigation stays clean with Home, Notes, Music, Profile, and the quick + launcher in the middle.", "Tap anywhere on the blurred background or press Escape to close the launcher smoothly."],
		Icon: Plus,
		accent: "from-accent-200 to-accent-600"
	}
];
var HowToUsePage = ({ guideCompleted, onToggleGuideCompleted, onBack }) => {
	const [step, setStep] = (0, import_react.useState)(0);
	const [direction, setDirection] = (0, import_react.useState)(1);
	const current = GUIDES[step];
	const Icon = current.Icon;
	const goPrev = () => {
		if (step === 0) return;
		setDirection(-1);
		setStep((s) => s - 1);
	};
	const goNext = () => {
		if (step === GUIDES.length - 1) {
			onToggleGuideCompleted(true);
			return;
		}
		setDirection(1);
		setStep((s) => s + 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Interactive 9-step walkthrough"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
					children: [
						"Step ",
						step + 1,
						" of ",
						GUIDES.length
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1.5 flex-wrap justify-end",
					children: GUIDES.map((g, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": `Go to ${g.badge}: ${g.title}`,
						onClick: () => {
							setDirection(idx > step ? 1 : -1);
							setStep(idx);
						},
						className: `h-2.5 rounded-full transition-all ${idx === step ? "w-7 bg-accent-400" : idx < step ? "w-2.5 bg-accent-400/45" : "w-2.5 bg-[#D8DCD4] dark:bg-[#2C332B]"}`
					}, g.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
				mode: "wait",
				custom: direction,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
					custom: direction,
					initial: {
						opacity: 0,
						x: direction * 28
					},
					animate: {
						opacity: 1,
						x: 0
					},
					exit: {
						opacity: 0,
						x: direction * -28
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
					className: "rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06] space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative flex items-center justify-center h-32 w-32 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-20 w-20 rounded-3xl bg-gradient-to-br ${current.accent} text-[#111311] flex items-center justify-center shadow-lg`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-10 w-10" })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-xs font-bold text-accent-600 dark:text-accent-300",
								children: current.badge
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: current.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2.5 text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6] max-w-lg",
								children: current.description
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Quick Tips"
						}), current.tips.map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs leading-relaxed text-[#4B514A] dark:text-[#B8BFB6] flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-accent-400 shrink-0 mt-1.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tip })]
						}, tip))]
					})]
				}, current.id)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: goPrev,
						disabled: step === 0,
						className: "min-h-[48px] px-5 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 disabled:opacity-40 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: goNext,
						className: "flex-1 min-h-[48px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step === GUIDES.length - 1 ? "Finish & Complete" : "Next" }), step === GUIDES.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onToggleGuideCompleted(!guideCompleted),
					className: `w-full min-h-[46px] px-4 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition ${guideCompleted ? "bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 border border-accent-400/40" : "bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.05] dark:border-white/[0.08]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: guideCompleted ? "Marked as Completed" : "Mark as Completed" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeveloperCredit, {})
		]
	});
};
// src/pages/profile/PrivacyPolicyPage.tsx
var SECTIONS = [
	{
		title: "Local Storage Usage",
		body: "Preferences such as your display name, optional profile photo, theme mode (Light, Dark, or System), clock format (12h or 24h), onboarding completion, and tutorial progress are saved locally in your browser using LocalStorage.",
		Icon: HardDrive
	},
	{
		title: "Music File Storage",
		body: "Audio files you import into Music Player are stored locally inside your browser/device IndexedDB storage so they can play offline. Audio files are never uploaded to any remote server.",
		Icon: Music2
	},
	{
		title: "Notes Storage",
		body: "All notes, titles, colours, pinned states, and favourites are stored locally on your device inside IndexedDB. Your notes remain private to your browser profile on this device.",
		Icon: FileText
	},
	{
		title: "Profile Information",
		body: "Your profile name and profile picture are used solely to personalize your local dashboard and header inside ALL IN ONE APP.",
		Icon: UserCheck
	},
	{
		title: "No Account Required & No Cloud Upload",
		body: "ALL IN ONE APP does not require sign-up, login, or an internet connection for its core features. Core features (Music Player, Notes, Flashlight, Clock, Indian States, Profile) operate locally without cloud synchronization.",
		Icon: Database
	},
	{
		title: "Device Permissions",
		body: "Camera permission is requested only if you activate the Flashlight and your browser supports camera torch control; no photos or videos are captured or stored. File access occurs only when you explicitly choose audio or image files through the system file picker.",
		Icon: Camera
	},
	{
		title: "Data Deletion",
		body: "You stay in full control of your local data. You can delete individual songs or notes anytime, clear selected items in Storage & Data, or erase all app data permanently from Reset App.",
		Icon: Trash2
	}
];
var PrivacyPolicyPage = ({ onBack }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "How your local data is handled"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-accent-100 dark:bg-accent-900 p-5 flex items-start gap-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 text-accent-700 dark:text-accent-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: "On-Device First Privacy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs sm:text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]",
					children: "Effective Date: November 20, 2026 · ALL IN ONE APP stores core user data locally in your browser/device application storage."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3.5",
				children: SECTIONS.map(({ title, body, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex items-start gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-10 w-10 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-accent-600 dark:text-accent-300 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs sm:text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]",
						children: body
					})] })]
				}, title))
			})
		]
	});
};
// src/services/preferences.ts
var VALID_ACCENTS = /* @__PURE__ */ new Set([
	"lime",
	"mint",
	"sky",
	"lavender",
	"peach",
	"rose",
	"amber",
	"teal"
]);
var KEYS = {
	ONBOARDING_COMPLETED: "aio_onboarding_completed",
	PERMISSIONS_COMPLETED: "aio_permissions_completed",
	USER_NAME: "aio_user_name",
	AVATAR: "aio_user_avatar",
	THEME: "aio_theme_mode",
	THEME_ACCENT: "aio_theme_accent",
	THEME_SOFTNESS: "aio_theme_softness",
	CLOCK_FORMAT: "aio_clock_format",
	GUIDE_COMPLETED: "aio_guide_completed",
	LOCAL_FEEDBACK: "aio_local_feedback"
};
var preferencesService = {
	getPreferences() {
		try {
			const onboardingCompleted = localStorage.getItem(KEYS.ONBOARDING_COMPLETED) === "true";
			const permissionsCompleted = localStorage.getItem(KEYS.PERMISSIONS_COMPLETED) === "true";
			const userName = localStorage.getItem(KEYS.USER_NAME) || "";
			const avatarDataUrl = localStorage.getItem(KEYS.AVATAR) || "";
			const rawTheme = localStorage.getItem(KEYS.THEME);
			const themeMode = rawTheme === "light" || rawTheme === "dark" || rawTheme === "system" ? rawTheme : "light";
			const rawAccent = localStorage.getItem(KEYS.THEME_ACCENT);
			return {
				onboardingCompleted,
				permissionsCompleted,
				userName,
				avatarDataUrl,
				themeMode,
				themeAccent: rawAccent && VALID_ACCENTS.has(rawAccent) ? rawAccent : "lime",
				themeSoftness: localStorage.getItem(KEYS.THEME_SOFTNESS) === "soft" ? "soft" : "normal",
				clockFormat: localStorage.getItem(KEYS.CLOCK_FORMAT) === "24h" ? "24h" : "12h",
				guideCompleted: localStorage.getItem(KEYS.GUIDE_COMPLETED) === "true"
			};
		} catch {
			return {
				onboardingCompleted: false,
				permissionsCompleted: false,
				userName: "",
				avatarDataUrl: "",
				themeMode: "light",
				themeAccent: "lime",
				themeSoftness: "normal",
				clockFormat: "12h",
				guideCompleted: false
			};
		}
	},
	setOnboardingCompleted(value) {
		localStorage.setItem(KEYS.ONBOARDING_COMPLETED, value ? "true" : "false");
	},
	setPermissionsCompleted(value) {
		localStorage.setItem(KEYS.PERMISSIONS_COMPLETED, value ? "true" : "false");
	},
	setUserName(name) {
		localStorage.setItem(KEYS.USER_NAME, name.trim());
	},
	setAvatarDataUrl(dataUrl) {
		if (!dataUrl) localStorage.removeItem(KEYS.AVATAR);
		else localStorage.setItem(KEYS.AVATAR, dataUrl);
	},
	setThemeMode(mode) {
		localStorage.setItem(KEYS.THEME, mode);
	},
	setThemeAccent(accent) {
		localStorage.setItem(KEYS.THEME_ACCENT, accent);
	},
	setThemeSoftness(softness) {
		localStorage.setItem(KEYS.THEME_SOFTNESS, softness);
	},
	setClockFormat(format) {
		localStorage.setItem(KEYS.CLOCK_FORMAT, format);
	},
	setGuideCompleted(value) {
		localStorage.setItem(KEYS.GUIDE_COMPLETED, value ? "true" : "false");
	},
	getLocalFeedback() {
		try {
			const raw = localStorage.getItem(KEYS.LOCAL_FEEDBACK);
			if (!raw) return null;
			return JSON.parse(raw);
		} catch {
			return null;
		}
	},
	saveLocalFeedback(feedback) {
		localStorage.setItem(KEYS.LOCAL_FEEDBACK, JSON.stringify(feedback));
	},
	resetSettingsOnly() {
		localStorage.setItem(KEYS.THEME, "light");
		localStorage.setItem(KEYS.THEME_ACCENT, "lime");
		localStorage.setItem(KEYS.THEME_SOFTNESS, "normal");
		localStorage.setItem(KEYS.CLOCK_FORMAT, "12h");
	},
	clearAllPreferences() {
		Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
	}
};
// src/pages/profile/RateAppPage.tsx
var RateAppPage = ({ onBack }) => {
	const existing = preferencesService.getLocalFeedback();
	const [rating, setRating] = (0, import_react.useState)(existing?.rating || 0);
	const [comment, setComment] = (0, import_react.useState)(existing?.comment || "");
	const [saved, setSaved] = (0, import_react.useState)(false);
	const handleSaveFeedback = (e) => {
		e.preventDefault();
		if (rating === 0) return;
		preferencesService.saveLocalFeedback({
			rating,
			comment: comment.trim(),
			savedAt: Date.now()
		});
		setSaved(true);
		window.setTimeout(() => setSaved(false), 3e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
				children: "Share your experience with ALL IN ONE APP"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onBack,
				className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto h-16 w-16 rounded-3xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareHeart, { className: "h-8 w-8" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: "Rate Your Experience"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-md mx-auto",
						children: "You are using the offline-first PWA edition. Record your personal experience rating and feedback notes locally below."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSaveFeedback,
				className: "space-y-5 max-w-md mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-center gap-2",
						children: [
							1,
							2,
							3,
							4,
							5
						].map((star) => {
							const active = star <= rating;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setRating(star),
								"aria-label": `Rate ${star} out of 5 stars`,
								className: `h-12 w-12 rounded-2xl flex items-center justify-center transition active:scale-90 ${active ? "bg-accent-300 text-[#111311] shadow-sm" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#9BA399]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `h-6 w-6 ${active ? "fill-current" : ""}` })
							}, star);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "feedback-comment",
						className: "block text-xs font-semibold text-[#646A63] dark:text-[#9BA399] mb-2",
						children: "Feedback Notes (Saved locally on device)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "feedback-comment",
						rows: 4,
						value: comment,
						onChange: (e) => setComment(e.target.value),
						placeholder: "What do you like most, or what would make ALL IN ONE APP even better?",
						className: "w-full rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-sm text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] focus:outline-none focus:ring-2 focus:ring-accent-400 resize-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: rating === 0,
						className: "w-full min-h-[48px] rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-40 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Feedback Locally" })]
					}),
					saved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-xl bg-accent-100 dark:bg-accent-900 p-3 text-center text-xs font-bold text-accent-700 dark:text-accent-300",
						children: [
							"Thank you! Your ",
							rating,
							"-star feedback has been saved on your device."
						]
					})
				]
			})]
		})]
	});
};
// src/pages/profile/ResetAppPage.tsx
var ResetAppPage = ({ onResetSettings, onResetOnboarding, onClearAllAppData, onBack }) => {
	const [confirmType, setConfirmType] = (0, import_react.useState)(null);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const handleConfirm = async () => {
		const active = confirmType;
		setConfirmType(null);
		if (active === "settings") {
			onResetSettings();
			setStatusMessage("App settings reset to defaults (Light Mode, 12-Hour Clock).");
		} else if (active === "onboarding") onResetOnboarding();
		else if (active === "all") await onClearAllAppData();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Choose what you want to reset"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5 text-xs sm:text-sm font-semibold text-accent-700 dark:text-accent-300",
				children: statusMessage
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-11 w-11 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-accent-600 dark:text-accent-300 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: "Reset App Settings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Restores default Light Mode and 12-hour clock format. Your songs, notes, and profile remain intact."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmType("settings"),
							className: "min-h-[44px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold shrink-0 hover:opacity-90 transition",
							children: "Reset Settings"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
								children: "Reset Onboarding"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Shows the 3 welcome screens again on launch. Keeps all saved songs and notes safe."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmType("onboarding"),
							className: "min-h-[44px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-sm font-bold shrink-0 hover:opacity-90 transition",
							children: "Reset Onboarding"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-red-200 dark:border-red-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-11 w-11 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-extrabold text-red-600 dark:text-red-400",
								children: "Reset All App Data"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Permanently deletes all imported music, saved notes, activities, profile name, and photo from this device."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setConfirmType("all"),
							className: "min-h-[44px] px-5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset Everything" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: confirmType !== null,
				title: confirmType === "settings" ? "Reset App Settings?" : confirmType === "onboarding" ? "Reset Onboarding?" : "Reset All App Data?",
				description: confirmType === "settings" ? "Theme mode and clock format will return to their defaults." : confirmType === "onboarding" ? "You will be taken back to the 3 welcome slides. Your notes and music will not be deleted." : "Warning: This permanently deletes all locally stored notes, imported music, activity logs, and profile preferences.",
				confirmLabel: confirmType === "settings" ? "Reset Settings" : confirmType === "onboarding" ? "Reset Onboarding" : "Yes, Delete Everything",
				destructive: confirmType === "all",
				onConfirm: handleConfirm,
				onCancel: () => setConfirmType(null)
			})
		]
	});
};
// src/pages/profile/ShareAppPage.tsx
var ShareAppPage = ({ onBack }) => {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [shareNote, setShareNote] = (0, import_react.useState)("");
	const shareSummary = "ALL IN ONE APP — Everything You Need, In One Place: offline My Music, Notes, Fancy Text, Flashlight, Live Clock, QR Code, Typing Test, I LOVE PDF, Calculators & Private Vault.";
	const supportsWebShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
	const handleNativeShare = async () => {
		setShareNote("");
		try {
			await navigator.share({
				title: "ALL IN ONE APP",
				text: shareSummary
			});
			setShareNote("Shared successfully.");
		} catch (err) {
			if (err instanceof Error && err.name === "AbortError") return;
			handleCopyDetails();
		}
	};
	const handleCopyDetails = async () => {
		try {
			if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(shareSummary);
			else {
				const input = document.createElement("textarea");
				input.value = shareSummary;
				document.body.appendChild(input);
				input.select();
				document.execCommand("copy");
				document.body.removeChild(input);
			}
			setCopied(true);
			setShareNote("App details copied to clipboard.");
			window.setTimeout(() => setCopied(false), 2500);
		} catch {
			setShareNote("Unable to copy automatically.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
				children: "Invite friends to try ALL IN ONE APP"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onBack,
				className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] text-center space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto h-16 w-16 rounded-3xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-8 w-8" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: "Share ALL IN ONE APP"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-[#646A63] dark:text-[#9BA399] max-w-md mx-auto",
					children: "Share this offline-ready utility hub with friends and family so they can use all tools anytime without internet."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 text-xs font-semibold text-[#4B514A] dark:text-[#B8BFB6]",
					children: "ALL IN ONE APP · Offline Utility Suite (v1.0.0)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row items-center justify-center gap-3",
					children: [supportsWebShare && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleNativeShare,
						className: "w-full sm:w-auto min-h-[48px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share via Device" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCopyDetails,
						className: "w-full sm:w-auto min-h-[48px] px-6 rounded-2xl bg-[#111311] dark:bg-[#222721] text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition",
						children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-accent-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "Details Copied" : "Copy App Info" })]
					})]
				}),
				shareNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold text-accent-600 dark:text-accent-300",
					children: shareNote
				})
			]
		})]
	});
};
// src/pages/profile/StorageDataPage.tsx
var StorageDataPage = ({ notes, onDeleteNotesBatch, onClearAllAppData, onBack }) => {
	const { songs, deleteSong } = useAudioPlayer();
	const [selectedSongIds, setSelectedSongIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [selectedNoteIds, setSelectedNoteIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [storageEstimate, setStorageEstimate] = (0, import_react.useState)({
		supported: false,
		usedBytes: 0,
		quotaBytes: 0,
		songsBytes: 0
	});
	const [statusBanner, setStatusBanner] = (0, import_react.useState)("");
	const [dialogType, setDialogType] = (0, import_react.useState)(null);
	const bannerTimerRef = (0, import_react.useRef)(null);
	const loadStorageInfo = async () => {
		const stats = await dbService.getStorageStats();
		const hasNativeEstimate = typeof navigator !== "undefined" && !!navigator.storage?.estimate && stats.quotaBytes > 0;
		setStorageEstimate({
			supported: hasNativeEstimate,
			usedBytes: stats.usedBytes,
			quotaBytes: stats.quotaBytes,
			songsBytes: stats.songsBytes
		});
	};
	(0, import_react.useEffect)(() => {
		loadStorageInfo();
	}, [songs.length, notes.length]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (bannerTimerRef.current !== null) window.clearTimeout(bannerTimerRef.current);
		};
	}, []);
	const favouriteCount = songs.filter((s) => s.isFavorite).length;
	const toggleSongSelection = (id) => {
		setSelectedSongIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};
	const toggleNoteSelection = (id) => {
		setSelectedNoteIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};
	const handleConfirm = async () => {
		const active = dialogType;
		setDialogType(null);
		if (active === "clear-cache") {
			try {
				if ("caches" in window) {
					const removable = (await caches.keys()).filter((k) => !k.startsWith("workbox-precache") && k !== "aio-my-music-audio-v1");
					await Promise.all(removable.map((k) => caches.delete(k)));
				}
				setStatusBanner("Temporary cache cleared. Your offline app shell, saved notes, and music remain intact.");
			} catch {
				setStatusBanner("Browser cache API is unavailable in this environment.");
			}
			await loadStorageInfo();
		} else if (active === "delete-songs") {
			const ids = Array.from(selectedSongIds);
			for (const id of ids) await deleteSong(id);
			setSelectedSongIds(/* @__PURE__ */ new Set());
			setStatusBanner(`Deleted ${ids.length} selected ${ids.length === 1 ? "song" : "songs"}.`);
			await loadStorageInfo();
		} else if (active === "delete-notes") {
			const ids = Array.from(selectedNoteIds);
			await onDeleteNotesBatch(ids);
			setSelectedNoteIds(/* @__PURE__ */ new Set());
			setStatusBanner(`Deleted ${ids.length} selected ${ids.length === 1 ? "note" : "notes"}.`);
			await loadStorageInfo();
		} else if (active === "clear-all") await onClearAllAppData();
		if (bannerTimerRef.current !== null) window.clearTimeout(bannerTimerRef.current);
		bannerTimerRef.current = window.setTimeout(() => {
			bannerTimerRef.current = null;
			setStatusBanner("");
		}, 4e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Manage local notes, audio files, and browser cache"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			statusBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5 text-xs sm:text-sm font-semibold text-accent-700 dark:text-accent-300",
				children: statusBanner
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-accent-600 dark:text-accent-300" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
								children: notes.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Saved Notes"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "h-5 w-5 text-accent-600 dark:text-accent-300" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
								children: songs.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Imported Songs"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-5 w-5 text-rose-500" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
								children: favouriteCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399]",
								children: "Favourite Songs"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "h-5 w-5 text-sky-600 dark:text-sky-400" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
								children: storageEstimate.supported ? formatBytes(storageEstimate.usedBytes) : formatBytes(storageEstimate.songsBytes)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#646A63] dark:text-[#9BA399]",
								children: storageEstimate.supported ? "Estimated Browser Usage" : "Audio File Size"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: "Browser Storage Details"
						}), storageEstimate.supported ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]",
							children: [
								formatBytes(storageEstimate.usedBytes),
								" / ",
								formatBytes(storageEstimate.quotaBytes)
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-[#646A63] dark:text-[#9BA399]",
							children: "Total browser quota unavailable"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs leading-relaxed text-[#646A63] dark:text-[#9BA399]",
						children: storageEstimate.supported ? "Usage figures are browser-reported estimates via navigator.storage.estimate() and may include offline cached assets." : "This browser does not expose exact total storage estimates. Imported audio file sizes are calculated directly from stored files."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDialogType("clear-cache"),
						className: "min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:opacity-90 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear Cache" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [
							"Imported Music (",
							songs.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Select tracks to remove from IndexedDB"
					})] }), songs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedSongIds(selectedSongIds.size === songs.length ? /* @__PURE__ */ new Set() : new Set(songs.map((s) => s.id))),
							className: "min-h-[36px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]",
							children: selectedSongIds.size === songs.length ? "Deselect All" : "Select All"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: selectedSongIds.size === 0,
							onClick: () => setDialogType("delete-songs"),
							className: "min-h-[36px] px-3.5 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition",
							children: [
								"Delete Selected (",
								selectedSongIds.size,
								")"
							]
						})]
					})]
				}), songs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-xs text-[#646A63] dark:text-[#9BA399]",
					children: "No imported songs in local storage."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-56 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06]",
					children: songs.map((song) => {
						const checked = selectedSongIds.has(song.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => toggleSongSelection(song.id),
							className: "w-full py-2.5 flex items-center justify-between gap-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4 text-[#9BA399] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
										children: song.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
										children: song.artist
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399] shrink-0",
								children: formatBytes(song.size)
							})]
						}, song.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [
							"Saved Notes (",
							notes.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "Select notes to delete permanently"
					})] }), notes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedNoteIds(selectedNoteIds.size === notes.length ? /* @__PURE__ */ new Set() : new Set(notes.map((n) => n.id))),
							className: "min-h-[36px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]",
							children: selectedNoteIds.size === notes.length ? "Deselect All" : "Select All"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: selectedNoteIds.size === 0,
							onClick: () => setDialogType("delete-notes"),
							className: "min-h-[36px] px-3.5 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition",
							children: [
								"Delete Selected (",
								selectedNoteIds.size,
								")"
							]
						})]
					})]
				}), notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-xs text-[#646A63] dark:text-[#9BA399]",
					children: "No saved notes in local storage."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-56 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06]",
					children: notes.map((note) => {
						const checked = selectedNoteIds.has(note.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => toggleNoteSelection(note.id),
							className: "w-full py-2.5 flex items-center gap-3 text-left",
							children: [checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4 text-[#9BA399] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
									children: note.title || "Untitled Note"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#646A63] dark:text-[#9BA399] truncate",
									children: note.content || "Empty note"
								})]
							})]
						}, note.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-red-200/60 dark:border-red-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-extrabold text-red-600 dark:text-red-400",
					children: "Clear All App Data"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]",
					children: "Permanently deletes all imported music, notes, activities, and profile preferences."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setDialogType("clear-all"),
					className: "min-h-[44px] px-5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear All Data" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: dialogType !== null,
				title: dialogType === "clear-cache" ? "Clear App Cache?" : dialogType === "delete-songs" ? `Delete ${selectedSongIds.size} Selected Song(s)?` : dialogType === "delete-notes" ? `Delete ${selectedNoteIds.size} Selected Note(s)?` : "Clear All App Data?",
				description: dialogType === "clear-cache" ? "Cached static files will be cleared. Your saved notes and imported songs will NOT be deleted." : dialogType === "delete-songs" ? "Selected songs will be permanently removed from your offline library." : dialogType === "delete-notes" ? "Selected notes will be permanently deleted from your device." : "This will permanently erase all songs, notes, profile details, and preferences.",
				confirmLabel: dialogType === "clear-cache" ? "Clear Cache" : "Delete",
				destructive: dialogType !== "clear-cache",
				onConfirm: handleConfirm,
				onCancel: () => setDialogType(null)
			})
		]
	});
};
// src/pages/profile/TermsPage.tsx
var TERMS = [
	{
		title: "1. App Usage Rules",
		body: "ALL IN ONE APP is provided as a personal offline-first utility and entertainment application. You agree to use the Music Player, Notes, Flashlight, Live Clock, and States directory lawfully and only with audio files or content you have the right to store and play on your device."
	},
	{
		title: "2. User Responsibility",
		body: "You are responsible for managing the files and notes you store inside the app. Because ALL IN ONE APP does not maintain remote cloud backups, you should keep separate copies of important audio files or critical notes outside the browser."
	},
	{
		title: "3. Local Data Limitations",
		body: "All notes, imported audio tracks, and preferences reside inside your browser/device LocalStorage and IndexedDB. Clearing browser site data, uninstalling the app, switching browsers, or operating system storage cleanup can permanently remove locally stored items."
	},
	{
		title: "4. Device Compatibility",
		body: "Hardware-dependent features—such as rear camera LED flashlight control and specific audio codecs (MP3, WAV, M4A, AAC, OGG)—depend on your device hardware, operating system, and browser capabilities."
	},
	{
		title: "5. Feature Availability",
		body: "When hardware torch control is unavailable or permission is declined, the Flashlight module provides an adjustable white Screen Light fallback. Offline caching requires at least one initial load in a browser supporting Service Workers."
	},
	{
		title: "6. Disclaimer",
		body: "ALL IN ONE APP is provided \"as is\" without warranties of uninterrupted operation or permanent browser storage retention. To the extent permitted by applicable law, the developers are not liable for accidental data loss caused by browser cache clearing or device failures."
	}
];
var TermsPage = ({ onBack }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
					children: "Usage guidelines and local storage terms"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Profile" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex items-center gap-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: "Terms & Conditions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#646A63] dark:text-[#9BA399]",
					children: "ALL IN ONE APP · Version 1.0.0 · Last Updated November 20, 2026"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]",
				children: TERMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]",
						children: item.body
					})]
				}, item.title))
			})
		]
	});
};
// src/pages/SettingsPage.tsx
var SettingsPage = ({ themeMode, themeAccent, themeSoftness, clockFormat, onChangeThemeMode, onChangeThemeAccent, onChangeThemeSoftness, onChangeClockFormat, onResetSettings, onOpenResetApp }) => {
	const [colorTrayOpen, setColorTrayOpen] = (0, import_react.useState)(themeMode === "system");
	const [stats, setStats] = (0, import_react.useState)({
		usedBytes: 0,
		songsBytes: 0,
		songsCount: 0,
		notesCount: 0
	});
	const [cacheMessage, setCacheMessage] = (0, import_react.useState)("");
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const [vaultPerms, setVaultPerms] = (0, import_react.useState)(() => getVaultPermissions());
	const [notifPerm, setNotifPerm] = (0, import_react.useState)(() => getLocalNotificationPermission());
	const [cameraPerm, setCameraPerm] = (0, import_react.useState)("default");
	const [micPerm, setMicPerm] = (0, import_react.useState)("default");
	const [musicNotifReady, setMusicNotifReady] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("aio_music_notif_ready") === "true";
		} catch {
			return false;
		}
	});
	const [isAllowingAll, setIsAllowingAll] = (0, import_react.useState)(false);
	const [isNativeApp, setIsNativeApp] = (0, import_react.useState)(false);
	const [nativeSdkInt, setNativeSdkInt] = (0, import_react.useState)(void 0);
	const [notifBlockedInOs, setNotifBlockedInOs] = (0, import_react.useState)(false);
	const [permFeedback, setPermFeedback] = (0, import_react.useState)(null);
	const feedbackTimerRef = (0, import_react.useRef)(null);
	const cacheTimerRef = (0, import_react.useRef)(null);
	const showPermFeedback = (0, import_react.useCallback)((type, text) => {
		setPermFeedback({
			type,
			text
		});
		if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current);
		feedbackTimerRef.current = window.setTimeout(() => {
			feedbackTimerRef.current = null;
			setPermFeedback(null);
		}, 4500);
	}, []);
	const loadStats = () => {
		dbService.getStorageStats().then((s) => setStats({
			usedBytes: s.usedBytes,
			songsBytes: s.songsBytes,
			songsCount: s.songsCount,
			notesCount: s.notesCount
		}));
	};
	const syncNativePermsState = (0, import_react.useCallback)((nativeStatus) => {
		if (!nativeStatus?.isNative) return;
		setIsNativeApp(true);
		setNativeSdkInt(nativeStatus.sdkInt);
		setNotifBlockedInOs(nativeStatus.notificationsEnabledInOs === false);
		setNotifPerm(nativeStatus.notifications ? "granted" : "denied");
		if (nativeStatus.notifications) {
			setMusicNotifReady(true);
			try {
				localStorage.setItem("aio_music_notif_ready", "true");
			} catch {}
		}
		if (nativeStatus.camera) setCameraPerm("granted");
		if (nativeStatus.microphone) setMicPerm("granted");
		if (nativeStatus.media) {
			const updated = saveVaultPermissions({
				...getVaultPermissions(),
				photos: true,
				videos: true,
				allFiles: true,
				notificationsFallback: nativeStatus.notifications
			});
			setVaultPerms(updated);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		loadStats();
		let active = true;
		const refreshNative = () => {
			if (!active) return;
			const nativeInitial = getNativePermissionsStatus();
			if (nativeInitial?.isNative) syncNativePermsState(nativeInitial);
		};
		refreshNative();
		const onNativeResult = (ev) => {
			if (active && ev?.detail) syncNativePermsState(ev.detail);
		};
		window.addEventListener("aio-native-permissions-result", onNativeResult);
		window.addEventListener("focus", refreshNative);
		document.addEventListener("visibilitychange", refreshNative);
		const checkCamera = async () => {
			try {
				if (typeof navigator !== "undefined" && navigator.permissions?.query) {
					const res = await navigator.permissions.query({ name: "camera" });
					if (!active) return;
					if (res.state === "granted") setCameraPerm("granted");
					else if (res.state === "denied") setCameraPerm("denied");
					else setCameraPerm("default");
				}
			} catch {}
		};
		const checkMicrophone = async () => {
			try {
				if (typeof navigator !== "undefined" && navigator.permissions?.query) {
					const res = await navigator.permissions.query({ name: "microphone" });
					if (!active) return;
					if (res.state === "granted") setMicPerm("granted");
					else if (res.state === "denied") setMicPerm("denied");
					else setMicPerm("default");
				}
			} catch {}
		};
		checkCamera();
		checkMicrophone();
		return () => {
			active = false;
			window.removeEventListener("aio-native-permissions-result", onNativeResult);
			window.removeEventListener("focus", refreshNative);
			document.removeEventListener("visibilitychange", refreshNative);
			if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current);
			if (cacheTimerRef.current !== null) window.clearTimeout(cacheTimerRef.current);
		};
	}, [syncNativePermsState]);
	const handleAllowNotifications = async (silent = false) => {
		const nativeNow = getNativePermissionsStatus();
		if (nativeNow?.isNative) {
			if (nativeNow.notificationsEnabledInOs === false || (nativeNow.sdkInt ?? 33) < 33 && !nativeNow.notifications) {
				openNativeNotificationSettings();
				if (!silent) showPermFeedback("warning", "Enable notifications inside Android App Notification Settings, then return to this screen.");
				return false;
			}
			const res = await requestNativeAllPermissions();
			syncNativePermsState(res);
			if (res?.notifications) {
				if (!silent) {
					sendLocalDeviceNotification("ALL IN ONE APP", "Alarms, Timers & Music Player notifications are active!", "aio-settings-notif-allowed");
					showPermFeedback("success", "Alarms & Notifications allowed! Alarm and Music Player bar notifications are active.");
				}
				return true;
			}
			openNativeNotificationSettings();
			return false;
		}
		const current = getLocalNotificationPermission();
		let finalPerm = current;
		if (current !== "granted" && current !== "unsupported") finalPerm = await requestLocalNotificationPermission();
		setNotifPerm(finalPerm);
		const nextVault = saveVaultPermissions({
			...getVaultPermissions(),
			notificationsFallback: finalPerm === "granted" || finalPerm === "unsupported"
		});
		setVaultPerms(nextVault);
		if (finalPerm === "granted") {
			if (!silent) {
				sendLocalDeviceNotification("ALL IN ONE APP", "Alarms & Notifications permission allowed!", "aio-settings-notif-allowed");
				showPermFeedback("success", "Alarms & Notifications permission allowed! Alarm and timer alerts are now active.");
			}
			return true;
		}
		if (finalPerm === "unsupported") {
			if (!silent) showPermFeedback("success", "Alarms & in-app notifications enabled for this device!");
			return true;
		}
		if (!silent) showPermFeedback("warning", "Notifications are blocked by browser/device settings. Enable notifications in site or app settings.");
		return false;
	};
	const handleAllowMusicNotif = async (silent = false) => {
		try {
			localStorage.setItem("aio_music_notif_ready", "true");
		} catch {}
		preloadAppLogoDataUrl();
		if (typeof navigator !== "undefined" && "mediaSession" in navigator && !getActiveMediaOwner()) try {
			navigator.mediaSession.metadata = new MediaMetadata({
				title: "ALL IN ONE APP",
				artist: "Offline Music Player Ready · ALL IN ONE APP",
				album: "ALL IN ONE APP",
				artwork: buildMediaArtwork()
			});
		} catch {}
		setMusicNotifReady(true);
		if (!silent) showPermFeedback("success", "Music Player Notification permission allowed! App name & icon will display during playback.");
		return true;
	};
	const handleAllowCamera = async (silent = false) => {
		const nativeNow = getNativePermissionsStatus();
		if (nativeNow?.isNative) {
			if (nativeNow.camera) {
				setCameraPerm("granted");
				return true;
			}
			const res = await requestNativeAllPermissions();
			syncNativePermsState(res);
			if (res?.camera) {
				if (!silent) showPermFeedback("success", "Camera & Torch permission allowed! Flashlight & QR Scanner are ready.");
				return true;
			}
		}
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setCameraPerm("denied");
			if (!silent) showPermFeedback("warning", "Camera hardware is not accessible in this browser or device.");
			return false;
		}
		try {
			(await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })).getTracks().forEach((t) => t.stop());
			setCameraPerm("granted");
			if (!silent) showPermFeedback("success", "Camera & Torch permission allowed! Flashlight & QR Scanner are ready.");
			return true;
		} catch {
			try {
				(await navigator.mediaDevices.getUserMedia({ video: true })).getTracks().forEach((t) => t.stop());
				setCameraPerm("granted");
				if (!silent) showPermFeedback("success", "Camera & Torch permission allowed! Flashlight & QR Scanner are ready.");
				return true;
			} catch {
				setCameraPerm("denied");
				if (!silent) showPermFeedback("warning", "Camera permission was denied or unavailable. Please allow camera access in device settings.");
				return false;
			}
		}
	};
	const handleAllowMicrophone = async (silent = false) => {
		const nativeNow = getNativePermissionsStatus();
		if (nativeNow?.isNative) {
			if (nativeNow.microphone) {
				setMicPerm("granted");
				if (!silent) showPermFeedback("success", "Microphone permission allowed! Voice Recorder Pro is ready.");
				return true;
			}
			const res = await requestNativeMicrophonePermission();
			syncNativePermsState(res);
			if (res?.microphone) {
				setMicPerm("granted");
				if (!silent) showPermFeedback("success", "Microphone permission allowed! Voice Recorder Pro is ready.");
				return true;
			}
			setMicPerm("denied");
			if (!silent) showPermFeedback("warning", "Microphone permission is disabled in Android settings. Tap App Settings below to enable Microphone.");
			return false;
		}
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setMicPerm("denied");
			if (!silent) showPermFeedback("warning", "Microphone hardware is not accessible in this browser or device.");
			return false;
		}
		try {
			(await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach((t) => t.stop());
			setMicPerm("granted");
			if (!silent) showPermFeedback("success", "Microphone permission allowed! Voice Recorder Pro is ready.");
			return true;
		} catch {
			setMicPerm("denied");
			if (!silent) showPermFeedback("warning", "Microphone permission was denied. Please allow Microphone access in browser or device settings.");
			return false;
		}
	};
	const handleAllowVaultPermission = async (field, label, silent = false) => {
		const nativeNow = getNativePermissionsStatus();
		if (nativeNow?.isNative && !nativeNow.media) {
			const res = await requestNativeAllPermissions();
			syncNativePermsState(res);
		}
		try {
			if (typeof navigator !== "undefined" && navigator.storage?.persist) await navigator.storage.persist();
		} catch {}
		const updated = saveVaultPermissions({
			...getVaultPermissions(),
			[field]: true
		});
		setVaultPerms(updated);
		if (!silent) showPermFeedback("success", `${label} permission allowed and saved!`);
		return true;
	};
	const handleAllowAllPermissions = async () => {
		if (isAllowingAll) return;
		setIsAllowingAll(true);
		try {
			if (getNativePermissionsStatus()?.isNative) {
				const res = await requestNativeAllPermissions();
				syncNativePermsState(res);
				await handleAllowMusicNotif(true);
				const nextVault = saveVaultPermissions({
					...getVaultPermissions(),
					photos: true,
					videos: true,
					allFiles: true,
					notificationsFallback: Boolean(res?.notifications)
				});
				setVaultPerms(nextVault);
				if (res?.notifications && res?.camera && res?.microphone && res?.media) {
					sendLocalDeviceNotification("ALL IN ONE APP", "All permissions are active! Alarms, Music, Camera, Microphone & Downloads ready.", "aio-settings-all-allowed");
					showPermFeedback("success", "All 7 permissions allowed! Alarms, Music controls, Camera, Microphone & Downloads are active.");
				} else showPermFeedback("warning", res?.notificationsEnabledInOs === false ? "Notifications are turned off in Android system settings. Tap Notification Settings below to enable them." : "Permissions updated! Tap Allow on any pending item above.");
				return;
			}
			const nOk = await handleAllowNotifications(true);
			await handleAllowMusicNotif(true);
			try {
				if (typeof navigator !== "undefined" && navigator.storage?.persist) await navigator.storage.persist();
			} catch {}
			const nextVault = saveVaultPermissions({
				...getVaultPermissions(),
				photos: true,
				videos: true,
				allFiles: true,
				notificationsFallback: nOk
			});
			setVaultPerms(nextVault);
			const cOk = await handleAllowCamera(true);
			const mOk = await handleAllowMicrophone(true);
			if (nOk && cOk && mOk) {
				sendLocalDeviceNotification("ALL IN ONE APP", "All app permissions are now allowed.", "aio-settings-all-allowed");
				showPermFeedback("success", "All 7 permissions allowed! Alarms, Music controls, Camera, Microphone, Photos, Videos & Files are active.");
			} else showPermFeedback("warning", "Storage & Media permissions allowed. Check device/browser settings for any blocked Notification, Camera, or Microphone prompt.");
		} finally {
			setIsAllowingAll(false);
		}
	};
	const permissionItems = [
		{
			id: "notifications",
			title: "Alarms & Notifications",
			description: "Alarm Clock alerts, Timers & local reminders",
			allowed: isNativeApp ? notifPerm === "granted" && !notifBlockedInOs : isNotificationPermissionAllowed(vaultPerms),
			blocked: notifPerm === "denied",
			Icon: BellRing,
			onAllow: () => void handleAllowNotifications(false)
		},
		{
			id: "music-notif",
			title: "Music Player Notification",
			description: "Show ALL IN ONE APP name & icon in notification bar",
			allowed: musicNotifReady,
			Icon: Music2,
			onAllow: () => void handleAllowMusicNotif(false)
		},
		{
			id: "camera",
			title: "Camera & Torch",
			description: "Hardware Flashlight LED & offline QR Code Scanner",
			allowed: cameraPerm === "granted",
			blocked: cameraPerm === "denied",
			Icon: Camera,
			onAllow: () => void handleAllowCamera(false)
		},
		{
			id: "microphone",
			title: "Microphone (Voice Pro)",
			description: "Record audio & apply offline noise reduction",
			allowed: micPerm === "granted",
			blocked: micPerm === "denied",
			Icon: Mic,
			onAllow: () => void handleAllowMicrophone(false)
		},
		{
			id: "photos",
			title: "Photos & Images",
			description: "Private Vault gallery & I LOVE PDF image converter",
			allowed: vaultPerms.photos,
			Icon: Image$1,
			onAllow: () => void handleAllowVaultPermission("photos", "Photos & Images", false)
		},
		{
			id: "videos",
			title: "Videos Access",
			description: "Private Vault encrypted offline video storage",
			allowed: vaultPerms.videos,
			Icon: Video,
			onAllow: () => void handleAllowVaultPermission("videos", "Videos", false)
		},
		{
			id: "files",
			title: "All Files & Storage",
			description: "Offline Music import, PDF exports & persistent storage",
			allowed: vaultPerms.allFiles,
			Icon: FolderOpen,
			onAllow: () => void handleAllowVaultPermission("allFiles", "All Files & Storage", false)
		}
	];
	const allowedCount = permissionItems.filter((item) => item.allowed).length;
	const allPermissionsAllowed = allowedCount === permissionItems.length;
	const handleClearCache = async () => {
		try {
			if ("caches" in window) {
				const removable = (await caches.keys()).filter((k) => !k.startsWith("workbox-precache") && k !== "aio-my-music-audio-v1");
				await Promise.all(removable.map((k) => caches.delete(k)));
			}
			setCacheMessage("Temporary cache cleared. Your offline app shell, songs, and notes were kept safe.");
			loadStats();
		} catch {
			setCacheMessage("Could not access browser cache storage.");
		}
		if (cacheTimerRef.current !== null) window.clearTimeout(cacheTimerRef.current);
		cacheTimerRef.current = window.setTimeout(() => {
			cacheTimerRef.current = null;
			setCacheMessage("");
		}, 4e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-[#646A63] dark:text-[#9BA399]",
				children: "Appearance, clock format, storage management, and offline controls"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "card" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Appearance" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3.5 grid grid-cols-3 gap-2.5",
						children: [
							{
								id: "light",
								label: "Light Mode"
							},
							{
								id: "dark",
								label: "Dark Mode"
							},
							{
								id: "system",
								label: "System"
							}
						].map((item) => {
							const active = themeMode === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (item.id === "system") {
										if (themeMode === "system") setColorTrayOpen((v) => !v);
										else {
											onChangeThemeMode("system");
											setColorTrayOpen(true);
										}
									} else {
										onChangeThemeMode(item.id);
										setColorTrayOpen(false);
									}
								},
								className: `min-h-[44px] px-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${active ? "bg-accent-300 text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
								children: [item.id === "dark" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SystemThemeColorTray, {
						open: colorTrayOpen || themeMode === "system",
						themeAccent,
						themeSoftness,
						onChangeThemeAccent,
						onChangeThemeSoftness
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clock Format" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3.5 grid grid-cols-2 gap-2.5",
					children: [{
						id: "12h",
						label: "12-Hour (AM / PM)"
					}, {
						id: "24h",
						label: "24-Hour"
					}].map((item) => {
						const active = clockFormat === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onChangeClockFormat(item.id),
							className: `min-h-[44px] px-3 rounded-2xl text-xs sm:text-sm font-bold transition ${active ? "bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311]" : "bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]"}`,
							children: item.label
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "App Permissions" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-mono-tabular font-bold text-accent-600 dark:text-accent-300",
							children: [
								allowedCount,
								" of ",
								permissionItems.length,
								" Allowed"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#646A63] dark:text-[#9BA399]",
						children: "View every permission status below — both Allowed and Not Allowed — and grant access anytime."
					}),
					permFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "status",
						className: `rounded-2xl p-3.5 text-xs font-bold flex items-start gap-2.5 ${permFeedback.type === "success" ? "bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300" : "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300"}`,
						children: [permFeedback.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: permFeedback.text })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: permissionItems.map((item) => {
							const Icon = item.Icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate",
												children: item.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-[11px] font-bold ${item.allowed ? "text-accent-700 dark:text-accent-300" : item.blocked ? "text-rose-600 dark:text-rose-400" : "text-amber-700 dark:text-amber-300"}`,
												children: ["· ", item.allowed ? "Allowed" : item.blocked ? "Blocked" : "Not Allowed"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] sm:text-xs text-[#646A63] dark:text-[#9BA399] truncate",
											children: item.description
										})]
									})]
								}), item.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "shrink-0 inline-flex items-center gap-1 rounded-xl bg-accent-100 dark:bg-accent-900 px-3 py-1.5 text-xs font-bold text-accent-700 dark:text-accent-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Allowed" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: item.onAllow,
									className: `shrink-0 min-h-[36px] px-3.5 rounded-xl text-xs font-bold transition active:scale-95 cursor-pointer ${item.blocked ? "bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300" : "bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] hover:opacity-90"}`,
									children: item.blocked ? "Retry Allow" : "Allow"
								})]
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: isAllowingAll,
						onClick: () => void handleAllowAllPermissions(),
						className: "w-full min-h-[48px] rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-70 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition active:scale-[0.98] cursor-pointer",
						children: isAllowingAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Allowing All Permissions..." })] }) : allPermissionsAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Permissions Allowed (Re-verify)" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Allow All Permissions" })] })
					}),
					isNativeApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex flex-wrap items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] leading-snug text-[#646A63] dark:text-[#9BA399] flex-1 min-w-[180px]",
							children: nativeSdkInt !== void 0 && nativeSdkInt < 33 ? "Android 12 & below: OS \"App permissions\" lists Camera, Microphone & Storage. Notifications live under Notif Settings." : "Open Android Settings to manage Microphone, Camera, Storage or Notification channels."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openNativeAppPermissionsSettings(),
								className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-accent-300 shadow-xs hover:opacity-90 cursor-pointer",
								children: "App Settings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openNativeNotificationSettings(),
								className: "min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-accent-300 shadow-xs hover:opacity-90 cursor-pointer",
								children: "Notif Settings"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Storage Management" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[#646A63] dark:text-[#9BA399]",
								children: "Total Storage Used"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
								children: formatBytes(stats.usedBytes)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[#646A63] dark:text-[#9BA399]",
								children: [
									"Audio Files (",
									stats.songsCount,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]",
								children: formatBytes(stats.songsBytes)
							})]
						})]
					}),
					cacheMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl bg-accent-100 dark:bg-accent-900 p-3 text-xs font-semibold text-accent-700 dark:text-accent-300",
						children: cacheMessage
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-2.5 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleClearCache,
								className: "flex-1 min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear Cache" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setConfirmReset(true),
								className: "flex-1 min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset App Settings" })]
							}),
							onOpenResetApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenResetApp,
								className: "flex-1 min-h-[44px] px-4 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset App" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "App Information" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs space-y-1.5 text-[#646A63] dark:text-[#9BA399]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#111311] dark:text-[#F4F6F3]",
								children: "App Name:"
							}), " ALL IN ONE APP"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#111311] dark:text-[#F4F6F3]",
								children: "Version:"
							}), " 1.0.0 (Offline-First PWA)"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#111311] dark:text-[#F4F6F3]",
									children: "Saved Items:"
								}),
								" ",
								stats.notesCount,
								" notes · ",
								stats.songsCount,
								" audio files"
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 border-t border-black/[0.06] dark:border-white/[0.08]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-4 w-4 text-accent-600 dark:text-accent-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Privacy Policy" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs leading-relaxed text-[#646A63] dark:text-[#9BA399]",
							children: "We respect your privacy completely. No accounts, analytics trackers, telemetry, or cloud uploads are used. All imported music, notes, profile details, and preferences reside strictly inside your browser's local IndexedDB and LocalStorage."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeveloperCredit, { className: "pt-3 border-t border-black/[0.06] dark:border-white/[0.08]" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: confirmReset,
				title: "Reset App Settings?",
				description: "Theme mode will be reset to Light and clock format to 12-hour. Your songs, notes, and user name will remain intact.",
				confirmLabel: "Reset Settings",
				destructive: false,
				onConfirm: () => {
					onResetSettings();
					setConfirmReset(false);
				},
				onCancel: () => setConfirmReset(false)
			})
		]
	});
};
export { Share2 as A, ArrowRight as B, WifiOff as C, Sun as D, Trees as E, Flashlight as F, FileType2 as I, Compass as L, Moon as M, Mic as N, Sparkles as O, MapPin as P, Camera as R, Wifi as S, UserCheck as T, AlarmClock as V, DeveloperCredit as _, ResetAppPage as a, PWAInstallButton as b, PrivacyPolicyPage as c, EditProfilePage as d, DownloadAppPage as f, getInstalledAppVersion as g, checkForOnlineAppUpdate as h, ShareAppPage as i, QrCode as j, Smartphone as k, HowToUsePage as l, AboutAppPage as m, TermsPage as n, RateAppPage as o, AppVersionPage as p, StorageDataPage as r, preferencesService as s, SettingsPage as t, FaqPage as u, ProfilePage as v, User as w, useOnlineStatus as x, getThemeAccentTokens as y, Calculator as z };
