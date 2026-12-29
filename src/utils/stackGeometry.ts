export type Point = readonly [number, number]

export const SLAB_SIZE = 100
export const SLAB_THICKNESS = 7
/** Height from one slab to the next. */
export const LAYER_GAP = 53
/** Must match the number of layers in stack.json, because the drawing's height and the position of every label depend on it. */
const LAYER_COUNT = 4
const PADDING = 6

/** Isometric width with less height than a true isometric view, so four slabs fit beside the introduction and each stays visible. */
export const X_SCALE = 0.866
export const Y_SCALE = 0.33
export const WIDTH = SLAB_SIZE * 2 * X_SCALE + PADDING * 2
const TOP_ROOM = 24
export const HEIGHT =
  TOP_ROOM + SLAB_SIZE * 2 * Y_SCALE + LAYER_GAP * (LAYER_COUNT - 1) + SLAB_THICKNESS + PADDING

/** Turns a position on a slab, and a height above it, into a point on the page. */
export const project = (x: number, y: number, z: number): Point => [
  WIDTH / 2 + (x - y) * X_SCALE,
  TOP_ROOM + (x + y) * Y_SCALE - z,
]

export const toPoints = (points: readonly Point[]): string =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

export const slabOffset = (index: number): number => index * LAYER_GAP

/** The vertical middle of each slab's side edge, as a share of the drawing's height, for lining labels up with it. */
export const slabCenter = (index: number): number =>
  (TOP_ROOM + SLAB_SIZE * Y_SCALE + slabOffset(index)) / HEIGHT
