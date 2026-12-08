"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { books, hackathons, hardware, type RoomLink } from "@/data/room"
import { Scene, type HotId } from "./scene"
import { getAllArticles } from "@/lib/articles"

const mentions = getAllArticles()

type PanelId = "hackathons" | "hardware" | "books" | "press"

type Props = {
  email: string
  bookingUrl: string
  linkedin?: string
  github?: string
}

const link =
  "italic text-zinc-400 underline underline-offset-4 decoration-zinc-600 hover:text-white hover:decoration-zinc-400 transition-colors"

function Links({ links }: { links: RoomLink[] }) {
  return (
    <span className="text-sm">
      {links.map((l, i) => {
        const external = l.href.startsWith("http")
        return (
          <span key={l.href}>
            {i > 0 && <span className="text-zinc-600"> · </span>}
            {external ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className={link}>
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className={link}>
                {l.label}
              </Link>
            )}
          </span>
        )
      })}
    </span>
  )
}

function Panel({ id, focus, onClose }: { id: PanelId; focus?: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    ref.current?.focus({ preventScroll: true })
    if (focus) document.getElementById(`hw-${focus}`)?.scrollIntoView({ block: "center" })
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose, focus])

  const title =
    id === "hackathons" ? "the trophy shelf" : id === "hardware" ? "the workbench" : id === "press" ? "the newspaper stack" : "the bookshelf"
  const sub =
    id === "hackathons"
      ? "Hackathon projects. Won 7, then became an MLH Coach."
      : id === "hardware"
        ? "Things I'm building that you can hold in your hands."
        : id === "press"
          ? "Articles I've been mentioned in."
          : "Books I've read."

  return (
    <div className="room-panel-backdrop" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="room-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <p className="room-mono text-xs text-[var(--acc)] mb-1">{id.toUpperCase()}</p>
            <h2 className="text-xl font-bold text-white">{title}</h2>
            <p className="text-zinc-400 mt-1">{sub}</p>
          </div>
          <button onClick={onClose} className="room-mono text-xs text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-400 px-2 py-1">
            ESC
          </button>
        </div>

        {id === "hackathons" && (
          <ul className="space-y-5">
            {hackathons.map((h) => (
              <li key={h.title} className="border-t border-zinc-800 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold text-white">{h.title}</h3>
                  <span className="room-mono text-xs text-zinc-500 shrink-0">{h.year}</span>
                </div>
                <p className="text-sm text-zinc-500">{h.event}</p>
                {h.award && <p className="text-sm text-[var(--acc)] mt-0.5">{h.award}</p>}
                <p className="mt-1.5">{h.blurb}</p>
                <div className="mt-1.5">
                  <Links links={h.links} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {id === "hardware" && (
          <ul className="space-y-5">
            {hardware.map((h) => (
              <li key={h.id} id={`hw-${h.id}`} className={`border-t border-zinc-800 pt-4 ${focus === h.id ? "room-focus" : ""}`}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold text-white">{h.title}</h3>
                  <span className="room-mono text-xs text-zinc-500 shrink-0">{h.status}</span>
                </div>
                <p className="mt-1.5">{h.blurb}</p>
                {h.parts && (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {h.parts.map((p) => (
                      <li key={p} className="room-mono text-[11px] text-zinc-400 border border-zinc-800 px-1.5 py-0.5">
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-2">
                  <Links links={h.links} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {id === "press" && (
          <ul className="space-y-5">
            {mentions.map((a) => (
              <li key={a.id} className="border-t border-zinc-800 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold text-white">
                    <a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--acc)] transition-colors">
                      {a.title}
                    </a>
                  </h3>
                  <span className="room-mono text-xs text-zinc-500 shrink-0">{a.date}</span>
                </div>
                <p className="text-sm text-zinc-500 italic">{a.publication}</p>
                {a.excerpt && <p className="mt-1.5 text-zinc-300 line-clamp-3">{a.excerpt}</p>}
                <div className="mt-1.5 text-sm">
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className={link}>
                    read the article
                  </a>
                  {a.videoUrl && (
                    <>
                      <span className="text-zinc-600"> · </span>
                      <a href={a.videoUrl} target="_blank" rel="noopener noreferrer" className={link}>
                        watch the video
                      </a>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {id === "books" &&
          (books.length ? (
            <ul className="space-y-3">
              {books.map((b) => (
                <li key={b.title} className="border-t border-zinc-800 pt-3">
                  <span className="italic text-white">{b.title}</span>
                  <span className="text-zinc-500"> by {b.author}</span>
                  {b.note && <p className="text-sm text-zinc-400 mt-0.5">{b.note}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-zinc-500 border-t border-zinc-800 pt-4">Still stocking the shelf. Check back soon.</p>
          ))}
      </div>
    </div>
  )
}

export default function LabRoom({ email, bookingUrl, linkedin, github }: Props) {
  const router = useRouter()
  const [active, setActive] = useState<HotId | null>(null)
  const [panel, setPanel] = useState<{ id: PanelId; focus?: string } | null>(null)
  const [lit, setLit] = useState(true)

  // open a panel from the URL hash (#hackathons, #hardware, #books)
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace("#", "")
      if (h === "hackathons" || h === "hardware" || h === "books" || h === "press") setPanel({ id: h })
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [])

  const openPanel = useCallback((id: PanelId, focus?: string) => {
    setPanel({ id, focus })
    history.replaceState(null, "", `#${id}`)
  }, [])

  const close = useCallback(() => {
    setPanel(null)
    history.replaceState(null, "", window.location.pathname)
  }, [])

  const onActivate = useCallback(
    (id: HotId, focus?: string) => {
      if (id === "hackathons" || id === "hardware" || id === "books" || id === "press") return openPanel(id, focus)
      if (id === "lights") return setLit((v) => !v)
      if (id === "calendar") return void window.open(bookingUrl, "_blank", "noopener,noreferrer")
      const routes: Record<string, string> = { bio: "/about", blog: "/blog", art: "/art", mtg: "/mtg" }
      router.push(routes[id])
    },
    [bookingUrl, openPanel, router],
  )

  const navBtn = "hover:text-white transition-colors"

  return (
    <main className={`room min-h-screen bg-black text-zinc-200 ${lit ? "" : "lights-off"}`}>
      <header className="room-header">
        <Link href="/" className="font-bold text-white text-lg whitespace-nowrap">
          Samantha J. Brown
        </Link>
        <nav className="room-nav room-mono">
          <button className={navBtn} onClick={() => openPanel("hackathons")}>
            hackathons
          </button>
          <button className={navBtn} onClick={() => openPanel("hardware")}>
            hardware
          </button>
          <button className={navBtn} onClick={() => openPanel("books")}>
            books
          </button>
          <button className={navBtn} onClick={() => openPanel("press")}>
            press
          </button>
          <Link className={navBtn} href="/projects">
            projects
          </Link>
          <Link className={navBtn} href="/blog">
            blog
          </Link>
          <Link className={navBtn} href="/art">
            art
          </Link>
          <Link className={navBtn} href="/about">
            bio
          </Link>
        </nav>
        <div className="room-social text-sm">
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub
            </a>
          )}
          <a href={`mailto:${email}`} className={link}>
            email
          </a>
        </div>
      </header>

      <h1 className="sr-only">Samantha J. Brown, design engineer. Hackathon projects, hardware projects and books.</h1>

      <div className="room-stage">
        <Scene active={active} setActive={setActive} onActivate={onActivate} lit={lit} bookCount={books.length} />
      </div>


      {panel && <Panel id={panel.id} focus={panel.focus} onClose={close} />}
    </main>
  )
}
