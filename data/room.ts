// Content for the interactive room on the homepage.
// Edit these lists to change what shows up when someone clicks an object.

export interface RoomLink {
  label: string
  href: string
}

export interface HackathonEntry {
  title: string
  event: string
  year: string
  award?: string
  blurb: string
  links: RoomLink[]
}

export interface HardwareEntry {
  id: string // matches the object on the workbench ("controller", "printer", "pcb")
  title: string
  status: string
  blurb: string
  parts?: string[]
  links: RoomLink[]
}

export interface BookEntry {
  title: string
  author: string
  note?: string
}

export const hackathons: HackathonEntry[] = [
  {
    title: "LetsHelp",
    event: "HoyaHacks, Georgetown",
    year: "2026",
    award: "2nd Place Overall + Gemini Track winner",
    blurb: "Hands-free, voice-controlled tech support that helps people operate their computer without a mouse or keyboard.",
    links: [
      { label: "case study", href: "/projects/letshelp" },
      { label: "devpost", href: "https://devpost.com/software/auralis-12p087" },
      { label: "github", href: "https://github.com/SamanthaJeanneb/Auralis_LetsHelp_HH26" },
    ],
  },
  {
    title: "Bear Escape",
    event: "Big Red Hacks, Cornell",
    year: "2025",
    award: "Best Design + Best Use of Gemini",
    blurb: "A rhythm game where you keep the beat to help a bear outrun the man chasing it.",
    links: [
      { label: "case study", href: "/projects/bearly-running" },
      { label: "play", href: "https://bearly-running.vercel.app/" },
      { label: "github", href: "https://github.com/SamanthaJeanneb/guitar" },
    ],
  },
  {
    title: "Beat Boxing",
    event: "HopHacks, Johns Hopkins",
    year: "2025",
    award: "Best Overall Hack + Best Use of SpacetimeDB",
    blurb: "Multiplayer boxing rhythm game played with your webcam and your own two fists.",
    links: [
      { label: "case study", href: "/projects/beat-boxing" },
      { label: "play", href: "https://beat-boxing-liard.vercel.app/" },
      { label: "github", href: "https://github.com/SamanthaJeanneb/Beat-Boxing-HopHacks2025" },
    ],
  },
  {
    title: "AirWaves",
    event: "Bitcamp, University of Maryland",
    year: "2025",
    award: "Best Gamification Hack",
    blurb: "Browser rhythm game you play in the air with hand tracking.",
    links: [
      { label: "case study", href: "/projects/airwaves-rhythm-game" },
      { label: "github", href: "https://github.com/SamanthaJeanneb/BitCamp2025-AirWaves" },
    ],
  },
  {
    title: "Atlas",
    event: "YC Conversational AI Hackathon",
    year: "2026",
    blurb: "Speak a world into existence, then redesign it with your voice.",
    links: [
      { label: "case study", href: "/projects/atlas" },
      { label: "github", href: "https://github.com/SamanthaJeanneb/Atlas" },
    ],
  },
  {
    title: "VisionForge",
    event: "CalHacks 12.0",
    year: "2025",
    blurb: "Voice-activated AR rapid prototyping, inspired by Tony Stark's workshop in Iron Man 2.",
    links: [{ label: "projects", href: "/projects" }],
  },
  {
    title: "Echochambers",
    event: "World's Largest Hackathon",
    year: "2025",
    blurb: "Get dropped into fake online communities and try to change minds without getting banned.",
    links: [
      { label: "case study", href: "/projects/echochambers" },
      { label: "play", href: "https://echochambers-theta.vercel.app/" },
    ],
  },
  {
    title: "GetterDone",
    event: "HenHacks, University of Delaware",
    year: "2025",
    blurb: "Task manager with categories, a focus timer and a calendar view.",
    links: [
      { label: "case study", href: "/projects/getter-done-task-manager" },
      { label: "github", href: "https://github.com/SamanthaJeanneb/HenHacks2025-GetterDone" },
    ],
  },
  {
    title: "CV Hackathon",
    event: "Google DeepMind hackathon",
    year: "",
    blurb: "A computer vision project built in one hour.",
    links: [{ label: "github", href: "https://github.com/SamanthaJeanneb/CV-hackathon" }],
  },
]

export const hardware: HardwareEntry[] = [
  {
    id: "controller",
    title: "Rhythm Stick",
    status: "in progress",
    blurb:
      "A one-handed, multi-instrument USB controller for Bear Escape, my Big Red Hacks rhythm game. Guitar, drums and keys modes, Guitar Hero style fret buttons sunk into a 3D printed case.",
    parts: ["Pro Micro (ATmega32U4)", "5x Kailh Choc V1 switches", '1.3" OLED', "joystick strum", "3D printed case + fret caps"],
    links: [{ label: "the game", href: "https://bearly-running.vercel.app/" }],
  },
  {
    id: "printer",
    title: "Suzanne",
    status: "built at Founders, Inc.",
    blurb: "AI-native 3D modeling for parts that work in the real world. Models know their material, loads and printer, so they print right the first time.",
    links: [{ label: "suzanne3d.com", href: "https://suzanne3d.com" }],
  },
  {
    id: "pcb",
    title: "Solderable",
    status: "founding engineer",
    blurb: "PCB design and assembly in as little as 3 days.",
    links: [{ label: "solderable.dev", href: "https://solderable.dev" }],
  },
]

// Add books here. They show up as spines on the bookshelf.
export const books: BookEntry[] = []
