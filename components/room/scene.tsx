"use client"

import type React from "react"
import { Box, Frustum, Ln, Poly, flat, pr, ring, rng, shift, wallL, wallR, type V } from "./iso"

export type HotId = "hackathons" | "hardware" | "books" | "bio" | "blog" | "art" | "mtg" | "calendar" | "press" | "lights"

type HotProps = {
  id: HotId
  label: string
  active: HotId | null
  setActive: (id: HotId | null) => void
  onActivate: (id: HotId, focus?: string) => void
  focus?: string
  children: React.ReactNode
}

function Hot({ id, label, active, setActive, onActivate, focus, children }: HotProps) {
  return (
    <g
      className={`hot ${active === id ? "on" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      onMouseEnter={() => setActive(id)}
      onMouseLeave={() => setActive(null)}
      onFocus={() => setActive(id)}
      onBlur={() => setActive(null)}
      onClick={(e) => {
        e.stopPropagation()
        onActivate(id, focus)
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onActivate(id, focus)
        }
      }}
    >
      <title>{label}</title>
      {children}
    </g>
  )
}

function Label({ at, text, id, active, small = false, anchor = "middle" }: { at: V; text: string; id: HotId; active: HotId | null; small?: boolean; anchor?: "start" | "middle" | "end" }) {
  const [x, y] = pr(...at)
  return (
    <text x={x} y={y} textAnchor={anchor} className={`lbl ${small ? "sm" : ""} ${active === id ? "on" : ""}`}>
      {text}
    </text>
  )
}

const H = 70 // wall height

/* ----------------------------------------------------------------------------- room shell */

function Shell() {
  const planks: React.ReactNode[] = []
  for (let i = 8; i < 100; i += 8) planks.push(<Ln key={i} v={[[0, i, 0], [100, i, 0]]} className="faint" />)
  return (
    <g>
      <Poly v={flat(0, 0, 100, 0, 100)} fill="var(--floor)" className="faint" />
      {planks}
      {/* walls */}
      <Poly v={wallL(0, 0, 100, 0, H)} fill="var(--wall)" />
      <Poly v={wallR(0, 0, 100, 0, H)} fill="var(--wall2)" />
      {/* wall thickness */}
      <Poly v={[[0, 0, H], [0, 100, H], [-3, 100, H], [-3, -3, H], [100, -3, H], [100, 0, H]]} fill="var(--f3)" />
      <Poly v={[[0, 100, 0], [-3, 100, 0], [-3, 100, H], [0, 100, H]]} fill="var(--f2)" />
      <Poly v={[[100, 0, 0], [100, -3, 0], [100, -3, H], [100, 0, H]]} fill="var(--f2)" />
      {/* baseboards */}
      <Ln v={[[0, 100, 2.5], [0, 0, 2.5], [100, 0, 2.5]]} />
      {/* wall seams */}
      {[34, 67].map((y) => (
        <Ln key={`l${y}`} v={[[0, y, 2.5], [0, y, H]]} className="faint" />
      ))}
      {[46, 96].map((x) => (
        <Ln key={`r${x}`} v={[[x, 0, 2.5], [x, 0, H]]} className="faint" />
      ))}
    </g>
  )
}

function Window() {
  const stars: V[] = [
    [12, 0, 50],
    [16, 0, 45],
    [22, 0, 53],
    [11, 0, 38],
    [26, 0, 36],
    [14, 0, 33],
  ]
  return (
    <g>
      <Box x={6.5} y={0} z={29} w={25} d={2.2} h={1} />
      <Poly v={wallR(0.05, 8, 30, 30, 57)} fill="var(--f2)" />
      <Poly v={wallR(0.1, 9.5, 28.5, 31.5, 55.5)} fill="var(--sky)" />
      {stars.map(([x, y, z], i) => {
        const [a, b] = pr(x, y, z)
        return <circle key={i} cx={a} cy={b} r={1} className="star" />
      })}
      <Poly v={ring(24, 0.15, 50, 2.4, "y")} fill="var(--moon)" className="moon" />
      <Ln v={[[19, 0.15, 31.5], [19, 0.15, 55.5]]} />
      <Ln v={[[9.5, 0.15, 43.5], [28.5, 0.15, 43.5]]} />
    </g>
  )
}

function BioFrame() {
  return (
    <g>
      <Poly v={wallR(0.05, 34, 43.5, 37, 52)} fill="var(--f2)" />
      <Poly v={wallR(0.1, 35, 42.5, 39.5, 51)} fill="var(--wall)" />
      {/* tiny portrait */}
      <Poly v={ring(38.75, 0.15, 47.2, 1.6, "y", 20)} fill="var(--f3)" />
      <Ln v={[...ring(38.75, 0.15, 40.6, 3, "y", 12, 0, Math.PI)]} />
      <Ln v={[[35.5, 0.15, 38.2], [42, 0.15, 38.2]]} className="faint" />
    </g>
  )
}

function Pegboard() {
  const holes: React.ReactNode[] = []
  for (let x = 50; x <= 90; x += 2.7)
    for (let z = 36; z <= 56; z += 2.7) {
      const [a, b] = pr(x, 0.1, z)
      holes.push(<circle key={`${x}-${z}`} cx={a} cy={b} r={0.9} className="hole" />)
    }
  return (
    <g>
      <Poly v={wallR(0.05, 48, 92, 34, 58)} fill="var(--f1)" />
      {holes}
      {/* wire spool */}
      <Poly v={ring(53, 0.2, 49, 3.6, "y")} fill="var(--f2)" />
      <Poly v={ring(53, 0.25, 49, 1.3, "y")} fill="var(--acc-dim)" className="acc" />
      {/* pliers */}
      <Ln v={[[57.6, 0.3, 40], [58.4, 0.3, 49], [59.2, 0.3, 54]]} className="thick" />
      <Ln v={[[60.8, 0.3, 40], [60, 0.3, 49], [59.2, 0.3, 54]]} className="thick" />
      <Poly v={ring(59.2, 0.35, 49.5, 0.7, "y", 10)} fill="var(--f3)" />
      {/* tweezers */}
      <Ln v={[[63.8, 0.3, 54], [63.2, 0.3, 42]]} />
      <Ln v={[[63.8, 0.3, 54], [64.4, 0.3, 42]]} />
      {/* ruler */}
      <Poly v={wallR(0.3, 66.5, 68.5, 37, 55)} fill="var(--f2)" />
      {[39, 41, 43, 45, 47, 49, 51, 53].map((z) => (
        <Ln key={z} v={[[66.5, 0.35, z], [67.4, 0.35, z]]} className="faint" />
      ))}
      {/* multimeter */}
      <Box x={71} y={0.2} z={40} w={6.5} d={2.3} h={10.5} />
      <Poly v={wallR(2.55, 72, 76.5, 46, 49)} fill="var(--acc-dim)" className="acc" />
      <Poly v={ring(74.25, 2.6, 42.8, 1.5, "y", 18)} fill="var(--f3)" />
      <Ln v={[[72.5, 2.6, 40], [70, 3, 33], [73, 4, 29.5]]} className="faint" />
    </g>
  )
}

function TrophyShelf() {
  const ys = [45, 50.3, 55.6, 60.9, 66.2, 71.5, 76.8]
  return (
    <g>
      {/* brackets */}
      <Ln v={[[0, 44, 50], [4, 44, 54]]} />
      <Ln v={[[0, 80, 50], [4, 80, 54]]} />
      <Box x={0} y={42} z={54} w={5.5} d={40} h={1.2} />
      {ys.map((y, i) => {
        const tall = i === 0 ? 1.2 : i % 3 === 0 ? 0.6 : 0
        return (
          <g key={y}>
            <Box x={1.4} y={y - 1.3} z={55.2} w={2.6} d={2.6} h={1.3} />
            <Frustum cx={2.7} cy={y} z={56.5} r1={0.35} r2={0.35} h={1.4 + tall} />
            <Frustum
              cx={2.7}
              cy={y}
              z={57.9 + tall}
              r1={0.7}
              r2={1.75}
              h={2.6}
              className="cup"
              side="var(--trophy)"
              top="var(--f1)"
            />
            <Ln v={ring(2.7, y - 1.75, 59.2 + tall, 0.9, "x", 10, Math.PI / 2, (3 * Math.PI) / 2)} />
            <Ln v={ring(2.7, y + 1.75, 59.2 + tall, 0.9, "x", 10, -Math.PI / 2, Math.PI / 2)} />
          </g>
        )
      })}
      {/* a medal hanging off the shelf */}
      <Ln v={[[5.4, 79, 54], [5.4, 80.5, 50.5], [5.4, 82, 54]]} className="faint" />
      <Poly v={ring(5.5, 80.5, 49.5, 1.2, "x", 16)} fill="var(--trophy)" className="cup" />
    </g>
  )
}

function Calendar() {
  const lines: React.ReactNode[] = []
  for (let i = 1; i < 5; i++) lines.push(<Ln key={`h${i}`} v={[[0.15, 88.5, 31 + i * 2.6], [0.15, 96.5, 31 + i * 2.6]]} className="faint" />)
  for (let i = 1; i < 5; i++) lines.push(<Ln key={`v${i}`} v={[[0.15, 88.5 + i * 1.6, 31], [0.15, 88.5 + i * 1.6, 44]]} className="faint" />)
  return (
    <g>
      <Poly v={wallL(0.05, 88, 97, 30.5, 47)} fill="var(--f2)" />
      <Poly v={wallL(0.1, 88, 97, 44.5, 47)} fill="var(--f3)" />
      {lines}
      <Poly v={ring(0.2, 92.5, 36.2, 1.05, "x", 16)} fill="none" className="acc" />
      <Ln v={[[0.15, 90, 47], [0.15, 90, 48.5]]} />
      <Ln v={[[0.15, 95, 47], [0.15, 95, 48.5]]} />
    </g>
  )
}

/* ----------------------------------------------------------------------------- furniture */

function Bookshelf({ count }: { count: number }) {
  const r = rng(7)
  const shelves = [3, 15.5, 28, 40.5]
  const rows: React.ReactNode[] = []
  let n = 0
  shelves.forEach((z0, si) => {
    let y = 9.6
    const items: React.ReactNode[] = []
    const yMax = si === 3 ? 22.8 : 28.6
    while (y < yMax) {
      const w = 1 + r() * 1.3
      if (y + w > yMax) break
      const h = 7 + r() * 3.6
      const hot = n < count
      const accent = r() > 0.86
      items.push(
        <Box
          key={`${si}-${y}`}
          x={1.8 + r() * 1.2}
          y={y}
          z={z0}
          w={8.4}
          d={w}
          h={h}
          className={`${accent ? "acc-book" : ""} ${hot ? "real" : ""}`}
          fx={accent ? "var(--acc-dim)" : r() > 0.5 ? "var(--f2)" : "var(--f3)"}
        />,
      )
      y += w + (r() > 0.9 ? 1.4 : 0.15)
      n++
    }
    // a little stack lying flat on the top shelf
    if (si === 3) {
      items.push(<Box key="stack1" x={2} y={23.5} z={z0} w={8.5} d={4.6} h={1.1} />)
      items.push(<Box key="stack2" x={2.4} y={23.8} z={z0 + 1.1} w={8} d={4.2} h={1} />)
    }
    rows.push(
      <g key={si}>
        <Box x={0} y={8.8} z={z0 - 1} w={12} d={20.4} h={1} />
        {items}
      </g>,
    )
  })
  return (
    <g>
      <Poly v={wallL(0.6, 8.8, 29.2, 0, 53)} fill="var(--f1)" />
      <Box x={0} y={8} z={0} w={12} d={0.8} h={54} />
      <Box x={0} y={8.8} z={0} w={12} d={20.4} h={2} />
      {rows}
      <Box x={0} y={8} z={53} w={12} d={22} h={1.4} />
      <Box x={0} y={29.2} z={0} w={12} d={0.8} h={53} />
      {/* small plant on top */}
      <Frustum cx={6} cy={13} z={54.4} r1={1.3} r2={1.7} h={2.4} />
      <Ln v={[[6, 13, 56.8], [4.6, 12, 60]]} />
      <Ln v={[[6, 13, 56.8], [7.6, 13.6, 59.8]]} />
      <Ln v={[[6, 13, 56.8], [6.2, 11.6, 60.8]]} />
    </g>
  )
}

function Desk() {
  const keys: React.ReactNode[] = []
  for (let i = 1; i < 4; i++) keys.push(<Ln key={`r${i}`} v={[[11 + i * 1.25, 52.5, 29.8], [11 + i * 1.25, 67.5, 29.8]]} className="faint" />)
  for (let j = 1; j < 10; j++) keys.push(<Ln key={`c${j}`} v={[[11, 52 + j * 1.6, 29.8], [16, 52 + j * 1.6, 29.8]]} className="faint" />)
  return (
    <g>
      {/* drawers */}
      <Box x={2} y={73} z={0} w={18} d={12} h={27} />
      {[9, 18].map((z) => (
        <Ln key={z} v={[[20, 73, z], [20, 85, z]]} />
      ))}
      {[4.5, 13.5, 22.5].map((z) => (
        <Ln key={`hd${z}`} v={[[20, 77.5, z], [20, 80.5, z]]} className="thick" />
      ))}
      <Box x={19.5} y={43} z={0} w={1.6} d={1.6} h={27} />
      <Box x={0} y={42} z={27} w={22} d={44} h={2} />
      {/* monitor */}
      <Box x={4.5} y={56.5} z={29} w={5} d={7} h={0.7} />
      <Box x={6.2} y={59.4} z={29.7} w={1.1} d={1.2} h={5} />
      <Box x={5.8} y={47} z={34} w={1.4} d={26} h={16.5} />
      <Poly v={wallL(7.25, 48.2, 71.8, 35.2, 49.3)} fill="var(--screen)" />
      <clipPath id="screen-clip">
        <polygon points={wallL(7.25, 48.2, 71.8, 35.2, 49.3).map(([x, y, z]) => pr(x, y, z).join(",")).join(" ")} />
      </clipPath>
      <g clipPath="url(#screen-clip)">
        {[54, 60, 66].map((y) => (
          <Ln key={y} v={[[7.3, y, 35.2], [7.3, y, 49.3]]} className="faint" />
        ))}
        <Ln v={[[7.3, 48.2, 37.6], [7.3, 71.8, 37.6]]} className="acc" />
        <g className="notes">
          {[
            [51, 39],
            [63, 41.5],
            [57, 44],
            [69, 46],
            [51, 48.5],
            [63, 51],
            [57, 53],
            [69, 39],
            [51, 41.5 + 14],
            [63, 39 + 14],
            [57, 44 + 14],
            [69, 46 + 14],
          ].map(([y, z], i) => (
            <Poly key={i} v={wallL(7.3, y - 1.8, y + 1.8, z, z + 1.1)} fill="var(--acc)" className="acc note" />
          ))}
        </g>
      </g>
      {/* keyboard + mouse + mug */}
      <Box x={11} y={52} z={29} w={5} d={16} h={0.8} />
      {keys}
      <Box x={12.5} y={70} z={29} w={2.6} d={1.6} h={0.7} />
      <Frustum cx={13} cy={79} z={29} r1={1.5} r2={1.6} h={3.4} />
      <Ln v={ring(13.2, 80.9, 30.9, 0.9, "x", 10, -Math.PI / 2, Math.PI / 2)} />
      <path className="steam" d={`M${pr(13, 79, 33)[0]} ${pr(13, 79, 33)[1]} q -4 -6 0 -12 q 4 -6 0 -12`} />
    </g>
  )
}

function Chair() {
  const base: V[] = []
  for (let i = 0; i < 5; i++) {
    const t = (i / 5) * Math.PI * 2 + 0.3
    base.push([30 + Math.cos(t) * 5, 61 + Math.sin(t) * 5, 1.4])
  }
  return (
    <g>
      {base.map((p, i) => (
        <g key={i}>
          <Ln v={[[30, 61, 2.4], p]} className="thick" />
          <Poly v={ring(p[0], p[1], 0.7, 0.8, "z", 10)} fill="var(--f3)" />
        </g>
      ))}
      <Box x={29.5} y={60.5} z={2.4} w={1} d={1} h={13.6} />
      <Box x={25.5} y={56.5} z={16} w={8.5} d={9} h={2} />
      <Box x={33.6} y={57} z={18} w={1.4} d={8} h={2} />
      <Box x={33.6} y={57} z={20} w={1.4} d={8} h={13} />
      <Ln v={[[25.5, 56.5, 21.5], [33.6, 56.5, 21.5]]} />
      <Ln v={[[25.5, 65.5, 21.5], [33.6, 65.5, 21.5]]} />
    </g>
  )
}

function Bench({
  active,
  setActive,
  onActivate,
}: {
  active: HotId | null
  setActive: (id: HotId | null) => void
  onActivate: (id: HotId, focus?: string) => void
}) {
  const fr: V[] = [56.6, 57.9, 59.2, 60.5, 61.8].map((x) => [x, 15.75, 32.05])
  return (
    <g>
      {/* legs + lower shelf */}
      <Box x={46} y={0} z={0} w={1.5} d={1.5} h={27} />
      <Box x={93.5} y={0} z={0} w={1.5} d={1.5} h={27} />
      <Box x={46} y={1} z={8} w={49} d={18.5} h={1} />
      <Box x={48} y={3} z={9} w={8} d={14} h={5} />
      <Box x={58} y={3} z={9} w={8} d={14} h={5} />
      <Box x={68} y={3} z={9} w={8} d={14} h={5} />
      {[52, 62, 72].map((x) => (
        <Poly key={x} v={wallR(17.05, x - 2, x + 2, 10.5, 12.5)} fill="var(--f3)" />
      ))}
      <Box x={79} y={4} z={9} w={13} d={12} h={6} />
      <Ln v={[[83, 10, 15], [83, 10, 16.5], [88, 10, 16.5], [88, 10, 15]]} className="thick" />
      <Box x={46} y={18.5} z={0} w={1.5} d={1.5} h={27} />
      <Box x={93.5} y={18.5} z={0} w={1.5} d={1.5} h={27} />
      <Box x={45} y={0} z={27} w={51} d={21} h={2} />

      {/* soldering station */}
      <Box x={47.5} y={2.5} z={29} w={7} d={6.5} h={3.6} />
      <Poly v={wallR(9.05, 48.5, 52, 30, 31.8)} fill="var(--acc-dim)" className="acc" />
      <Poly v={ring(53.4, 9.1, 30.9, 0.7, "y", 12)} fill="var(--f3)" />
      <Frustum cx={58} cy={5.5} z={29} r1={1.6} r2={1.6} h={0.8} />
      <Frustum cx={58} cy={5.5} z={29.8} r1={0.6} r2={1.5} h={3.6} />
      <Ln v={[[58, 5.5, 31], [61.5, 9.5, 39.5]]} className="iron" />
      <path
        className="ln cable"
        fill="none"
        d={`M${pr(54.5, 6, 30)[0]} ${pr(54.5, 6, 30)[1]} C ${pr(57, 9, 28)[0]} ${pr(57, 9, 28)[1]}, ${pr(63, 12, 34)[0]} ${pr(63, 12, 34)[1]}, ${pr(61.5, 9.5, 39.5)[0]} ${pr(61.5, 9.5, 39.5)[1]}`}
      />

      {/* PCB */}
      <Hot id="hardware" focus="pcb" label="PCB: Solderable" active={active} setActive={setActive} onActivate={onActivate}>
        <Box x={64} y={5} z={29} w={12} d={9.5} h={0.6} top="var(--pcb)" />
        <Ln v={[[65, 7, 29.65], [69, 7, 29.65], [70.5, 9, 29.65], [74.5, 9, 29.65]]} className="acc trace" />
        <Ln v={[[65, 12.5, 29.65], [67.5, 12.5, 29.65], [69, 11, 29.65], [74.5, 11, 29.65]]} className="acc trace" />
        <Ln v={[[66, 8.5, 29.65], [66, 11.5, 29.65]]} className="acc trace" />
        <Box x={67.5} y={8.2} z={29.6} w={3} d={3} h={0.8} />
        <Box x={72.2} y={6} z={29.6} w={1.4} d={2} h={0.7} />
        <Box x={72.2} y={11.6} z={29.6} w={1.4} d={2} h={0.7} />
        <Frustum cx={65.8} cy={6.6} z={29.6} r1={0.6} r2={0.6} h={1.6} />
      </Hot>

      {/* rhythm stick controller */}
      <Hot id="hardware" focus="controller" label="Rhythm Stick controller" active={active} setActive={setActive} onActivate={onActivate}>
        <Box x={48.5} y={13} z={29} w={14.5} d={5.5} h={3} />
        <Poly v={flat(32.02, 49.4, 52.6, 13.9, 17.6)} fill="var(--acc-dim)" className="acc" />
        <Frustum cx={54.6} cy={15.75} z={32} r1={0.9} r2={0.9} h={0.4} />
        <Frustum cx={54.6} cy={15.75} z={32.4} r1={0.25} r2={0.25} h={1.4} />
        {fr.map(([x, y, z]) => (
          <Poly key={x} v={ring(x, y, z, 0.55, "z", 14)} fill="var(--acc)" className="acc fret" />
        ))}
        <Ln v={[[63, 15.75, 30.5], [66, 17, 29.1], [70, 19, 29.1]]} className="faint" />
      </Hot>

      {/* 3D printer */}
      <Hot id="hardware" focus="printer" label="3D printer: Suzanne" active={active} setActive={setActive} onActivate={onActivate}>
        <Box x={78} y={3} z={29} w={15.5} d={14} h={2.2} />
        <Box x={80} y={5} z={31.2} w={11} d={10} h={0.8} />
        <Box x={84} y={8.5} z={32} w={3} d={3} h={3.4} className="printing" top="var(--acc-dim)" fx="var(--acc-dim)" fy="var(--acc-dim)" />
        <Box x={91.5} y={8} z={31.2} w={2.2} d={3} h={21} />
        <g className="toolhead">
          <Box x={80} y={9} z={44} w={11.5} d={1.4} h={1.4} />
          <Box x={83.8} y={8} z={40.5} w={3.4} d={3.4} h={4.4} />
          <Ln v={[[85.5, 9.7, 40.5], [85.5, 9.7, 39.3]]} className="acc nozzle" />
        </g>
        <Poly v={ring(92.6, 9.5, 57, 4, "x", 28)} fill="var(--f2)" />
        <Poly v={ring(93.7, 9.5, 57, 4, "x", 28)} fill="var(--f3)" />
        <Poly v={ring(93.75, 9.5, 57, 1.4, "x", 16)} fill="var(--acc-dim)" className="acc" />
        <Ln v={[[92.6, 9.5, 53], [92.6, 9.5, 52.2]]} />
        <path
          className="ln filament"
          fill="none"
          d={`M${pr(93, 7, 55)[0]} ${pr(93, 7, 55)[1]} Q ${pr(86, 5, 54)[0]} ${pr(86, 5, 54)[1]}, ${pr(85.5, 9.7, 45)[0]} ${pr(85.5, 9.7, 45)[1]}`}
        />
      </Hot>
    </g>
  )
}

function Plant() {
  const [bx, by] = pr(21, 6, 6.5)
  const leaves = [
    "q -14 -10 -18 -30 q 12 8 18 30",
    "q 10 -16 6 -38 q -10 16 -6 38",
    "q 16 -6 26 -22 q -16 2 -26 22",
    "q -4 -18 -20 -22 q 6 14 20 22",
    "q 4 -20 18 -26 q -2 16 -18 26",
  ]
  return (
    <g>
      <Frustum cx={21} cy={6} z={0} r1={2.2} r2={3} h={6.5} />
      {leaves.map((d, i) => (
        <path key={i} d={`M${bx} ${by} ${d}`} className="ln leaf" fill="var(--f2)" />
      ))}
    </g>
  )
}

function Rug() {
  const fringe: React.ReactNode[] = []
  for (let y = 39; y < 80; y += 2) fringe.push(<Ln key={y} v={[[76, y, 0], [78, y, 0]]} className="faint" />)
  return (
    <g>
      <Poly v={flat(0, 34, 76, 38, 80)} fill="var(--rug)" className="faint" />
      <Poly v={flat(0, 37, 73, 41, 77)} fill="none" className="faint" />
      <Poly v={flat(0, 40, 70, 44, 74)} fill="none" className="faint" />
      {fringe}
    </g>
  )
}

function CoffeeTable({
  active,
  setActive,
  onActivate,
}: {
  active: HotId | null
  setActive: (id: HotId | null) => void
  onActivate: (id: HotId, focus?: string) => void
}) {
  const cards = [
    [-0.5, 0.3],
    [-0.2, 0.7],
    [0.1, 1.1],
    [0.4, 1.5],
    [0.7, 1.9],
  ]
  const card = (cx: number, cy: number, a: number, z: number): V[] => {
    const w = 2.1
    const h = 2.9
    return (
      [
        [-w, -h],
        [w, -h],
        [w, h],
        [-w, h],
      ] as [number, number][]
    ).map(([dx, dy]) => [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a), z])
  }
  return (
    <g>
      {[
        [47, 51],
        [66, 51],
        [47, 66],
        [66, 66],
      ].map(([x, y]) => (
        <Box key={`${x}${y}`} x={x} y={y} z={0} w={1.4} d={1.4} h={9} />
      ))}
      <Box x={46} y={50} z={9} w={22} d={18} h={1.6} />

      {/* laptop -> blog */}
      <Hot id="blog" label="Blog" active={active} setActive={setActive} onActivate={onActivate}>
        <Box x={48.6} y={53} z={10.6} w={8} d={9} h={0.6} />
        <Box x={48.2} y={53} z={11.2} w={0.6} d={9} h={6.6} />
        <Poly v={wallL(48.85, 53.6, 61.4, 11.8, 17.2)} fill="var(--screen)" />
        {[16, 15, 14, 13].map((z, i) => (
          <Ln key={z} v={[[48.9, 54.4, z], [48.9, 54.4 + [5, 6.2, 4, 5.4][i], z]]} className={i === 0 ? "acc" : "faint"} />
        ))}
      </Hot>

      {/* MTG cards -> collection */}
      <Hot id="mtg" label="Magic: The Gathering collection" active={active} setActive={setActive} onActivate={onActivate}>
        <Box x={59.5} y={63} z={10.6} w={4} d={3.4} h={4} />
        <Ln v={[[63.5, 63.8, 13.6], [63.5, 65.6, 13.6]]} className="acc" />
        {cards.map(([a, off], i) => (
          <g key={i}>
            <Poly v={card(61 + off * 1.2, 56.5 + off, a, 10.65 + i * 0.06)} fill={i === 4 ? "var(--acc-dim)" : "var(--f3)"} className={i === 4 ? "acc" : ""} />
          </g>
        ))}
        <Poly v={ring(61 + 0.7 * 1.2 + 0.2, 56.5 + 1.9, 10.95, 0.9, "z", 14)} fill="none" className="acc" />
      </Hot>
    </g>
  )
}

function Easel() {
  return (
    <g>
      <Ln v={[[78, 56, 0], [84, 56, 33]]} className="thick" />
      <Ln v={[[87.5, 50, 0], [84.6, 53.5, 36]]} className="thick" />
      <Ln v={[[87.5, 62, 0], [84.6, 58.5, 36]]} className="thick" />
      <Box x={84.4} y={49} z={12.6} w={3.4} d={14} h={1} />
      <Box x={84.2} y={49.5} z={13.6} w={0.8} d={13} h={17} />
      <Poly v={wallL(85.05, 50.3, 61.7, 14.4, 29.8)} fill="var(--canvas)" />
      {/* mountains + sun, because hiking */}
      <Ln v={[[85.1, 50.3, 16.5], [85.1, 54, 24], [85.1, 56.5, 20.5], [85.1, 59, 26], [85.1, 61.7, 19.5]]} />
      <Ln v={[[85.1, 53, 22], [85.1, 54, 24], [85.1, 55, 22.4]]} className="faint" />
      <Poly v={ring(85.1, 58.6, 28, 1.3, "x", 16)} fill="var(--acc)" className="acc sun" />
      {/* palette on the tray */}
      <Poly v={ring(86.2, 52, 13.65, 1.4, "z", 16)} fill="var(--f3)" />
      <Poly v={ring(86.2, 51.6, 13.7, 0.35, "z", 8)} fill="var(--acc)" className="acc" />
    </g>
  )
}

function Newspapers() {
  // a stack of papers on the floor next to the desk -> press mentions
  const sheets = [
    [5, 87, 0, 14, 10],
    [5.8, 87.5, 1.1, 13.4, 9.5],
    [4.8, 87.2, 2.2, 14, 9.8],
    [5.6, 87.7, 3.3, 13.2, 9.3],
    [5.2, 87.4, 4.4, 13.6, 9.6],
  ]
  const top = sheets[sheets.length - 1]
  const [tx, ty, tz, tw, td] = top
  const Z = tz + 1.1 + 0.05
  return (
    <g>
      {sheets.map(([x, y, z, w, d], i) => (
        <Box key={i} x={x} y={y} z={z} w={w} d={d} h={1.1} />
      ))}
      {/* masthead + headline + columns on the top paper */}
      <Poly v={flat(Z, tx + 1, tx + 2.6, ty + 0.8, ty + td - 0.8)} fill="var(--acc-dim)" className="acc" />
      <Ln v={[[tx + 3.6, ty + 0.8, Z], [tx + 3.6, ty + td - 0.8, Z]]} />
      {[5, 6.6, 8.2, 9.8, 11.4].map((dx) => (
        <Ln key={dx} v={[[tx + dx, ty + 0.8, Z], [tx + dx, ty + td / 2 - 0.4, Z]]} className="faint" />
      ))}
      <Poly v={flat(Z, tx + 4.6, tx + 12, ty + td / 2 + 0.3, ty + td - 0.8)} fill="var(--f2)" className="faint" />
      {/* a rolled paper leaning on the stack */}
      <Box x={20.5} y={89} z={0} w={2} d={2} h={11} />
      <Ln v={[[22.5, 89, 8.5], [22.5, 91, 8.5]]} className="acc" />
    </g>
  )
}

/* ----------------------------------------------------------------------------- scene */

export function Scene({
  active,
  setActive,
  onActivate,
  lit,
  bookCount,
}: {
  active: HotId | null
  setActive: (id: HotId | null) => void
  onActivate: (id: HotId, focus?: string) => void
  lit: boolean
  bookCount: number
}) {
  const hp = { active, setActive, onActivate }
  return (
    <svg viewBox="-560 -455 1120 965" className="room-svg" role="img" aria-label="Sam's room: a desk, bookshelf and workbench with the sections of the site on them">
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <Shell />
      <Rug />
      <Window />

      <Hot id="bio" label="Bio: who am I?" {...hp}>
        <BioFrame />
      </Hot>
      <Hot id="hardware" label="Hardware projects" {...hp}>
        <Pegboard />
      </Hot>
      <Hot id="hackathons" label="Hackathon projects and wins" {...hp}>
        <TrophyShelf />
      </Hot>
      <Hot id="calendar" label="Book a meeting" {...hp}>
        <Calendar />
      </Hot>

      <Hot id="books" label="Books I've read" {...hp}>
        <Bookshelf count={bookCount} />
      </Hot>

      <Plant />
      <Bench {...hp} />

      <g>
        <Desk />
      </g>
      {/* the monitor is part of the hackathon hotspot: overlay an invisible hit area on it */}
      <Hot id="hackathons" label="Hackathon projects and wins" {...hp}>
        <Poly v={wallL(7.3, 47, 73, 34, 50.5)} fill="transparent" className="hit" />
      </Hot>

      <Hot id="press" label="Mentioned in: press and articles" {...hp}>
        <Newspapers />
      </Hot>

      <Chair />
      <CoffeeTable {...hp} />

      <Hot id="art" label="Art: drawing, painting, photography" {...hp}>
        <Easel />
      </Hot>

      {/* labels */}
      <Label at={[0, 62, 66]} text="HACKATHONS" id="hackathons" active={active} />
      <Label at={[6, 19, 60]} text="BOOKS" id="books" active={active} />
      <Label at={[70, 0, 62]} text="HARDWARE" id="hardware" active={active} />
      <Label at={[38.75, 0, 55]} text="BIO" id="bio" active={active} />
      <Label at={[0, 92.5, 50]} text="CALENDAR" id="calendar" active={active} />
      <Label at={[12, 92, 15]} text="PRESS" id="press" active={active} />
      <Label at={[47, 59, 21]} text="BLOG" id="blog" active={active} anchor="end" />
      <Label at={[69, 67, 9]} text="MTG" id="mtg" active={active} anchor="start" />
      <Label at={[84, 49, 33]} text="ART" id="art" active={active} anchor="end" />
      <Label at={[55, 22, 25.5]} text="RHYTHM STICK" id="hardware" active={active} small anchor="end" />
      <Label at={[70, 22, 25.5]} text="PCB" id="hardware" active={active} small anchor="middle" />
      <Label at={[95, 13, 33]} text="3D PRINTER" id="hardware" active={active} small anchor="start" />
    </svg>
  )
}
