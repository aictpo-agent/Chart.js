import Element from '../core/core.element';
import {toTRBL} from '../helpers/helpers.options';
import {PI, HALF_PI} from '../helpers/helpers.math';

/**
 * Helper function to get the bounds of the bar regardless of the orientation
 * @param {BarElement} bar the bar
 * @param {boolean} [useFinalPosition]
 * @return {object} bounds of the bar
 * @private
 */
function getBarBounds(bar, useFinalPosition) {
	const {x, y, base, width, height} = bar.getProps(['x', 'y', 'base', 'width', 'height'], useFinalPosition);

	let left, right, top, bottom, half;

	if (bar.horizontal) {
		half = height / 2;
		left = Math.min(x, base);
		right = Math.max(x, base);
		top = y - half;
		bottom = y + half;
	} else {
		half = width / 2;
		left = x - half;
		right = x + half;
		top = Math.min(y, base);
		bottom = Math.max(y, base);
	}

	return {left, top, right, bottom};
}

function parseBorderSkipped(bar) {
	let edge = bar.options.borderSkipped;
	const res = {};

	if (!edge) {
		return res;
	}

	edge = bar.horizontal
		? parseEdge(edge, 'left', 'right', bar.base > bar.x)
		: parseEdge(edge, 'bottom', 'top', bar.base < bar.y);

	res[edge] = true;
	return res;
}

function parseEdge(edge, a, b, reverse) {
	if (reverse) {
		edge = swap(edge, a, b);
		edge = startEnd(edge, b, a);
	} else {
		edge = startEnd(edge, a, b);
	}
	return edge;
}

function swap(orig, v1, v2) {
	return orig === v1 ? v2 : orig === v2 ? v1 : orig;
}

function startEnd(v, start, end) {
	return v === 'start' ? start : v === 'end' ? end : v;
}

function skipOrLimit(skip, value, min, max) {
	return skip ? 0 : Math.max(Math.min(value, max), min);
}

function parseBorderRadius(bar, maxW, maxH) {
	const value = bar.options.borderRadius;
	const skip = parseBorderSkipped(bar);
	const r = Math.max(Math.min(value, Math.min(maxW, maxH)), 0);

	return {
		topLeft: skip.top || skip.left ? 0 : r,
		topRight: skip.top || skip.right ? 0 : r,
		bottomLeft: skip.bottom || skip.left ? 0 : r,
		bottomRight: skip.bottom || skip.right ? 0 : r
	};
}

function parseBorderWidth(bar, maxW, maxH) {
	const value = bar.options.borderWidth;
	const skip = parseBorderSkipped(bar);
	const o = toTRBL(value);

	return {
		t: skipOrLimit(skip.top, o.top, 0, maxH),
		r: skipOrLimit(skip.right, o.right, 0, maxW),
		b: skipOrLimit(skip.bottom, o.bottom, 0, maxH),
		l: skipOrLimit(skip.left, o.left, 0, maxW)
	};
}

function boundingRects(bar) {
	const bounds = getBarBounds(bar);
	const width = bounds.right - bounds.left;
	const height = bounds.bottom - bounds.top;
	const border = parseBorderWidth(bar, width / 2, height / 2);
	const radius = parseBorderRadius(bar, width / 2, height / 2);

	return {
		outer: {
			x: bounds.left,
			y: bounds.top,
			w: width,
			h: height,
			radius
		},
		inner: {
			x: bounds.left + border.l,
			y: bounds.top + border.t,
			w: width - border.l - border.r,
			h: height - border.t - border.b,
			radius: {
				topLeft: Math.max(0, radius.topLeft - Math.max(border.t, border.l)),
				topRight: Math.max(0, radius.topRight - Math.max(border.t, border.r)),
				bottomLeft: Math.max(0, radius.bottomLeft - Math.max(border.b, border.l)),
				bottomRight: Math.max(0, radius.bottomRight - Math.max(border.b, border.r))
			}
		}
	};
}

/**
 * Add a rounded-rectangle sub-path to the current context path.
 * A corner with radius 0 is drawn square. Radii are clamped to the rect.
 * @param {CanvasRenderingContext2D} ctx canvas rendering context
 * @param {object} rect the rectangle ({x, y, w, h, radius})
 * @private
 */
function addRoundedRectPath(ctx, rect) {
	const {x, y, w, h} = rect;
	const max = Math.min(w, h) / 2;
	const r = {
		topLeft: Math.min(rect.radius.topLeft, max),
		topRight: Math.min(rect.radius.topRight, max),
		bottomLeft: Math.min(rect.radius.bottomLeft, max),
		bottomRight: Math.min(rect.radius.bottomRight, max)
	};

	ctx.moveTo(x + r.topLeft, y);
	ctx.lineTo(x + w - r.topRight, y);
	ctx.arc(x + w - r.topRight, y + r.topRight, r.topRight, -HALF_PI, 0);
	ctx.lineTo(x + w, y + h - r.bottomRight);
	ctx.arc(x + w - r.bottomRight, y + h - r.bottomRight, r.bottomRight, 0, HALF_PI);
	ctx.lineTo(x + r.bottomLeft, y + h);
	ctx.arc(x + r.bottomLeft, y + h - r.bottomLeft, r.bottomLeft, HALF_PI, PI);
	ctx.lineTo(x, y + r.topLeft);
	ctx.arc(x + r.topLeft, y + r.topLeft, r.topLeft, PI, PI + HALF_PI);
}

function hasRadius(radius) {
	return radius.topLeft || radius.topRight || radius.bottomLeft || radius.bottomRight;
}

function inRange(bar, x, y, useFinalPosition) {
	const skipX = x === null;
	const skipY = y === null;
	const skipBoth = skipX && skipY;
	const bounds = bar && !skipBoth && getBarBounds(bar, useFinalPosition);

	return bounds
		&& (skipX || x >= bounds.left && x <= bounds.right)
		&& (skipY || y >= bounds.top && y <= bounds.bottom);
}

export default class BarElement extends Element {

	constructor(cfg) {
		super();

		this.options = undefined;
		this.horizontal = undefined;
		this.base = undefined;
		this.width = undefined;
		this.height = undefined;

		if (cfg) {
			Object.assign(this, cfg);
		}
	}

	draw(ctx) {
		const options = this.options;
		const {inner, outer} = boundingRects(this);
		const rounded = hasRadius(outer.radius);

		const addRectPath = rounded
			? (rect) => addRoundedRectPath(ctx, rect)
			: (rect) => ctx.rect(rect.x, rect.y, rect.w, rect.h);

		ctx.save();

		if (outer.w !== inner.w || outer.h !== inner.h) {
			ctx.beginPath();
			addRectPath(outer);
			ctx.clip();
			addRectPath(inner);
			ctx.fillStyle = options.borderColor;
			ctx.fill('evenodd');
		}

		ctx.beginPath();
		addRectPath(inner);
		ctx.fillStyle = options.backgroundColor;
		ctx.fill();

		ctx.restore();
	}

	inRange(mouseX, mouseY, useFinalPosition) {
		return inRange(this, mouseX, mouseY, useFinalPosition);
	}

	inXRange(mouseX, useFinalPosition) {
		return inRange(this, mouseX, null, useFinalPosition);
	}

	inYRange(mouseY, useFinalPosition) {
		return inRange(this, null, mouseY, useFinalPosition);
	}

	getCenterPoint(useFinalPosition) {
		const {x, y, base, horizontal} = this.getProps(['x', 'y', 'base', 'horizontal'], useFinalPosition);
		return {
			x: horizontal ? (x + base) / 2 : x,
			y: horizontal ? y : (y + base) / 2
		};
	}

	getRange(axis) {
		return axis === 'x' ? this.width / 2 : this.height / 2;
	}
}

BarElement.id = 'bar';

/**
 * @type {any}
 */
BarElement.defaults = {
	borderSkipped: 'start',
	borderWidth: 0,
	borderRadius: 0
};

/**
 * @type {any}
 */
BarElement.defaultRoutes = {
	backgroundColor: 'color',
	borderColor: 'color'
};
