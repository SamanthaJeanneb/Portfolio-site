// Tiny isometric drawing kit for the room.
// World axes: x runs to the lower right, y to the lower left, z is up.
import type React from "react"

export type V = [number, number, number]

const K = 6
const C = 0.8660254
const S = 0.5

export const pr = (x: number, y: number, z = 0): [number, number] => [(x - y) * C * K, (x + y) * S * K - z * K]

const f = (n: number) => n.toFixed(1)

export const pts = (v: V[]) =>
  v
    .map(([x, y, z]) => {
      const [a, b] = pr(x, y, z)
      return `${f(a)},${f(b)}`
    })
    .join(" ")

export const path = (v: V[], close = false) =>
  v
    .map(([x, y, z], i) => {
      const [a, b] = pr(x, y, z)
      return `${i ? "L" : "M"}${f(a)} ${f(b)}`
    })
    .join(" ") + (close ? " Z" : "")

/** screen-space translation for moving `d` world units along an axis */
export const shift = (axis: "x" | "y" | "z", d: number) => {
  const [a, b] = axis === "x" ? pr(d, 0, 0) : axis === "y" ? pr(0, d, 0) : pr(0, 0, d)
  return `translate(${f(a)}px, ${f(b)}px)`
}

export function ring(
  cx: number,
  cy: number,
  cz: number,
  r: number,
  plane: "x" | "y" | "z" = "z",
  n = 28,
  a0 = 0,
  a1 = Math.PI * 2,
): V[] {
  const out: V[] = []
  for (let i = 0; i <= n; i++) {
    const t = a0 + ((a1 - a0) * i) / n
    const c = Math.cos(t) * r
    const s = Math.sin(t) * r
    out.push(plane === "z" ? [cx + c, cy + s, cz] : plane === "x" ? [cx, cy + c, cz + s] : [cx + c, cy, cz + s])
  }
  return out
}

type Common = { className?: string; fill?: string; style?: React.CSSProperties }

export function Poly({ v, className = "", fill = "var(--f1)", style }: Common & { v: V[] }) {
  return <polygon points={pts(v)} className={`ln ${className}`} fill={fill} style={style} />
}

export function Ln({ v, className = "", close = false, style }: { v: V[]; className?: string; close?: boolean; style?: React.CSSProperties }) {
  return <path d={path(v, close)} className={`ln ${className}`} fill="none" style={style} />
}

/** axis-aligned box: shows top, +x face and +y face */
export function Box({
  x,
  y,
  z,
  w,
  d,
  h,
  className = "",
  top = "var(--f3)",
  fx = "var(--f2)",
  fy = "var(--f1)",
}: {
  x: number
  y: number
  z: number
  w: number
  d: number
  h: number
  className?: string
  top?: string
  fx?: string
  fy?: string
}) {
  const X = x + w
  const Y = y + d
  const Z = z + h
  return (
    <g className={className}>
      <Poly v={[[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]} fill={fy} />
      <Poly v={[[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]} fill={fx} />
      <Poly v={[[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]} fill={top} />
    </g>
  )
}

/** vertical cylinder / cone section */
export function Frustum({
  cx,
  cy,
  z,
  r1,
  r2,
  h,
  className = "",
  side = "var(--f2)",
  top = "var(--f3)",
}: {
  cx: number
  cy: number
  z: number
  r1: number
  r2: number
  h: number
  className?: string
  side?: string
  top?: string
}) {
  const q = Math.PI / 4
  const sidePts = [...ring(cx, cy, z, r1, "z", 16, -q, 3 * q), ...ring(cx, cy, z + h, r2, "z", 16, 3 * q, -q)]
  return (
    <g className={className}>
      <Poly v={sidePts} fill={side} />
      <Poly v={ring(cx, cy, z + h, r2)} fill={top} />
    </g>
  )
}

/** flat rectangle on the left wall (x = const), spanning y and z */
export const wallL = (x: number, y1: number, y2: number, z1: number, z2: number): V[] => [
  [x, y1, z1],
  [x, y2, z1],
  [x, y2, z2],
  [x, y1, z2],
]

/** flat rectangle on the right wall (y = const), spanning x and z */
export const wallR = (y: number, x1: number, x2: number, z1: number, z2: number): V[] => [
  [x1, y, z1],
  [x2, y, z1],
  [x2, y, z2],
  [x1, y, z2],
]

/** flat rectangle on a horizontal surface */
export const flat = (z: number, x1: number, x2: number, y1: number, y2: number): V[] => [
  [x1, y1, z],
  [x2, y1, z],
  [x2, y2, z],
  [x1, y2, z],
]

/** deterministic pseudo random numbers so server and client render the same */
export function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
