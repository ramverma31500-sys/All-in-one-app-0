import { a as __toESM, r as __exportAll, t as __commonJSMin } from "./rolldown-runtime-DQp2zzRu.js";
import { _ as require_es_string_match, a as require_es_string_includes, c as require_raf, d as require_es_array_reduce, f as _defineProperty, g as require_es_string_replace, h as require_es_string_starts_with, i as require_es_array_reverse, l as require_es_string_split, m as require_es_array_iterator, n as require_es_regexp_to_string, o as require_es_array_index_of, p as require_web_dom_collections_iterator, r as _, s as require_es_string_trim, u as require_es_string_ends_with, v as _asyncToGenerator, y as require_es_promise } from "./vendor-misc-BcAR5FoB.js";
// node_modules/rgbcolor/index.js
var require_rgbcolor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = function(color_string) {
		this.ok = false;
		this.alpha = 1;
		if (color_string.charAt(0) == "#") color_string = color_string.substr(1, 6);
		color_string = color_string.replace(/ /g, "");
		color_string = color_string.toLowerCase();
		var simple_colors = {
			aliceblue: "f0f8ff",
			antiquewhite: "faebd7",
			aqua: "00ffff",
			aquamarine: "7fffd4",
			azure: "f0ffff",
			beige: "f5f5dc",
			bisque: "ffe4c4",
			black: "000000",
			blanchedalmond: "ffebcd",
			blue: "0000ff",
			blueviolet: "8a2be2",
			brown: "a52a2a",
			burlywood: "deb887",
			cadetblue: "5f9ea0",
			chartreuse: "7fff00",
			chocolate: "d2691e",
			coral: "ff7f50",
			cornflowerblue: "6495ed",
			cornsilk: "fff8dc",
			crimson: "dc143c",
			cyan: "00ffff",
			darkblue: "00008b",
			darkcyan: "008b8b",
			darkgoldenrod: "b8860b",
			darkgray: "a9a9a9",
			darkgreen: "006400",
			darkkhaki: "bdb76b",
			darkmagenta: "8b008b",
			darkolivegreen: "556b2f",
			darkorange: "ff8c00",
			darkorchid: "9932cc",
			darkred: "8b0000",
			darksalmon: "e9967a",
			darkseagreen: "8fbc8f",
			darkslateblue: "483d8b",
			darkslategray: "2f4f4f",
			darkturquoise: "00ced1",
			darkviolet: "9400d3",
			deeppink: "ff1493",
			deepskyblue: "00bfff",
			dimgray: "696969",
			dodgerblue: "1e90ff",
			feldspar: "d19275",
			firebrick: "b22222",
			floralwhite: "fffaf0",
			forestgreen: "228b22",
			fuchsia: "ff00ff",
			gainsboro: "dcdcdc",
			ghostwhite: "f8f8ff",
			gold: "ffd700",
			goldenrod: "daa520",
			gray: "808080",
			green: "008000",
			greenyellow: "adff2f",
			honeydew: "f0fff0",
			hotpink: "ff69b4",
			indianred: "cd5c5c",
			indigo: "4b0082",
			ivory: "fffff0",
			khaki: "f0e68c",
			lavender: "e6e6fa",
			lavenderblush: "fff0f5",
			lawngreen: "7cfc00",
			lemonchiffon: "fffacd",
			lightblue: "add8e6",
			lightcoral: "f08080",
			lightcyan: "e0ffff",
			lightgoldenrodyellow: "fafad2",
			lightgrey: "d3d3d3",
			lightgreen: "90ee90",
			lightpink: "ffb6c1",
			lightsalmon: "ffa07a",
			lightseagreen: "20b2aa",
			lightskyblue: "87cefa",
			lightslateblue: "8470ff",
			lightslategray: "778899",
			lightsteelblue: "b0c4de",
			lightyellow: "ffffe0",
			lime: "00ff00",
			limegreen: "32cd32",
			linen: "faf0e6",
			magenta: "ff00ff",
			maroon: "800000",
			mediumaquamarine: "66cdaa",
			mediumblue: "0000cd",
			mediumorchid: "ba55d3",
			mediumpurple: "9370d8",
			mediumseagreen: "3cb371",
			mediumslateblue: "7b68ee",
			mediumspringgreen: "00fa9a",
			mediumturquoise: "48d1cc",
			mediumvioletred: "c71585",
			midnightblue: "191970",
			mintcream: "f5fffa",
			mistyrose: "ffe4e1",
			moccasin: "ffe4b5",
			navajowhite: "ffdead",
			navy: "000080",
			oldlace: "fdf5e6",
			olive: "808000",
			olivedrab: "6b8e23",
			orange: "ffa500",
			orangered: "ff4500",
			orchid: "da70d6",
			palegoldenrod: "eee8aa",
			palegreen: "98fb98",
			paleturquoise: "afeeee",
			palevioletred: "d87093",
			papayawhip: "ffefd5",
			peachpuff: "ffdab9",
			peru: "cd853f",
			pink: "ffc0cb",
			plum: "dda0dd",
			powderblue: "b0e0e6",
			purple: "800080",
			rebeccapurple: "663399",
			red: "ff0000",
			rosybrown: "bc8f8f",
			royalblue: "4169e1",
			saddlebrown: "8b4513",
			salmon: "fa8072",
			sandybrown: "f4a460",
			seagreen: "2e8b57",
			seashell: "fff5ee",
			sienna: "a0522d",
			silver: "c0c0c0",
			skyblue: "87ceeb",
			slateblue: "6a5acd",
			slategray: "708090",
			snow: "fffafa",
			springgreen: "00ff7f",
			steelblue: "4682b4",
			tan: "d2b48c",
			teal: "008080",
			thistle: "d8bfd8",
			tomato: "ff6347",
			turquoise: "40e0d0",
			violet: "ee82ee",
			violetred: "d02090",
			wheat: "f5deb3",
			white: "ffffff",
			whitesmoke: "f5f5f5",
			yellow: "ffff00",
			yellowgreen: "9acd32"
		};
		color_string = simple_colors[color_string] || color_string;
		var color_defs = [
			{
				re: /^rgba\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3}),\s*((?:\d?\.)?\d)\)$/,
				example: ["rgba(123, 234, 45, 0.8)", "rgba(255,234,245,1.0)"],
				process: function(bits) {
					return [
						parseInt(bits[1]),
						parseInt(bits[2]),
						parseInt(bits[3]),
						parseFloat(bits[4])
					];
				}
			},
			{
				re: /^rgb\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})\)$/,
				example: ["rgb(123, 234, 45)", "rgb(255,234,245)"],
				process: function(bits) {
					return [
						parseInt(bits[1]),
						parseInt(bits[2]),
						parseInt(bits[3])
					];
				}
			},
			{
				re: /^([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
				example: ["#00ff00", "336699"],
				process: function(bits) {
					return [
						parseInt(bits[1], 16),
						parseInt(bits[2], 16),
						parseInt(bits[3], 16)
					];
				}
			},
			{
				re: /^([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
				example: ["#fb0", "f0f"],
				process: function(bits) {
					return [
						parseInt(bits[1] + bits[1], 16),
						parseInt(bits[2] + bits[2], 16),
						parseInt(bits[3] + bits[3], 16)
					];
				}
			}
		];
		for (var i = 0; i < color_defs.length; i++) {
			var re = color_defs[i].re;
			var processor = color_defs[i].process;
			var bits = re.exec(color_string);
			if (bits) {
				var channels = processor(bits);
				this.r = channels[0];
				this.g = channels[1];
				this.b = channels[2];
				if (channels.length > 3) this.alpha = channels[3];
				this.ok = true;
			}
		}
		this.r = this.r < 0 || isNaN(this.r) ? 0 : this.r > 255 ? 255 : this.r;
		this.g = this.g < 0 || isNaN(this.g) ? 0 : this.g > 255 ? 255 : this.g;
		this.b = this.b < 0 || isNaN(this.b) ? 0 : this.b > 255 ? 255 : this.b;
		this.alpha = this.alpha < 0 ? 0 : this.alpha > 1 || isNaN(this.alpha) ? 1 : this.alpha;
		this.toRGB = function() {
			return "rgb(" + this.r + ", " + this.g + ", " + this.b + ")";
		};
		this.toRGBA = function() {
			return "rgba(" + this.r + ", " + this.g + ", " + this.b + ", " + this.alpha + ")";
		};
		this.toHex = function() {
			var r = this.r.toString(16);
			var g = this.g.toString(16);
			var b = this.b.toString(16);
			if (r.length == 1) r = "0" + r;
			if (g.length == 1) g = "0" + g;
			if (b.length == 1) b = "0" + b;
			return "#" + r + g + b;
		};
		this.getHelpXML = function() {
			var examples = new Array();
			for (var i = 0; i < color_defs.length; i++) {
				var example = color_defs[i].example;
				for (var j = 0; j < example.length; j++) examples[examples.length] = example[j];
			}
			for (var sc in simple_colors) examples[examples.length] = sc;
			var xml = document.createElement("ul");
			xml.setAttribute("id", "rgbcolor-examples");
			for (var i = 0; i < examples.length; i++) try {
				var list_item = document.createElement("li");
				var list_color = new RGBColor(examples[i]);
				var example_div = document.createElement("div");
				example_div.style.cssText = "margin: 3px; border: 1px solid black; background:" + list_color.toHex() + "; color:" + list_color.toHex();
				example_div.appendChild(document.createTextNode("test"));
				var list_item_value = document.createTextNode(" " + examples[i] + " -> " + list_color.toRGB() + " -> " + list_color.toHex());
				list_item.appendChild(example_div);
				list_item.appendChild(list_item_value);
				xml.appendChild(list_item);
			} catch (e) {}
			return xml;
		};
	};
}));
require_es_promise();
require_es_string_match();
require_es_string_replace();
require_es_string_starts_with();
require_es_array_iterator();
require_web_dom_collections_iterator();
require_es_array_reduce();
require_es_string_ends_with();
require_es_string_split();
var import_raf = /* @__PURE__ */ __toESM(require_raf(), 1);
require_es_string_trim();
var import_rgbcolor = /* @__PURE__ */ __toESM(require_rgbcolor(), 1);
require_es_array_index_of();
require_es_string_includes();
require_es_array_reverse();
require_es_regexp_to_string();
function _typeof(obj) {
	"@babel/helpers - typeof";
	if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") _typeof = function(obj) {
		return typeof obj;
	};
	else _typeof = function(obj) {
		return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
	};
	return _typeof(obj);
}
function _classCallCheck(instance, Constructor) {
	if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
}
/**
* StackBlur - a fast almost Gaussian Blur For Canvas
*
* In case you find this class useful - especially in commercial projects -
* I am not totally unhappy for a small donation to my PayPal account
* mario@quasimondo.de
*
* Or support me on flattr:
* {@link https://flattr.com/thing/72791/StackBlur-a-fast-almost-Gaussian-Blur-Effect-for-CanvasJavascript}.
*
* @module StackBlur
* @author Mario Klingemann
* Contact: mario@quasimondo.com
* Website: {@link http://www.quasimondo.com/StackBlurForCanvas/StackBlurDemo.html}
* Twitter: @quasimondo
*
* @copyright (c) 2010 Mario Klingemann
*
* Permission is hereby granted, free of charge, to any person
* obtaining a copy of this software and associated documentation
* files (the "Software"), to deal in the Software without
* restriction, including without limitation the rights to use,
* copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the
* Software is furnished to do so, subject to the following
* conditions:
*
* The above copyright notice and this permission notice shall be
* included in all copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
* EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
* OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
* NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
* HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
* WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
* FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
* OTHER DEALINGS IN THE SOFTWARE.
*/
var mulTable = [
	512,
	512,
	456,
	512,
	328,
	456,
	335,
	512,
	405,
	328,
	271,
	456,
	388,
	335,
	292,
	512,
	454,
	405,
	364,
	328,
	298,
	271,
	496,
	456,
	420,
	388,
	360,
	335,
	312,
	292,
	273,
	512,
	482,
	454,
	428,
	405,
	383,
	364,
	345,
	328,
	312,
	298,
	284,
	271,
	259,
	496,
	475,
	456,
	437,
	420,
	404,
	388,
	374,
	360,
	347,
	335,
	323,
	312,
	302,
	292,
	282,
	273,
	265,
	512,
	497,
	482,
	468,
	454,
	441,
	428,
	417,
	405,
	394,
	383,
	373,
	364,
	354,
	345,
	337,
	328,
	320,
	312,
	305,
	298,
	291,
	284,
	278,
	271,
	265,
	259,
	507,
	496,
	485,
	475,
	465,
	456,
	446,
	437,
	428,
	420,
	412,
	404,
	396,
	388,
	381,
	374,
	367,
	360,
	354,
	347,
	341,
	335,
	329,
	323,
	318,
	312,
	307,
	302,
	297,
	292,
	287,
	282,
	278,
	273,
	269,
	265,
	261,
	512,
	505,
	497,
	489,
	482,
	475,
	468,
	461,
	454,
	447,
	441,
	435,
	428,
	422,
	417,
	411,
	405,
	399,
	394,
	389,
	383,
	378,
	373,
	368,
	364,
	359,
	354,
	350,
	345,
	341,
	337,
	332,
	328,
	324,
	320,
	316,
	312,
	309,
	305,
	301,
	298,
	294,
	291,
	287,
	284,
	281,
	278,
	274,
	271,
	268,
	265,
	262,
	259,
	257,
	507,
	501,
	496,
	491,
	485,
	480,
	475,
	470,
	465,
	460,
	456,
	451,
	446,
	442,
	437,
	433,
	428,
	424,
	420,
	416,
	412,
	408,
	404,
	400,
	396,
	392,
	388,
	385,
	381,
	377,
	374,
	370,
	367,
	363,
	360,
	357,
	354,
	350,
	347,
	344,
	341,
	338,
	335,
	332,
	329,
	326,
	323,
	320,
	318,
	315,
	312,
	310,
	307,
	304,
	302,
	299,
	297,
	294,
	292,
	289,
	287,
	285,
	282,
	280,
	278,
	275,
	273,
	271,
	269,
	267,
	265,
	263,
	261,
	259
];
var shgTable = [
	9,
	11,
	12,
	13,
	13,
	14,
	14,
	15,
	15,
	15,
	15,
	16,
	16,
	16,
	16,
	17,
	17,
	17,
	17,
	17,
	17,
	17,
	18,
	18,
	18,
	18,
	18,
	18,
	18,
	18,
	18,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24
];
/**
* @param {string|HTMLCanvasElement} canvas
* @param {Integer} topX
* @param {Integer} topY
* @param {Integer} width
* @param {Integer} height
* @throws {Error|TypeError}
* @returns {ImageData} See {@link https://html.spec.whatwg.org/multipage/canvas.html#imagedata}
*/
function getImageDataFromCanvas(canvas, topX, topY, width, height) {
	if (typeof canvas === "string") canvas = document.getElementById(canvas);
	if (!canvas || _typeof(canvas) !== "object" || !("getContext" in canvas)) throw new TypeError("Expecting canvas with `getContext` method in processCanvasRGB(A) calls!");
	var context = canvas.getContext("2d");
	try {
		return context.getImageData(topX, topY, width, height);
	} catch (e) {
		throw new Error("unable to access image data: " + e);
	}
}
/**
* @param {HTMLCanvasElement} canvas
* @param {Integer} topX
* @param {Integer} topY
* @param {Integer} width
* @param {Integer} height
* @param {Float} radius
* @returns {undefined}
*/
function processCanvasRGBA(canvas, topX, topY, width, height, radius) {
	if (isNaN(radius) || radius < 1) return;
	radius |= 0;
	var imageData = getImageDataFromCanvas(canvas, topX, topY, width, height);
	imageData = processImageDataRGBA(imageData, topX, topY, width, height, radius);
	canvas.getContext("2d").putImageData(imageData, topX, topY);
}
/**
* @param {ImageData} imageData
* @param {Integer} topX
* @param {Integer} topY
* @param {Integer} width
* @param {Integer} height
* @param {Float} radius
* @returns {ImageData}
*/
function processImageDataRGBA(imageData, topX, topY, width, height, radius) {
	var pixels = imageData.data;
	var div = 2 * radius + 1;
	var widthMinus1 = width - 1;
	var heightMinus1 = height - 1;
	var radiusPlus1 = radius + 1;
	var sumFactor = radiusPlus1 * (radiusPlus1 + 1) / 2;
	var stackStart = new BlurStack();
	var stack = stackStart;
	var stackEnd;
	for (var i = 1; i < div; i++) {
		stack = stack.next = new BlurStack();
		if (i === radiusPlus1) stackEnd = stack;
	}
	stack.next = stackStart;
	var stackIn = null, stackOut = null, yw = 0, yi = 0;
	var mulSum = mulTable[radius];
	var shgSum = shgTable[radius];
	for (var y = 0; y < height; y++) {
		stack = stackStart;
		var pr = pixels[yi], pg = pixels[yi + 1], pb = pixels[yi + 2], pa = pixels[yi + 3];
		for (var _i = 0; _i < radiusPlus1; _i++) {
			stack.r = pr;
			stack.g = pg;
			stack.b = pb;
			stack.a = pa;
			stack = stack.next;
		}
		var rInSum = 0, gInSum = 0, bInSum = 0, aInSum = 0, rOutSum = radiusPlus1 * pr, gOutSum = radiusPlus1 * pg, bOutSum = radiusPlus1 * pb, aOutSum = radiusPlus1 * pa, rSum = sumFactor * pr, gSum = sumFactor * pg, bSum = sumFactor * pb, aSum = sumFactor * pa;
		for (var _i2 = 1; _i2 < radiusPlus1; _i2++) {
			var p = yi + ((widthMinus1 < _i2 ? widthMinus1 : _i2) << 2);
			var r = pixels[p], g = pixels[p + 1], b = pixels[p + 2], a = pixels[p + 3];
			var rbs = radiusPlus1 - _i2;
			rSum += (stack.r = r) * rbs;
			gSum += (stack.g = g) * rbs;
			bSum += (stack.b = b) * rbs;
			aSum += (stack.a = a) * rbs;
			rInSum += r;
			gInSum += g;
			bInSum += b;
			aInSum += a;
			stack = stack.next;
		}
		stackIn = stackStart;
		stackOut = stackEnd;
		for (var x = 0; x < width; x++) {
			var paInitial = aSum * mulSum >>> shgSum;
			pixels[yi + 3] = paInitial;
			if (paInitial !== 0) {
				var _a2 = 255 / paInitial;
				pixels[yi] = (rSum * mulSum >>> shgSum) * _a2;
				pixels[yi + 1] = (gSum * mulSum >>> shgSum) * _a2;
				pixels[yi + 2] = (bSum * mulSum >>> shgSum) * _a2;
			} else pixels[yi] = pixels[yi + 1] = pixels[yi + 2] = 0;
			rSum -= rOutSum;
			gSum -= gOutSum;
			bSum -= bOutSum;
			aSum -= aOutSum;
			rOutSum -= stackIn.r;
			gOutSum -= stackIn.g;
			bOutSum -= stackIn.b;
			aOutSum -= stackIn.a;
			var _p = x + radius + 1;
			_p = yw + (_p < widthMinus1 ? _p : widthMinus1) << 2;
			rInSum += stackIn.r = pixels[_p];
			gInSum += stackIn.g = pixels[_p + 1];
			bInSum += stackIn.b = pixels[_p + 2];
			aInSum += stackIn.a = pixels[_p + 3];
			rSum += rInSum;
			gSum += gInSum;
			bSum += bInSum;
			aSum += aInSum;
			stackIn = stackIn.next;
			var _stackOut = stackOut, _r = _stackOut.r, _g = _stackOut.g, _b = _stackOut.b, _a = _stackOut.a;
			rOutSum += _r;
			gOutSum += _g;
			bOutSum += _b;
			aOutSum += _a;
			rInSum -= _r;
			gInSum -= _g;
			bInSum -= _b;
			aInSum -= _a;
			stackOut = stackOut.next;
			yi += 4;
		}
		yw += width;
	}
	for (var _x = 0; _x < width; _x++) {
		yi = _x << 2;
		var _pr = pixels[yi], _pg = pixels[yi + 1], _pb = pixels[yi + 2], _pa = pixels[yi + 3], _rOutSum = radiusPlus1 * _pr, _gOutSum = radiusPlus1 * _pg, _bOutSum = radiusPlus1 * _pb, _aOutSum = radiusPlus1 * _pa, _rSum = sumFactor * _pr, _gSum = sumFactor * _pg, _bSum = sumFactor * _pb, _aSum = sumFactor * _pa;
		stack = stackStart;
		for (var _i3 = 0; _i3 < radiusPlus1; _i3++) {
			stack.r = _pr;
			stack.g = _pg;
			stack.b = _pb;
			stack.a = _pa;
			stack = stack.next;
		}
		var yp = width;
		var _gInSum = 0, _bInSum = 0, _aInSum = 0, _rInSum = 0;
		for (var _i4 = 1; _i4 <= radius; _i4++) {
			yi = yp + _x << 2;
			var _rbs = radiusPlus1 - _i4;
			_rSum += (stack.r = _pr = pixels[yi]) * _rbs;
			_gSum += (stack.g = _pg = pixels[yi + 1]) * _rbs;
			_bSum += (stack.b = _pb = pixels[yi + 2]) * _rbs;
			_aSum += (stack.a = _pa = pixels[yi + 3]) * _rbs;
			_rInSum += _pr;
			_gInSum += _pg;
			_bInSum += _pb;
			_aInSum += _pa;
			stack = stack.next;
			if (_i4 < heightMinus1) yp += width;
		}
		yi = _x;
		stackIn = stackStart;
		stackOut = stackEnd;
		for (var _y = 0; _y < height; _y++) {
			var _p2 = yi << 2;
			pixels[_p2 + 3] = _pa = _aSum * mulSum >>> shgSum;
			if (_pa > 0) {
				_pa = 255 / _pa;
				pixels[_p2] = (_rSum * mulSum >>> shgSum) * _pa;
				pixels[_p2 + 1] = (_gSum * mulSum >>> shgSum) * _pa;
				pixels[_p2 + 2] = (_bSum * mulSum >>> shgSum) * _pa;
			} else pixels[_p2] = pixels[_p2 + 1] = pixels[_p2 + 2] = 0;
			_rSum -= _rOutSum;
			_gSum -= _gOutSum;
			_bSum -= _bOutSum;
			_aSum -= _aOutSum;
			_rOutSum -= stackIn.r;
			_gOutSum -= stackIn.g;
			_bOutSum -= stackIn.b;
			_aOutSum -= stackIn.a;
			_p2 = _x + ((_p2 = _y + radiusPlus1) < heightMinus1 ? _p2 : heightMinus1) * width << 2;
			_rSum += _rInSum += stackIn.r = pixels[_p2];
			_gSum += _gInSum += stackIn.g = pixels[_p2 + 1];
			_bSum += _bInSum += stackIn.b = pixels[_p2 + 2];
			_aSum += _aInSum += stackIn.a = pixels[_p2 + 3];
			stackIn = stackIn.next;
			_rOutSum += _pr = stackOut.r;
			_gOutSum += _pg = stackOut.g;
			_bOutSum += _pb = stackOut.b;
			_aOutSum += _pa = stackOut.a;
			_rInSum -= _pr;
			_gInSum -= _pg;
			_bInSum -= _pb;
			_aInSum -= _pa;
			stackOut = stackOut.next;
			yi += width;
		}
	}
	return imageData;
}
/**
*
*/
var BlurStack = function BlurStack() {
	_classCallCheck(this, BlurStack);
	this.r = 0;
	this.g = 0;
	this.b = 0;
	this.a = 0;
	this.next = null;
};
// node_modules/canvg/lib/index.es.js
var index_es_exports = /* @__PURE__ */ __exportAll({
	AElement: () => AElement,
	AnimateColorElement: () => AnimateColorElement,
	AnimateElement: () => AnimateElement,
	AnimateTransformElement: () => AnimateTransformElement,
	BoundingBox: () => BoundingBox,
	CB1: () => CB1,
	CB2: () => CB2,
	CB3: () => CB3,
	CB4: () => CB4,
	Canvg: () => Canvg,
	CircleElement: () => CircleElement,
	ClipPathElement: () => ClipPathElement,
	DefsElement: () => DefsElement,
	DescElement: () => DescElement,
	Document: () => Document,
	Element: () => Element,
	EllipseElement: () => EllipseElement,
	FeColorMatrixElement: () => FeColorMatrixElement,
	FeCompositeElement: () => FeCompositeElement,
	FeDropShadowElement: () => FeDropShadowElement,
	FeGaussianBlurElement: () => FeGaussianBlurElement,
	FeMorphologyElement: () => FeMorphologyElement,
	FilterElement: () => FilterElement,
	Font: () => Font,
	FontElement: () => FontElement,
	FontFaceElement: () => FontFaceElement,
	GElement: () => GElement,
	GlyphElement: () => GlyphElement,
	GradientElement: () => GradientElement,
	ImageElement: () => ImageElement,
	LineElement: () => LineElement,
	LinearGradientElement: () => LinearGradientElement,
	MarkerElement: () => MarkerElement,
	MaskElement: () => MaskElement,
	Matrix: () => Matrix,
	MissingGlyphElement: () => MissingGlyphElement,
	Mouse: () => Mouse,
	PSEUDO_ZERO: () => PSEUDO_ZERO,
	Parser: () => Parser,
	PathElement: () => PathElement,
	PathParser: () => PathParser,
	PatternElement: () => PatternElement,
	Point: () => Point,
	PolygonElement: () => PolygonElement,
	PolylineElement: () => PolylineElement,
	Property: () => Property,
	QB1: () => QB1,
	QB2: () => QB2,
	QB3: () => QB3,
	RadialGradientElement: () => RadialGradientElement,
	RectElement: () => RectElement,
	RenderedElement: () => RenderedElement,
	Rotate: () => Rotate,
	SVGElement: () => SVGElement,
	SVGFontLoader: () => SVGFontLoader,
	Scale: () => Scale,
	Screen: () => Screen,
	Skew: () => Skew,
	SkewX: () => SkewX,
	SkewY: () => SkewY,
	StopElement: () => StopElement,
	StyleElement: () => StyleElement,
	SymbolElement: () => SymbolElement,
	TRefElement: () => TRefElement,
	TSpanElement: () => TSpanElement,
	TextElement: () => TextElement,
	TextPathElement: () => TextPathElement,
	TitleElement: () => TitleElement,
	Transform: () => Transform,
	Translate: () => Translate,
	UnknownElement: () => UnknownElement,
	UseElement: () => UseElement,
	ViewPort: () => ViewPort,
	compressSpaces: () => compressSpaces,
	default: () => Canvg,
	getSelectorSpecificity: () => getSelectorSpecificity,
	normalizeAttributeName: () => normalizeAttributeName,
	normalizeColor: () => normalizeColor,
	parseExternalUrl: () => parseExternalUrl,
	presets: () => index,
	toNumbers: () => toNumbers,
	trimLeft: () => trimLeft,
	trimRight: () => trimRight,
	vectorMagnitude: () => vectorMagnitude,
	vectorsAngle: () => vectorsAngle,
	vectorsRatio: () => vectorsRatio
});
/**
* Options preset for `OffscreenCanvas`.
* @param config - Preset requirements.
* @param config.DOMParser - XML/HTML parser from string into DOM Document.
* @returns Preset object.
*/
function offscreen() {
	var { DOMParser: DOMParserFallback } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
	var preset = {
		window: null,
		ignoreAnimation: true,
		ignoreMouse: true,
		DOMParser: DOMParserFallback,
		createCanvas(width, height) {
			return new OffscreenCanvas(width, height);
		},
		createImage(url) {
			return _asyncToGenerator(function* () {
				var blob = yield (yield fetch(url)).blob();
				return yield createImageBitmap(blob);
			})();
		}
	};
	if (typeof DOMParser !== "undefined" || typeof DOMParserFallback === "undefined") Reflect.deleteProperty(preset, "DOMParser");
	return preset;
}
/**
* Options preset for `node-canvas`.
* @param config - Preset requirements.
* @param config.DOMParser - XML/HTML parser from string into DOM Document.
* @param config.canvas - `node-canvas` exports.
* @param config.fetch - WHATWG-compatible `fetch` function.
* @returns Preset object.
*/
function node(_ref) {
	var { DOMParser, canvas, fetch } = _ref;
	return {
		window: null,
		ignoreAnimation: true,
		ignoreMouse: true,
		DOMParser,
		fetch,
		createCanvas: canvas.createCanvas,
		createImage: canvas.loadImage
	};
}
var index = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	offscreen,
	node
});
/**
* HTML-safe compress white-spaces.
* @param str - String to compress.
* @returns String.
*/
function compressSpaces(str) {
	return str.replace(/(?!\u3000)\s+/gm, " ");
}
/**
* HTML-safe left trim.
* @param str - String to trim.
* @returns String.
*/
function trimLeft(str) {
	return str.replace(/^[\n \t]+/, "");
}
/**
* HTML-safe right trim.
* @param str - String to trim.
* @returns String.
*/
function trimRight(str) {
	return str.replace(/[\n \t]+$/, "");
}
/**
* String to numbers array.
* @param str - Numbers string.
* @returns Numbers array.
*/
function toNumbers(str) {
	return ((str || "").match(/-?(\d+(?:\.\d*(?:[eE][+-]?\d+)?)?|\.\d+)(?=\D|$)/gm) || []).map(parseFloat);
}
var allUppercase = /^[A-Z-]+$/;
/**
* Normalize attribute name.
* @param name - Attribute name.
* @returns Normalized attribute name.
*/
function normalizeAttributeName(name) {
	if (allUppercase.test(name)) return name.toLowerCase();
	return name;
}
/**
* Parse external URL.
* @param url - CSS url string.
* @returns Parsed URL.
*/
function parseExternalUrl(url) {
	var urlMatch = /url\(('([^']+)'|"([^"]+)"|([^'")]+))\)/.exec(url) || [];
	return urlMatch[2] || urlMatch[3] || urlMatch[4];
}
/**
* Transform floats to integers in rgb colors.
* @param color - Color to normalize.
* @returns Normalized color.
*/
function normalizeColor(color) {
	if (!color.startsWith("rgb")) return color;
	var rgbParts = 3;
	return color.replace(/\d+(\.\d+)?/g, (num, isFloat) => rgbParts-- && isFloat ? String(Math.round(parseFloat(num))) : num);
}
var attributeRegex = /(\[[^\]]+\])/g;
var idRegex = /(#[^\s+>~.[:]+)/g;
var classRegex = /(\.[^\s+>~.[:]+)/g;
var pseudoElementRegex = /(::[^\s+>~.[:]+|:first-line|:first-letter|:before|:after)/gi;
var pseudoClassWithBracketsRegex = /(:[\w-]+\([^)]*\))/gi;
var pseudoClassRegex = /(:[^\s+>~.[:]+)/g;
var elementRegex = /([^\s+>~.[:]+)/g;
function findSelectorMatch(selector, regex) {
	var matches = regex.exec(selector);
	if (!matches) return [selector, 0];
	return [selector.replace(regex, " "), matches.length];
}
/**
* Measure selector specificity.
* @param selector - Selector to measure.
* @returns Specificity.
*/
function getSelectorSpecificity(selector) {
	var specificity = [
		0,
		0,
		0
	];
	var currentSelector = selector.replace(/:not\(([^)]*)\)/g, "     $1 ").replace(/{[\s\S]*/gm, " ");
	var delta = 0;
	[currentSelector, delta] = findSelectorMatch(currentSelector, attributeRegex);
	specificity[1] += delta;
	[currentSelector, delta] = findSelectorMatch(currentSelector, idRegex);
	specificity[0] += delta;
	[currentSelector, delta] = findSelectorMatch(currentSelector, classRegex);
	specificity[1] += delta;
	[currentSelector, delta] = findSelectorMatch(currentSelector, pseudoElementRegex);
	specificity[2] += delta;
	[currentSelector, delta] = findSelectorMatch(currentSelector, pseudoClassWithBracketsRegex);
	specificity[1] += delta;
	[currentSelector, delta] = findSelectorMatch(currentSelector, pseudoClassRegex);
	specificity[1] += delta;
	currentSelector = currentSelector.replace(/[*\s+>~]/g, " ").replace(/[#.]/g, " ");
	[currentSelector, delta] = findSelectorMatch(currentSelector, elementRegex);
	specificity[2] += delta;
	return specificity.join("");
}
var PSEUDO_ZERO = 1e-8;
/**
* Vector magnitude.
* @param v
* @returns Number result.
*/
function vectorMagnitude(v) {
	return Math.sqrt(Math.pow(v[0], 2) + Math.pow(v[1], 2));
}
/**
* Ratio between two vectors.
* @param u
* @param v
* @returns Number result.
*/
function vectorsRatio(u, v) {
	return (u[0] * v[0] + u[1] * v[1]) / (vectorMagnitude(u) * vectorMagnitude(v));
}
/**
* Angle between two vectors.
* @param u
* @param v
* @returns Number result.
*/
function vectorsAngle(u, v) {
	return (u[0] * v[1] < u[1] * v[0] ? -1 : 1) * Math.acos(vectorsRatio(u, v));
}
function CB1(t) {
	return t * t * t;
}
function CB2(t) {
	return 3 * t * t * (1 - t);
}
function CB3(t) {
	return 3 * t * (1 - t) * (1 - t);
}
function CB4(t) {
	return (1 - t) * (1 - t) * (1 - t);
}
function QB1(t) {
	return t * t;
}
function QB2(t) {
	return 2 * t * (1 - t);
}
function QB3(t) {
	return (1 - t) * (1 - t);
}
var Property = class Property {
	constructor(document, name, value) {
		this.document = document;
		this.name = name;
		this.value = value;
		this.isNormalizedColor = false;
	}
	static empty(document) {
		return new Property(document, "EMPTY", "");
	}
	split() {
		var separator = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : " ";
		var { document, name } = this;
		return compressSpaces(this.getString()).trim().split(separator).map((value) => new Property(document, name, value));
	}
	hasValue(zeroIsValue) {
		var { value } = this;
		return value !== null && value !== "" && (zeroIsValue || value !== 0) && typeof value !== "undefined";
	}
	isString(regexp) {
		var { value } = this;
		var result = typeof value === "string";
		if (!result || !regexp) return result;
		return regexp.test(value);
	}
	isUrlDefinition() {
		return this.isString(/^url\(/);
	}
	isPixels() {
		if (!this.hasValue()) return false;
		var asString = this.getString();
		switch (true) {
			case asString.endsWith("px"):
			case /^[0-9]+$/.test(asString): return true;
			default: return false;
		}
	}
	setValue(value) {
		this.value = value;
		return this;
	}
	getValue(def) {
		if (typeof def === "undefined" || this.hasValue()) return this.value;
		return def;
	}
	getNumber(def) {
		if (!this.hasValue()) {
			if (typeof def === "undefined") return 0;
			return parseFloat(def);
		}
		var { value } = this;
		var n = parseFloat(value);
		if (this.isString(/%$/)) n /= 100;
		return n;
	}
	getString(def) {
		if (typeof def === "undefined" || this.hasValue()) return typeof this.value === "undefined" ? "" : String(this.value);
		return String(def);
	}
	getColor(def) {
		var color = this.getString(def);
		if (this.isNormalizedColor) return color;
		this.isNormalizedColor = true;
		color = normalizeColor(color);
		this.value = color;
		return color;
	}
	getDpi() {
		return 96;
	}
	getRem() {
		return this.document.rootEmSize;
	}
	getEm() {
		return this.document.emSize;
	}
	getUnits() {
		return this.getString().replace(/[0-9.-]/g, "");
	}
	getPixels(axisOrIsFontSize) {
		var processPercent = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		if (!this.hasValue()) return 0;
		var [axis, isFontSize] = typeof axisOrIsFontSize === "boolean" ? [void 0, axisOrIsFontSize] : [axisOrIsFontSize];
		var { viewPort } = this.document.screen;
		switch (true) {
			case this.isString(/vmin$/): return this.getNumber() / 100 * Math.min(viewPort.computeSize("x"), viewPort.computeSize("y"));
			case this.isString(/vmax$/): return this.getNumber() / 100 * Math.max(viewPort.computeSize("x"), viewPort.computeSize("y"));
			case this.isString(/vw$/): return this.getNumber() / 100 * viewPort.computeSize("x");
			case this.isString(/vh$/): return this.getNumber() / 100 * viewPort.computeSize("y");
			case this.isString(/rem$/): return this.getNumber() * this.getRem();
			case this.isString(/em$/): return this.getNumber() * this.getEm();
			case this.isString(/ex$/): return this.getNumber() * this.getEm() / 2;
			case this.isString(/px$/): return this.getNumber();
			case this.isString(/pt$/): return this.getNumber() * this.getDpi() * (1 / 72);
			case this.isString(/pc$/): return this.getNumber() * 15;
			case this.isString(/cm$/): return this.getNumber() * this.getDpi() / 2.54;
			case this.isString(/mm$/): return this.getNumber() * this.getDpi() / 25.4;
			case this.isString(/in$/): return this.getNumber() * this.getDpi();
			case this.isString(/%$/) && isFontSize: return this.getNumber() * this.getEm();
			case this.isString(/%$/): return this.getNumber() * viewPort.computeSize(axis);
			default:
				var n = this.getNumber();
				if (processPercent && n < 1) return n * viewPort.computeSize(axis);
				return n;
		}
	}
	getMilliseconds() {
		if (!this.hasValue()) return 0;
		if (this.isString(/ms$/)) return this.getNumber();
		return this.getNumber() * 1e3;
	}
	getRadians() {
		if (!this.hasValue()) return 0;
		switch (true) {
			case this.isString(/deg$/): return this.getNumber() * (Math.PI / 180);
			case this.isString(/grad$/): return this.getNumber() * (Math.PI / 200);
			case this.isString(/rad$/): return this.getNumber();
			default: return this.getNumber() * (Math.PI / 180);
		}
	}
	getDefinition() {
		var asString = this.getString();
		var name = /#([^)'"]+)/.exec(asString);
		if (name) name = name[1];
		if (!name) name = asString;
		return this.document.definitions[name];
	}
	getFillStyleDefinition(element, opacity) {
		var def = this.getDefinition();
		if (!def) return null;
		if (typeof def.createGradient === "function") return def.createGradient(this.document.ctx, element, opacity);
		if (typeof def.createPattern === "function") {
			if (def.getHrefAttribute().hasValue()) {
				var patternTransform = def.getAttribute("patternTransform");
				def = def.getHrefAttribute().getDefinition();
				if (patternTransform.hasValue()) def.getAttribute("patternTransform", true).setValue(patternTransform.value);
			}
			return def.createPattern(this.document.ctx, element, opacity);
		}
		return null;
	}
	getTextBaseline() {
		if (!this.hasValue()) return null;
		return Property.textBaselineMapping[this.getString()];
	}
	addOpacity(opacity) {
		var value = this.getColor();
		var len = value.length;
		var commas = 0;
		for (var i = 0; i < len; i++) {
			if (value[i] === ",") commas++;
			if (commas === 3) break;
		}
		if (opacity.hasValue() && this.isString() && commas !== 3) {
			var color = new import_rgbcolor.default(value);
			if (color.ok) {
				color.alpha = opacity.getNumber();
				value = color.toRGBA();
			}
		}
		return new Property(this.document, this.name, value);
	}
};
Property.textBaselineMapping = {
	"baseline": "alphabetic",
	"before-edge": "top",
	"text-before-edge": "top",
	"middle": "middle",
	"central": "middle",
	"after-edge": "bottom",
	"text-after-edge": "bottom",
	"ideographic": "ideographic",
	"alphabetic": "alphabetic",
	"hanging": "hanging",
	"mathematical": "alphabetic"
};
var ViewPort = class {
	constructor() {
		this.viewPorts = [];
	}
	clear() {
		this.viewPorts = [];
	}
	setCurrent(width, height) {
		this.viewPorts.push({
			width,
			height
		});
	}
	removeCurrent() {
		this.viewPorts.pop();
	}
	getCurrent() {
		var { viewPorts } = this;
		return viewPorts[viewPorts.length - 1];
	}
	get width() {
		return this.getCurrent().width;
	}
	get height() {
		return this.getCurrent().height;
	}
	computeSize(d) {
		if (typeof d === "number") return d;
		if (d === "x") return this.width;
		if (d === "y") return this.height;
		return Math.sqrt(Math.pow(this.width, 2) + Math.pow(this.height, 2)) / Math.sqrt(2);
	}
};
var Point = class Point {
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}
	static parse(point) {
		var defaultValue = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
		var [x = defaultValue, y = defaultValue] = toNumbers(point);
		return new Point(x, y);
	}
	static parseScale(scale) {
		var defaultValue = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
		var [x = defaultValue, y = x] = toNumbers(scale);
		return new Point(x, y);
	}
	static parsePath(path) {
		var points = toNumbers(path);
		var len = points.length;
		var pathPoints = [];
		for (var i = 0; i < len; i += 2) pathPoints.push(new Point(points[i], points[i + 1]));
		return pathPoints;
	}
	angleTo(point) {
		return Math.atan2(point.y - this.y, point.x - this.x);
	}
	applyTransform(transform) {
		var { x, y } = this;
		var xp = x * transform[0] + y * transform[2] + transform[4];
		var yp = x * transform[1] + y * transform[3] + transform[5];
		this.x = xp;
		this.y = yp;
	}
};
var Mouse = class {
	constructor(screen) {
		this.screen = screen;
		this.working = false;
		this.events = [];
		this.eventElements = [];
		this.onClick = this.onClick.bind(this);
		this.onMouseMove = this.onMouseMove.bind(this);
	}
	isWorking() {
		return this.working;
	}
	start() {
		if (this.working) return;
		var { screen, onClick, onMouseMove } = this;
		var canvas = screen.ctx.canvas;
		canvas.onclick = onClick;
		canvas.onmousemove = onMouseMove;
		this.working = true;
	}
	stop() {
		if (!this.working) return;
		var canvas = this.screen.ctx.canvas;
		this.working = false;
		canvas.onclick = null;
		canvas.onmousemove = null;
	}
	hasEvents() {
		return this.working && this.events.length > 0;
	}
	runEvents() {
		if (!this.working) return;
		var { screen: document, events, eventElements } = this;
		var { style } = document.ctx.canvas;
		if (style) style.cursor = "";
		events.forEach((_ref, i) => {
			var { run } = _ref;
			var element = eventElements[i];
			while (element) {
				run(element);
				element = element.parent;
			}
		});
		this.events = [];
		this.eventElements = [];
	}
	checkPath(element, ctx) {
		if (!this.working || !ctx) return;
		var { events, eventElements } = this;
		events.forEach((_ref2, i) => {
			var { x, y } = _ref2;
			if (!eventElements[i] && ctx.isPointInPath && ctx.isPointInPath(x, y)) eventElements[i] = element;
		});
	}
	checkBoundingBox(element, boundingBox) {
		if (!this.working || !boundingBox) return;
		var { events, eventElements } = this;
		events.forEach((_ref3, i) => {
			var { x, y } = _ref3;
			if (!eventElements[i] && boundingBox.isPointInBox(x, y)) eventElements[i] = element;
		});
	}
	mapXY(x, y) {
		var { window, ctx } = this.screen;
		var point = new Point(x, y);
		var element = ctx.canvas;
		while (element) {
			point.x -= element.offsetLeft;
			point.y -= element.offsetTop;
			element = element.offsetParent;
		}
		if (window.scrollX) point.x += window.scrollX;
		if (window.scrollY) point.y += window.scrollY;
		return point;
	}
	onClick(event) {
		var { x, y } = this.mapXY(event.clientX, event.clientY);
		this.events.push({
			type: "onclick",
			x,
			y,
			run(eventTarget) {
				if (eventTarget.onClick) eventTarget.onClick();
			}
		});
	}
	onMouseMove(event) {
		var { x, y } = this.mapXY(event.clientX, event.clientY);
		this.events.push({
			type: "onmousemove",
			x,
			y,
			run(eventTarget) {
				if (eventTarget.onMouseMove) eventTarget.onMouseMove();
			}
		});
	}
};
var defaultWindow = typeof window !== "undefined" ? window : null;
var defaultFetch$1 = typeof fetch !== "undefined" ? fetch.bind(void 0) : null;
var Screen = class {
	constructor(ctx) {
		var { fetch = defaultFetch$1, window = defaultWindow } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		this.ctx = ctx;
		this.FRAMERATE = 30;
		this.MAX_VIRTUAL_PIXELS = 3e4;
		this.CLIENT_WIDTH = 800;
		this.CLIENT_HEIGHT = 600;
		this.viewPort = new ViewPort();
		this.mouse = new Mouse(this);
		this.animations = [];
		this.waits = [];
		this.frameDuration = 0;
		this.isReadyLock = false;
		this.isFirstRender = true;
		this.intervalId = null;
		this.window = window;
		this.fetch = fetch;
	}
	wait(checker) {
		this.waits.push(checker);
	}
	ready() {
		if (!this.readyPromise) return Promise.resolve();
		return this.readyPromise;
	}
	isReady() {
		if (this.isReadyLock) return true;
		var isReadyLock = this.waits.every((_) => _());
		if (isReadyLock) {
			this.waits = [];
			if (this.resolveReady) this.resolveReady();
		}
		this.isReadyLock = isReadyLock;
		return isReadyLock;
	}
	setDefaults(ctx) {
		ctx.strokeStyle = "rgba(0,0,0,0)";
		ctx.lineCap = "butt";
		ctx.lineJoin = "miter";
		ctx.miterLimit = 4;
	}
	setViewBox(_ref) {
		var { document, ctx, aspectRatio, width, desiredWidth, height, desiredHeight, minX = 0, minY = 0, refX, refY, clip = false, clipX = 0, clipY = 0 } = _ref;
		var [aspectRatioAlign, aspectRatioMeetOrSlice] = compressSpaces(aspectRatio).replace(/^defer\s/, "").split(" ");
		var align = aspectRatioAlign || "xMidYMid";
		var meetOrSlice = aspectRatioMeetOrSlice || "meet";
		var scaleX = width / desiredWidth;
		var scaleY = height / desiredHeight;
		var scaleMin = Math.min(scaleX, scaleY);
		var scaleMax = Math.max(scaleX, scaleY);
		var finalDesiredWidth = desiredWidth;
		var finalDesiredHeight = desiredHeight;
		if (meetOrSlice === "meet") {
			finalDesiredWidth *= scaleMin;
			finalDesiredHeight *= scaleMin;
		}
		if (meetOrSlice === "slice") {
			finalDesiredWidth *= scaleMax;
			finalDesiredHeight *= scaleMax;
		}
		var refXProp = new Property(document, "refX", refX);
		var refYProp = new Property(document, "refY", refY);
		var hasRefs = refXProp.hasValue() && refYProp.hasValue();
		if (hasRefs) ctx.translate(-scaleMin * refXProp.getPixels("x"), -scaleMin * refYProp.getPixels("y"));
		if (clip) {
			var scaledClipX = scaleMin * clipX;
			var scaledClipY = scaleMin * clipY;
			ctx.beginPath();
			ctx.moveTo(scaledClipX, scaledClipY);
			ctx.lineTo(width, scaledClipY);
			ctx.lineTo(width, height);
			ctx.lineTo(scaledClipX, height);
			ctx.closePath();
			ctx.clip();
		}
		if (!hasRefs) {
			var isMeetMinY = meetOrSlice === "meet" && scaleMin === scaleY;
			var isSliceMaxY = meetOrSlice === "slice" && scaleMax === scaleY;
			var isMeetMinX = meetOrSlice === "meet" && scaleMin === scaleX;
			var isSliceMaxX = meetOrSlice === "slice" && scaleMax === scaleX;
			if (align.startsWith("xMid") && (isMeetMinY || isSliceMaxY)) ctx.translate(width / 2 - finalDesiredWidth / 2, 0);
			if (align.endsWith("YMid") && (isMeetMinX || isSliceMaxX)) ctx.translate(0, height / 2 - finalDesiredHeight / 2);
			if (align.startsWith("xMax") && (isMeetMinY || isSliceMaxY)) ctx.translate(width - finalDesiredWidth, 0);
			if (align.endsWith("YMax") && (isMeetMinX || isSliceMaxX)) ctx.translate(0, height - finalDesiredHeight);
		}
		switch (true) {
			case align === "none":
				ctx.scale(scaleX, scaleY);
				break;
			case meetOrSlice === "meet":
				ctx.scale(scaleMin, scaleMin);
				break;
			case meetOrSlice === "slice": ctx.scale(scaleMax, scaleMax);
		}
		ctx.translate(-minX, -minY);
	}
	start(element) {
		var { enableRedraw = false, ignoreMouse = false, ignoreAnimation = false, ignoreDimensions = false, ignoreClear = false, forceRedraw, scaleWidth, scaleHeight, offsetX, offsetY } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		var { FRAMERATE, mouse } = this;
		var frameDuration = 1e3 / FRAMERATE;
		this.frameDuration = frameDuration;
		this.readyPromise = new Promise((resolve) => {
			this.resolveReady = resolve;
		});
		if (this.isReady()) this.render(element, ignoreDimensions, ignoreClear, scaleWidth, scaleHeight, offsetX, offsetY);
		if (!enableRedraw) return;
		var now = Date.now();
		var then = now;
		var delta = 0;
		var tick = () => {
			now = Date.now();
			delta = now - then;
			if (delta >= frameDuration) {
				then = now - delta % frameDuration;
				if (this.shouldUpdate(ignoreAnimation, forceRedraw)) {
					this.render(element, ignoreDimensions, ignoreClear, scaleWidth, scaleHeight, offsetX, offsetY);
					mouse.runEvents();
				}
			}
			this.intervalId = (0, import_raf.default)(tick);
		};
		if (!ignoreMouse) mouse.start();
		this.intervalId = (0, import_raf.default)(tick);
	}
	stop() {
		if (this.intervalId) {
			import_raf.default.cancel(this.intervalId);
			this.intervalId = null;
		}
		this.mouse.stop();
	}
	shouldUpdate(ignoreAnimation, forceRedraw) {
		if (!ignoreAnimation) {
			var { frameDuration } = this;
			if (this.animations.reduce((shouldUpdate, animation) => animation.update(frameDuration) || shouldUpdate, false)) return true;
		}
		if (typeof forceRedraw === "function" && forceRedraw()) return true;
		if (!this.isReadyLock && this.isReady()) return true;
		if (this.mouse.hasEvents()) return true;
		return false;
	}
	render(element, ignoreDimensions, ignoreClear, scaleWidth, scaleHeight, offsetX, offsetY) {
		var { CLIENT_WIDTH, CLIENT_HEIGHT, viewPort, ctx, isFirstRender } = this;
		var canvas = ctx.canvas;
		viewPort.clear();
		if (canvas.width && canvas.height) viewPort.setCurrent(canvas.width, canvas.height);
		else viewPort.setCurrent(CLIENT_WIDTH, CLIENT_HEIGHT);
		var widthStyle = element.getStyle("width");
		var heightStyle = element.getStyle("height");
		if (!ignoreDimensions && (isFirstRender || typeof scaleWidth !== "number" && typeof scaleHeight !== "number")) {
			if (widthStyle.hasValue()) {
				canvas.width = widthStyle.getPixels("x");
				if (canvas.style) canvas.style.width = "".concat(canvas.width, "px");
			}
			if (heightStyle.hasValue()) {
				canvas.height = heightStyle.getPixels("y");
				if (canvas.style) canvas.style.height = "".concat(canvas.height, "px");
			}
		}
		var cWidth = canvas.clientWidth || canvas.width;
		var cHeight = canvas.clientHeight || canvas.height;
		if (ignoreDimensions && widthStyle.hasValue() && heightStyle.hasValue()) {
			cWidth = widthStyle.getPixels("x");
			cHeight = heightStyle.getPixels("y");
		}
		viewPort.setCurrent(cWidth, cHeight);
		if (typeof offsetX === "number") element.getAttribute("x", true).setValue(offsetX);
		if (typeof offsetY === "number") element.getAttribute("y", true).setValue(offsetY);
		if (typeof scaleWidth === "number" || typeof scaleHeight === "number") {
			var viewBox = toNumbers(element.getAttribute("viewBox").getString());
			var xRatio = 0;
			var yRatio = 0;
			if (typeof scaleWidth === "number") {
				var _widthStyle = element.getStyle("width");
				if (_widthStyle.hasValue()) xRatio = _widthStyle.getPixels("x") / scaleWidth;
				else if (!isNaN(viewBox[2])) xRatio = viewBox[2] / scaleWidth;
			}
			if (typeof scaleHeight === "number") {
				var _heightStyle = element.getStyle("height");
				if (_heightStyle.hasValue()) yRatio = _heightStyle.getPixels("y") / scaleHeight;
				else if (!isNaN(viewBox[3])) yRatio = viewBox[3] / scaleHeight;
			}
			if (!xRatio) xRatio = yRatio;
			if (!yRatio) yRatio = xRatio;
			element.getAttribute("width", true).setValue(scaleWidth);
			element.getAttribute("height", true).setValue(scaleHeight);
			var transformStyle = element.getStyle("transform", true, true);
			transformStyle.setValue("".concat(transformStyle.getString(), " scale(").concat(1 / xRatio, ", ").concat(1 / yRatio, ")"));
		}
		if (!ignoreClear) ctx.clearRect(0, 0, cWidth, cHeight);
		element.render(ctx);
		if (isFirstRender) this.isFirstRender = false;
	}
};
Screen.defaultWindow = defaultWindow;
Screen.defaultFetch = defaultFetch$1;
var { defaultFetch } = Screen;
var DefaultDOMParser = typeof DOMParser !== "undefined" ? DOMParser : null;
var Parser = class {
	constructor() {
		var { fetch = defaultFetch, DOMParser = DefaultDOMParser } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		this.fetch = fetch;
		this.DOMParser = DOMParser;
	}
	parse(resource) {
		var _this = this;
		return _asyncToGenerator(function* () {
			if (resource.startsWith("<")) return _this.parseFromString(resource);
			return _this.load(resource);
		})();
	}
	parseFromString(xml) {
		var parser = new this.DOMParser();
		try {
			return this.checkDocument(parser.parseFromString(xml, "image/svg+xml"));
		} catch (err) {
			return this.checkDocument(parser.parseFromString(xml, "text/xml"));
		}
	}
	checkDocument(document) {
		var parserError = document.getElementsByTagName("parsererror")[0];
		if (parserError) throw new Error(parserError.textContent);
		return document;
	}
	load(url) {
		var _this2 = this;
		return _asyncToGenerator(function* () {
			var xml = yield (yield _this2.fetch(url)).text();
			return _this2.parseFromString(xml);
		})();
	}
};
var Translate = class {
	constructor(_, point) {
		this.type = "translate";
		this.point = null;
		this.point = Point.parse(point);
	}
	apply(ctx) {
		var { x, y } = this.point;
		ctx.translate(x || 0, y || 0);
	}
	unapply(ctx) {
		var { x, y } = this.point;
		ctx.translate(-1 * x || 0, -1 * y || 0);
	}
	applyToPoint(point) {
		var { x, y } = this.point;
		point.applyTransform([
			1,
			0,
			0,
			1,
			x || 0,
			y || 0
		]);
	}
};
var Rotate = class {
	constructor(document, rotate, transformOrigin) {
		this.type = "rotate";
		this.angle = null;
		this.originX = null;
		this.originY = null;
		this.cx = 0;
		this.cy = 0;
		var numbers = toNumbers(rotate);
		this.angle = new Property(document, "angle", numbers[0]);
		this.originX = transformOrigin[0];
		this.originY = transformOrigin[1];
		this.cx = numbers[1] || 0;
		this.cy = numbers[2] || 0;
	}
	apply(ctx) {
		var { cx, cy, originX, originY, angle } = this;
		var tx = cx + originX.getPixels("x");
		var ty = cy + originY.getPixels("y");
		ctx.translate(tx, ty);
		ctx.rotate(angle.getRadians());
		ctx.translate(-tx, -ty);
	}
	unapply(ctx) {
		var { cx, cy, originX, originY, angle } = this;
		var tx = cx + originX.getPixels("x");
		var ty = cy + originY.getPixels("y");
		ctx.translate(tx, ty);
		ctx.rotate(-1 * angle.getRadians());
		ctx.translate(-tx, -ty);
	}
	applyToPoint(point) {
		var { cx, cy, angle } = this;
		var rad = angle.getRadians();
		point.applyTransform([
			1,
			0,
			0,
			1,
			cx || 0,
			cy || 0
		]);
		point.applyTransform([
			Math.cos(rad),
			Math.sin(rad),
			-Math.sin(rad),
			Math.cos(rad),
			0,
			0
		]);
		point.applyTransform([
			1,
			0,
			0,
			1,
			-cx || 0,
			-cy || 0
		]);
	}
};
var Scale = class {
	constructor(_, scale, transformOrigin) {
		this.type = "scale";
		this.scale = null;
		this.originX = null;
		this.originY = null;
		var scaleSize = Point.parseScale(scale);
		if (scaleSize.x === 0 || scaleSize.y === 0) {
			scaleSize.x = PSEUDO_ZERO;
			scaleSize.y = PSEUDO_ZERO;
		}
		this.scale = scaleSize;
		this.originX = transformOrigin[0];
		this.originY = transformOrigin[1];
	}
	apply(ctx) {
		var { scale: { x, y }, originX, originY } = this;
		var tx = originX.getPixels("x");
		var ty = originY.getPixels("y");
		ctx.translate(tx, ty);
		ctx.scale(x, y || x);
		ctx.translate(-tx, -ty);
	}
	unapply(ctx) {
		var { scale: { x, y }, originX, originY } = this;
		var tx = originX.getPixels("x");
		var ty = originY.getPixels("y");
		ctx.translate(tx, ty);
		ctx.scale(1 / x, 1 / y || x);
		ctx.translate(-tx, -ty);
	}
	applyToPoint(point) {
		var { x, y } = this.scale;
		point.applyTransform([
			x || 0,
			0,
			0,
			y || 0,
			0,
			0
		]);
	}
};
var Matrix = class {
	constructor(_, matrix, transformOrigin) {
		this.type = "matrix";
		this.matrix = [];
		this.originX = null;
		this.originY = null;
		this.matrix = toNumbers(matrix);
		this.originX = transformOrigin[0];
		this.originY = transformOrigin[1];
	}
	apply(ctx) {
		var { originX, originY, matrix } = this;
		var tx = originX.getPixels("x");
		var ty = originY.getPixels("y");
		ctx.translate(tx, ty);
		ctx.transform(matrix[0], matrix[1], matrix[2], matrix[3], matrix[4], matrix[5]);
		ctx.translate(-tx, -ty);
	}
	unapply(ctx) {
		var { originX, originY, matrix } = this;
		var a = matrix[0];
		var b = matrix[2];
		var c = matrix[4];
		var d = matrix[1];
		var e = matrix[3];
		var f = matrix[5];
		var g = 0;
		var h = 0;
		var i = 1;
		var det = 1 / (a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g));
		var tx = originX.getPixels("x");
		var ty = originY.getPixels("y");
		ctx.translate(tx, ty);
		ctx.transform(det * (e * i - f * h), det * (f * g - d * i), det * (c * h - b * i), det * (a * i - c * g), det * (b * f - c * e), det * (c * d - a * f));
		ctx.translate(-tx, -ty);
	}
	applyToPoint(point) {
		point.applyTransform(this.matrix);
	}
};
var Skew = class extends Matrix {
	constructor(document, skew, transformOrigin) {
		super(document, skew, transformOrigin);
		this.type = "skew";
		this.angle = null;
		this.angle = new Property(document, "angle", skew);
	}
};
var SkewX = class extends Skew {
	constructor(document, skew, transformOrigin) {
		super(document, skew, transformOrigin);
		this.type = "skewX";
		this.matrix = [
			1,
			0,
			Math.tan(this.angle.getRadians()),
			1,
			0,
			0
		];
	}
};
var SkewY = class extends Skew {
	constructor(document, skew, transformOrigin) {
		super(document, skew, transformOrigin);
		this.type = "skewY";
		this.matrix = [
			1,
			Math.tan(this.angle.getRadians()),
			0,
			1,
			0,
			0
		];
	}
};
function parseTransforms(transform) {
	return compressSpaces(transform).trim().replace(/\)([a-zA-Z])/g, ") $1").replace(/\)(\s?,\s?)/g, ") ").split(/\s(?=[a-z])/);
}
function parseTransform(transform) {
	var [type, value] = transform.split("(");
	return [type.trim(), value.trim().replace(")", "")];
}
var Transform = class Transform {
	constructor(document, transform, transformOrigin) {
		this.document = document;
		this.transforms = [];
		parseTransforms(transform).forEach((transform) => {
			if (transform === "none") return;
			var [type, value] = parseTransform(transform);
			var TransformType = Transform.transformTypes[type];
			if (typeof TransformType !== "undefined") this.transforms.push(new TransformType(this.document, value, transformOrigin));
		});
	}
	static fromElement(document, element) {
		var transformStyle = element.getStyle("transform", false, true);
		var [transformOriginXProperty, transformOriginYProperty = transformOriginXProperty] = element.getStyle("transform-origin", false, true).split();
		var transformOrigin = [transformOriginXProperty, transformOriginYProperty];
		if (transformStyle.hasValue()) return new Transform(document, transformStyle.getString(), transformOrigin);
		return null;
	}
	apply(ctx) {
		var { transforms } = this;
		var len = transforms.length;
		for (var i = 0; i < len; i++) transforms[i].apply(ctx);
	}
	unapply(ctx) {
		var { transforms } = this;
		for (var i = transforms.length - 1; i >= 0; i--) transforms[i].unapply(ctx);
	}
	applyToPoint(point) {
		var { transforms } = this;
		var len = transforms.length;
		for (var i = 0; i < len; i++) transforms[i].applyToPoint(point);
	}
};
Transform.transformTypes = {
	translate: Translate,
	rotate: Rotate,
	scale: Scale,
	matrix: Matrix,
	skewX: SkewX,
	skewY: SkewY
};
var Element = class Element {
	constructor(document, node) {
		var captureTextNodes = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		this.document = document;
		this.node = node;
		this.captureTextNodes = captureTextNodes;
		this.attributes = Object.create(null);
		this.styles = Object.create(null);
		this.stylesSpecificity = Object.create(null);
		this.animationFrozen = false;
		this.animationFrozenValue = "";
		this.parent = null;
		this.children = [];
		if (!node || node.nodeType !== 1) return;
		Array.from(node.attributes).forEach((attribute) => {
			var nodeName = normalizeAttributeName(attribute.nodeName);
			this.attributes[nodeName] = new Property(document, nodeName, attribute.value);
		});
		this.addStylesFromStyleDefinition();
		if (this.getAttribute("style").hasValue()) this.getAttribute("style").getString().split(";").map((_) => _.trim()).forEach((style) => {
			if (!style) return;
			var [name, value] = style.split(":").map((_) => _.trim());
			this.styles[name] = new Property(document, name, value);
		});
		var { definitions } = document;
		var id = this.getAttribute("id");
		if (id.hasValue()) {
			if (!definitions[id.getString()]) definitions[id.getString()] = this;
		}
		Array.from(node.childNodes).forEach((childNode) => {
			if (childNode.nodeType === 1) this.addChild(childNode);
			else if (captureTextNodes && (childNode.nodeType === 3 || childNode.nodeType === 4)) {
				var textNode = document.createTextNode(childNode);
				if (textNode.getText().length > 0) this.addChild(textNode);
			}
		});
	}
	getAttribute(name) {
		var createIfNotExists = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		var attr = this.attributes[name];
		if (!attr && createIfNotExists) {
			var _attr = new Property(this.document, name, "");
			this.attributes[name] = _attr;
			return _attr;
		}
		return attr || Property.empty(this.document);
	}
	getHrefAttribute() {
		for (var key in this.attributes) if (key === "href" || key.endsWith(":href")) return this.attributes[key];
		return Property.empty(this.document);
	}
	getStyle(name) {
		var createIfNotExists = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		var skipAncestors = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		var style = this.styles[name];
		if (style) return style;
		var attr = this.getAttribute(name);
		if (attr !== null && attr !== void 0 && attr.hasValue()) {
			this.styles[name] = attr;
			return attr;
		}
		if (!skipAncestors) {
			var { parent } = this;
			if (parent) {
				var parentStyle = parent.getStyle(name);
				if (parentStyle !== null && parentStyle !== void 0 && parentStyle.hasValue()) return parentStyle;
			}
		}
		if (createIfNotExists) {
			var _style = new Property(this.document, name, "");
			this.styles[name] = _style;
			return _style;
		}
		return style || Property.empty(this.document);
	}
	render(ctx) {
		if (this.getStyle("display").getString() === "none" || this.getStyle("visibility").getString() === "hidden") return;
		ctx.save();
		if (this.getStyle("mask").hasValue()) {
			var mask = this.getStyle("mask").getDefinition();
			if (mask) {
				this.applyEffects(ctx);
				mask.apply(ctx, this);
			}
		} else if (this.getStyle("filter").getValue("none") !== "none") {
			var filter = this.getStyle("filter").getDefinition();
			if (filter) {
				this.applyEffects(ctx);
				filter.apply(ctx, this);
			}
		} else {
			this.setContext(ctx);
			this.renderChildren(ctx);
			this.clearContext(ctx);
		}
		ctx.restore();
	}
	setContext(_) {}
	applyEffects(ctx) {
		var transform = Transform.fromElement(this.document, this);
		if (transform) transform.apply(ctx);
		var clipPathStyleProp = this.getStyle("clip-path", false, true);
		if (clipPathStyleProp.hasValue()) {
			var clip = clipPathStyleProp.getDefinition();
			if (clip) clip.apply(ctx);
		}
	}
	clearContext(_) {}
	renderChildren(ctx) {
		this.children.forEach((child) => {
			child.render(ctx);
		});
	}
	addChild(childNode) {
		var child = childNode instanceof Element ? childNode : this.document.createElement(childNode);
		child.parent = this;
		if (!Element.ignoreChildTypes.includes(child.type)) this.children.push(child);
	}
	matchesSelector(selector) {
		var _node$getAttribute;
		var { node } = this;
		if (typeof node.matches === "function") return node.matches(selector);
		var styleClasses = (_node$getAttribute = node.getAttribute) === null || _node$getAttribute === void 0 ? void 0 : _node$getAttribute.call(node, "class");
		if (!styleClasses || styleClasses === "") return false;
		return styleClasses.split(" ").some((styleClass) => ".".concat(styleClass) === selector);
	}
	addStylesFromStyleDefinition() {
		var { styles, stylesSpecificity } = this.document;
		for (var selector in styles) if (!selector.startsWith("@") && this.matchesSelector(selector)) {
			var style = styles[selector];
			var specificity = stylesSpecificity[selector];
			if (style) for (var name in style) {
				var existingSpecificity = this.stylesSpecificity[name];
				if (typeof existingSpecificity === "undefined") existingSpecificity = "000";
				if (specificity >= existingSpecificity) {
					this.styles[name] = style[name];
					this.stylesSpecificity[name] = specificity;
				}
			}
		}
	}
	removeStyles(element, ignoreStyles) {
		return ignoreStyles.reduce((toRestore, name) => {
			var styleProp = element.getStyle(name);
			if (!styleProp.hasValue()) return toRestore;
			var value = styleProp.getString();
			styleProp.setValue("");
			return [...toRestore, [name, value]];
		}, []);
	}
	restoreStyles(element, styles) {
		styles.forEach((_ref) => {
			var [name, value] = _ref;
			element.getStyle(name, true).setValue(value);
		});
	}
	isFirstChild() {
		var _this$parent;
		return ((_this$parent = this.parent) === null || _this$parent === void 0 ? void 0 : _this$parent.children.indexOf(this)) === 0;
	}
};
Element.ignoreChildTypes = ["title"];
var UnknownElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
	}
};
function wrapFontFamily(fontFamily) {
	var trimmed = fontFamily.trim();
	return /^('|")/.test(trimmed) ? trimmed : "\"".concat(trimmed, "\"");
}
function prepareFontFamily(fontFamily) {
	return typeof process === "undefined" ? fontFamily : fontFamily.trim().split(",").map(wrapFontFamily).join(",");
}
/**
* https://developer.mozilla.org/en-US/docs/Web/CSS/font-style
* @param fontStyle
* @returns CSS font style.
*/
function prepareFontStyle(fontStyle) {
	if (!fontStyle) return "";
	var targetFontStyle = fontStyle.trim().toLowerCase();
	switch (targetFontStyle) {
		case "normal":
		case "italic":
		case "oblique":
		case "inherit":
		case "initial":
		case "unset": return targetFontStyle;
		default:
			if (/^oblique\s+(-|)\d+deg$/.test(targetFontStyle)) return targetFontStyle;
			return "";
	}
}
/**
* https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight
* @param fontWeight
* @returns CSS font weight.
*/
function prepareFontWeight(fontWeight) {
	if (!fontWeight) return "";
	var targetFontWeight = fontWeight.trim().toLowerCase();
	switch (targetFontWeight) {
		case "normal":
		case "bold":
		case "lighter":
		case "bolder":
		case "inherit":
		case "initial":
		case "unset": return targetFontWeight;
		default:
			if (/^[\d.]+$/.test(targetFontWeight)) return targetFontWeight;
			return "";
	}
}
var Font = class Font {
	constructor(fontStyle, fontVariant, fontWeight, fontSize, fontFamily, inherit) {
		var inheritFont = inherit ? typeof inherit === "string" ? Font.parse(inherit) : inherit : {};
		this.fontFamily = fontFamily || inheritFont.fontFamily;
		this.fontSize = fontSize || inheritFont.fontSize;
		this.fontStyle = fontStyle || inheritFont.fontStyle;
		this.fontWeight = fontWeight || inheritFont.fontWeight;
		this.fontVariant = fontVariant || inheritFont.fontVariant;
	}
	static parse() {
		var font = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
		var inherit = arguments.length > 1 ? arguments[1] : void 0;
		var fontStyle = "";
		var fontVariant = "";
		var fontWeight = "";
		var fontSize = "";
		var fontFamily = "";
		var parts = compressSpaces(font).trim().split(" ");
		var set = {
			fontSize: false,
			fontStyle: false,
			fontWeight: false,
			fontVariant: false
		};
		parts.forEach((part) => {
			switch (true) {
				case !set.fontStyle && Font.styles.includes(part):
					if (part !== "inherit") fontStyle = part;
					set.fontStyle = true;
					break;
				case !set.fontVariant && Font.variants.includes(part):
					if (part !== "inherit") fontVariant = part;
					set.fontStyle = true;
					set.fontVariant = true;
					break;
				case !set.fontWeight && Font.weights.includes(part):
					if (part !== "inherit") fontWeight = part;
					set.fontStyle = true;
					set.fontVariant = true;
					set.fontWeight = true;
					break;
				case !set.fontSize:
					if (part !== "inherit") [fontSize] = part.split("/");
					set.fontStyle = true;
					set.fontVariant = true;
					set.fontWeight = true;
					set.fontSize = true;
					break;
				default: if (part !== "inherit") fontFamily += part;
			}
		});
		return new Font(fontStyle, fontVariant, fontWeight, fontSize, fontFamily, inherit);
	}
	toString() {
		return [
			prepareFontStyle(this.fontStyle),
			this.fontVariant,
			prepareFontWeight(this.fontWeight),
			this.fontSize,
			prepareFontFamily(this.fontFamily)
		].join(" ").trim();
	}
};
Font.styles = "normal|italic|oblique|inherit";
Font.variants = "normal|small-caps|inherit";
Font.weights = "normal|bold|bolder|lighter|100|200|300|400|500|600|700|800|900|inherit";
var BoundingBox = class {
	constructor() {
		var x1 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : NaN;
		var y1 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : NaN;
		var x2 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : NaN;
		var y2 = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : NaN;
		this.x1 = x1;
		this.y1 = y1;
		this.x2 = x2;
		this.y2 = y2;
		this.addPoint(x1, y1);
		this.addPoint(x2, y2);
	}
	get x() {
		return this.x1;
	}
	get y() {
		return this.y1;
	}
	get width() {
		return this.x2 - this.x1;
	}
	get height() {
		return this.y2 - this.y1;
	}
	addPoint(x, y) {
		if (typeof x !== "undefined") {
			if (isNaN(this.x1) || isNaN(this.x2)) {
				this.x1 = x;
				this.x2 = x;
			}
			if (x < this.x1) this.x1 = x;
			if (x > this.x2) this.x2 = x;
		}
		if (typeof y !== "undefined") {
			if (isNaN(this.y1) || isNaN(this.y2)) {
				this.y1 = y;
				this.y2 = y;
			}
			if (y < this.y1) this.y1 = y;
			if (y > this.y2) this.y2 = y;
		}
	}
	addX(x) {
		this.addPoint(x, null);
	}
	addY(y) {
		this.addPoint(null, y);
	}
	addBoundingBox(boundingBox) {
		if (!boundingBox) return;
		var { x1, y1, x2, y2 } = boundingBox;
		this.addPoint(x1, y1);
		this.addPoint(x2, y2);
	}
	sumCubic(t, p0, p1, p2, p3) {
		return Math.pow(1 - t, 3) * p0 + 3 * Math.pow(1 - t, 2) * t * p1 + 3 * (1 - t) * Math.pow(t, 2) * p2 + Math.pow(t, 3) * p3;
	}
	bezierCurveAdd(forX, p0, p1, p2, p3) {
		var b = 6 * p0 - 12 * p1 + 6 * p2;
		var a = -3 * p0 + 9 * p1 - 9 * p2 + 3 * p3;
		var c = 3 * p1 - 3 * p0;
		if (a === 0) {
			if (b === 0) return;
			var t = -c / b;
			if (0 < t && t < 1) {
				if (forX) this.addX(this.sumCubic(t, p0, p1, p2, p3));
				else this.addY(this.sumCubic(t, p0, p1, p2, p3));
			}
			return;
		}
		var b2ac = Math.pow(b, 2) - 4 * c * a;
		if (b2ac < 0) return;
		var t1 = (-b + Math.sqrt(b2ac)) / (2 * a);
		if (0 < t1 && t1 < 1) {
			if (forX) this.addX(this.sumCubic(t1, p0, p1, p2, p3));
			else this.addY(this.sumCubic(t1, p0, p1, p2, p3));
		}
		var t2 = (-b - Math.sqrt(b2ac)) / (2 * a);
		if (0 < t2 && t2 < 1) {
			if (forX) this.addX(this.sumCubic(t2, p0, p1, p2, p3));
			else this.addY(this.sumCubic(t2, p0, p1, p2, p3));
		}
	}
	addBezierCurve(p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y) {
		this.addPoint(p0x, p0y);
		this.addPoint(p3x, p3y);
		this.bezierCurveAdd(true, p0x, p1x, p2x, p3x);
		this.bezierCurveAdd(false, p0y, p1y, p2y, p3y);
	}
	addQuadraticCurve(p0x, p0y, p1x, p1y, p2x, p2y) {
		var cp1x = p0x + 2 / 3 * (p1x - p0x);
		var cp1y = p0y + 2 / 3 * (p1y - p0y);
		var cp2x = cp1x + 1 / 3 * (p2x - p0x);
		var cp2y = cp1y + 1 / 3 * (p2y - p0y);
		this.addBezierCurve(p0x, p0y, cp1x, cp2x, cp1y, cp2y, p2x, p2y);
	}
	isPointInBox(x, y) {
		var { x1, y1, x2, y2 } = this;
		return x1 <= x && x <= x2 && y1 <= y && y <= y2;
	}
};
var PathParser = class extends _ {
	constructor(path) {
		super(path.replace(/([+\-.])\s+/gm, "$1").replace(/[^MmZzLlHhVvCcSsQqTtAae\d\s.,+-].*/g, ""));
		this.control = null;
		this.start = null;
		this.current = null;
		this.command = null;
		this.commands = this.commands;
		this.i = -1;
		this.previousCommand = null;
		this.points = [];
		this.angles = [];
	}
	reset() {
		this.i = -1;
		this.command = null;
		this.previousCommand = null;
		this.start = new Point(0, 0);
		this.control = new Point(0, 0);
		this.current = new Point(0, 0);
		this.points = [];
		this.angles = [];
	}
	isEnd() {
		var { i, commands } = this;
		return i >= commands.length - 1;
	}
	next() {
		var command = this.commands[++this.i];
		this.previousCommand = this.command;
		this.command = command;
		return command;
	}
	getPoint() {
		var xProp = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "x";
		var yProp = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "y";
		var point = new Point(this.command[xProp], this.command[yProp]);
		return this.makeAbsolute(point);
	}
	getAsControlPoint(xProp, yProp) {
		var point = this.getPoint(xProp, yProp);
		this.control = point;
		return point;
	}
	getAsCurrentPoint(xProp, yProp) {
		var point = this.getPoint(xProp, yProp);
		this.current = point;
		return point;
	}
	getReflectedControlPoint() {
		var previousCommand = this.previousCommand.type;
		if (previousCommand !== _.CURVE_TO && previousCommand !== _.SMOOTH_CURVE_TO && previousCommand !== _.QUAD_TO && previousCommand !== _.SMOOTH_QUAD_TO) return this.current;
		var { current: { x: cx, y: cy }, control: { x: ox, y: oy } } = this;
		return new Point(2 * cx - ox, 2 * cy - oy);
	}
	makeAbsolute(point) {
		if (this.command.relative) {
			var { x, y } = this.current;
			point.x += x;
			point.y += y;
		}
		return point;
	}
	addMarker(point, from, priorTo) {
		var { points, angles } = this;
		if (priorTo && angles.length > 0 && !angles[angles.length - 1]) angles[angles.length - 1] = points[points.length - 1].angleTo(priorTo);
		this.addMarkerAngle(point, from ? from.angleTo(point) : null);
	}
	addMarkerAngle(point, angle) {
		this.points.push(point);
		this.angles.push(angle);
	}
	getMarkerPoints() {
		return this.points;
	}
	getMarkerAngles() {
		var { angles } = this;
		var len = angles.length;
		for (var i = 0; i < len; i++) if (!angles[i]) {
			for (var j = i + 1; j < len; j++) if (angles[j]) {
				angles[i] = angles[j];
				break;
			}
		}
		return angles;
	}
};
var RenderedElement = class extends Element {
	constructor() {
		super(...arguments);
		this.modifiedEmSizeStack = false;
	}
	calculateOpacity() {
		var opacity = 1;
		var element = this;
		while (element) {
			var opacityStyle = element.getStyle("opacity", false, true);
			if (opacityStyle.hasValue(true)) opacity *= opacityStyle.getNumber();
			element = element.parent;
		}
		return opacity;
	}
	setContext(ctx) {
		var fromMeasure = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		if (!fromMeasure) {
			var fillStyleProp = this.getStyle("fill");
			var fillOpacityStyleProp = this.getStyle("fill-opacity");
			var strokeStyleProp = this.getStyle("stroke");
			var strokeOpacityProp = this.getStyle("stroke-opacity");
			if (fillStyleProp.isUrlDefinition()) {
				var fillStyle = fillStyleProp.getFillStyleDefinition(this, fillOpacityStyleProp);
				if (fillStyle) ctx.fillStyle = fillStyle;
			} else if (fillStyleProp.hasValue()) {
				if (fillStyleProp.getString() === "currentColor") fillStyleProp.setValue(this.getStyle("color").getColor());
				var _fillStyle = fillStyleProp.getColor();
				if (_fillStyle !== "inherit") ctx.fillStyle = _fillStyle === "none" ? "rgba(0,0,0,0)" : _fillStyle;
			}
			if (fillOpacityStyleProp.hasValue()) ctx.fillStyle = new Property(this.document, "fill", ctx.fillStyle).addOpacity(fillOpacityStyleProp).getColor();
			if (strokeStyleProp.isUrlDefinition()) {
				var strokeStyle = strokeStyleProp.getFillStyleDefinition(this, strokeOpacityProp);
				if (strokeStyle) ctx.strokeStyle = strokeStyle;
			} else if (strokeStyleProp.hasValue()) {
				if (strokeStyleProp.getString() === "currentColor") strokeStyleProp.setValue(this.getStyle("color").getColor());
				var _strokeStyle = strokeStyleProp.getString();
				if (_strokeStyle !== "inherit") ctx.strokeStyle = _strokeStyle === "none" ? "rgba(0,0,0,0)" : _strokeStyle;
			}
			if (strokeOpacityProp.hasValue()) ctx.strokeStyle = new Property(this.document, "stroke", ctx.strokeStyle).addOpacity(strokeOpacityProp).getString();
			var strokeWidthStyleProp = this.getStyle("stroke-width");
			if (strokeWidthStyleProp.hasValue()) {
				var newLineWidth = strokeWidthStyleProp.getPixels();
				ctx.lineWidth = !newLineWidth ? PSEUDO_ZERO : newLineWidth;
			}
			var strokeLinecapStyleProp = this.getStyle("stroke-linecap");
			var strokeLinejoinStyleProp = this.getStyle("stroke-linejoin");
			var strokeMiterlimitProp = this.getStyle("stroke-miterlimit");
			var strokeDasharrayStyleProp = this.getStyle("stroke-dasharray");
			var strokeDashoffsetProp = this.getStyle("stroke-dashoffset");
			if (strokeLinecapStyleProp.hasValue()) ctx.lineCap = strokeLinecapStyleProp.getString();
			if (strokeLinejoinStyleProp.hasValue()) ctx.lineJoin = strokeLinejoinStyleProp.getString();
			if (strokeMiterlimitProp.hasValue()) ctx.miterLimit = strokeMiterlimitProp.getNumber();
			if (strokeDasharrayStyleProp.hasValue() && strokeDasharrayStyleProp.getString() !== "none") {
				var gaps = toNumbers(strokeDasharrayStyleProp.getString());
				if (typeof ctx.setLineDash !== "undefined") ctx.setLineDash(gaps);
				else if (typeof ctx.webkitLineDash !== "undefined") ctx.webkitLineDash = gaps;
				else if (typeof ctx.mozDash !== "undefined" && !(gaps.length === 1 && gaps[0] === 0)) ctx.mozDash = gaps;
				var offset = strokeDashoffsetProp.getPixels();
				if (typeof ctx.lineDashOffset !== "undefined") ctx.lineDashOffset = offset;
				else if (typeof ctx.webkitLineDashOffset !== "undefined") ctx.webkitLineDashOffset = offset;
				else if (typeof ctx.mozDashOffset !== "undefined") ctx.mozDashOffset = offset;
			}
		}
		this.modifiedEmSizeStack = false;
		if (typeof ctx.font !== "undefined") {
			var fontStyleProp = this.getStyle("font");
			var fontStyleStyleProp = this.getStyle("font-style");
			var fontVariantStyleProp = this.getStyle("font-variant");
			var fontWeightStyleProp = this.getStyle("font-weight");
			var fontSizeStyleProp = this.getStyle("font-size");
			var fontFamilyStyleProp = this.getStyle("font-family");
			var font = new Font(fontStyleStyleProp.getString(), fontVariantStyleProp.getString(), fontWeightStyleProp.getString(), fontSizeStyleProp.hasValue() ? "".concat(fontSizeStyleProp.getPixels(true), "px") : "", fontFamilyStyleProp.getString(), Font.parse(fontStyleProp.getString(), ctx.font));
			fontStyleStyleProp.setValue(font.fontStyle);
			fontVariantStyleProp.setValue(font.fontVariant);
			fontWeightStyleProp.setValue(font.fontWeight);
			fontSizeStyleProp.setValue(font.fontSize);
			fontFamilyStyleProp.setValue(font.fontFamily);
			ctx.font = font.toString();
			if (fontSizeStyleProp.isPixels()) {
				this.document.emSize = fontSizeStyleProp.getPixels();
				this.modifiedEmSizeStack = true;
			}
		}
		if (!fromMeasure) {
			this.applyEffects(ctx);
			ctx.globalAlpha = this.calculateOpacity();
		}
	}
	clearContext(ctx) {
		super.clearContext(ctx);
		if (this.modifiedEmSizeStack) this.document.popEmSize();
	}
};
var PathElement = class PathElement extends RenderedElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "path";
		this.pathParser = null;
		this.pathParser = new PathParser(this.getAttribute("d").getString());
	}
	path(ctx) {
		var { pathParser } = this;
		var boundingBox = new BoundingBox();
		pathParser.reset();
		if (ctx) ctx.beginPath();
		while (!pathParser.isEnd()) switch (pathParser.next().type) {
			case PathParser.MOVE_TO:
				this.pathM(ctx, boundingBox);
				break;
			case PathParser.LINE_TO:
				this.pathL(ctx, boundingBox);
				break;
			case PathParser.HORIZ_LINE_TO:
				this.pathH(ctx, boundingBox);
				break;
			case PathParser.VERT_LINE_TO:
				this.pathV(ctx, boundingBox);
				break;
			case PathParser.CURVE_TO:
				this.pathC(ctx, boundingBox);
				break;
			case PathParser.SMOOTH_CURVE_TO:
				this.pathS(ctx, boundingBox);
				break;
			case PathParser.QUAD_TO:
				this.pathQ(ctx, boundingBox);
				break;
			case PathParser.SMOOTH_QUAD_TO:
				this.pathT(ctx, boundingBox);
				break;
			case PathParser.ARC:
				this.pathA(ctx, boundingBox);
				break;
			case PathParser.CLOSE_PATH: this.pathZ(ctx, boundingBox);
		}
		return boundingBox;
	}
	getBoundingBox(_) {
		return this.path();
	}
	getMarkers() {
		var { pathParser } = this;
		var points = pathParser.getMarkerPoints();
		var angles = pathParser.getMarkerAngles();
		return points.map((point, i) => [point, angles[i]]);
	}
	renderChildren(ctx) {
		this.path(ctx);
		this.document.screen.mouse.checkPath(this, ctx);
		var fillRuleStyleProp = this.getStyle("fill-rule");
		if (ctx.fillStyle !== "") {
			if (fillRuleStyleProp.getString("inherit") !== "inherit") ctx.fill(fillRuleStyleProp.getString());
			else ctx.fill();
		}
		if (ctx.strokeStyle !== "") {
			if (this.getAttribute("vector-effect").getString() === "non-scaling-stroke") {
				ctx.save();
				ctx.setTransform(1, 0, 0, 1, 0, 0);
				ctx.stroke();
				ctx.restore();
			} else ctx.stroke();
		}
		var markers = this.getMarkers();
		if (markers) {
			var markersLastIndex = markers.length - 1;
			var markerStartStyleProp = this.getStyle("marker-start");
			var markerMidStyleProp = this.getStyle("marker-mid");
			var markerEndStyleProp = this.getStyle("marker-end");
			if (markerStartStyleProp.isUrlDefinition()) {
				var marker = markerStartStyleProp.getDefinition();
				var [point, angle] = markers[0];
				marker.render(ctx, point, angle);
			}
			if (markerMidStyleProp.isUrlDefinition()) {
				var _marker = markerMidStyleProp.getDefinition();
				for (var i = 1; i < markersLastIndex; i++) {
					var [_point, _angle] = markers[i];
					_marker.render(ctx, _point, _angle);
				}
			}
			if (markerEndStyleProp.isUrlDefinition()) {
				var _marker2 = markerEndStyleProp.getDefinition();
				var [_point2, _angle2] = markers[markersLastIndex];
				_marker2.render(ctx, _point2, _angle2);
			}
		}
	}
	static pathM(pathParser) {
		var point = pathParser.getAsCurrentPoint();
		pathParser.start = pathParser.current;
		return { point };
	}
	pathM(ctx, boundingBox) {
		var { pathParser } = this;
		var { point } = PathElement.pathM(pathParser);
		var { x, y } = point;
		pathParser.addMarker(point);
		boundingBox.addPoint(x, y);
		if (ctx) ctx.moveTo(x, y);
	}
	static pathL(pathParser) {
		var { current } = pathParser;
		return {
			current,
			point: pathParser.getAsCurrentPoint()
		};
	}
	pathL(ctx, boundingBox) {
		var { pathParser } = this;
		var { current, point } = PathElement.pathL(pathParser);
		var { x, y } = point;
		pathParser.addMarker(point, current);
		boundingBox.addPoint(x, y);
		if (ctx) ctx.lineTo(x, y);
	}
	static pathH(pathParser) {
		var { current, command } = pathParser;
		var point = new Point((command.relative ? current.x : 0) + command.x, current.y);
		pathParser.current = point;
		return {
			current,
			point
		};
	}
	pathH(ctx, boundingBox) {
		var { pathParser } = this;
		var { current, point } = PathElement.pathH(pathParser);
		var { x, y } = point;
		pathParser.addMarker(point, current);
		boundingBox.addPoint(x, y);
		if (ctx) ctx.lineTo(x, y);
	}
	static pathV(pathParser) {
		var { current, command } = pathParser;
		var point = new Point(current.x, (command.relative ? current.y : 0) + command.y);
		pathParser.current = point;
		return {
			current,
			point
		};
	}
	pathV(ctx, boundingBox) {
		var { pathParser } = this;
		var { current, point } = PathElement.pathV(pathParser);
		var { x, y } = point;
		pathParser.addMarker(point, current);
		boundingBox.addPoint(x, y);
		if (ctx) ctx.lineTo(x, y);
	}
	static pathC(pathParser) {
		var { current } = pathParser;
		return {
			current,
			point: pathParser.getPoint("x1", "y1"),
			controlPoint: pathParser.getAsControlPoint("x2", "y2"),
			currentPoint: pathParser.getAsCurrentPoint()
		};
	}
	pathC(ctx, boundingBox) {
		var { pathParser } = this;
		var { current, point, controlPoint, currentPoint } = PathElement.pathC(pathParser);
		pathParser.addMarker(currentPoint, controlPoint, point);
		boundingBox.addBezierCurve(current.x, current.y, point.x, point.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
		if (ctx) ctx.bezierCurveTo(point.x, point.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
	}
	static pathS(pathParser) {
		var { current } = pathParser;
		return {
			current,
			point: pathParser.getReflectedControlPoint(),
			controlPoint: pathParser.getAsControlPoint("x2", "y2"),
			currentPoint: pathParser.getAsCurrentPoint()
		};
	}
	pathS(ctx, boundingBox) {
		var { pathParser } = this;
		var { current, point, controlPoint, currentPoint } = PathElement.pathS(pathParser);
		pathParser.addMarker(currentPoint, controlPoint, point);
		boundingBox.addBezierCurve(current.x, current.y, point.x, point.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
		if (ctx) ctx.bezierCurveTo(point.x, point.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
	}
	static pathQ(pathParser) {
		var { current } = pathParser;
		return {
			current,
			controlPoint: pathParser.getAsControlPoint("x1", "y1"),
			currentPoint: pathParser.getAsCurrentPoint()
		};
	}
	pathQ(ctx, boundingBox) {
		var { pathParser } = this;
		var { current, controlPoint, currentPoint } = PathElement.pathQ(pathParser);
		pathParser.addMarker(currentPoint, controlPoint, controlPoint);
		boundingBox.addQuadraticCurve(current.x, current.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
		if (ctx) ctx.quadraticCurveTo(controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
	}
	static pathT(pathParser) {
		var { current } = pathParser;
		var controlPoint = pathParser.getReflectedControlPoint();
		pathParser.control = controlPoint;
		return {
			current,
			controlPoint,
			currentPoint: pathParser.getAsCurrentPoint()
		};
	}
	pathT(ctx, boundingBox) {
		var { pathParser } = this;
		var { current, controlPoint, currentPoint } = PathElement.pathT(pathParser);
		pathParser.addMarker(currentPoint, controlPoint, controlPoint);
		boundingBox.addQuadraticCurve(current.x, current.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
		if (ctx) ctx.quadraticCurveTo(controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
	}
	static pathA(pathParser) {
		var { current, command } = pathParser;
		var { rX, rY, xRot, lArcFlag, sweepFlag } = command;
		var xAxisRotation = xRot * (Math.PI / 180);
		var currentPoint = pathParser.getAsCurrentPoint();
		var currp = new Point(Math.cos(xAxisRotation) * (current.x - currentPoint.x) / 2 + Math.sin(xAxisRotation) * (current.y - currentPoint.y) / 2, -Math.sin(xAxisRotation) * (current.x - currentPoint.x) / 2 + Math.cos(xAxisRotation) * (current.y - currentPoint.y) / 2);
		var l = Math.pow(currp.x, 2) / Math.pow(rX, 2) + Math.pow(currp.y, 2) / Math.pow(rY, 2);
		if (l > 1) {
			rX *= Math.sqrt(l);
			rY *= Math.sqrt(l);
		}
		var s = (lArcFlag === sweepFlag ? -1 : 1) * Math.sqrt((Math.pow(rX, 2) * Math.pow(rY, 2) - Math.pow(rX, 2) * Math.pow(currp.y, 2) - Math.pow(rY, 2) * Math.pow(currp.x, 2)) / (Math.pow(rX, 2) * Math.pow(currp.y, 2) + Math.pow(rY, 2) * Math.pow(currp.x, 2)));
		if (isNaN(s)) s = 0;
		var cpp = new Point(s * rX * currp.y / rY, s * -rY * currp.x / rX);
		var centp = new Point((current.x + currentPoint.x) / 2 + Math.cos(xAxisRotation) * cpp.x - Math.sin(xAxisRotation) * cpp.y, (current.y + currentPoint.y) / 2 + Math.sin(xAxisRotation) * cpp.x + Math.cos(xAxisRotation) * cpp.y);
		var a1 = vectorsAngle([1, 0], [(currp.x - cpp.x) / rX, (currp.y - cpp.y) / rY]);
		var u = [(currp.x - cpp.x) / rX, (currp.y - cpp.y) / rY];
		var v = [(-currp.x - cpp.x) / rX, (-currp.y - cpp.y) / rY];
		var ad = vectorsAngle(u, v);
		if (vectorsRatio(u, v) <= -1) ad = Math.PI;
		if (vectorsRatio(u, v) >= 1) ad = 0;
		return {
			currentPoint,
			rX,
			rY,
			sweepFlag,
			xAxisRotation,
			centp,
			a1,
			ad
		};
	}
	pathA(ctx, boundingBox) {
		var { pathParser } = this;
		var { currentPoint, rX, rY, sweepFlag, xAxisRotation, centp, a1, ad } = PathElement.pathA(pathParser);
		var dir = 1 - sweepFlag ? 1 : -1;
		var ah = a1 + dir * (ad / 2);
		var halfWay = new Point(centp.x + rX * Math.cos(ah), centp.y + rY * Math.sin(ah));
		pathParser.addMarkerAngle(halfWay, ah - dir * Math.PI / 2);
		pathParser.addMarkerAngle(currentPoint, ah - dir * Math.PI);
		boundingBox.addPoint(currentPoint.x, currentPoint.y);
		if (ctx && !isNaN(a1) && !isNaN(ad)) {
			var r = rX > rY ? rX : rY;
			var sx = rX > rY ? 1 : rX / rY;
			var sy = rX > rY ? rY / rX : 1;
			ctx.translate(centp.x, centp.y);
			ctx.rotate(xAxisRotation);
			ctx.scale(sx, sy);
			ctx.arc(0, 0, r, a1, a1 + ad, Boolean(1 - sweepFlag));
			ctx.scale(1 / sx, 1 / sy);
			ctx.rotate(-xAxisRotation);
			ctx.translate(-centp.x, -centp.y);
		}
	}
	static pathZ(pathParser) {
		pathParser.current = pathParser.start;
	}
	pathZ(ctx, boundingBox) {
		PathElement.pathZ(this.pathParser);
		if (ctx) {
			if (boundingBox.x1 !== boundingBox.x2 && boundingBox.y1 !== boundingBox.y2) ctx.closePath();
		}
	}
};
var GlyphElement = class extends PathElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "glyph";
		this.horizAdvX = this.getAttribute("horiz-adv-x").getNumber();
		this.unicode = this.getAttribute("unicode").getString();
		this.arabicForm = this.getAttribute("arabic-form").getString();
	}
};
var TextElement = class TextElement extends RenderedElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, new.target === TextElement ? true : captureTextNodes);
		this.type = "text";
		this.x = 0;
		this.y = 0;
		this.measureCache = -1;
	}
	setContext(ctx) {
		var fromMeasure = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		super.setContext(ctx, fromMeasure);
		var textBaseline = this.getStyle("dominant-baseline").getTextBaseline() || this.getStyle("alignment-baseline").getTextBaseline();
		if (textBaseline) ctx.textBaseline = textBaseline;
	}
	initializeCoordinates() {
		this.x = 0;
		this.y = 0;
		this.leafTexts = [];
		this.textChunkStart = 0;
		this.minX = Number.POSITIVE_INFINITY;
		this.maxX = Number.NEGATIVE_INFINITY;
	}
	getBoundingBox(ctx) {
		if (this.type !== "text") return this.getTElementBoundingBox(ctx);
		this.initializeCoordinates();
		this.adjustChildCoordinatesRecursive(ctx);
		var boundingBox = null;
		this.children.forEach((_, i) => {
			var childBoundingBox = this.getChildBoundingBox(ctx, this, this, i);
			if (!boundingBox) boundingBox = childBoundingBox;
			else boundingBox.addBoundingBox(childBoundingBox);
		});
		return boundingBox;
	}
	getFontSize() {
		var { document, parent } = this;
		var inheritFontSize = Font.parse(document.ctx.font).fontSize;
		return parent.getStyle("font-size").getNumber(inheritFontSize);
	}
	getTElementBoundingBox(ctx) {
		var fontSize = this.getFontSize();
		return new BoundingBox(this.x, this.y - fontSize, this.x + this.measureText(ctx), this.y);
	}
	getGlyph(font, text, i) {
		var char = text[i];
		var glyph = null;
		if (font.isArabic) {
			var len = text.length;
			var prevChar = text[i - 1];
			var nextChar = text[i + 1];
			var arabicForm = "isolated";
			if ((i === 0 || prevChar === " ") && i < len - 1 && nextChar !== " ") arabicForm = "terminal";
			if (i > 0 && prevChar !== " " && i < len - 1 && nextChar !== " ") arabicForm = "medial";
			if (i > 0 && prevChar !== " " && (i === len - 1 || nextChar === " ")) arabicForm = "initial";
			if (typeof font.glyphs[char] !== "undefined") {
				var maybeGlyph = font.glyphs[char];
				glyph = maybeGlyph instanceof GlyphElement ? maybeGlyph : maybeGlyph[arabicForm];
			}
		} else glyph = font.glyphs[char];
		if (!glyph) glyph = font.missingGlyph;
		return glyph;
	}
	getText() {
		return "";
	}
	getTextFromNode(node) {
		var textNode = node || this.node;
		var childNodes = Array.from(textNode.parentNode.childNodes);
		var index = childNodes.indexOf(textNode);
		var lastIndex = childNodes.length - 1;
		var text = compressSpaces(textNode.textContent || "");
		if (index === 0) text = trimLeft(text);
		if (index === lastIndex) text = trimRight(text);
		return text;
	}
	renderChildren(ctx) {
		if (this.type !== "text") {
			this.renderTElementChildren(ctx);
			return;
		}
		this.initializeCoordinates();
		this.adjustChildCoordinatesRecursive(ctx);
		this.children.forEach((_, i) => {
			this.renderChild(ctx, this, this, i);
		});
		var { mouse } = this.document.screen;
		if (mouse.isWorking()) mouse.checkBoundingBox(this, this.getBoundingBox(ctx));
	}
	renderTElementChildren(ctx) {
		var { document, parent } = this;
		var renderText = this.getText();
		var customFont = parent.getStyle("font-family").getDefinition();
		if (customFont) {
			var { unitsPerEm } = customFont.fontFace;
			var ctxFont = Font.parse(document.ctx.font);
			var fontSize = parent.getStyle("font-size").getNumber(ctxFont.fontSize);
			var fontStyle = parent.getStyle("font-style").getString(ctxFont.fontStyle);
			var scale = fontSize / unitsPerEm;
			var text = customFont.isRTL ? renderText.split("").reverse().join("") : renderText;
			var dx = toNumbers(parent.getAttribute("dx").getString());
			var len = text.length;
			for (var i = 0; i < len; i++) {
				var glyph = this.getGlyph(customFont, text, i);
				ctx.translate(this.x, this.y);
				ctx.scale(scale, -scale);
				var lw = ctx.lineWidth;
				ctx.lineWidth = ctx.lineWidth * unitsPerEm / fontSize;
				if (fontStyle === "italic") ctx.transform(1, 0, .4, 1, 0, 0);
				glyph.render(ctx);
				if (fontStyle === "italic") ctx.transform(1, 0, -.4, 1, 0, 0);
				ctx.lineWidth = lw;
				ctx.scale(1 / scale, -1 / scale);
				ctx.translate(-this.x, -this.y);
				this.x += fontSize * (glyph.horizAdvX || customFont.horizAdvX) / unitsPerEm;
				if (typeof dx[i] !== "undefined" && !isNaN(dx[i])) this.x += dx[i];
			}
			return;
		}
		var { x, y } = this;
		if (ctx.fillStyle) ctx.fillText(renderText, x, y);
		if (ctx.strokeStyle) ctx.strokeText(renderText, x, y);
	}
	applyAnchoring() {
		if (this.textChunkStart >= this.leafTexts.length) return;
		var firstElement = this.leafTexts[this.textChunkStart];
		var textAnchor = firstElement.getStyle("text-anchor").getString("start");
		var isRTL = false;
		var shift = 0;
		if (textAnchor === "start" && !isRTL || textAnchor === "end" && isRTL) shift = firstElement.x - this.minX;
		else if (textAnchor === "end" && !isRTL || textAnchor === "start" && isRTL) shift = firstElement.x - this.maxX;
		else shift = firstElement.x - (this.minX + this.maxX) / 2;
		for (var i = this.textChunkStart; i < this.leafTexts.length; i++) this.leafTexts[i].x += shift;
		this.minX = Number.POSITIVE_INFINITY;
		this.maxX = Number.NEGATIVE_INFINITY;
		this.textChunkStart = this.leafTexts.length;
	}
	adjustChildCoordinatesRecursive(ctx) {
		this.children.forEach((_, i) => {
			this.adjustChildCoordinatesRecursiveCore(ctx, this, this, i);
		});
		this.applyAnchoring();
	}
	adjustChildCoordinatesRecursiveCore(ctx, textParent, parent, i) {
		var child = parent.children[i];
		if (child.children.length > 0) child.children.forEach((_, i) => {
			textParent.adjustChildCoordinatesRecursiveCore(ctx, textParent, child, i);
		});
		else this.adjustChildCoordinates(ctx, textParent, parent, i);
	}
	adjustChildCoordinates(ctx, textParent, parent, i) {
		var child = parent.children[i];
		if (typeof child.measureText !== "function") return child;
		ctx.save();
		child.setContext(ctx, true);
		var xAttr = child.getAttribute("x");
		var yAttr = child.getAttribute("y");
		var dxAttr = child.getAttribute("dx");
		var dyAttr = child.getAttribute("dy");
		var customFont = child.getStyle("font-family").getDefinition();
		var isRTL = Boolean(customFont) && customFont.isRTL;
		if (i === 0) {
			if (!xAttr.hasValue()) xAttr.setValue(child.getInheritedAttribute("x"));
			if (!yAttr.hasValue()) yAttr.setValue(child.getInheritedAttribute("y"));
			if (!dxAttr.hasValue()) dxAttr.setValue(child.getInheritedAttribute("dx"));
			if (!dyAttr.hasValue()) dyAttr.setValue(child.getInheritedAttribute("dy"));
		}
		var width = child.measureText(ctx);
		if (isRTL) textParent.x -= width;
		if (xAttr.hasValue()) {
			textParent.applyAnchoring();
			child.x = xAttr.getPixels("x");
			if (dxAttr.hasValue()) child.x += dxAttr.getPixels("x");
		} else {
			if (dxAttr.hasValue()) textParent.x += dxAttr.getPixels("x");
			child.x = textParent.x;
		}
		textParent.x = child.x;
		if (!isRTL) textParent.x += width;
		if (yAttr.hasValue()) {
			child.y = yAttr.getPixels("y");
			if (dyAttr.hasValue()) child.y += dyAttr.getPixels("y");
		} else {
			if (dyAttr.hasValue()) textParent.y += dyAttr.getPixels("y");
			child.y = textParent.y;
		}
		textParent.y = child.y;
		textParent.leafTexts.push(child);
		textParent.minX = Math.min(textParent.minX, child.x, child.x + width);
		textParent.maxX = Math.max(textParent.maxX, child.x, child.x + width);
		child.clearContext(ctx);
		ctx.restore();
		return child;
	}
	getChildBoundingBox(ctx, textParent, parent, i) {
		var child = parent.children[i];
		if (typeof child.getBoundingBox !== "function") return null;
		var boundingBox = child.getBoundingBox(ctx);
		if (!boundingBox) return null;
		child.children.forEach((_, i) => {
			var childBoundingBox = textParent.getChildBoundingBox(ctx, textParent, child, i);
			boundingBox.addBoundingBox(childBoundingBox);
		});
		return boundingBox;
	}
	renderChild(ctx, textParent, parent, i) {
		var child = parent.children[i];
		child.render(ctx);
		child.children.forEach((_, i) => {
			textParent.renderChild(ctx, textParent, child, i);
		});
	}
	measureText(ctx) {
		var { measureCache } = this;
		if (~measureCache) return measureCache;
		var renderText = this.getText();
		var measure = this.measureTargetText(ctx, renderText);
		this.measureCache = measure;
		return measure;
	}
	measureTargetText(ctx, targetText) {
		if (!targetText.length) return 0;
		var { parent } = this;
		var customFont = parent.getStyle("font-family").getDefinition();
		if (customFont) {
			var fontSize = this.getFontSize();
			var text = customFont.isRTL ? targetText.split("").reverse().join("") : targetText;
			var dx = toNumbers(parent.getAttribute("dx").getString());
			var len = text.length;
			var _measure = 0;
			for (var i = 0; i < len; i++) {
				var glyph = this.getGlyph(customFont, text, i);
				_measure += (glyph.horizAdvX || customFont.horizAdvX) * fontSize / customFont.fontFace.unitsPerEm;
				if (typeof dx[i] !== "undefined" && !isNaN(dx[i])) _measure += dx[i];
			}
			return _measure;
		}
		if (!ctx.measureText) return targetText.length * 10;
		ctx.save();
		this.setContext(ctx, true);
		var { width: measure } = ctx.measureText(targetText);
		this.clearContext(ctx);
		ctx.restore();
		return measure;
	}
	/**
	* Inherits positional attributes from {@link TextElement} parent(s). Attributes
	* are only inherited from a parent to its first child.
	* @param name - The attribute name.
	* @returns The attribute value or null.
	*/
	getInheritedAttribute(name) {
		var current = this;
		while (current instanceof TextElement && current.isFirstChild()) {
			var parentAttr = current.parent.getAttribute(name);
			if (parentAttr.hasValue(true)) return parentAttr.getValue("0");
			current = current.parent;
		}
		return null;
	}
};
var TSpanElement = class TSpanElement extends TextElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, new.target === TSpanElement ? true : captureTextNodes);
		this.type = "tspan";
		this.text = this.children.length > 0 ? "" : this.getTextFromNode();
	}
	getText() {
		return this.text;
	}
};
var TextNode = class extends TSpanElement {
	constructor() {
		super(...arguments);
		this.type = "textNode";
	}
};
var SVGElement = class extends RenderedElement {
	constructor() {
		super(...arguments);
		this.type = "svg";
		this.root = false;
	}
	setContext(ctx) {
		var _this$node$parentNode;
		var { document } = this;
		var { screen, window } = document;
		var canvas = ctx.canvas;
		screen.setDefaults(ctx);
		if (canvas.style && typeof ctx.font !== "undefined" && window && typeof window.getComputedStyle !== "undefined") {
			ctx.font = window.getComputedStyle(canvas).getPropertyValue("font");
			var fontSizeProp = new Property(document, "fontSize", Font.parse(ctx.font).fontSize);
			if (fontSizeProp.hasValue()) {
				document.rootEmSize = fontSizeProp.getPixels("y");
				document.emSize = document.rootEmSize;
			}
		}
		if (!this.getAttribute("x").hasValue()) this.getAttribute("x", true).setValue(0);
		if (!this.getAttribute("y").hasValue()) this.getAttribute("y", true).setValue(0);
		var { width, height } = screen.viewPort;
		if (!this.getStyle("width").hasValue()) this.getStyle("width", true).setValue("100%");
		if (!this.getStyle("height").hasValue()) this.getStyle("height", true).setValue("100%");
		if (!this.getStyle("color").hasValue()) this.getStyle("color", true).setValue("black");
		var refXAttr = this.getAttribute("refX");
		var refYAttr = this.getAttribute("refY");
		var viewBoxAttr = this.getAttribute("viewBox");
		var viewBox = viewBoxAttr.hasValue() ? toNumbers(viewBoxAttr.getString()) : null;
		var clip = !this.root && this.getStyle("overflow").getValue("hidden") !== "visible";
		var minX = 0;
		var minY = 0;
		var clipX = 0;
		var clipY = 0;
		if (viewBox) {
			minX = viewBox[0];
			minY = viewBox[1];
		}
		if (!this.root) {
			width = this.getStyle("width").getPixels("x");
			height = this.getStyle("height").getPixels("y");
			if (this.type === "marker") {
				clipX = minX;
				clipY = minY;
				minX = 0;
				minY = 0;
			}
		}
		screen.viewPort.setCurrent(width, height);
		if (this.node && (!this.parent || ((_this$node$parentNode = this.node.parentNode) === null || _this$node$parentNode === void 0 ? void 0 : _this$node$parentNode.nodeName) === "foreignObject") && this.getStyle("transform", false, true).hasValue() && !this.getStyle("transform-origin", false, true).hasValue()) this.getStyle("transform-origin", true, true).setValue("50% 50%");
		super.setContext(ctx);
		ctx.translate(this.getAttribute("x").getPixels("x"), this.getAttribute("y").getPixels("y"));
		if (viewBox) {
			width = viewBox[2];
			height = viewBox[3];
		}
		document.setViewBox({
			ctx,
			aspectRatio: this.getAttribute("preserveAspectRatio").getString(),
			width: screen.viewPort.width,
			desiredWidth: width,
			height: screen.viewPort.height,
			desiredHeight: height,
			minX,
			minY,
			refX: refXAttr.getValue(),
			refY: refYAttr.getValue(),
			clip,
			clipX,
			clipY
		});
		if (viewBox) {
			screen.viewPort.removeCurrent();
			screen.viewPort.setCurrent(width, height);
		}
	}
	clearContext(ctx) {
		super.clearContext(ctx);
		this.document.screen.viewPort.removeCurrent();
	}
	/**
	* Resize SVG to fit in given size.
	* @param width
	* @param height
	* @param preserveAspectRatio
	*/
	resize(width) {
		var height = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : width;
		var preserveAspectRatio = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		var widthAttr = this.getAttribute("width", true);
		var heightAttr = this.getAttribute("height", true);
		var viewBoxAttr = this.getAttribute("viewBox");
		var styleAttr = this.getAttribute("style");
		var originWidth = widthAttr.getNumber(0);
		var originHeight = heightAttr.getNumber(0);
		if (preserveAspectRatio) {
			if (typeof preserveAspectRatio === "string") this.getAttribute("preserveAspectRatio", true).setValue(preserveAspectRatio);
			else {
				var preserveAspectRatioAttr = this.getAttribute("preserveAspectRatio");
				if (preserveAspectRatioAttr.hasValue()) preserveAspectRatioAttr.setValue(preserveAspectRatioAttr.getString().replace(/^\s*(\S.*\S)\s*$/, "$1"));
			}
		}
		widthAttr.setValue(width);
		heightAttr.setValue(height);
		if (!viewBoxAttr.hasValue()) viewBoxAttr.setValue("0 0 ".concat(originWidth || width, " ").concat(originHeight || height));
		if (styleAttr.hasValue()) {
			var widthStyle = this.getStyle("width");
			var heightStyle = this.getStyle("height");
			if (widthStyle.hasValue()) widthStyle.setValue("".concat(width, "px"));
			if (heightStyle.hasValue()) heightStyle.setValue("".concat(height, "px"));
		}
	}
};
var RectElement = class extends PathElement {
	constructor() {
		super(...arguments);
		this.type = "rect";
	}
	path(ctx) {
		var x = this.getAttribute("x").getPixels("x");
		var y = this.getAttribute("y").getPixels("y");
		var width = this.getStyle("width", false, true).getPixels("x");
		var height = this.getStyle("height", false, true).getPixels("y");
		var rxAttr = this.getAttribute("rx");
		var ryAttr = this.getAttribute("ry");
		var rx = rxAttr.getPixels("x");
		var ry = ryAttr.getPixels("y");
		if (rxAttr.hasValue() && !ryAttr.hasValue()) ry = rx;
		if (ryAttr.hasValue() && !rxAttr.hasValue()) rx = ry;
		rx = Math.min(rx, width / 2);
		ry = Math.min(ry, height / 2);
		if (ctx) {
			var KAPPA = 4 * ((Math.sqrt(2) - 1) / 3);
			ctx.beginPath();
			if (height > 0 && width > 0) {
				ctx.moveTo(x + rx, y);
				ctx.lineTo(x + width - rx, y);
				ctx.bezierCurveTo(x + width - rx + KAPPA * rx, y, x + width, y + ry - KAPPA * ry, x + width, y + ry);
				ctx.lineTo(x + width, y + height - ry);
				ctx.bezierCurveTo(x + width, y + height - ry + KAPPA * ry, x + width - rx + KAPPA * rx, y + height, x + width - rx, y + height);
				ctx.lineTo(x + rx, y + height);
				ctx.bezierCurveTo(x + rx - KAPPA * rx, y + height, x, y + height - ry + KAPPA * ry, x, y + height - ry);
				ctx.lineTo(x, y + ry);
				ctx.bezierCurveTo(x, y + ry - KAPPA * ry, x + rx - KAPPA * rx, y, x + rx, y);
				ctx.closePath();
			}
		}
		return new BoundingBox(x, y, x + width, y + height);
	}
	getMarkers() {
		return null;
	}
};
var CircleElement = class extends PathElement {
	constructor() {
		super(...arguments);
		this.type = "circle";
	}
	path(ctx) {
		var cx = this.getAttribute("cx").getPixels("x");
		var cy = this.getAttribute("cy").getPixels("y");
		var r = this.getAttribute("r").getPixels();
		if (ctx && r > 0) {
			ctx.beginPath();
			ctx.arc(cx, cy, r, 0, Math.PI * 2, false);
			ctx.closePath();
		}
		return new BoundingBox(cx - r, cy - r, cx + r, cy + r);
	}
	getMarkers() {
		return null;
	}
};
var EllipseElement = class extends PathElement {
	constructor() {
		super(...arguments);
		this.type = "ellipse";
	}
	path(ctx) {
		var KAPPA = 4 * ((Math.sqrt(2) - 1) / 3);
		var rx = this.getAttribute("rx").getPixels("x");
		var ry = this.getAttribute("ry").getPixels("y");
		var cx = this.getAttribute("cx").getPixels("x");
		var cy = this.getAttribute("cy").getPixels("y");
		if (ctx && rx > 0 && ry > 0) {
			ctx.beginPath();
			ctx.moveTo(cx + rx, cy);
			ctx.bezierCurveTo(cx + rx, cy + KAPPA * ry, cx + KAPPA * rx, cy + ry, cx, cy + ry);
			ctx.bezierCurveTo(cx - KAPPA * rx, cy + ry, cx - rx, cy + KAPPA * ry, cx - rx, cy);
			ctx.bezierCurveTo(cx - rx, cy - KAPPA * ry, cx - KAPPA * rx, cy - ry, cx, cy - ry);
			ctx.bezierCurveTo(cx + KAPPA * rx, cy - ry, cx + rx, cy - KAPPA * ry, cx + rx, cy);
			ctx.closePath();
		}
		return new BoundingBox(cx - rx, cy - ry, cx + rx, cy + ry);
	}
	getMarkers() {
		return null;
	}
};
var LineElement = class extends PathElement {
	constructor() {
		super(...arguments);
		this.type = "line";
	}
	getPoints() {
		return [new Point(this.getAttribute("x1").getPixels("x"), this.getAttribute("y1").getPixels("y")), new Point(this.getAttribute("x2").getPixels("x"), this.getAttribute("y2").getPixels("y"))];
	}
	path(ctx) {
		var [{ x: x0, y: y0 }, { x: x1, y: y1 }] = this.getPoints();
		if (ctx) {
			ctx.beginPath();
			ctx.moveTo(x0, y0);
			ctx.lineTo(x1, y1);
		}
		return new BoundingBox(x0, y0, x1, y1);
	}
	getMarkers() {
		var [p0, p1] = this.getPoints();
		var a = p0.angleTo(p1);
		return [[p0, a], [p1, a]];
	}
};
var PolylineElement = class extends PathElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "polyline";
		this.points = [];
		this.points = Point.parsePath(this.getAttribute("points").getString());
	}
	path(ctx) {
		var { points } = this;
		var [{ x: x0, y: y0 }] = points;
		var boundingBox = new BoundingBox(x0, y0);
		if (ctx) {
			ctx.beginPath();
			ctx.moveTo(x0, y0);
		}
		points.forEach((_ref) => {
			var { x, y } = _ref;
			boundingBox.addPoint(x, y);
			if (ctx) ctx.lineTo(x, y);
		});
		return boundingBox;
	}
	getMarkers() {
		var { points } = this;
		var lastIndex = points.length - 1;
		var markers = [];
		points.forEach((point, i) => {
			if (i === lastIndex) return;
			markers.push([point, point.angleTo(points[i + 1])]);
		});
		if (markers.length > 0) markers.push([points[points.length - 1], markers[markers.length - 1][1]]);
		return markers;
	}
};
var PolygonElement = class extends PolylineElement {
	constructor() {
		super(...arguments);
		this.type = "polygon";
	}
	path(ctx) {
		var boundingBox = super.path(ctx);
		var [{ x, y }] = this.points;
		if (ctx) {
			ctx.lineTo(x, y);
			ctx.closePath();
		}
		return boundingBox;
	}
};
var PatternElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "pattern";
	}
	createPattern(ctx, _, parentOpacityProp) {
		var width = this.getStyle("width").getPixels("x", true);
		var height = this.getStyle("height").getPixels("y", true);
		var patternSvg = new SVGElement(this.document, null);
		patternSvg.attributes.viewBox = new Property(this.document, "viewBox", this.getAttribute("viewBox").getValue());
		patternSvg.attributes.width = new Property(this.document, "width", "".concat(width, "px"));
		patternSvg.attributes.height = new Property(this.document, "height", "".concat(height, "px"));
		patternSvg.attributes.transform = new Property(this.document, "transform", this.getAttribute("patternTransform").getValue());
		patternSvg.children = this.children;
		var patternCanvas = this.document.createCanvas(width, height);
		var patternCtx = patternCanvas.getContext("2d");
		var xAttr = this.getAttribute("x");
		var yAttr = this.getAttribute("y");
		if (xAttr.hasValue() && yAttr.hasValue()) patternCtx.translate(xAttr.getPixels("x", true), yAttr.getPixels("y", true));
		if (parentOpacityProp.hasValue()) this.styles["fill-opacity"] = parentOpacityProp;
		else Reflect.deleteProperty(this.styles, "fill-opacity");
		for (var x = -1; x <= 1; x++) for (var y = -1; y <= 1; y++) {
			patternCtx.save();
			patternSvg.attributes.x = new Property(this.document, "x", x * patternCanvas.width);
			patternSvg.attributes.y = new Property(this.document, "y", y * patternCanvas.height);
			patternSvg.render(patternCtx);
			patternCtx.restore();
		}
		return ctx.createPattern(patternCanvas, "repeat");
	}
};
var MarkerElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "marker";
	}
	render(ctx, point, angle) {
		if (!point) return;
		var { x, y } = point;
		var orient = this.getAttribute("orient").getString("auto");
		var markerUnits = this.getAttribute("markerUnits").getString("strokeWidth");
		ctx.translate(x, y);
		if (orient === "auto") ctx.rotate(angle);
		if (markerUnits === "strokeWidth") ctx.scale(ctx.lineWidth, ctx.lineWidth);
		ctx.save();
		var markerSvg = new SVGElement(this.document, null);
		markerSvg.type = this.type;
		markerSvg.attributes.viewBox = new Property(this.document, "viewBox", this.getAttribute("viewBox").getValue());
		markerSvg.attributes.refX = new Property(this.document, "refX", this.getAttribute("refX").getValue());
		markerSvg.attributes.refY = new Property(this.document, "refY", this.getAttribute("refY").getValue());
		markerSvg.attributes.width = new Property(this.document, "width", this.getAttribute("markerWidth").getValue());
		markerSvg.attributes.height = new Property(this.document, "height", this.getAttribute("markerHeight").getValue());
		markerSvg.attributes.overflow = new Property(this.document, "overflow", this.getAttribute("overflow").getValue());
		markerSvg.attributes.fill = new Property(this.document, "fill", this.getAttribute("fill").getColor("black"));
		markerSvg.attributes.stroke = new Property(this.document, "stroke", this.getAttribute("stroke").getValue("none"));
		markerSvg.children = this.children;
		markerSvg.render(ctx);
		ctx.restore();
		if (markerUnits === "strokeWidth") ctx.scale(1 / ctx.lineWidth, 1 / ctx.lineWidth);
		if (orient === "auto") ctx.rotate(-angle);
		ctx.translate(-x, -y);
	}
};
var DefsElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "defs";
	}
	render() {}
};
var GElement = class extends RenderedElement {
	constructor() {
		super(...arguments);
		this.type = "g";
	}
	getBoundingBox(ctx) {
		var boundingBox = new BoundingBox();
		this.children.forEach((child) => {
			boundingBox.addBoundingBox(child.getBoundingBox(ctx));
		});
		return boundingBox;
	}
};
var GradientElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.attributesToInherit = ["gradientUnits"];
		this.stops = [];
		var { stops, children } = this;
		children.forEach((child) => {
			if (child.type === "stop") stops.push(child);
		});
	}
	getGradientUnits() {
		return this.getAttribute("gradientUnits").getString("objectBoundingBox");
	}
	createGradient(ctx, element, parentOpacityProp) {
		var stopsContainer = this;
		if (this.getHrefAttribute().hasValue()) {
			stopsContainer = this.getHrefAttribute().getDefinition();
			this.inheritStopContainer(stopsContainer);
		}
		var { stops } = stopsContainer;
		var gradient = this.getGradient(ctx, element);
		if (!gradient) return this.addParentOpacity(parentOpacityProp, stops[stops.length - 1].color);
		stops.forEach((stop) => {
			gradient.addColorStop(stop.offset, this.addParentOpacity(parentOpacityProp, stop.color));
		});
		if (this.getAttribute("gradientTransform").hasValue()) {
			var { document } = this;
			var { MAX_VIRTUAL_PIXELS, viewPort } = document.screen;
			var [rootView] = viewPort.viewPorts;
			var rect = new RectElement(document, null);
			rect.attributes.x = new Property(document, "x", -MAX_VIRTUAL_PIXELS / 3);
			rect.attributes.y = new Property(document, "y", -MAX_VIRTUAL_PIXELS / 3);
			rect.attributes.width = new Property(document, "width", MAX_VIRTUAL_PIXELS);
			rect.attributes.height = new Property(document, "height", MAX_VIRTUAL_PIXELS);
			var group = new GElement(document, null);
			group.attributes.transform = new Property(document, "transform", this.getAttribute("gradientTransform").getValue());
			group.children = [rect];
			var patternSvg = new SVGElement(document, null);
			patternSvg.attributes.x = new Property(document, "x", 0);
			patternSvg.attributes.y = new Property(document, "y", 0);
			patternSvg.attributes.width = new Property(document, "width", rootView.width);
			patternSvg.attributes.height = new Property(document, "height", rootView.height);
			patternSvg.children = [group];
			var patternCanvas = document.createCanvas(rootView.width, rootView.height);
			var patternCtx = patternCanvas.getContext("2d");
			patternCtx.fillStyle = gradient;
			patternSvg.render(patternCtx);
			return patternCtx.createPattern(patternCanvas, "no-repeat");
		}
		return gradient;
	}
	inheritStopContainer(stopsContainer) {
		this.attributesToInherit.forEach((attributeToInherit) => {
			if (!this.getAttribute(attributeToInherit).hasValue() && stopsContainer.getAttribute(attributeToInherit).hasValue()) this.getAttribute(attributeToInherit, true).setValue(stopsContainer.getAttribute(attributeToInherit).getValue());
		});
	}
	addParentOpacity(parentOpacityProp, color) {
		if (parentOpacityProp.hasValue()) return new Property(this.document, "color", color).addOpacity(parentOpacityProp).getColor();
		return color;
	}
};
var LinearGradientElement = class extends GradientElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "linearGradient";
		this.attributesToInherit.push("x1", "y1", "x2", "y2");
	}
	getGradient(ctx, element) {
		var isBoundingBoxUnits = this.getGradientUnits() === "objectBoundingBox";
		var boundingBox = isBoundingBoxUnits ? element.getBoundingBox(ctx) : null;
		if (isBoundingBoxUnits && !boundingBox) return null;
		if (!this.getAttribute("x1").hasValue() && !this.getAttribute("y1").hasValue() && !this.getAttribute("x2").hasValue() && !this.getAttribute("y2").hasValue()) {
			this.getAttribute("x1", true).setValue(0);
			this.getAttribute("y1", true).setValue(0);
			this.getAttribute("x2", true).setValue(1);
			this.getAttribute("y2", true).setValue(0);
		}
		var x1 = isBoundingBoxUnits ? boundingBox.x + boundingBox.width * this.getAttribute("x1").getNumber() : this.getAttribute("x1").getPixels("x");
		var y1 = isBoundingBoxUnits ? boundingBox.y + boundingBox.height * this.getAttribute("y1").getNumber() : this.getAttribute("y1").getPixels("y");
		var x2 = isBoundingBoxUnits ? boundingBox.x + boundingBox.width * this.getAttribute("x2").getNumber() : this.getAttribute("x2").getPixels("x");
		var y2 = isBoundingBoxUnits ? boundingBox.y + boundingBox.height * this.getAttribute("y2").getNumber() : this.getAttribute("y2").getPixels("y");
		if (x1 === x2 && y1 === y2) return null;
		return ctx.createLinearGradient(x1, y1, x2, y2);
	}
};
var RadialGradientElement = class extends GradientElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "radialGradient";
		this.attributesToInherit.push("cx", "cy", "r", "fx", "fy", "fr");
	}
	getGradient(ctx, element) {
		var isBoundingBoxUnits = this.getGradientUnits() === "objectBoundingBox";
		var boundingBox = element.getBoundingBox(ctx);
		if (isBoundingBoxUnits && !boundingBox) return null;
		if (!this.getAttribute("cx").hasValue()) this.getAttribute("cx", true).setValue("50%");
		if (!this.getAttribute("cy").hasValue()) this.getAttribute("cy", true).setValue("50%");
		if (!this.getAttribute("r").hasValue()) this.getAttribute("r", true).setValue("50%");
		var cx = isBoundingBoxUnits ? boundingBox.x + boundingBox.width * this.getAttribute("cx").getNumber() : this.getAttribute("cx").getPixels("x");
		var cy = isBoundingBoxUnits ? boundingBox.y + boundingBox.height * this.getAttribute("cy").getNumber() : this.getAttribute("cy").getPixels("y");
		var fx = cx;
		var fy = cy;
		if (this.getAttribute("fx").hasValue()) fx = isBoundingBoxUnits ? boundingBox.x + boundingBox.width * this.getAttribute("fx").getNumber() : this.getAttribute("fx").getPixels("x");
		if (this.getAttribute("fy").hasValue()) fy = isBoundingBoxUnits ? boundingBox.y + boundingBox.height * this.getAttribute("fy").getNumber() : this.getAttribute("fy").getPixels("y");
		var r = isBoundingBoxUnits ? (boundingBox.width + boundingBox.height) / 2 * this.getAttribute("r").getNumber() : this.getAttribute("r").getPixels();
		var fr = this.getAttribute("fr").getPixels();
		return ctx.createRadialGradient(fx, fy, fr, cx, cy, r);
	}
};
var StopElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "stop";
		var offset = Math.max(0, Math.min(1, this.getAttribute("offset").getNumber()));
		var stopOpacity = this.getStyle("stop-opacity");
		var stopColor = this.getStyle("stop-color", true);
		if (stopColor.getString() === "") stopColor.setValue("#000");
		if (stopOpacity.hasValue()) stopColor = stopColor.addOpacity(stopOpacity);
		this.offset = offset;
		this.color = stopColor.getColor();
	}
};
var AnimateElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "animate";
		this.duration = 0;
		this.initialValue = null;
		this.initialUnits = "";
		this.removed = false;
		this.frozen = false;
		document.screen.animations.push(this);
		this.begin = this.getAttribute("begin").getMilliseconds();
		this.maxDuration = this.begin + this.getAttribute("dur").getMilliseconds();
		this.from = this.getAttribute("from");
		this.to = this.getAttribute("to");
		this.values = new Property(document, "values", null);
		var valuesAttr = this.getAttribute("values");
		if (valuesAttr.hasValue()) this.values.setValue(valuesAttr.getString().split(";"));
	}
	getProperty() {
		var attributeType = this.getAttribute("attributeType").getString();
		var attributeName = this.getAttribute("attributeName").getString();
		if (attributeType === "CSS") return this.parent.getStyle(attributeName, true);
		return this.parent.getAttribute(attributeName, true);
	}
	calcValue() {
		var { initialUnits } = this;
		var { progress, from, to } = this.getProgress();
		var newValue = from.getNumber() + (to.getNumber() - from.getNumber()) * progress;
		if (initialUnits === "%") newValue *= 100;
		return "".concat(newValue).concat(initialUnits);
	}
	update(delta) {
		var { parent } = this;
		var prop = this.getProperty();
		if (!this.initialValue) {
			this.initialValue = prop.getString();
			this.initialUnits = prop.getUnits();
		}
		if (this.duration > this.maxDuration) {
			var fill = this.getAttribute("fill").getString("remove");
			if (this.getAttribute("repeatCount").getString() === "indefinite" || this.getAttribute("repeatDur").getString() === "indefinite") this.duration = 0;
			else if (fill === "freeze" && !this.frozen) {
				this.frozen = true;
				parent.animationFrozen = true;
				parent.animationFrozenValue = prop.getString();
			} else if (fill === "remove" && !this.removed) {
				this.removed = true;
				prop.setValue(parent.animationFrozen ? parent.animationFrozenValue : this.initialValue);
				return true;
			}
			return false;
		}
		this.duration += delta;
		var updated = false;
		if (this.begin < this.duration) {
			var newValue = this.calcValue();
			var typeAttr = this.getAttribute("type");
			if (typeAttr.hasValue()) {
				var type = typeAttr.getString();
				newValue = "".concat(type, "(").concat(newValue, ")");
			}
			prop.setValue(newValue);
			updated = true;
		}
		return updated;
	}
	getProgress() {
		var { document, values } = this;
		var result = { progress: (this.duration - this.begin) / (this.maxDuration - this.begin) };
		if (values.hasValue()) {
			var p = result.progress * (values.getValue().length - 1);
			var lb = Math.floor(p);
			var ub = Math.ceil(p);
			result.from = new Property(document, "from", parseFloat(values.getValue()[lb]));
			result.to = new Property(document, "to", parseFloat(values.getValue()[ub]));
			result.progress = (p - lb) / (ub - lb);
		} else {
			result.from = this.from;
			result.to = this.to;
		}
		return result;
	}
};
var AnimateColorElement = class extends AnimateElement {
	constructor() {
		super(...arguments);
		this.type = "animateColor";
	}
	calcValue() {
		var { progress, from, to } = this.getProgress();
		var colorFrom = new import_rgbcolor.default(from.getColor());
		var colorTo = new import_rgbcolor.default(to.getColor());
		if (colorFrom.ok && colorTo.ok) {
			var r = colorFrom.r + (colorTo.r - colorFrom.r) * progress;
			var g = colorFrom.g + (colorTo.g - colorFrom.g) * progress;
			var b = colorFrom.b + (colorTo.b - colorFrom.b) * progress;
			return "rgb(".concat(Math.floor(r), ", ").concat(Math.floor(g), ", ").concat(Math.floor(b), ")");
		}
		return this.getAttribute("from").getColor();
	}
};
var AnimateTransformElement = class extends AnimateElement {
	constructor() {
		super(...arguments);
		this.type = "animateTransform";
	}
	calcValue() {
		var { progress, from, to } = this.getProgress();
		var transformFrom = toNumbers(from.getString());
		var transformTo = toNumbers(to.getString());
		return transformFrom.map((from, i) => {
			return from + (transformTo[i] - from) * progress;
		}).join(" ");
	}
};
var FontElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "font";
		this.glyphs = Object.create(null);
		this.horizAdvX = this.getAttribute("horiz-adv-x").getNumber();
		var { definitions } = document;
		var { children } = this;
		for (var child of children) switch (child.type) {
			case "font-face":
				this.fontFace = child;
				var fontFamilyStyle = child.getStyle("font-family");
				if (fontFamilyStyle.hasValue()) definitions[fontFamilyStyle.getString()] = this;
				break;
			case "missing-glyph":
				this.missingGlyph = child;
				break;
			case "glyph":
				var glyph = child;
				if (glyph.arabicForm) {
					this.isRTL = true;
					this.isArabic = true;
					if (typeof this.glyphs[glyph.unicode] === "undefined") this.glyphs[glyph.unicode] = Object.create(null);
					this.glyphs[glyph.unicode][glyph.arabicForm] = glyph;
				} else this.glyphs[glyph.unicode] = glyph;
		}
	}
	render() {}
};
var FontFaceElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "font-face";
		this.ascent = this.getAttribute("ascent").getNumber();
		this.descent = this.getAttribute("descent").getNumber();
		this.unitsPerEm = this.getAttribute("units-per-em").getNumber();
	}
};
var MissingGlyphElement = class extends PathElement {
	constructor() {
		super(...arguments);
		this.type = "missing-glyph";
		this.horizAdvX = 0;
	}
};
var TRefElement = class extends TextElement {
	constructor() {
		super(...arguments);
		this.type = "tref";
	}
	getText() {
		var element = this.getHrefAttribute().getDefinition();
		if (element) {
			var firstChild = element.children[0];
			if (firstChild) return firstChild.getText();
		}
		return "";
	}
};
var AElement = class extends TextElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "a";
		var { childNodes } = node;
		var firstChild = childNodes[0];
		var hasText = childNodes.length > 0 && Array.from(childNodes).every((node) => node.nodeType === 3);
		this.hasText = hasText;
		this.text = hasText ? this.getTextFromNode(firstChild) : "";
	}
	getText() {
		return this.text;
	}
	renderChildren(ctx) {
		if (this.hasText) {
			super.renderChildren(ctx);
			var { document, x, y } = this;
			var { mouse } = document.screen;
			var fontSize = new Property(document, "fontSize", Font.parse(document.ctx.font).fontSize);
			if (mouse.isWorking()) mouse.checkBoundingBox(this, new BoundingBox(x, y - fontSize.getPixels("y"), x + this.measureText(ctx), y));
		} else if (this.children.length > 0) {
			var g = new GElement(this.document, null);
			g.children = this.children;
			g.parent = this;
			g.render(ctx);
		}
	}
	onClick() {
		var { window } = this.document;
		if (window) window.open(this.getHrefAttribute().getString());
	}
	onMouseMove() {
		var ctx = this.document.ctx;
		ctx.canvas.style.cursor = "pointer";
	}
};
function ownKeys$2(object, enumerableOnly) {
	var keys = Object.keys(object);
	if (Object.getOwnPropertySymbols) {
		var symbols = Object.getOwnPropertySymbols(object);
		if (enumerableOnly) symbols = symbols.filter(function(sym) {
			return Object.getOwnPropertyDescriptor(object, sym).enumerable;
		});
		keys.push.apply(keys, symbols);
	}
	return keys;
}
function _objectSpread$2(target) {
	for (var i = 1; i < arguments.length; i++) {
		var source = arguments[i] != null ? arguments[i] : {};
		if (i % 2) ownKeys$2(Object(source), true).forEach(function(key) {
			_defineProperty(target, key, source[key]);
		});
		else if (Object.getOwnPropertyDescriptors) Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
		else ownKeys$2(Object(source)).forEach(function(key) {
			Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
		});
	}
	return target;
}
var TextPathElement = class extends TextElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "textPath";
		this.textWidth = 0;
		this.textHeight = 0;
		this.pathLength = -1;
		this.glyphInfo = null;
		this.letterSpacingCache = [];
		this.measuresCache = /* @__PURE__ */ new Map([["", 0]]);
		var pathElement = this.getHrefAttribute().getDefinition();
		this.text = this.getTextFromNode();
		this.dataArray = this.parsePathData(pathElement);
	}
	getText() {
		return this.text;
	}
	path(ctx) {
		var { dataArray } = this;
		if (ctx) ctx.beginPath();
		dataArray.forEach((_ref) => {
			var { type, points } = _ref;
			switch (type) {
				case PathParser.LINE_TO:
					if (ctx) ctx.lineTo(points[0], points[1]);
					break;
				case PathParser.MOVE_TO:
					if (ctx) ctx.moveTo(points[0], points[1]);
					break;
				case PathParser.CURVE_TO:
					if (ctx) ctx.bezierCurveTo(points[0], points[1], points[2], points[3], points[4], points[5]);
					break;
				case PathParser.QUAD_TO:
					if (ctx) ctx.quadraticCurveTo(points[0], points[1], points[2], points[3]);
					break;
				case PathParser.ARC:
					var [cx, cy, rx, ry, theta, dTheta, psi, fs] = points;
					var r = rx > ry ? rx : ry;
					var scaleX = rx > ry ? 1 : rx / ry;
					var scaleY = rx > ry ? ry / rx : 1;
					if (ctx) {
						ctx.translate(cx, cy);
						ctx.rotate(psi);
						ctx.scale(scaleX, scaleY);
						ctx.arc(0, 0, r, theta, theta + dTheta, Boolean(1 - fs));
						ctx.scale(1 / scaleX, 1 / scaleY);
						ctx.rotate(-psi);
						ctx.translate(-cx, -cy);
					}
					break;
				case PathParser.CLOSE_PATH: if (ctx) ctx.closePath();
			}
		});
	}
	renderChildren(ctx) {
		this.setTextData(ctx);
		ctx.save();
		var textDecoration = this.parent.getStyle("text-decoration").getString();
		var fontSize = this.getFontSize();
		var { glyphInfo } = this;
		var fill = ctx.fillStyle;
		if (textDecoration === "underline") ctx.beginPath();
		glyphInfo.forEach((glyph, i) => {
			var { p0, p1, rotation, text: partialText } = glyph;
			ctx.save();
			ctx.translate(p0.x, p0.y);
			ctx.rotate(rotation);
			if (ctx.fillStyle) ctx.fillText(partialText, 0, 0);
			if (ctx.strokeStyle) ctx.strokeText(partialText, 0, 0);
			ctx.restore();
			if (textDecoration === "underline") {
				if (i === 0) ctx.moveTo(p0.x, p0.y + fontSize / 8);
				ctx.lineTo(p1.x, p1.y + fontSize / 5);
			}
		});
		if (textDecoration === "underline") {
			ctx.lineWidth = fontSize / 20;
			ctx.strokeStyle = fill;
			ctx.stroke();
			ctx.closePath();
		}
		ctx.restore();
	}
	getLetterSpacingAt() {
		var idx = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0;
		return this.letterSpacingCache[idx] || 0;
	}
	findSegmentToFitChar(ctx, anchor, textFullWidth, fullPathWidth, spacesNumber, inputOffset, dy, c, charI) {
		var offset = inputOffset;
		var glyphWidth = this.measureText(ctx, c);
		if (c === " " && anchor === "justify" && textFullWidth < fullPathWidth) glyphWidth += (fullPathWidth - textFullWidth) / spacesNumber;
		if (charI > -1) offset += this.getLetterSpacingAt(charI);
		var splineStep = this.textHeight / 20;
		var p0 = this.getEquidistantPointOnPath(offset, splineStep, 0);
		var p1 = this.getEquidistantPointOnPath(offset + glyphWidth, splineStep, 0);
		var segment = {
			p0,
			p1
		};
		var rotation = p0 && p1 ? Math.atan2(p1.y - p0.y, p1.x - p0.x) : 0;
		if (dy) {
			var dyX = Math.cos(Math.PI / 2 + rotation) * dy;
			var dyY = Math.cos(-rotation) * dy;
			segment.p0 = _objectSpread$2(_objectSpread$2({}, p0), {}, {
				x: p0.x + dyX,
				y: p0.y + dyY
			});
			segment.p1 = _objectSpread$2(_objectSpread$2({}, p1), {}, {
				x: p1.x + dyX,
				y: p1.y + dyY
			});
		}
		offset += glyphWidth;
		return {
			offset,
			segment,
			rotation
		};
	}
	measureText(ctx, text) {
		var { measuresCache } = this;
		var targetText = text || this.getText();
		if (measuresCache.has(targetText)) return measuresCache.get(targetText);
		var measure = this.measureTargetText(ctx, targetText);
		measuresCache.set(targetText, measure);
		return measure;
	}
	setTextData(ctx) {
		if (this.glyphInfo) return;
		var renderText = this.getText();
		var chars = renderText.split("");
		var spacesNumber = renderText.split(" ").length - 1;
		var dx = this.parent.getAttribute("dx").split().map((_) => _.getPixels("x"));
		var dy = this.parent.getAttribute("dy").getPixels("y");
		var anchor = this.parent.getStyle("text-anchor").getString("start");
		var thisSpacing = this.getStyle("letter-spacing");
		var parentSpacing = this.parent.getStyle("letter-spacing");
		var letterSpacing = 0;
		if (!thisSpacing.hasValue() || thisSpacing.getValue() === "inherit") letterSpacing = parentSpacing.getPixels();
		else if (thisSpacing.hasValue()) {
			if (thisSpacing.getValue() !== "initial" && thisSpacing.getValue() !== "unset") letterSpacing = thisSpacing.getPixels();
		}
		var letterSpacingCache = [];
		var textLen = renderText.length;
		this.letterSpacingCache = letterSpacingCache;
		for (var i = 0; i < textLen; i++) letterSpacingCache.push(typeof dx[i] !== "undefined" ? dx[i] : letterSpacing);
		var dxSum = letterSpacingCache.reduce((acc, cur, i) => i === 0 ? 0 : acc + cur || 0, 0);
		var textWidth = this.measureText(ctx);
		var textFullWidth = Math.max(textWidth + dxSum, 0);
		this.textWidth = textWidth;
		this.textHeight = this.getFontSize();
		this.glyphInfo = [];
		var fullPathWidth = this.getPathLength();
		var startOffset = this.getStyle("startOffset").getNumber(0) * fullPathWidth;
		var offset = 0;
		if (anchor === "middle" || anchor === "center") offset = -textFullWidth / 2;
		if (anchor === "end" || anchor === "right") offset = -textFullWidth;
		offset += startOffset;
		chars.forEach((char, i) => {
			var { offset: nextOffset, segment, rotation } = this.findSegmentToFitChar(ctx, anchor, textFullWidth, fullPathWidth, spacesNumber, offset, dy, char, i);
			offset = nextOffset;
			if (!segment.p0 || !segment.p1) return;
			this.glyphInfo.push({
				text: chars[i],
				p0: segment.p0,
				p1: segment.p1,
				rotation
			});
		});
	}
	parsePathData(path) {
		this.pathLength = -1;
		if (!path) return [];
		var pathCommands = [];
		var { pathParser } = path;
		pathParser.reset();
		while (!pathParser.isEnd()) {
			var { current } = pathParser;
			var startX = current ? current.x : 0;
			var startY = current ? current.y : 0;
			var command = pathParser.next();
			var nextCommandType = command.type;
			var points = [];
			switch (command.type) {
				case PathParser.MOVE_TO:
					this.pathM(pathParser, points);
					break;
				case PathParser.LINE_TO:
					nextCommandType = this.pathL(pathParser, points);
					break;
				case PathParser.HORIZ_LINE_TO:
					nextCommandType = this.pathH(pathParser, points);
					break;
				case PathParser.VERT_LINE_TO:
					nextCommandType = this.pathV(pathParser, points);
					break;
				case PathParser.CURVE_TO:
					this.pathC(pathParser, points);
					break;
				case PathParser.SMOOTH_CURVE_TO:
					nextCommandType = this.pathS(pathParser, points);
					break;
				case PathParser.QUAD_TO:
					this.pathQ(pathParser, points);
					break;
				case PathParser.SMOOTH_QUAD_TO:
					nextCommandType = this.pathT(pathParser, points);
					break;
				case PathParser.ARC:
					points = this.pathA(pathParser);
					break;
				case PathParser.CLOSE_PATH: PathElement.pathZ(pathParser);
			}
			if (command.type !== PathParser.CLOSE_PATH) pathCommands.push({
				type: nextCommandType,
				points,
				start: {
					x: startX,
					y: startY
				},
				pathLength: this.calcLength(startX, startY, nextCommandType, points)
			});
			else pathCommands.push({
				type: PathParser.CLOSE_PATH,
				points: [],
				pathLength: 0
			});
		}
		return pathCommands;
	}
	pathM(pathParser, points) {
		var { x, y } = PathElement.pathM(pathParser).point;
		points.push(x, y);
	}
	pathL(pathParser, points) {
		var { x, y } = PathElement.pathL(pathParser).point;
		points.push(x, y);
		return PathParser.LINE_TO;
	}
	pathH(pathParser, points) {
		var { x, y } = PathElement.pathH(pathParser).point;
		points.push(x, y);
		return PathParser.LINE_TO;
	}
	pathV(pathParser, points) {
		var { x, y } = PathElement.pathV(pathParser).point;
		points.push(x, y);
		return PathParser.LINE_TO;
	}
	pathC(pathParser, points) {
		var { point, controlPoint, currentPoint } = PathElement.pathC(pathParser);
		points.push(point.x, point.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
	}
	pathS(pathParser, points) {
		var { point, controlPoint, currentPoint } = PathElement.pathS(pathParser);
		points.push(point.x, point.y, controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
		return PathParser.CURVE_TO;
	}
	pathQ(pathParser, points) {
		var { controlPoint, currentPoint } = PathElement.pathQ(pathParser);
		points.push(controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
	}
	pathT(pathParser, points) {
		var { controlPoint, currentPoint } = PathElement.pathT(pathParser);
		points.push(controlPoint.x, controlPoint.y, currentPoint.x, currentPoint.y);
		return PathParser.QUAD_TO;
	}
	pathA(pathParser) {
		var { rX, rY, sweepFlag, xAxisRotation, centp, a1, ad } = PathElement.pathA(pathParser);
		if (sweepFlag === 0 && ad > 0) ad -= 2 * Math.PI;
		if (sweepFlag === 1 && ad < 0) ad += 2 * Math.PI;
		return [
			centp.x,
			centp.y,
			rX,
			rY,
			a1,
			ad,
			xAxisRotation,
			sweepFlag
		];
	}
	calcLength(x, y, commandType, points) {
		var len = 0;
		var p1 = null;
		var p2 = null;
		var t = 0;
		switch (commandType) {
			case PathParser.LINE_TO: return this.getLineLength(x, y, points[0], points[1]);
			case PathParser.CURVE_TO:
				len = 0;
				p1 = this.getPointOnCubicBezier(0, x, y, points[0], points[1], points[2], points[3], points[4], points[5]);
				for (t = .01; t <= 1; t += .01) {
					p2 = this.getPointOnCubicBezier(t, x, y, points[0], points[1], points[2], points[3], points[4], points[5]);
					len += this.getLineLength(p1.x, p1.y, p2.x, p2.y);
					p1 = p2;
				}
				return len;
			case PathParser.QUAD_TO:
				len = 0;
				p1 = this.getPointOnQuadraticBezier(0, x, y, points[0], points[1], points[2], points[3]);
				for (t = .01; t <= 1; t += .01) {
					p2 = this.getPointOnQuadraticBezier(t, x, y, points[0], points[1], points[2], points[3]);
					len += this.getLineLength(p1.x, p1.y, p2.x, p2.y);
					p1 = p2;
				}
				return len;
			case PathParser.ARC:
				len = 0;
				var start = points[4];
				var dTheta = points[5];
				var end = points[4] + dTheta;
				var inc = Math.PI / 180;
				if (Math.abs(start - end) < inc) inc = Math.abs(start - end);
				p1 = this.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], start, 0);
				if (dTheta < 0) for (t = start - inc; t > end; t -= inc) {
					p2 = this.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], t, 0);
					len += this.getLineLength(p1.x, p1.y, p2.x, p2.y);
					p1 = p2;
				}
				else for (t = start + inc; t < end; t += inc) {
					p2 = this.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], t, 0);
					len += this.getLineLength(p1.x, p1.y, p2.x, p2.y);
					p1 = p2;
				}
				p2 = this.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], end, 0);
				len += this.getLineLength(p1.x, p1.y, p2.x, p2.y);
				return len;
		}
		return 0;
	}
	getPointOnLine(dist, p1x, p1y, p2x, p2y) {
		var fromX = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : p1x;
		var fromY = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : p1y;
		var m = (p2y - p1y) / (p2x - p1x + PSEUDO_ZERO);
		var run = Math.sqrt(dist * dist / (1 + m * m));
		if (p2x < p1x) run *= -1;
		var rise = m * run;
		var pt = null;
		if (p2x === p1x) pt = {
			x: fromX,
			y: fromY + rise
		};
		else if ((fromY - p1y) / (fromX - p1x + 1e-8) === m) pt = {
			x: fromX + run,
			y: fromY + rise
		};
		else {
			var ix = 0;
			var iy = 0;
			var len = this.getLineLength(p1x, p1y, p2x, p2y);
			if (len < 1e-8) return null;
			var u = (fromX - p1x) * (p2x - p1x) + (fromY - p1y) * (p2y - p1y);
			u /= len * len;
			ix = p1x + u * (p2x - p1x);
			iy = p1y + u * (p2y - p1y);
			var pRise = this.getLineLength(fromX, fromY, ix, iy);
			var pRun = Math.sqrt(dist * dist - pRise * pRise);
			run = Math.sqrt(pRun * pRun / (1 + m * m));
			if (p2x < p1x) run *= -1;
			rise = m * run;
			pt = {
				x: ix + run,
				y: iy + rise
			};
		}
		return pt;
	}
	getPointOnPath(distance) {
		var fullLen = this.getPathLength();
		var cumulativePathLength = 0;
		var p = null;
		if (distance < -5e-5 || distance - 5e-5 > fullLen) return null;
		var { dataArray } = this;
		for (var command of dataArray) {
			if (command && (command.pathLength < 5e-5 || cumulativePathLength + command.pathLength + 5e-5 < distance)) {
				cumulativePathLength += command.pathLength;
				continue;
			}
			var delta = distance - cumulativePathLength;
			var currentT = 0;
			switch (command.type) {
				case PathParser.LINE_TO:
					p = this.getPointOnLine(delta, command.start.x, command.start.y, command.points[0], command.points[1], command.start.x, command.start.y);
					break;
				case PathParser.ARC:
					var start = command.points[4];
					var dTheta = command.points[5];
					var end = command.points[4] + dTheta;
					currentT = start + delta / command.pathLength * dTheta;
					if (dTheta < 0 && currentT < end || dTheta >= 0 && currentT > end) break;
					p = this.getPointOnEllipticalArc(command.points[0], command.points[1], command.points[2], command.points[3], currentT, command.points[6]);
					break;
				case PathParser.CURVE_TO:
					currentT = delta / command.pathLength;
					if (currentT > 1) currentT = 1;
					p = this.getPointOnCubicBezier(currentT, command.start.x, command.start.y, command.points[0], command.points[1], command.points[2], command.points[3], command.points[4], command.points[5]);
					break;
				case PathParser.QUAD_TO:
					currentT = delta / command.pathLength;
					if (currentT > 1) currentT = 1;
					p = this.getPointOnQuadraticBezier(currentT, command.start.x, command.start.y, command.points[0], command.points[1], command.points[2], command.points[3]);
			}
			if (p) return p;
			break;
		}
		return null;
	}
	getLineLength(x1, y1, x2, y2) {
		return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
	}
	getPathLength() {
		if (this.pathLength === -1) this.pathLength = this.dataArray.reduce((length, command) => command.pathLength > 0 ? length + command.pathLength : length, 0);
		return this.pathLength;
	}
	getPointOnCubicBezier(pct, p1x, p1y, p2x, p2y, p3x, p3y, p4x, p4y) {
		return {
			x: p4x * CB1(pct) + p3x * CB2(pct) + p2x * CB3(pct) + p1x * CB4(pct),
			y: p4y * CB1(pct) + p3y * CB2(pct) + p2y * CB3(pct) + p1y * CB4(pct)
		};
	}
	getPointOnQuadraticBezier(pct, p1x, p1y, p2x, p2y, p3x, p3y) {
		return {
			x: p3x * QB1(pct) + p2x * QB2(pct) + p1x * QB3(pct),
			y: p3y * QB1(pct) + p2y * QB2(pct) + p1y * QB3(pct)
		};
	}
	getPointOnEllipticalArc(cx, cy, rx, ry, theta, psi) {
		var cosPsi = Math.cos(psi);
		var sinPsi = Math.sin(psi);
		var pt = {
			x: rx * Math.cos(theta),
			y: ry * Math.sin(theta)
		};
		return {
			x: cx + (pt.x * cosPsi - pt.y * sinPsi),
			y: cy + (pt.x * sinPsi + pt.y * cosPsi)
		};
	}
	buildEquidistantCache(inputStep, inputPrecision) {
		var fullLen = this.getPathLength();
		var precision = inputPrecision || .25;
		var step = inputStep || fullLen / 100;
		if (!this.equidistantCache || this.equidistantCache.step !== step || this.equidistantCache.precision !== precision) {
			this.equidistantCache = {
				step,
				precision,
				points: []
			};
			var s = 0;
			for (var l = 0; l <= fullLen; l += precision) {
				var p0 = this.getPointOnPath(l);
				var p1 = this.getPointOnPath(l + precision);
				if (!p0 || !p1) continue;
				s += this.getLineLength(p0.x, p0.y, p1.x, p1.y);
				if (s >= step) {
					this.equidistantCache.points.push({
						x: p0.x,
						y: p0.y,
						distance: l
					});
					s -= step;
				}
			}
		}
	}
	getEquidistantPointOnPath(targetDistance, step, precision) {
		this.buildEquidistantCache(step, precision);
		if (targetDistance < 0 || targetDistance - this.getPathLength() > 5e-5) return null;
		var idx = Math.round(targetDistance / this.getPathLength() * (this.equidistantCache.points.length - 1));
		return this.equidistantCache.points[idx] || null;
	}
};
var dataUriRegex = /^\s*data:(([^/,;]+\/[^/,;]+)(?:;([^,;=]+=[^,;=]+))?)?(?:;(base64))?,(.*)$/i;
var ImageElement = class extends RenderedElement {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "image";
		this.loaded = false;
		var href = this.getHrefAttribute().getString();
		if (!href) return;
		var isSvg = href.endsWith(".svg") || /^\s*data:image\/svg\+xml/i.test(href);
		document.images.push(this);
		if (!isSvg) this.loadImage(href);
		else this.loadSvg(href);
		this.isSvg = isSvg;
	}
	loadImage(href) {
		var _this = this;
		return _asyncToGenerator(function* () {
			try {
				_this.image = yield _this.document.createImage(href);
			} catch (err) {
				console.error("Error while loading image \"".concat(href, "\":"), err);
			}
			_this.loaded = true;
		})();
	}
	loadSvg(href) {
		var _this2 = this;
		return _asyncToGenerator(function* () {
			var match = dataUriRegex.exec(href);
			if (match) {
				var data = match[5];
				if (match[4] === "base64") _this2.image = atob(data);
				else _this2.image = decodeURIComponent(data);
			} else try {
				_this2.image = yield (yield _this2.document.fetch(href)).text();
			} catch (err) {
				console.error("Error while loading image \"".concat(href, "\":"), err);
			}
			_this2.loaded = true;
		})();
	}
	renderChildren(ctx) {
		var { document, image, loaded } = this;
		var x = this.getAttribute("x").getPixels("x");
		var y = this.getAttribute("y").getPixels("y");
		var width = this.getStyle("width").getPixels("x");
		var height = this.getStyle("height").getPixels("y");
		if (!loaded || !image || !width || !height) return;
		ctx.save();
		ctx.translate(x, y);
		if (this.isSvg) {
			var subDocument = document.canvg.forkString(ctx, this.image, {
				ignoreMouse: true,
				ignoreAnimation: true,
				ignoreDimensions: true,
				ignoreClear: true,
				offsetX: 0,
				offsetY: 0,
				scaleWidth: width,
				scaleHeight: height
			});
			subDocument.document.documentElement.parent = this;
			subDocument.render();
		} else {
			var _image = this.image;
			document.setViewBox({
				ctx,
				aspectRatio: this.getAttribute("preserveAspectRatio").getString(),
				width,
				desiredWidth: _image.width,
				height,
				desiredHeight: _image.height
			});
			if (this.loaded) {
				if (typeof _image.complete === "undefined" || _image.complete) ctx.drawImage(_image, 0, 0);
			}
		}
		ctx.restore();
	}
	getBoundingBox() {
		var x = this.getAttribute("x").getPixels("x");
		var y = this.getAttribute("y").getPixels("y");
		var width = this.getStyle("width").getPixels("x");
		var height = this.getStyle("height").getPixels("y");
		return new BoundingBox(x, y, x + width, y + height);
	}
};
var SymbolElement = class extends RenderedElement {
	constructor() {
		super(...arguments);
		this.type = "symbol";
	}
	render(_) {}
};
var SVGFontLoader = class {
	constructor(document) {
		this.document = document;
		this.loaded = false;
		document.fonts.push(this);
	}
	load(fontFamily, url) {
		var _this = this;
		return _asyncToGenerator(function* () {
			try {
				var { document } = _this;
				var fonts = (yield document.canvg.parser.load(url)).getElementsByTagName("font");
				Array.from(fonts).forEach((fontNode) => {
					var font = document.createElement(fontNode);
					document.definitions[fontFamily] = font;
				});
			} catch (err) {
				console.error("Error while loading font \"".concat(url, "\":"), err);
			}
			_this.loaded = true;
		})();
	}
};
var StyleElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "style";
		compressSpaces(Array.from(node.childNodes).map((_) => _.textContent).join("").replace(/(\/\*([^*]|[\r\n]|(\*+([^*/]|[\r\n])))*\*+\/)|(^[\s]*\/\/.*)/gm, "").replace(/@import.*;/g, "")).split("}").forEach((_) => {
			var def = _.trim();
			if (!def) return;
			var cssParts = def.split("{");
			var cssClasses = cssParts[0].split(",");
			var cssProps = cssParts[1].split(";");
			cssClasses.forEach((_) => {
				var cssClass = _.trim();
				if (!cssClass) return;
				var props = document.styles[cssClass] || {};
				cssProps.forEach((cssProp) => {
					var prop = cssProp.indexOf(":");
					var name = cssProp.substr(0, prop).trim();
					var value = cssProp.substr(prop + 1, cssProp.length - prop).trim();
					if (name && value) props[name] = new Property(document, name, value);
				});
				document.styles[cssClass] = props;
				document.stylesSpecificity[cssClass] = getSelectorSpecificity(cssClass);
				if (cssClass === "@font-face") {
					var fontFamily = props["font-family"].getString().replace(/"|'/g, "");
					props.src.getString().split(",").forEach((src) => {
						if (src.indexOf("format(\"svg\")") > 0) {
							var url = parseExternalUrl(src);
							if (url) new SVGFontLoader(document).load(fontFamily, url);
						}
					});
				}
			});
		});
	}
};
StyleElement.parseExternalUrl = parseExternalUrl;
var UseElement = class extends RenderedElement {
	constructor() {
		super(...arguments);
		this.type = "use";
	}
	setContext(ctx) {
		super.setContext(ctx);
		var xAttr = this.getAttribute("x");
		var yAttr = this.getAttribute("y");
		if (xAttr.hasValue()) ctx.translate(xAttr.getPixels("x"), 0);
		if (yAttr.hasValue()) ctx.translate(0, yAttr.getPixels("y"));
	}
	path(ctx) {
		var { element } = this;
		if (element) element.path(ctx);
	}
	renderChildren(ctx) {
		var { document, element } = this;
		if (element) {
			var tempSvg = element;
			if (element.type === "symbol") {
				tempSvg = new SVGElement(document, null);
				tempSvg.attributes.viewBox = new Property(document, "viewBox", element.getAttribute("viewBox").getString());
				tempSvg.attributes.preserveAspectRatio = new Property(document, "preserveAspectRatio", element.getAttribute("preserveAspectRatio").getString());
				tempSvg.attributes.overflow = new Property(document, "overflow", element.getAttribute("overflow").getString());
				tempSvg.children = element.children;
				element.styles.opacity = new Property(document, "opacity", this.calculateOpacity());
			}
			if (tempSvg.type === "svg") {
				var widthStyle = this.getStyle("width", false, true);
				var heightStyle = this.getStyle("height", false, true);
				if (widthStyle.hasValue()) tempSvg.attributes.width = new Property(document, "width", widthStyle.getString());
				if (heightStyle.hasValue()) tempSvg.attributes.height = new Property(document, "height", heightStyle.getString());
			}
			var oldParent = tempSvg.parent;
			tempSvg.parent = this;
			tempSvg.render(ctx);
			tempSvg.parent = oldParent;
		}
	}
	getBoundingBox(ctx) {
		var { element } = this;
		if (element) return element.getBoundingBox(ctx);
		return null;
	}
	elementTransform() {
		var { document, element } = this;
		return Transform.fromElement(document, element);
	}
	get element() {
		if (!this.cachedElement) this.cachedElement = this.getHrefAttribute().getDefinition();
		return this.cachedElement;
	}
};
function imGet(img, x, y, width, _height, rgba) {
	return img[y * width * 4 + x * 4 + rgba];
}
function imSet(img, x, y, width, _height, rgba, val) {
	img[y * width * 4 + x * 4 + rgba] = val;
}
function m(matrix, i, v) {
	return matrix[i] * v;
}
function c(a, m1, m2, m3) {
	return m1 + Math.cos(a) * m2 + Math.sin(a) * m3;
}
var FeColorMatrixElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "feColorMatrix";
		var matrix = toNumbers(this.getAttribute("values").getString());
		switch (this.getAttribute("type").getString("matrix")) {
			case "saturate":
				var s = matrix[0];
				matrix = [
					.213 + .787 * s,
					.715 - .715 * s,
					.072 - .072 * s,
					0,
					0,
					.213 - .213 * s,
					.715 + .285 * s,
					.072 - .072 * s,
					0,
					0,
					.213 - .213 * s,
					.715 - .715 * s,
					.072 + .928 * s,
					0,
					0,
					0,
					0,
					0,
					1,
					0,
					0,
					0,
					0,
					0,
					1
				];
				break;
			case "hueRotate":
				var a = matrix[0] * Math.PI / 180;
				matrix = [
					c(a, .213, .787, -.213),
					c(a, .715, -.715, -.715),
					c(a, .072, -.072, .928),
					0,
					0,
					c(a, .213, -.213, .143),
					c(a, .715, .285, .14),
					c(a, .072, -.072, -.283),
					0,
					0,
					c(a, .213, -.213, -.787),
					c(a, .715, -.715, .715),
					c(a, .072, .928, .072),
					0,
					0,
					0,
					0,
					0,
					1,
					0,
					0,
					0,
					0,
					0,
					1
				];
				break;
			case "luminanceToAlpha": matrix = [
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				.2125,
				.7154,
				.0721,
				0,
				0,
				0,
				0,
				0,
				0,
				1
			];
		}
		this.matrix = matrix;
		this.includeOpacity = this.getAttribute("includeOpacity").hasValue();
	}
	apply(ctx, _x, _y, width, height) {
		var { includeOpacity, matrix } = this;
		var srcData = ctx.getImageData(0, 0, width, height);
		for (var y = 0; y < height; y++) for (var x = 0; x < width; x++) {
			var r = imGet(srcData.data, x, y, width, height, 0);
			var g = imGet(srcData.data, x, y, width, height, 1);
			var b = imGet(srcData.data, x, y, width, height, 2);
			var a = imGet(srcData.data, x, y, width, height, 3);
			var nr = m(matrix, 0, r) + m(matrix, 1, g) + m(matrix, 2, b) + m(matrix, 3, a) + m(matrix, 4, 1);
			var ng = m(matrix, 5, r) + m(matrix, 6, g) + m(matrix, 7, b) + m(matrix, 8, a) + m(matrix, 9, 1);
			var nb = m(matrix, 10, r) + m(matrix, 11, g) + m(matrix, 12, b) + m(matrix, 13, a) + m(matrix, 14, 1);
			var na = m(matrix, 15, r) + m(matrix, 16, g) + m(matrix, 17, b) + m(matrix, 18, a) + m(matrix, 19, 1);
			if (includeOpacity) {
				nr = 0;
				ng = 0;
				nb = 0;
				na *= a / 255;
			}
			imSet(srcData.data, x, y, width, height, 0, nr);
			imSet(srcData.data, x, y, width, height, 1, ng);
			imSet(srcData.data, x, y, width, height, 2, nb);
			imSet(srcData.data, x, y, width, height, 3, na);
		}
		ctx.clearRect(0, 0, width, height);
		ctx.putImageData(srcData, 0, 0);
	}
};
var MaskElement = class MaskElement extends Element {
	constructor() {
		super(...arguments);
		this.type = "mask";
	}
	apply(ctx, element) {
		var { document } = this;
		var x = this.getAttribute("x").getPixels("x");
		var y = this.getAttribute("y").getPixels("y");
		var width = this.getStyle("width").getPixels("x");
		var height = this.getStyle("height").getPixels("y");
		if (!width && !height) {
			var boundingBox = new BoundingBox();
			this.children.forEach((child) => {
				boundingBox.addBoundingBox(child.getBoundingBox(ctx));
			});
			x = Math.floor(boundingBox.x1);
			y = Math.floor(boundingBox.y1);
			width = Math.floor(boundingBox.width);
			height = Math.floor(boundingBox.height);
		}
		var ignoredStyles = this.removeStyles(element, MaskElement.ignoreStyles);
		var maskCanvas = document.createCanvas(x + width, y + height);
		var maskCtx = maskCanvas.getContext("2d");
		document.screen.setDefaults(maskCtx);
		this.renderChildren(maskCtx);
		new FeColorMatrixElement(document, {
			nodeType: 1,
			childNodes: [],
			attributes: [{
				nodeName: "type",
				value: "luminanceToAlpha"
			}, {
				nodeName: "includeOpacity",
				value: "true"
			}]
		}).apply(maskCtx, 0, 0, x + width, y + height);
		var tmpCanvas = document.createCanvas(x + width, y + height);
		var tmpCtx = tmpCanvas.getContext("2d");
		document.screen.setDefaults(tmpCtx);
		element.render(tmpCtx);
		tmpCtx.globalCompositeOperation = "destination-in";
		tmpCtx.fillStyle = maskCtx.createPattern(maskCanvas, "no-repeat");
		tmpCtx.fillRect(0, 0, x + width, y + height);
		ctx.fillStyle = tmpCtx.createPattern(tmpCanvas, "no-repeat");
		ctx.fillRect(0, 0, x + width, y + height);
		this.restoreStyles(element, ignoredStyles);
	}
	render(_) {}
};
MaskElement.ignoreStyles = [
	"mask",
	"transform",
	"clip-path"
];
var noop = () => {};
var ClipPathElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "clipPath";
	}
	apply(ctx) {
		var { document } = this;
		var contextProto = Reflect.getPrototypeOf(ctx);
		var { beginPath, closePath } = ctx;
		if (contextProto) {
			contextProto.beginPath = noop;
			contextProto.closePath = noop;
		}
		Reflect.apply(beginPath, ctx, []);
		this.children.forEach((child) => {
			if (typeof child.path === "undefined") return;
			var transform = typeof child.elementTransform !== "undefined" ? child.elementTransform() : null;
			if (!transform) transform = Transform.fromElement(document, child);
			if (transform) transform.apply(ctx);
			child.path(ctx);
			if (contextProto) contextProto.closePath = closePath;
			if (transform) transform.unapply(ctx);
		});
		Reflect.apply(closePath, ctx, []);
		ctx.clip();
		if (contextProto) {
			contextProto.beginPath = beginPath;
			contextProto.closePath = closePath;
		}
	}
	render(_) {}
};
var FilterElement = class FilterElement extends Element {
	constructor() {
		super(...arguments);
		this.type = "filter";
	}
	apply(ctx, element) {
		var { document, children } = this;
		var boundingBox = element.getBoundingBox(ctx);
		if (!boundingBox) return;
		var px = 0;
		var py = 0;
		children.forEach((child) => {
			var efd = child.extraFilterDistance || 0;
			px = Math.max(px, efd);
			py = Math.max(py, efd);
		});
		var width = Math.floor(boundingBox.width);
		var height = Math.floor(boundingBox.height);
		var tmpCanvasWidth = width + 2 * px;
		var tmpCanvasHeight = height + 2 * py;
		if (tmpCanvasWidth < 1 || tmpCanvasHeight < 1) return;
		var x = Math.floor(boundingBox.x);
		var y = Math.floor(boundingBox.y);
		var ignoredStyles = this.removeStyles(element, FilterElement.ignoreStyles);
		var tmpCanvas = document.createCanvas(tmpCanvasWidth, tmpCanvasHeight);
		var tmpCtx = tmpCanvas.getContext("2d");
		document.screen.setDefaults(tmpCtx);
		tmpCtx.translate(-x + px, -y + py);
		element.render(tmpCtx);
		children.forEach((child) => {
			if (typeof child.apply === "function") child.apply(tmpCtx, 0, 0, tmpCanvasWidth, tmpCanvasHeight);
		});
		ctx.drawImage(tmpCanvas, 0, 0, tmpCanvasWidth, tmpCanvasHeight, x - px, y - py, tmpCanvasWidth, tmpCanvasHeight);
		this.restoreStyles(element, ignoredStyles);
	}
	render(_) {}
};
FilterElement.ignoreStyles = [
	"filter",
	"transform",
	"clip-path"
];
var FeDropShadowElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "feDropShadow";
		this.addStylesFromStyleDefinition();
	}
	apply(_, _x, _y, _width, _height) {}
};
var FeMorphologyElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "feMorphology";
	}
	apply(_, _x, _y, _width, _height) {}
};
var FeCompositeElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "feComposite";
	}
	apply(_, _x, _y, _width, _height) {}
};
var FeGaussianBlurElement = class extends Element {
	constructor(document, node, captureTextNodes) {
		super(document, node, captureTextNodes);
		this.type = "feGaussianBlur";
		this.blurRadius = Math.floor(this.getAttribute("stdDeviation").getNumber());
		this.extraFilterDistance = this.blurRadius;
	}
	apply(ctx, x, y, width, height) {
		var { document, blurRadius } = this;
		var body = document.window ? document.window.document.body : null;
		var canvas = ctx.canvas;
		canvas.id = document.getUniqueId();
		if (body) {
			canvas.style.display = "none";
			body.appendChild(canvas);
		}
		processCanvasRGBA(canvas, x, y, width, height, blurRadius);
		if (body) body.removeChild(canvas);
	}
};
var TitleElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "title";
	}
};
var DescElement = class extends Element {
	constructor() {
		super(...arguments);
		this.type = "desc";
	}
};
var elements = {
	"svg": SVGElement,
	"rect": RectElement,
	"circle": CircleElement,
	"ellipse": EllipseElement,
	"line": LineElement,
	"polyline": PolylineElement,
	"polygon": PolygonElement,
	"path": PathElement,
	"pattern": PatternElement,
	"marker": MarkerElement,
	"defs": DefsElement,
	"linearGradient": LinearGradientElement,
	"radialGradient": RadialGradientElement,
	"stop": StopElement,
	"animate": AnimateElement,
	"animateColor": AnimateColorElement,
	"animateTransform": AnimateTransformElement,
	"font": FontElement,
	"font-face": FontFaceElement,
	"missing-glyph": MissingGlyphElement,
	"glyph": GlyphElement,
	"text": TextElement,
	"tspan": TSpanElement,
	"tref": TRefElement,
	"a": AElement,
	"textPath": TextPathElement,
	"image": ImageElement,
	"g": GElement,
	"symbol": SymbolElement,
	"style": StyleElement,
	"use": UseElement,
	"mask": MaskElement,
	"clipPath": ClipPathElement,
	"filter": FilterElement,
	"feDropShadow": FeDropShadowElement,
	"feMorphology": FeMorphologyElement,
	"feComposite": FeCompositeElement,
	"feColorMatrix": FeColorMatrixElement,
	"feGaussianBlur": FeGaussianBlurElement,
	"title": TitleElement,
	"desc": DescElement
};
function ownKeys$1(object, enumerableOnly) {
	var keys = Object.keys(object);
	if (Object.getOwnPropertySymbols) {
		var symbols = Object.getOwnPropertySymbols(object);
		if (enumerableOnly) symbols = symbols.filter(function(sym) {
			return Object.getOwnPropertyDescriptor(object, sym).enumerable;
		});
		keys.push.apply(keys, symbols);
	}
	return keys;
}
function _objectSpread$1(target) {
	for (var i = 1; i < arguments.length; i++) {
		var source = arguments[i] != null ? arguments[i] : {};
		if (i % 2) ownKeys$1(Object(source), true).forEach(function(key) {
			_defineProperty(target, key, source[key]);
		});
		else if (Object.getOwnPropertyDescriptors) Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
		else ownKeys$1(Object(source)).forEach(function(key) {
			Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
		});
	}
	return target;
}
function createCanvas(width, height) {
	var canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return canvas;
}
function createImage(_x) {
	return _createImage.apply(this, arguments);
}
function _createImage() {
	_createImage = _asyncToGenerator(function* (src) {
		var anonymousCrossOrigin = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		var image = document.createElement("img");
		if (anonymousCrossOrigin) image.crossOrigin = "Anonymous";
		return new Promise((resolve, reject) => {
			image.onload = () => {
				resolve(image);
			};
			image.onerror = (_event, _source, _lineno, _colno, error) => {
				reject(error);
			};
			image.src = src;
		});
	});
	return _createImage.apply(this, arguments);
}
var Document = class Document {
	constructor(canvg) {
		var { rootEmSize = 12, emSize = 12, createCanvas = Document.createCanvas, createImage = Document.createImage, anonymousCrossOrigin } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		this.canvg = canvg;
		this.definitions = Object.create(null);
		this.styles = Object.create(null);
		this.stylesSpecificity = Object.create(null);
		this.images = [];
		this.fonts = [];
		this.emSizeStack = [];
		this.uniqueId = 0;
		this.screen = canvg.screen;
		this.rootEmSize = rootEmSize;
		this.emSize = emSize;
		this.createCanvas = createCanvas;
		this.createImage = this.bindCreateImage(createImage, anonymousCrossOrigin);
		this.screen.wait(this.isImagesLoaded.bind(this));
		this.screen.wait(this.isFontsLoaded.bind(this));
	}
	bindCreateImage(createImage, anonymousCrossOrigin) {
		if (typeof anonymousCrossOrigin === "boolean") return (source, forceAnonymousCrossOrigin) => createImage(source, typeof forceAnonymousCrossOrigin === "boolean" ? forceAnonymousCrossOrigin : anonymousCrossOrigin);
		return createImage;
	}
	get window() {
		return this.screen.window;
	}
	get fetch() {
		return this.screen.fetch;
	}
	get ctx() {
		return this.screen.ctx;
	}
	get emSize() {
		var { emSizeStack } = this;
		return emSizeStack[emSizeStack.length - 1];
	}
	set emSize(value) {
		var { emSizeStack } = this;
		emSizeStack.push(value);
	}
	popEmSize() {
		var { emSizeStack } = this;
		emSizeStack.pop();
	}
	getUniqueId() {
		return "canvg".concat(++this.uniqueId);
	}
	isImagesLoaded() {
		return this.images.every((_) => _.loaded);
	}
	isFontsLoaded() {
		return this.fonts.every((_) => _.loaded);
	}
	createDocumentElement(document) {
		var documentElement = this.createElement(document.documentElement);
		documentElement.root = true;
		documentElement.addStylesFromStyleDefinition();
		this.documentElement = documentElement;
		return documentElement;
	}
	createElement(node) {
		var elementType = node.nodeName.replace(/^[^:]+:/, "");
		var ElementType = Document.elementTypes[elementType];
		if (typeof ElementType !== "undefined") return new ElementType(this, node);
		return new UnknownElement(this, node);
	}
	createTextNode(node) {
		return new TextNode(this, node);
	}
	setViewBox(config) {
		this.screen.setViewBox(_objectSpread$1({ document: this }, config));
	}
};
Document.createCanvas = createCanvas;
Document.createImage = createImage;
Document.elementTypes = elements;
function ownKeys(object, enumerableOnly) {
	var keys = Object.keys(object);
	if (Object.getOwnPropertySymbols) {
		var symbols = Object.getOwnPropertySymbols(object);
		if (enumerableOnly) symbols = symbols.filter(function(sym) {
			return Object.getOwnPropertyDescriptor(object, sym).enumerable;
		});
		keys.push.apply(keys, symbols);
	}
	return keys;
}
function _objectSpread(target) {
	for (var i = 1; i < arguments.length; i++) {
		var source = arguments[i] != null ? arguments[i] : {};
		if (i % 2) ownKeys(Object(source), true).forEach(function(key) {
			_defineProperty(target, key, source[key]);
		});
		else if (Object.getOwnPropertyDescriptors) Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
		else ownKeys(Object(source)).forEach(function(key) {
			Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
		});
	}
	return target;
}
/**
* SVG renderer on canvas.
*/
var Canvg = class Canvg {
	/**
	* Main constructor.
	* @param ctx - Rendering context.
	* @param svg - SVG Document.
	* @param options - Rendering options.
	*/
	constructor(ctx, svg) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
		this.parser = new Parser(options);
		this.screen = new Screen(ctx, options);
		this.options = options;
		var document = new Document(this, options);
		var documentElement = document.createDocumentElement(svg);
		this.document = document;
		this.documentElement = documentElement;
	}
	/**
	* Create Canvg instance from SVG source string or URL.
	* @param ctx - Rendering context.
	* @param svg - SVG source string or URL.
	* @param options - Rendering options.
	* @returns Canvg instance.
	*/
	static from(ctx, svg) {
		var _arguments = arguments;
		return _asyncToGenerator(function* () {
			var options = _arguments.length > 2 && _arguments[2] !== void 0 ? _arguments[2] : {};
			var svgDocument = yield new Parser(options).parse(svg);
			return new Canvg(ctx, svgDocument, options);
		})();
	}
	/**
	* Create Canvg instance from SVG source string.
	* @param ctx - Rendering context.
	* @param svg - SVG source string.
	* @param options - Rendering options.
	* @returns Canvg instance.
	*/
	static fromString(ctx, svg) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
		var svgDocument = new Parser(options).parseFromString(svg);
		return new Canvg(ctx, svgDocument, options);
	}
	/**
	* Create new Canvg instance with inherited options.
	* @param ctx - Rendering context.
	* @param svg - SVG source string or URL.
	* @param options - Rendering options.
	* @returns Canvg instance.
	*/
	fork(ctx, svg) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
		return Canvg.from(ctx, svg, _objectSpread(_objectSpread({}, this.options), options));
	}
	/**
	* Create new Canvg instance with inherited options.
	* @param ctx - Rendering context.
	* @param svg - SVG source string.
	* @param options - Rendering options.
	* @returns Canvg instance.
	*/
	forkString(ctx, svg) {
		var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
		return Canvg.fromString(ctx, svg, _objectSpread(_objectSpread({}, this.options), options));
	}
	/**
	* Document is ready promise.
	* @returns Ready promise.
	*/
	ready() {
		return this.screen.ready();
	}
	/**
	* Document is ready value.
	* @returns Is ready or not.
	*/
	isReady() {
		return this.screen.isReady();
	}
	/**
	* Render only first frame, ignoring animations and mouse.
	* @param options - Rendering options.
	*/
	render() {
		var _arguments2 = arguments, _this = this;
		return _asyncToGenerator(function* () {
			var options = _arguments2.length > 0 && _arguments2[0] !== void 0 ? _arguments2[0] : {};
			_this.start(_objectSpread({
				enableRedraw: true,
				ignoreAnimation: true,
				ignoreMouse: true
			}, options));
			yield _this.ready();
			_this.stop();
		})();
	}
	/**
	* Start rendering.
	* @param options - Render options.
	*/
	start() {
		var options = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		var { documentElement, screen, options: baseOptions } = this;
		screen.start(documentElement, _objectSpread(_objectSpread({ enableRedraw: true }, baseOptions), options));
	}
	/**
	* Stop rendering.
	*/
	stop() {
		this.screen.stop();
	}
	/**
	* Resize SVG to fit in given size.
	* @param width
	* @param height
	* @param preserveAspectRatio
	*/
	resize(width) {
		var height = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : width;
		var preserveAspectRatio = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		this.documentElement.resize(width, height, preserveAspectRatio);
	}
};
// node_modules/dompurify/dist/purify.es.mjs
var purify_es_exports = /* @__PURE__ */ __exportAll({ default: () => purify_default });
/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */
function _OverloadYield(e, d) {
	this.v = e, this.k = d;
}
function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _arrayWithHoles(r) {
	if (Array.isArray(r)) return r;
}
function _iterableToArrayLimit(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _nonIterableRest() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function _slicedToArray(r, e) {
	return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
	}
}
function AsyncGenerator(e) {
	var t, n;
	function resume(t, n) {
		try {
			var r = e[t](n), o = r.value, u = o instanceof _OverloadYield;
			Promise.resolve(u ? o.v : o).then(function(n) {
				if (u) {
					var i = "return" === t && o.k ? t : "next";
					if (!o.k || n.done) return resume(i, n);
					n = e[i](n).value;
				}
				settle(!!r.done, n);
			}, function(e) {
				resume("throw", e);
			});
		} catch (e) {
			settle(2, e);
		}
	}
	function settle(e, r) {
		2 === e ? t.reject(r) : t.resolve({
			value: r,
			done: e
		}), (t = t.next) ? resume(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, r) {
		return new Promise(function(o, u) {
			var i = {
				key: e,
				arg: r,
				resolve: o,
				reject: u,
				next: null
			};
			n ? n = n.next = i : (t = n = i, resume(e, r));
		});
	}, "function" != typeof e.return && (this.return = void 0);
}
AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, AsyncGenerator.prototype.next = function(e) {
	return this._invoke("next", e);
}, AsyncGenerator.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, AsyncGenerator.prototype.return = function(e) {
	return this._invoke("return", e);
};
var entries = Object.entries;
var objectKeys = Object.keys;
var setPrototypeOf = Object.setPrototypeOf;
var isFrozen = Object.isFrozen;
var getPrototypeOf = Object.getPrototypeOf;
var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
var freeze = Object.freeze;
var seal = Object.seal;
var create = Object.create;
var _ref = typeof Reflect !== "undefined" && Reflect;
var apply = _ref.apply;
var construct = _ref.construct;
if (!freeze) freeze = function freeze(x) {
	return x;
};
if (!seal) seal = function seal(x) {
	return x;
};
if (!apply) apply = function apply(func, thisArg) {
	for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
	return func.apply(thisArg, args);
};
if (!construct) construct = function construct(Func) {
	for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) args[_key2 - 1] = arguments[_key2];
	return new Func(...args);
};
var arrayForEach = unapply(Array.prototype.forEach);
var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
var arrayPop = unapply(Array.prototype.pop);
var arrayPush = unapply(Array.prototype.push);
var arraySlice = unapply(Array.prototype.slice);
var arraySplice = unapply(Array.prototype.splice);
var arrayIsArray = Array.isArray;
var setCreate = unconstruct(Set);
var setAdd = unapply(Set.prototype.add);
var setHas = unapply(Set.prototype.has);
var setDelete = unapply(Set.prototype.delete);
var mapCreate = unconstruct(Map);
var mapGet = unapply(Map.prototype.get);
var mapSet = unapply(Map.prototype.set);
var stringToLowerCase = unapply(String.prototype.toLowerCase);
var stringToString = unapply(String.prototype.toString);
var stringMatch = unapply(String.prototype.match);
var stringReplace = unapply(String.prototype.replace);
var stringIndexOf = unapply(String.prototype.indexOf);
var stringTrim = unapply(String.prototype.trim);
var numberToString = unapply(Number.prototype.toString);
var booleanToString = unapply(Boolean.prototype.toString);
var bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
var symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
var objectToString = unapply(Object.prototype.toString);
var regExpTestRaw = RegExp.prototype.test;
var regExpTest = function regExpTest(regExp, value) {
	if (regExp instanceof RegExp) regExp.lastIndex = 0;
	return apply(regExpTestRaw, regExp, [value]);
};
var typeErrorCreate = unconstruct(TypeError);
/**
* Creates a new function that calls the given function with a specified thisArg and arguments.
*
* @param func - The function to be wrapped and called.
* @returns A new function that calls the given function with a specified thisArg and arguments.
*/
function unapply(func) {
	return function(thisArg) {
		for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) args[_key3 - 1] = arguments[_key3];
		return apply(func, thisArg, args);
	};
}
/**
* Creates a new function that constructs an instance of the given constructor function with the provided arguments.
*
* @param func - The constructor function to be wrapped and called.
* @returns A new function that constructs an instance of the given constructor function with the provided arguments.
*/
function unconstruct(Func) {
	return function() {
		for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) args[_key4] = arguments[_key4];
		return construct(Func, args);
	};
}
/**
* Add properties to a lookup table
*
* @param set - The set to which elements will be added.
* @param array - The array containing elements to be added to the set.
* @param transformCaseFunc - An optional function to transform the case of each element before adding to the set.
* @returns The modified set with added elements.
*/
function addToSet(set, array) {
	let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
	if (setPrototypeOf) setPrototypeOf(set, null);
	if (!arrayIsArray(array)) return set;
	let l = array.length;
	while (l--) {
		let element = array[l];
		if (typeof element === "string") {
			const lcElement = transformCaseFunc(element);
			if (lcElement !== element) {
				if (!isFrozen(array)) array[l] = lcElement;
				element = lcElement;
			}
		}
		set[element] = true;
	}
	return set;
}
/**
* Clean up an array to harden against CSPP
*
* @param array - The array to be cleaned.
* @returns The cleaned version of the array
*/
function cleanArray(array) {
	for (let index = 0; index < array.length; index++) if (!objectHasOwnProperty(array, index)) array[index] = null;
	return array;
}
/**
* Shallow clone an object
*
* @param object - The object to be cloned.
* @returns A new object that copies the original.
*/
function clone(object) {
	const newObject = create(null);
	for (const _ref2 of entries(object)) {
		var _ref3 = _slicedToArray(_ref2, 2);
		const property = _ref3[0];
		const value = _ref3[1];
		if (objectHasOwnProperty(object, property)) {
			if (arrayIsArray(value)) newObject[property] = cleanArray(value);
			else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
			else newObject[property] = value;
		}
	}
	return newObject;
}
/**
* Copy a flat lookup table
*
* @param set - The set to copy.
* @returns A new prototype-free set with the same entries.
*/
function cloneSet(set) {
	const newSet = create(null);
	const keys = objectKeys(set);
	let l = keys.length;
	while (l--) newSet[keys[l]] = set[keys[l]];
	return newSet;
}
/**
* Convert non-node values into strings without depending on direct property access.
*
* @param value - The value to stringify.
* @returns A string representation of the provided value.
*/
function stringifyValue(value) {
	switch (typeof value) {
		case "string": return value;
		case "number": return numberToString(value);
		case "boolean": return booleanToString(value);
		case "bigint": return bigintToString ? bigintToString(value) : "0";
		case "symbol": return symbolToString ? symbolToString(value) : "Symbol()";
		case "undefined": return objectToString(value);
		case "function":
		case "object": {
			if (value === null) return objectToString(value);
			const valueAsRecord = value;
			const valueToString = lookupGetter(valueAsRecord, "toString");
			if (typeof valueToString === "function") {
				const stringified = valueToString(valueAsRecord);
				return typeof stringified === "string" ? stringified : objectToString(stringified);
			}
			return objectToString(value);
		}
		default: return objectToString(value);
	}
}
/**
* This method automatically checks if the prop is function or getter and behaves accordingly.
*
* @param object - The object to look up the getter function in its prototype chain.
* @param prop - The property name for which to find the getter function.
* @returns The getter function found in the prototype chain or a fallback function.
*/
function lookupGetter(object, prop) {
	while (object !== null) {
		const desc = getOwnPropertyDescriptor(object, prop);
		if (desc) {
			if (desc.get) return unapply(desc.get);
			if (typeof desc.value === "function") return unapply(desc.value);
		}
		object = getPrototypeOf(object);
	}
	function fallbackValue() {
		return null;
	}
	return fallbackValue;
}
/**
* Like lookupGetter, but for accessor properties only, and returns null
* instead of a null-returning fallback when no getter exists on the chain.
* Lets a caller fall back to a direct property read in environments that
* lack the getter, where a fallback returning null would be indistinguishable
* from a legitimate null value (e.g. namespaceURI of a no-namespace element).
*
* @param object - The object (usually a prototype) to start the lookup at.
* @param prop - The accessor property name.
* @returns The unapplied getter, or null if none was found.
*/
function lookupAccessor(object, prop) {
	while (object !== null) {
		const desc = getOwnPropertyDescriptor(object, prop);
		if (desc) return desc.get ? unapply(desc.get) : null;
		object = getPrototypeOf(object);
	}
	return null;
}
function isRegex(value) {
	if (!value) return false;
	try {
		regExpTest(value, "");
		return true;
	} catch (_unused) {
		return false;
	}
}
var html$1 = freeze([
	"a",
	"abbr",
	"acronym",
	"address",
	"area",
	"article",
	"aside",
	"audio",
	"b",
	"bdi",
	"bdo",
	"big",
	"blink",
	"blockquote",
	"body",
	"br",
	"button",
	"canvas",
	"caption",
	"center",
	"cite",
	"code",
	"col",
	"colgroup",
	"content",
	"data",
	"datalist",
	"dd",
	"decorator",
	"del",
	"details",
	"dfn",
	"dialog",
	"dir",
	"div",
	"dl",
	"dt",
	"element",
	"em",
	"fieldset",
	"figcaption",
	"figure",
	"font",
	"footer",
	"form",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"head",
	"header",
	"hgroup",
	"hr",
	"html",
	"i",
	"img",
	"input",
	"ins",
	"kbd",
	"label",
	"legend",
	"li",
	"main",
	"map",
	"mark",
	"marquee",
	"menu",
	"menuitem",
	"meter",
	"nav",
	"nobr",
	"ol",
	"optgroup",
	"option",
	"output",
	"p",
	"picture",
	"pre",
	"progress",
	"q",
	"rp",
	"rt",
	"ruby",
	"s",
	"samp",
	"search",
	"section",
	"select",
	"shadow",
	"slot",
	"small",
	"source",
	"spacer",
	"span",
	"strike",
	"strong",
	"style",
	"sub",
	"summary",
	"sup",
	"table",
	"tbody",
	"td",
	"template",
	"textarea",
	"tfoot",
	"th",
	"thead",
	"time",
	"tr",
	"track",
	"tt",
	"u",
	"ul",
	"var",
	"video",
	"wbr"
]);
var svg$1 = freeze([
	"svg",
	"a",
	"altglyph",
	"altglyphdef",
	"altglyphitem",
	"animatecolor",
	"animatemotion",
	"animatetransform",
	"circle",
	"clippath",
	"defs",
	"desc",
	"ellipse",
	"filter",
	"font",
	"g",
	"glyph",
	"glyphref",
	"hkern",
	"image",
	"line",
	"lineargradient",
	"marker",
	"mask",
	"metadata",
	"mpath",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"radialgradient",
	"rect",
	"stop",
	"style",
	"switch",
	"symbol",
	"text",
	"textpath",
	"title",
	"tref",
	"tspan",
	"view",
	"vkern"
]);
var svgFilters = freeze([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]);
var svgDisallowed = freeze([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]);
var mathMl$1 = freeze([
	"math",
	"menclose",
	"merror",
	"mfenced",
	"mfrac",
	"mglyph",
	"mi",
	"mlabeledtr",
	"mmultiscripts",
	"mn",
	"mo",
	"mover",
	"mpadded",
	"mphantom",
	"mroot",
	"mrow",
	"ms",
	"mspace",
	"msqrt",
	"mstyle",
	"msub",
	"msup",
	"msubsup",
	"mtable",
	"mtd",
	"mtext",
	"mtr",
	"munder",
	"munderover",
	"mprescripts"
]);
var mathMlDisallowed = freeze([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]);
var text = freeze(["#text"]);
var html = freeze([
	"accept",
	"action",
	"align",
	"alt",
	"autocapitalize",
	"autocomplete",
	"autopictureinpicture",
	"autoplay",
	"background",
	"bgcolor",
	"border",
	"capture",
	"cellpadding",
	"cellspacing",
	"checked",
	"cite",
	"class",
	"clear",
	"color",
	"cols",
	"colspan",
	"command",
	"commandfor",
	"controls",
	"controlslist",
	"coords",
	"crossorigin",
	"datetime",
	"decoding",
	"default",
	"dir",
	"disabled",
	"disablepictureinpicture",
	"disableremoteplayback",
	"download",
	"draggable",
	"enctype",
	"enterkeyhint",
	"exportparts",
	"face",
	"for",
	"headers",
	"height",
	"hidden",
	"high",
	"href",
	"hreflang",
	"id",
	"inert",
	"inputmode",
	"integrity",
	"ismap",
	"kind",
	"label",
	"lang",
	"list",
	"loading",
	"loop",
	"low",
	"max",
	"maxlength",
	"media",
	"method",
	"min",
	"minlength",
	"multiple",
	"muted",
	"name",
	"nonce",
	"noshade",
	"novalidate",
	"nowrap",
	"open",
	"optimum",
	"part",
	"pattern",
	"placeholder",
	"playsinline",
	"popover",
	"popovertarget",
	"popovertargetaction",
	"poster",
	"preload",
	"pubdate",
	"radiogroup",
	"readonly",
	"rel",
	"required",
	"rev",
	"reversed",
	"role",
	"rows",
	"rowspan",
	"spellcheck",
	"scope",
	"selected",
	"shape",
	"size",
	"sizes",
	"slot",
	"span",
	"srclang",
	"start",
	"src",
	"srcset",
	"step",
	"style",
	"summary",
	"tabindex",
	"title",
	"translate",
	"type",
	"usemap",
	"valign",
	"value",
	"width",
	"wrap",
	"xmlns"
]);
var svg = freeze([
	"accent-height",
	"accumulate",
	"additive",
	"alignment-baseline",
	"amplitude",
	"ascent",
	"attributename",
	"attributetype",
	"azimuth",
	"basefrequency",
	"baseline-shift",
	"begin",
	"bias",
	"by",
	"class",
	"clip",
	"clippathunits",
	"clip-path",
	"clip-rule",
	"color",
	"color-interpolation",
	"color-interpolation-filters",
	"color-profile",
	"color-rendering",
	"cx",
	"cy",
	"d",
	"dx",
	"dy",
	"diffuseconstant",
	"direction",
	"display",
	"divisor",
	"dominant-baseline",
	"dur",
	"edgemode",
	"elevation",
	"end",
	"exponent",
	"fill",
	"fill-opacity",
	"fill-rule",
	"filter",
	"filterunits",
	"flood-color",
	"flood-opacity",
	"font-family",
	"font-size",
	"font-size-adjust",
	"font-stretch",
	"font-style",
	"font-variant",
	"font-weight",
	"fx",
	"fy",
	"g1",
	"g2",
	"glyph-name",
	"glyphref",
	"gradientunits",
	"gradienttransform",
	"height",
	"href",
	"id",
	"image-rendering",
	"in",
	"in2",
	"intercept",
	"k",
	"k1",
	"k2",
	"k3",
	"k4",
	"kerning",
	"keypoints",
	"keysplines",
	"keytimes",
	"lang",
	"lengthadjust",
	"letter-spacing",
	"kernelmatrix",
	"kernelunitlength",
	"lighting-color",
	"local",
	"marker-end",
	"marker-mid",
	"marker-start",
	"markerheight",
	"markerunits",
	"markerwidth",
	"maskcontentunits",
	"maskunits",
	"max",
	"mask",
	"mask-type",
	"media",
	"method",
	"mode",
	"min",
	"name",
	"numoctaves",
	"offset",
	"operator",
	"opacity",
	"order",
	"orient",
	"orientation",
	"origin",
	"overflow",
	"paint-order",
	"path",
	"pathlength",
	"patterncontentunits",
	"patterntransform",
	"patternunits",
	"pointer-events",
	"points",
	"preservealpha",
	"preserveaspectratio",
	"primitiveunits",
	"r",
	"rx",
	"ry",
	"radius",
	"refx",
	"refy",
	"repeatcount",
	"repeatdur",
	"restart",
	"result",
	"rotate",
	"scale",
	"seed",
	"shape-rendering",
	"slope",
	"specularconstant",
	"specularexponent",
	"spreadmethod",
	"startoffset",
	"stddeviation",
	"stitchtiles",
	"stop-color",
	"stop-opacity",
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-opacity",
	"stroke",
	"stroke-width",
	"style",
	"surfacescale",
	"systemlanguage",
	"tabindex",
	"tablevalues",
	"targetx",
	"targety",
	"transform",
	"transform-origin",
	"text-anchor",
	"text-decoration",
	"text-orientation",
	"text-rendering",
	"textlength",
	"type",
	"u1",
	"u2",
	"unicode",
	"values",
	"vector-effect",
	"viewbox",
	"visibility",
	"version",
	"vert-adv-y",
	"vert-origin-x",
	"vert-origin-y",
	"width",
	"word-spacing",
	"wrap",
	"writing-mode",
	"xchannelselector",
	"ychannelselector",
	"x",
	"x1",
	"x2",
	"xmlns",
	"y",
	"y1",
	"y2",
	"z",
	"zoomandpan"
]);
var mathMl = freeze([
	"accent",
	"accentunder",
	"align",
	"bevelled",
	"close",
	"columnalign",
	"columnlines",
	"columnspacing",
	"columnspan",
	"denomalign",
	"depth",
	"dir",
	"display",
	"displaystyle",
	"encoding",
	"fence",
	"frame",
	"height",
	"href",
	"id",
	"largeop",
	"length",
	"linethickness",
	"lquote",
	"lspace",
	"mathbackground",
	"mathcolor",
	"mathsize",
	"mathvariant",
	"maxsize",
	"minsize",
	"movablelimits",
	"notation",
	"numalign",
	"open",
	"rowalign",
	"rowlines",
	"rowspacing",
	"rowspan",
	"rspace",
	"rquote",
	"scriptlevel",
	"scriptminsize",
	"scriptsizemultiplier",
	"selection",
	"separator",
	"separators",
	"stretchy",
	"subscriptshift",
	"supscriptshift",
	"symmetric",
	"voffset",
	"width",
	"xmlns"
]);
var xml = freeze([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]);
var MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
var ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
var TMPLIT_EXPR = seal(/\${[\w\W]*/g);
var TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
var NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
var NUL = seal(/\u0000/g);
var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
var DOCTYPE_NAME = seal(/^html$/i);
var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
var ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
var COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
var COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
var FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
var SELF_CLOSING_TAG = seal(/\/>/i);
var ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
var LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
var NODE_TYPE = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
};
var LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
]));
var ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
var VOID_ELEMENTS = freeze(addToSet({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
]));
var getGlobal = function getGlobal() {
	return typeof window === "undefined" ? null : window;
};
/**
* Creates a no-op policy for internal use only.
* Don't export this function outside this module!
* @param trustedTypes The policy factory.
* @param purifyHostElement The Script element used to load DOMPurify (to determine policy name suffix).
* @return The policy created (or null, if Trusted Types
* are not supported or creating the policy failed).
*/
var _createTrustedTypesPolicy = function _createTrustedTypesPolicy(trustedTypes, purifyHostElement) {
	if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
	let suffix = null;
	const ATTR_NAME = "data-tt-policy-suffix";
	if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
	const policyName = "dompurify" + (suffix ? "#" + suffix : "");
	try {
		return trustedTypes.createPolicy(policyName, {
			createHTML(html) {
				return html;
			},
			createScriptURL(scriptUrl) {
				return scriptUrl;
			}
		});
	} catch (_) {
		console.warn("TrustedTypes policy " + policyName + " could not be created.");
		return null;
	}
};
var _createHooksMap = function _createHooksMap() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
};
/**
* Resolve a set-valued configuration option.
*
* @param cfg the cloned, prototype-free configuration object
* @param key the configuration property to read
* @param fallback the set to use when the option is absent or not an array
* @param options case transform, and an optional base set to extend a copy of
* @returns a fresh set built from cfg[key], or the fallback
*/
var _resolveSetOption = function _resolveSetOption(cfg, key, fallback, options) {
	return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
};
/**
* Resolve an object-valued configuration option.
*
* @param cfg the cloned, prototype-free configuration object
* @param key the configuration property to read
* @param fallback the read-only value to use when the option is absent
* @returns a prototype-free clone of cfg[key], or the fallback
*/
var _resolveObjectOption = function _resolveObjectOption(cfg, key, fallback) {
	const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
	return value && typeof value === "object" ? clone(value) : fallback;
};
function createDOMPurify() {
	let window = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
	const DOMPurify = (root) => createDOMPurify(root);
	DOMPurify.version = "3.5.0";
	DOMPurify.removed = [];
	if (!window || !window.document || window.document.nodeType !== NODE_TYPE.document || !window.Element) {
		DOMPurify.isSupported = false;
		return DOMPurify;
	}
	let document = window.document;
	const originalDocument = document;
	const currentScript = originalDocument.currentScript;
	const HTMLTemplateElement = window.HTMLTemplateElement, Node = window.Node, Element = window.Element, NodeFilter = window.NodeFilter, DOMParser = window.DOMParser, trustedTypes = window.trustedTypes;
	const ElementPrototype = Element.prototype;
	const cloneNode = lookupGetter(ElementPrototype, "cloneNode");
	const remove = lookupGetter(ElementPrototype, "remove");
	const removeChild = lookupGetter(ElementPrototype, "removeChild");
	const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
	const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
	const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
	const getParentNode = lookupGetter(ElementPrototype, "parentNode");
	const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
	const getAttributes = lookupGetter(ElementPrototype, "attributes");
	const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
	const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
	const getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
	const _readNodeType = function _readNodeType(node) {
		return getNodeType ? getNodeType(node) : node.nodeType;
	};
	const _readNodeName = function _readNodeName(node) {
		return getNodeName ? getNodeName(node) : node.nodeName;
	};
	const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
	const _readNamespaceURI = function _readNamespaceURI(element) {
		return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
	};
	const _readAttributes = function _readAttributes(node) {
		return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
	};
	if (typeof HTMLTemplateElement === "function") {
		const template = document.createElement("template");
		if (template.content && template.content.ownerDocument) document = template.content.ownerDocument;
	}
	let trustedTypesPolicy;
	let emptyHTML = "";
	let defaultTrustedTypesPolicy;
	let defaultTrustedTypesPolicyResolved = false;
	let IN_TRUSTED_TYPES_POLICY = 0;
	const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy() {
		if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	};
	const _createTrustedHTML = function _createTrustedHTML(html) {
		_assertNotInTrustedTypesPolicy();
		IN_TRUSTED_TYPES_POLICY++;
		try {
			return trustedTypesPolicy.createHTML(html);
		} finally {
			IN_TRUSTED_TYPES_POLICY--;
		}
	};
	const _signOutput = function _signOutput(html) {
		return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html) : html;
	};
	const _createTrustedScriptURL = function _createTrustedScriptURL(scriptUrl) {
		_assertNotInTrustedTypesPolicy();
		IN_TRUSTED_TYPES_POLICY++;
		try {
			return trustedTypesPolicy.createScriptURL(scriptUrl);
		} finally {
			IN_TRUSTED_TYPES_POLICY--;
		}
	};
	const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy() {
		if (!defaultTrustedTypesPolicyResolved) {
			defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
			defaultTrustedTypesPolicyResolved = true;
		}
		return defaultTrustedTypesPolicy;
	};
	const _document = document, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
	const importNode = originalDocument.importNode;
	let hooks = _createHooksMap();
	/**
	* Expose whether this browser supports running the full DOMPurify.
	*/
	DOMPurify.isSupported = typeof entries === "function" && typeof getParentNode === "function" && implementation && implementation.createHTMLDocument !== void 0;
	const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
	let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
	/**
	* We consider the elements and attributes below to be safe. Ideally
	* don't add any new ones but feel free to remove unwanted ones.
	*/
	let ALLOWED_TAGS = null;
	const DEFAULT_ALLOWED_TAGS = addToSet({}, [
		...html$1,
		...svg$1,
		...svgFilters,
		...mathMl$1,
		...text
	]);
	let ALLOWED_ATTR = null;
	const DEFAULT_ALLOWED_ATTR = addToSet({}, [
		...html,
		...svg,
		...mathMl,
		...xml
	]);
	let CUSTOM_ELEMENT_HANDLING = null;
	let FORBID_TAGS = null;
	let FORBID_ATTR = null;
	const EXTRA_ELEMENT_HANDLING = Object.seal(create(null, {
		tagCheck: {
			writable: true,
			configurable: false,
			enumerable: true,
			value: null
		},
		attributeCheck: {
			writable: true,
			configurable: false,
			enumerable: true,
			value: null
		}
	}));
	let ALLOW_ARIA_ATTR = true;
	let ALLOW_DATA_ATTR = true;
	let ALLOW_UNKNOWN_PROTOCOLS = false;
	let ALLOW_SELF_CLOSE_IN_ATTR = true;
	let SAFE_FOR_TEMPLATES = false;
	let SAFE_FOR_XML = true;
	let WHOLE_DOCUMENT = false;
	let SET_CONFIG = false;
	let SET_CONFIG_ALLOWED_TAGS = null;
	let SET_CONFIG_ALLOWED_ATTR = null;
	let FORCE_BODY = false;
	let RETURN_DOM = false;
	let RETURN_DOM_FRAGMENT = false;
	let RETURN_TRUSTED_TYPE = false;
	let SANITIZE_DOM = true;
	let SANITIZE_NAMED_PROPS = false;
	const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
	let KEEP_CONTENT = true;
	let IN_PLACE = false;
	let IN_PLACE_VISITED = null;
	let IN_PLACE_RETURNS = null;
	let USE_PROFILES = false;
	let FORBID_CONTENTS = null;
	const DEFAULT_FORBID_CONTENTS = addToSet({}, [
		"annotation-xml",
		"audio",
		"colgroup",
		"desc",
		"foreignobject",
		"head",
		"iframe",
		"math",
		"mi",
		"mn",
		"mo",
		"ms",
		"mtext",
		"noembed",
		"noframes",
		"noscript",
		"plaintext",
		"script",
		"selectedcontent",
		"style",
		"svg",
		"template",
		"thead",
		"title",
		"video",
		"xmp"
	]);
	let DATA_URI_TAGS = null;
	const DEFAULT_DATA_URI_TAGS = addToSet({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]);
	let URI_SAFE_ATTRIBUTES = null;
	const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]);
	const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
	const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
	const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
	let NAMESPACE = HTML_NAMESPACE;
	let IS_EMPTY_INPUT = false;
	let ALLOWED_NAMESPACES = null;
	const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
		MATHML_NAMESPACE,
		SVG_NAMESPACE,
		HTML_NAMESPACE
	], stringToString);
	const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]));
	let MATHML_TEXT_INTEGRATION_POINTS = null;
	const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
	let HTML_INTEGRATION_POINTS = null;
	const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
	const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]);
	let PARSER_MEDIA_TYPE = null;
	const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
	const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
	let transformCaseFunc = null;
	let CONFIG = null;
	let ACTIVE_CONFIG = null;
	const formElement = document.createElement("form");
	const isRegexOrFunction = function isRegexOrFunction(testValue) {
		return testValue instanceof RegExp || testValue instanceof Function;
	};
	/**
	* _parseConfig
	*
	* @param cfg optional config literal
	*/
	const _parseConfig = function _parseConfig() {
		let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (!cfg || typeof cfg !== "object") cfg = {};
		cfg = clone(cfg);
		PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
		transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
		ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
		ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
		ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
		URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
			transform: transformCaseFunc,
			base: DEFAULT_URI_SAFE_ATTRIBUTES
		});
		DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
			transform: transformCaseFunc,
			base: DEFAULT_DATA_URI_TAGS
		});
		FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
		FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
		FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
		USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
		ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
		ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
		ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
		ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
		SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
		SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
		WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
		RETURN_DOM = cfg.RETURN_DOM || false;
		RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
		RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
		FORCE_BODY = cfg.FORCE_BODY || false;
		SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
		SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
		KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
		IN_PLACE = cfg.IN_PLACE || false;
		IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
		NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
		MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
		HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
		const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
		CUSTOM_ELEMENT_HANDLING = create(null);
		if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
		if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
		if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
		seal(CUSTOM_ELEMENT_HANDLING);
		if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
		if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
		if (USE_PROFILES) {
			if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
			ALLOWED_TAGS = addToSet({}, text);
			ALLOWED_ATTR = create(null);
			if (USE_PROFILES.html === true) {
				addToSet(ALLOWED_TAGS, html$1);
				addToSet(ALLOWED_ATTR, html);
			}
			if (USE_PROFILES.svg === true) {
				addToSet(ALLOWED_TAGS, svg$1);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.svgFilters === true) {
				addToSet(ALLOWED_TAGS, svgFilters);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.mathMl === true) {
				addToSet(ALLOWED_TAGS, mathMl$1);
				addToSet(ALLOWED_ATTR, mathMl);
				addToSet(ALLOWED_ATTR, xml);
			}
		}
		EXTRA_ELEMENT_HANDLING.tagCheck = null;
		EXTRA_ELEMENT_HANDLING.attributeCheck = null;
		if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
			if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
			else if (arrayIsArray(cfg.ADD_TAGS)) {
				if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
				addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
			}
		}
		if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
			if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
			else if (arrayIsArray(cfg.ADD_ATTR)) {
				if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
				addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
			}
		}
		if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
			if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
			addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
		}
		if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
		if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
			"html",
			"head",
			"body"
		]);
		if (ALLOWED_TAGS.table) {
			ALLOWED_TAGS.tbody = true;
			delete FORBID_TAGS.tbody;
		}
		if (cfg.TRUSTED_TYPES_POLICY) {
			if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			const previousTrustedTypesPolicy = trustedTypesPolicy;
			trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
			try {
				emptyHTML = _createTrustedHTML("");
			} catch (error) {
				trustedTypesPolicy = previousTrustedTypesPolicy;
				throw error;
			}
		} else if (cfg.TRUSTED_TYPES_POLICY === null) {
			trustedTypesPolicy = void 0;
			emptyHTML = "";
		} else {
			if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
			if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
		}
		CONFIG = freeze(cfg);
	};
	const ALL_SVG_TAGS = addToSet({}, [
		...svg$1,
		...svgFilters,
		...svgDisallowed
	]);
	const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
	/**
	* Namespace rules for an element in the SVG namespace.
	*
	* @param tagName the element's lowercase tag name
	* @param parentNamespace the (possibly simulated) parent's namespace
	* @param parentTagName the parent's lowercase tag name
	* @returns true if a spec-compliant parser could produce this element
	*/
	const _checkSvgNamespace = function _checkSvgNamespace(tagName, parentNamespace, parentTagName) {
		if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
		if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
		return Boolean(ALL_SVG_TAGS[tagName]);
	};
	/**
	* Namespace rules for an element in the MathML namespace.
	*
	* @param tagName the element's lowercase tag name
	* @param parentNamespace the (possibly simulated) parent's namespace
	* @param parentTagName the parent's lowercase tag name
	* @returns true if a spec-compliant parser could produce this element
	*/
	const _checkMathMlNamespace = function _checkMathMlNamespace(tagName, parentNamespace, parentTagName) {
		if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
		if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
		return Boolean(ALL_MATHML_TAGS[tagName]);
	};
	/**
	* Namespace rules for an element in the HTML namespace.
	*
	* @param tagName the element's lowercase tag name
	* @param parentNamespace the (possibly simulated) parent's namespace
	* @param parentTagName the parent's lowercase tag name
	* @returns true if a spec-compliant parser could produce this element
	*/
	const _checkHtmlNamespace = function _checkHtmlNamespace(tagName, parentNamespace, parentTagName) {
		if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
		if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
		return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
	};
	/**
	* @param element a DOM element whose namespace is being checked
	* @returns Return false if the element has a
	*  namespace that a spec-compliant parser would never
	*  return. Return true otherwise.
	*/
	const _checkValidNamespace = function _checkValidNamespace(element) {
		const elementNamespace = _readNamespaceURI(element);
		const tagName = stringToLowerCase(_readNodeName(element));
		const parentNode = getParentNode(element);
		let parentNamespace = NAMESPACE;
		let parentTagName = "template";
		if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
			parentNamespace = _readNamespaceURI(parentNode);
			parentTagName = stringToLowerCase(_readNodeName(parentNode));
		}
		if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
		if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
		if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
		if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
		return PARSER_MEDIA_TYPE === "application/xhtml+xml";
	};
	/**
	* _forceRemove
	*
	* @param node a DOM node
	*/
	const _forceRemove = function _forceRemove(node) {
		arrayPush(DOMPurify.removed, { element: node });
		_unmarkVisited(node);
		try {
			getParentNode(node).removeChild(node);
		} catch (_) {
			remove(node);
			if (!getParentNode(node)) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	};
	/**
	* Removes an Attr node as that exact node, without book-keeping. Name-based
	* removal lowercases the name in HTML documents and would miss a
	* case-preserved one such as `ONERROR`, so it is only the fallback for
	* clobbered or detached nodes.
	*
	* @param element the element to strip the attribute from
	* @param attribute the Attr node to remove
	* @param name the attribute's name, for the fallback path
	*/
	const _stripAttributeNode = function _stripAttributeNode(element, attribute, name) {
		try {
			removeAttributeNode(element, attribute);
		} catch (_) {
			try {
				element.removeAttribute(name);
			} catch (_) {}
		}
	};
	/**
	* Fail-closed teardown of an in-place root: strip every disallowed attribute
	* in the subtree first, so nothing armed is left behind, then remove all
	* children and the root's own attributes.
	*
	* @param root the in-place root to empty
	*/
	const _neutralizeRoot = function _neutralizeRoot(root) {
		_neutralizeSubtree(root);
		const childNodes = getChildNodes(root);
		if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
			try {
				removeChild(root, child);
			} catch (_) {}
		});
		if (_readNodeType(root) === NODE_TYPE.element) _stripAttributes(root, false);
	};
	/**
	* Removes an attribute, preferably as its exact Attr node: name-based
	* removal lowercases the name in HTML documents and misses case-preserved
	* names, e.g. from imported XHTML.
	*
	* @param name an Attribute name
	* @param element a DOM node
	* @param attr the exact Attr node to remove, when the caller has it
	*/
	const _removeAttribute = function _removeAttribute(name, element, attr) {
		if (!attr) try {
			attr = element.getAttributeNode(name);
		} catch (_) {
			attr = null;
		}
		arrayPush(DOMPurify.removed, {
			attribute: attr || null,
			from: element
		});
		if (attr) _stripAttributeNode(element, attr, name);
		else try {
			element.removeAttribute(name);
		} catch (_) {}
		if (name === "is") {
			if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
				_forceRemove(element);
			} catch (_) {}
			else try {
				element.setAttribute(name, "");
			} catch (_) {}
		}
	};
	/**
	* Removes an element's attributes without book-keeping. Used to neutralize
	* nodes discarded from an in-place tree.
	*
	* @param element the element to strip
	* @param keepAllowed whether attributes on the allowlist stay
	*/
	const _stripAttributes = function _stripAttributes(element, keepAllowed) {
		const attributes = getAttributes(element);
		if (!attributes) return;
		for (let i = attributes.length - 1; i >= 0; --i) {
			const attribute = attributes[i];
			const name = attribute && attribute.name;
			if (typeof name === "string" && !(keepAllowed && ALLOWED_ATTR[transformCaseFunc(name)])) _stripAttributeNode(element, attribute, name);
		}
	};
	/**
	* Iterative depth-first walk, so deep trees cannot overflow the call stack,
	* reading through the cached getters, so clobbering cannot hide children.
	* When `visit` returns false, the node's children are skipped. With
	* `intoShadow`, open shadow roots are walked after their host's children.
	*
	* @param root where to start
	* @param visit called for every node
	* @param intoShadow whether to enter open shadow roots
	*/
	const _walkTree = function _walkTree(root, visit) {
		let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		const stack = [root];
		while (stack.length > 0) {
			const node = stack.pop();
			if (visit(node) === false) continue;
			if (intoShadow && _readNodeType(node) === NODE_TYPE.element) {
				const shadowRoot = getShadowRoot(node);
				if (_isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
			}
			const childNodes = getChildNodes(node);
			if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
		}
	};
	/**
	* Strips disallowed attributes from every element of a discarded subtree,
	* so a handler that is already queued (a loading image) cannot fire.
	*
	* @param root the root of a removed subtree
	*/
	const _neutralizeSubtree = function _neutralizeSubtree(root) {
		_walkTree(root, (node) => {
			if (_readNodeType(node) === NODE_TYPE.element) _stripAttributes(node, true);
		});
	};
	/**
	* All nodes under `root`, root first, including open shadow roots. Template
	* content is not entered, it is inert.
	*
	* @param root the in-place root
	* @return the nodes
	*/
	const _collectLiveNodes = function _collectLiveNodes(root) {
		const nodes = [];
		_walkTree(root, (node) => {
			nodes.push(node);
		}, true);
		return nodes;
	};
	/**
	* Strips disallowed attributes from every element that was under the
	* in-place root when the call started and no longer is, whatever removed
	* or moved it.
	*
	* @param root the in-place root
	* @param before the root's nodes, collected before the walk
	*/
	const _neutralizeEscapedElements = function _neutralizeEscapedElements(root, before) {
		const reachable = setCreate();
		arrayForEach(_collectLiveNodes(root), (node) => {
			if (_readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
		});
		arrayForEach(before, (node) => {
			if (_readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) _stripAttributes(node, true);
		});
	};
	/**
	* Neutralizes everything that left the in-place tree during the call: what
	* DOMPurify removed, and what hooks or custom elements removed or moved out.
	*
	* @param root the in-place root
	* @param before the root's nodes, collected before the walk
	* @return true if the root itself was removed
	*/
	const _neutralizeDiscarded = function _neutralizeDiscarded(root, before) {
		let rootRemoved = false;
		arrayForEach(DOMPurify.removed, (entry) => {
			if (entry.element) {
				rootRemoved = rootRemoved || entry.element === root;
				_neutralizeSubtree(entry.element);
			}
		});
		_neutralizeEscapedElements(root, before);
		return rootRemoved;
	};
	/**
	* Fail-closed teardown of an in-place tree that cannot be returned: empties
	* the root and neutralizes everything that was under it, open shadow roots
	* included.
	*
	* @param root the in-place root
	* @param before the root's nodes, collected before the walk
	*/
	const _failClosed = function _failClosed(root, before) {
		_neutralizeRoot(root);
		_neutralizeDiscarded(root, before);
	};
	const MAX_UNVISITED_ROUNDS = 8;
	/**
	* The walk only moves forward, so a node moved to a position it already
	* passed is never visited. Give every original node that is still in the
	* tree but unvisited the normal treatment, hooks included. Nodes created
	* during the call are left alone. Fails closed if the tree keeps changing.
	*
	* @param root the in-place root
	* @param before the root's nodes, collected before the walk
	*/
	const _sanitizeUnvisitedNodes = function _sanitizeUnvisitedNodes(root, before) {
		const visited = IN_PLACE_VISITED;
		let original = null;
		const getOriginal = () => {
			if (!original) {
				original = setCreate();
				arrayForEach(before, (beforeNode) => {
					setAdd(original, beforeNode);
				});
			}
			return original;
		};
		for (let round = 0;; round++) {
			const live = _collectLiveNodes(root);
			const containers = [root];
			let pending = false;
			arrayForEach(live, (node) => {
				if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
				else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
			});
			if (!pending) return;
			if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
			arrayForEach(containers, (container, index) => {
				_sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
			});
		}
	};
	/**
	* One _sanitizeUnvisitedNodes pass over the root or an open shadow root.
	*
	* @param container the root or an open shadow root
	* @param inShadow whether container is a shadow root
	* @param root the in-place root
	* @param original the root's nodes collected before the walk, as a set
	*/
	const _sanitizeUnvisitedIn = function _sanitizeUnvisitedIn(container, inShadow, root, original) {
		const iterator = _createNodeIterator(container);
		let node;
		while (node = iterator.nextNode()) {
			if (!setHas(original, node) || setHas(IN_PLACE_VISITED, node)) continue;
			if (inShadow) _executeHooks(hooks.uponSanitizeShadowNode, node, null);
			_sanitizeNode(node, root);
		}
	};
	/**
	* Records that _sanitizeElements processed `node`. No-op outside IN_PLACE.
	* Fails closed when a node that left the tree comes back too often.
	*
	* @param node the node being processed
	*/
	const _markVisited = function _markVisited(node) {
		if (!IN_PLACE_VISITED) return;
		setAdd(IN_PLACE_VISITED, node);
		const returns = mapGet(IN_PLACE_RETURNS, node);
		if (returns === void 0) return;
		if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
		mapSet(IN_PLACE_RETURNS, node, returns + 1);
	};
	/**
	* Forgets that `node` was processed: it was removed or detached. If a hook
	* or custom element puts it back, _sanitizeUnvisitedNodes handles it again.
	*
	* @param node the node that left the tree
	*/
	const _unmarkVisited = function _unmarkVisited(node) {
		if (!IN_PLACE_VISITED) return;
		setDelete(IN_PLACE_VISITED, node);
		if (mapGet(IN_PLACE_RETURNS, node) === void 0) mapSet(IN_PLACE_RETURNS, node, 0);
	};
	/**
	* Patch-linkage attributes (declarative partial updates): `patchsrc`
	* always, `for` everywhere except on <label> and <output>. Gated on
	* SAFE_FOR_XML. Shared by the IN_PLACE pre-pass and _isValidAttribute.
	*
	* @param lcName the transformCaseFunc'd attribute name
	* @param lcTag the transformCaseFunc'd tag name of the carrying element
	* @return true if the attribute is patch linkage and must be dropped
	*/
	const _isPatchLinkageAttribute = function _isPatchLinkageAttribute(lcName, lcTag) {
		if (!SAFE_FOR_XML) return false;
		if (lcName === "patchsrc") return true;
		return lcName === "for" && lcTag !== "label" && lcTag !== "output";
	};
	/**
	* IN_PLACE pre-pass: sever all patch linkage before the walk, so no patch
	* can fire mid-walk into a part of the tree the walker already passed.
	* Removes range markers (processing instructions, comments with markup)
	* and strips linkage attributes. It cannot undo a patch that already fired.
	*
	* TODO: if the shipped feature can patch through `for` on <label>/<output>,
	* drop that pair here too.
	*
	* @param root the in-place root to sweep
	*/
	const _neutralizePatchLinkage = function _neutralizePatchLinkage(root) {
		if (!SAFE_FOR_XML) return;
		_walkTree(root, (node) => {
			const nodeType = _readNodeType(node);
			if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
				try {
					remove(node);
				} catch (_) {}
				return false;
			}
			if (nodeType === NODE_TYPE.element) {
				const element = node;
				const lcTag = transformCaseFunc(_readNodeName(node));
				try {
					if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
					if (element.hasAttribute && element.hasAttribute("for") && _isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
				} catch (_) {}
			}
			return true;
		});
	};
	/**
	* _initDocument
	*
	* @param dirty - a string of dirty markup
	* @return a DOM, filled with the dirty markup
	*/
	const _initDocument = function _initDocument(dirty) {
		let doc = null;
		let leadingWhitespace = null;
		if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
		else {
			const matches = stringMatch(dirty, LEADING_WHITESPACE);
			leadingWhitespace = matches && matches[0];
		}
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + dirty + "</body></html>";
		const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
		if (NAMESPACE === HTML_NAMESPACE) try {
			doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
		} catch (_) {}
		if (!doc || !doc.documentElement) {
			doc = implementation.createDocument(NAMESPACE, "template", null);
			try {
				doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
			} catch (_) {}
		}
		const body = doc.body || doc.documentElement;
		if (dirty && leadingWhitespace) body.insertBefore(document.createTextNode(leadingWhitespace), body.childNodes[0] || null);
		if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
		return WHOLE_DOCUMENT ? doc.documentElement : body;
	};
	/**
	* Creates a NodeIterator over `root`. ownerDocument is read through the
	* cached getter: a form child named "ownerDocument" shadows the direct
	* read and would make createNodeIterator throw.
	*
	* @param root The node to start traversing on.
	* @param characterDataOnly whether to skip elements
	* @return The created NodeIterator
	*/
	const _createNodeIterator = function _createNodeIterator(root) {
		let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
		return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
	};
	/**
	* Replace template expression syntax (mustache, ERB, template
	* literal) with a space; shared by all SAFE_FOR_TEMPLATES scrub
	* sites. Order matters: mustache, then ERB, then template literal.
	*
	* @param value the string to scrub
	* @returns the scrubbed string
	*/
	const _stripTemplateExpressions = function _stripTemplateExpressions(value) {
		value = stringReplace(value, MUSTACHE_EXPR$1, " ");
		value = stringReplace(value, ERB_EXPR$1, " ");
		value = stringReplace(value, TMPLIT_EXPR$1, " ");
		return value;
	};
	/**
	* Strips template expressions from the character data under `node`,
	* template contents included. Runs after the walk, since an expression can
	* also form when a removed element leaves two text nodes adjacent. Works on
	* the nodes rather than on markup, which keeps node references intact and
	* sees `<%` unescaped. Attribute values are handled in _sanitizeAttributes.
	*
	* @param node The root element whose character data should be scrubbed.
	*/
	const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
		var _node$querySelectorAl;
		_scrubOwnCharacterData(node);
		const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
		if (templates) arrayForEach(templates, (tmpl) => {
			if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
		});
	};
	const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
	const TABLE_CONTENT = addToSet({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]);
	/**
	* Moves content the HTML parser would foster-parent to where it would put
	* it: in front of the table. Only a tree the parser did not build, or one
	* changed after the parse, holds such content. Without this, a reparse
	* reorders the text and can join fragments that were not neighbours.
	*
	* @param root The root whose tables should be checked.
	*/
	const _fosterTableContent = function _fosterTableContent(root) {
		var _root$querySelectorAl;
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
		const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
		if (!structures || structures.length === 0) return;
		arrayForEach(structures, (structure) => {
			arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
				const nodeType = _readNodeType(child);
				if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
				let table = structure;
				while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
				const tableParent = table && table !== root ? getParentNode(table) : null;
				if (tableParent) try {
					tableParent.insertBefore(child, table);
				} catch (_) {}
			});
		});
	};
	/**
	* Normalizes `node` and strips template expressions from its own character
	* data. Template contents and shadow roots are not entered, their own
	* _sanitizeShadowDOM call scrubs them.
	*
	* @param node The root whose own character data should be scrubbed.
	*/
	const _scrubOwnCharacterData = function _scrubOwnCharacterData(node) {
		_fosterTableContent(node);
		node.normalize();
		const walker = _createNodeIterator(node, true);
		let previousText = null;
		let currentNode = walker.nextNode();
		while (currentNode) {
			let data = currentNode.data;
			if (regExpTest(NUL, data)) {
				data = stringReplace(data, NUL, "");
				currentNode.data = data;
			}
			if (regExpTest(TMPL_MARKER, data)) {
				data = _stripTemplateExpressions(data);
				currentNode.data = data;
			}
			if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
				if (previousText) {
					const tail = previousText.data;
					if (regExpTest(TMPL_MARKER, tail[tail.length - 1] + data[0])) previousText.data = _stripTemplateExpressions(tail + data[0]);
				}
				previousText = currentNode;
			}
			currentNode = walker.nextNode();
		}
	};
	/**
	* Detects DOM clobbering on a form, the only element whose named children
	* shadow its own properties. Each probe compares a direct read with what
	* the property has to be.
	*
	* @param element element to check for clobbering attacks
	* @return true if clobbered, false if safe
	*/
	const _isClobbered = function _isClobbered(element) {
		const realTagName = getNodeName ? getNodeName(element) : null;
		if (typeof realTagName !== "string") return false;
		if (transformCaseFunc(realTagName) !== "form") return false;
		return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
	};
	/**
	* Reads nodeType through the cached getter, so the result holds for nodes
	* from any realm (GHSA-4w3q-35jp-p934) and cannot be clobbered.
	*
	* @param value anything
	* @return the node type, or null if value is not a DOM node
	*/
	const _nodeTypeOf = function _nodeTypeOf(value) {
		if (!getNodeType || typeof value !== "object" || value === null) return null;
		try {
			const nodeType = getNodeType(value);
			return typeof nodeType === "number" ? nodeType : null;
		} catch (_) {
			return null;
		}
	};
	const _isDocumentFragment = function _isDocumentFragment(value) {
		return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
	};
	const _isNode = function _isNode(value) {
		return _nodeTypeOf(value) !== null;
	};
	function _executeHooks(hooks, currentNode, data) {
		if (hooks.length === 0) return;
		arrayForEach(hooks, (hook) => {
			hook.call(DOMPurify, currentNode, data, CONFIG);
		});
	}
	/**
	* Elements in a state the HTML parser never produces: a void element with
	* children, a text-only element with an element child or, for literal-text
	* elements, with markup-like text. See VOID_ELEMENTS, LITERAL_TEXT_ELEMENTS
	* and ESCAPABLE_TEXT_ELEMENTS. Reads textContent, as an XML document
	* escapes innerHTML. Elements only: a processing instruction's nodeName is
	* its target and can collide with these names.
	*
	* @param currentNode the element to inspect
	* @param tagName the element's transformCaseFunc'd tag name
	* @return true if the element must be removed
	*/
	const _isMalformedElement = function _isMalformedElement(currentNode, tagName) {
		const isVoid = Boolean(VOID_ELEMENTS[tagName]);
		const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
		if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
		if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
		if (isVoid) return currentNode.hasChildNodes();
		if (_isNode(currentNode.firstElementChild)) return true;
		return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
	};
	/**
	* Structural-threat checks that condemn a node regardless of the
	* allowlists: mXSS via namespace confusion, risky CSS construction,
	* processing instructions, markup-bearing comments. Pure predicate;
	* the caller removes. Check order is load-bearing.
	*
	* @param currentNode the node to inspect
	* @param tagName the node's transformCaseFunc'd tag name
	* @param nodeType the node's type, read through the cached getter
	* @return true if the node must be removed
	*/
	const _isUnsafeNode = function _isUnsafeNode(currentNode, tagName, nodeType) {
		if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
		if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
		if (nodeType === NODE_TYPE.processingInstruction) return true;
		if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
		return false;
	};
	/**
	* Evaluate a CUSTOM_ELEMENT_HANDLING check (a RegExp or a predicate
	* function, per the validation in _parseConfig) against a name.
	* Additional arguments are forwarded to predicate functions - the
	* attributeNameCheck predicate receives the tag name as its second
	* argument. A null/absent check never matches.
	*
	* @param check the configured tagNameCheck / attributeNameCheck value
	* @param name the name to test
	* @param args extra arguments forwarded to a predicate function
	* @return true if the check matches the name
	*/
	const _matchesNameCheck = function _matchesNameCheck(check, name) {
		if (check instanceof RegExp) return regExpTest(check, name);
		if (check instanceof Function) {
			for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
			return Boolean(check(name, ...args));
		}
		return false;
	};
	/**
	* Handles a node whose tag is forbidden or not allowlisted: hoists its
	* content per KEEP_CONTENT and removes it. The one exception is a custom
	* element allowed via CUSTOM_ELEMENT_HANDLING, which is kept.
	*
	* @param currentNode the disallowed node
	* @param tagName the node's transformCaseFunc'd tag name
	* @return true if the node was removed, false if kept
	*/
	const _sanitizeDisallowedNode = function _sanitizeDisallowedNode(currentNode, tagName, root) {
		if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
		if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
			const parentNode = getParentNode(currentNode);
			const childNodes = getChildNodes(currentNode);
			if (childNodes && parentNode) {
				const childCount = childNodes.length;
				for (let i = childCount - 1; i >= 0; --i) {
					const hoisted = currentNode === root ? cloneNode(childNodes[i], true) : childNodes[i];
					parentNode.insertBefore(hoisted, getNextSibling(currentNode));
				}
			}
		}
		_forceRemove(currentNode);
		return true;
	};
	/**
	* Forks an allowlist off its shared binding (the instance default or the
	* setConfig() capture) before a hook sees it, so a hook's widening stays
	* within the call. A set that is already call-local is returned as is.
	*
	* @param hookList the uponSanitize* hook array for this event
	* @param set the current ALLOWED_TAGS / ALLOWED_ATTR binding
	* @param defaultSet the per-instance DEFAULT_ALLOWED_* constant
	* @param setConfigSet the captured setConfig() binding, or null
	* @return a call-local clone if a hook is present and set is still shared,
	*   else set unchanged
	*/
	const _forkSharedAllowlist = function _forkSharedAllowlist(hookList, set, defaultSet, setConfigSet) {
		if (hookList.length === 0) return set;
		return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
	};
	/**
	* A hook may have detached the node it was called for. If so, treat it as
	* removed and stop processing it; the walk root is exempt. On the IN_PLACE
	* path the detached subtree is neutralized right away.
	*
	* @param currentNode the node a hook may have detached
	* @param root the current walk root
	* @return true if the node was detached
	*/
	const _handleHookDetachedNode = function _handleHookDetachedNode(currentNode, root) {
		if (currentNode === root || getParentNode(currentNode) !== null) return false;
		if (IN_PLACE) _neutralizeSubtree(currentNode);
		_unmarkVisited(currentNode);
		return true;
	};
	/**
	* _sanitizeElements
	*
	* @protect nodeName
	* @protect textContent
	* @protect removeChild
	* @param currentNode to check for permission to exist
	* @return true if node was killed, false if left alive
	*/
	const _sanitizeElements = function _sanitizeElements(currentNode, root) {
		_markVisited(currentNode);
		_executeHooks(hooks.beforeSanitizeElements, currentNode, null);
		if (_handleHookDetachedNode(currentNode, root)) return true;
		if (_isClobbered(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		const tagName = transformCaseFunc(_readNodeName(currentNode));
		const nodeType = _readNodeType(currentNode);
		ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
		_executeHooks(hooks.uponSanitizeElement, currentNode, {
			tagName,
			allowedTags: ALLOWED_TAGS
		});
		if (_handleHookDetachedNode(currentNode, root)) return true;
		if (_isUnsafeNode(currentNode, tagName, nodeType)) {
			_forceRemove(currentNode);
			return true;
		}
		if ((FORBID_TAGS[tagName] || !(EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function && EXTRA_ELEMENT_HANDLING.tagCheck(tagName)) && !ALLOWED_TAGS[tagName]) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
		if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
			_forceRemove(currentNode);
			return true;
		}
		if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
			const text = currentNode.textContent;
			const content = _stripTemplateExpressions(text);
			if (text !== content) {
				arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
				currentNode.textContent = content;
			}
		}
		_executeHooks(hooks.afterSanitizeElements, currentNode, null);
		return _handleHookDetachedNode(currentNode, root);
	};
	/**
	* _isValidAttribute
	*
	* @param lcTag Lowercase tag name of containing element.
	* @param lcName Lowercase attribute name.
	* @param value Attribute value.
	* @return Returns true if `value` is valid, otherwise false.
	*/
	const _isValidAttribute = function _isValidAttribute(lcTag, lcName, value) {
		if (FORBID_ATTR[lcName]) return false;
		if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
		if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document || value in formElement)) return false;
		const nameIsPermitted = ALLOWED_ATTR[lcName] || EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function && EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag);
		if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
		if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
		if (!nameIsPermitted) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
		if (URI_SAFE_ATTRIBUTES[lcName]) return true;
		const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
		if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
		if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
		if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
		return !value;
	};
	const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]);
	/**
	* _isBasicCustomElement
	* checks if at least one dash is included in tagName, and it's not the first char
	* for more sophisticated checking see https://github.com/sindresorhus/validate-element-name
	*
	* @param tagName name of the tag of the node to sanitize
	* @returns Returns true if the tag name meets the basic criteria for a custom element, otherwise false.
	*/
	const _isBasicCustomElement = function _isBasicCustomElement(tagName) {
		return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
	};
	/**
	* Wrap an attribute value in the matching Trusted Types object when
	* the active policy requires it. Namespaced attributes pass through
	* unchanged (no TT support yet, see
	* https://bugs.chromium.org/p/chromium/issues/detail?id=1305293).
	*
	* @param lcTag lowercase tag name of the containing element
	* @param lcName lowercase attribute name
	* @param namespaceURI the attribute's namespace, if any
	* @param value the attribute value to wrap
	* @return the value, wrapped when Trusted Types demand it
	*/
	const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value) {
		if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
			case "TrustedHTML": return _createTrustedHTML(value);
			case "TrustedScriptURL": return _createTrustedScriptURL(value);
		}
		return value;
	};
	/**
	* Writes a changed attribute value back. If the new value clobbers, the
	* element is removed; if the write fails, the attribute is.
	*
	* @param currentNode the element carrying the attribute
	* @param name the attribute name as present on the element
	* @param namespaceURI the attribute's namespace, if any
	* @param value the new attribute value
	* @return true if the value was written without introducing clobbering
	*/
	const _setAttributeValue = function _setAttributeValue(currentNode, name, namespaceURI, value) {
		try {
			if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
			else currentNode.setAttribute(name, value);
			if (_isClobbered(currentNode)) {
				_forceRemove(currentNode);
				return false;
			}
			return true;
		} catch (_) {
			_removeAttribute(name, currentNode);
			return false;
		}
	};
	/**
	* Value checks that apply before a hook can force-keep an attribute. Also
	* used by isValidAttribute(), so it never approves a value that sanitize()
	* would strip.
	*
	* @param name the attribute name as found on the node (case preserved)
	* @param value the attribute value
	* @returns true if the attribute must be removed because of its value
	*/
	const _isUnsafeAttributeValue = function _isUnsafeAttributeValue(name, value) {
		if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
		return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
	};
	/**
	* _sanitizeAttributes
	*
	* @protect attributes
	* @protect nodeName
	* @protect removeAttribute
	* @protect setAttribute
	*
	* @param currentNode to sanitize
	* @param root the current walk root
	*/
	const _sanitizeAttributes = function _sanitizeAttributes(currentNode, root) {
		_executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
		if (_handleHookDetachedNode(currentNode, root)) return;
		const attributes = _readAttributes(currentNode);
		if (!attributes || _isClobbered(currentNode)) return;
		ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
		const hookEvent = {
			attrName: "",
			attrValue: "",
			keepAttr: true,
			allowedAttributes: ALLOWED_ATTR,
			forceKeepAttr: void 0
		};
		let l = attributes.length;
		const lcTag = transformCaseFunc(_readNodeName(currentNode));
		while (l--) {
			const attr = attributes[l];
			if (!attr) continue;
			const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
			const lcName = transformCaseFunc(name);
			const initValue = attrValue;
			let value = name === "value" ? initValue : stringTrim(initValue);
			let recreatedNamedProp = false;
			hookEvent.attrName = lcName;
			hookEvent.attrValue = value;
			hookEvent.keepAttr = true;
			hookEvent.forceKeepAttr = void 0;
			_executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
			value = hookEvent.attrValue;
			if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
				_removeAttribute(name, currentNode, attr);
				value = SANITIZE_NAMED_PROPS_PREFIX + value;
				recreatedNamedProp = true;
			}
			if (_isUnsafeAttributeValue(name, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (hookEvent.forceKeepAttr) continue;
			if (!hookEvent.keepAttr) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
			if (!_isValidAttribute(lcTag, lcName, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
			if (value !== initValue) {
				if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
			}
		}
		_executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
		_handleHookDetachedNode(currentNode, root);
	};
	/**
	* Sanitizes one node: the node itself, its attributes and, for a
	* template, its content.
	*
	* @param node the node to sanitize
	* @param root the current walk root
	*/
	const _sanitizeNode = function _sanitizeNode(node, root) {
		_sanitizeElements(node, root);
		_sanitizeAttributes(node, root);
		if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
	};
	/**
	* _sanitizeShadowDOM
	*
	* @param fragment to iterate over recursively
	*/
	const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
		let shadowNode = null;
		const shadowIterator = _createNodeIterator(fragment);
		_executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
		while (shadowNode = shadowIterator.nextNode()) {
			_executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
			_sanitizeNode(shadowNode, fragment);
			if (_readNodeType(shadowNode) === NODE_TYPE.element) {
				const innerSr = getShadowRoot(shadowNode);
				if (_isDocumentFragment(innerSr)) {
					_sanitizeAttachedShadowRoots(innerSr);
					_sanitizeShadowDOM2(innerSr);
				}
			}
		}
		if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
		_executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
	};
	/**
	* Sanitizes every attached shadow root under `root`, since the node
	* iterator does not enter shadow trees. Needed for IN_PLACE input and for
	* DOM input whose clonable shadow roots were copied by importNode().
	*
	* @param root the subtree root to walk for attached shadow roots
	*/
	const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots(root) {
		const stack = [{
			node: root,
			shadow: null
		}];
		while (stack.length > 0) {
			const item = stack.pop();
			if (item.shadow) {
				_sanitizeShadowDOM2(item.shadow);
				continue;
			}
			const node = item.node;
			const isElement = _readNodeType(node) === NODE_TYPE.element;
			const childNodes = getChildNodes(node);
			if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push({
				node: childNodes[i],
				shadow: null
			});
			if (isElement) {
				const rootName = getNodeName ? getNodeName(node) : null;
				if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
					const content = node.content;
					if (_isDocumentFragment(content)) stack.push({
						node: content,
						shadow: null
					});
				}
			}
			if (isElement) {
				const sr = getShadowRoot(node);
				if (_isDocumentFragment(sr)) stack.push({
					node: null,
					shadow: sr
				}, {
					node: sr,
					shadow: null
				});
			}
		}
	};
	const _sanitize = function _sanitize(dirty) {
		let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		let body = null;
		let importedNode = null;
		let currentNode = null;
		let returnNode = null;
		IS_EMPTY_INPUT = !dirty;
		if (IS_EMPTY_INPUT) dirty = "<!-->";
		if (typeof dirty !== "string" && !_isNode(dirty)) {
			dirty = stringifyValue(dirty);
			if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
		}
		if (!DOMPurify.isSupported) return dirty;
		if (SET_CONFIG) {
			ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
			ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
		} else _parseConfig(cfg);
		ACTIVE_CONFIG = CONFIG;
		DOMPurify.removed = [];
		const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
		let inPlaceNodes = [];
		const outerVisited = IN_PLACE_VISITED;
		const outerReturns = IN_PLACE_RETURNS;
		if (inPlace) {
			_neutralizePatchLinkage(dirty);
			inPlaceNodes = _collectLiveNodes(dirty);
			const nn = _readNodeName(dirty);
			if (typeof nn === "string") {
				const tagName = transformCaseFunc(nn);
				if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
					_failClosed(dirty, inPlaceNodes);
					throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
				}
			}
			if (_isClobbered(dirty)) {
				_failClosed(dirty, inPlaceNodes);
				throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
			}
			IN_PLACE_VISITED = setCreate();
			IN_PLACE_RETURNS = mapCreate();
		} else if (_isNode(dirty)) {
			body = _initDocument("<!---->");
			importedNode = body.ownerDocument.importNode(dirty, true);
			if (importedNode.nodeType === NODE_TYPE.element && importedNode.nodeName === "BODY") body = importedNode;
			else if (importedNode.nodeName === "HTML") body = importedNode;
			else body.appendChild(importedNode);
			_sanitizeAttachedShadowRoots(body);
		} else {
			if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
			body = _initDocument(dirty);
			if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
		}
		if (body && FORCE_BODY) _forceRemove(body.firstChild);
		const walkRoot = inPlace ? dirty : body;
		try {
			if (inPlace) _sanitizeAttachedShadowRoots(dirty);
			const nodeIterator = _createNodeIterator(walkRoot);
			while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
			if (inPlace) _sanitizeUnvisitedNodes(dirty, inPlaceNodes);
		} catch (error) {
			if (inPlace) _failClosed(dirty, inPlaceNodes);
			throw error;
		} finally {
			IN_PLACE_VISITED = outerVisited;
			IN_PLACE_RETURNS = outerReturns;
		}
		if (inPlace) {
			if (_neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
			if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
			return dirty;
		}
		if (RETURN_DOM) {
			if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
			if (RETURN_DOM_FRAGMENT) {
				returnNode = createDocumentFragment.call(body.ownerDocument);
				while (body.firstChild) returnNode.appendChild(body.firstChild);
			} else returnNode = body;
			if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
			return returnNode;
		}
		if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
		let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
		if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
		return _signOutput(serializedHTML);
	};
	DOMPurify.sanitize = function(dirty) {
		let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		const outerConfig = ACTIVE_CONFIG;
		const outerTags = ALLOWED_TAGS;
		const outerAttr = ALLOWED_ATTR;
		const outerRemoved = DOMPurify.removed;
		ACTIVE_CONFIG = null;
		try {
			return _sanitize(dirty, cfg);
		} finally {
			ACTIVE_CONFIG = outerConfig;
			if (outerConfig) {
				if (!SET_CONFIG) _parseConfig(outerConfig);
				ALLOWED_TAGS = outerTags;
				ALLOWED_ATTR = outerAttr;
				DOMPurify.removed = outerRemoved;
			}
		}
	};
	DOMPurify.setConfig = function() {
		let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		_parseConfig(cfg);
		SET_CONFIG = true;
		SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
		SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
	};
	DOMPurify.clearConfig = function() {
		CONFIG = null;
		SET_CONFIG = false;
		SET_CONFIG_ALLOWED_TAGS = null;
		SET_CONFIG_ALLOWED_ATTR = null;
		trustedTypesPolicy = defaultTrustedTypesPolicy;
		emptyHTML = "";
	};
	DOMPurify.isValidAttribute = function(tag, attr, value) {
		if (!CONFIG) _parseConfig({});
		const lcTag = transformCaseFunc(tag);
		const lcName = transformCaseFunc(attr);
		if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
		return _isValidAttribute(lcTag, lcName, value);
	};
	DOMPurify.addHook = function(entryPoint, hookFunction) {
		if (typeof hookFunction !== "function") return;
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		arrayPush(hooks[entryPoint], hookFunction);
	};
	DOMPurify.removeHook = function(entryPoint, hookFunction) {
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		if (hookFunction !== void 0) {
			const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
			return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
		}
		return arrayPop(hooks[entryPoint]);
	};
	DOMPurify.removeHooks = function(entryPoint) {
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		hooks[entryPoint] = [];
	};
	DOMPurify.removeAllHooks = function() {
		hooks = _createHooksMap();
	};
	return DOMPurify;
}
var purify_default = createDOMPurify();
export { index_es_exports as n, purify_es_exports as t };
