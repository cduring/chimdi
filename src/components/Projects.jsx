import { useState } from "react";
import FadeSection from "./FadeSection";
import { GitHubIcon, ExternalLinkIcon } from "./Icons";

const projects = [
  {
    name: "Loam",
    period: "Feb 2026 – Present",
    description:
      "A Toronto creator-discovery app I founded and solo-built, from data model to map-based discovery UI, using Claude Code as a core part of the development workflow. I also designed its Instagram/TikTok content system and led community outreach, driving 100 App Store downloads within 30 days of launch.",
    live: "https://loamapp.xyz/",
    link: "https://github.com/cduring/bm-app-repo",
    tags: [
      "React Native",
      "Expo",
      "Supabase",
      "Mapbox",
      "PostHog",
      "Resend",
      "Vercel",
      "Sentry",
    ],
    highlight: true,
  },
  {
    name: "TrivMe",
    period: "Jan 2026",
    description:
      "A full-stack trivia game platform with real-time scoring and live lobbies. Users can create rooms, join games, and compete with dynamically AI-generated questions.",
    link: "https://github.com/cduring/trivme",
    live: "https://triv-me.vercel.app",
    tags: [
      "React",
      "FastAPI",
      "Supabase",
      "OpenAI",
      "Tailwind CSS",
      "TanStack Query",
    ],
    highlight: true,
  },
  {
    name: "Biquadris",
    period: "Fall 2025",
    description:
      "Biquadris is a two-player, competitive take on Tetris that I built in C++20 for my object-oriented programming course at Waterloo. Unlike regular Tetris, it's turn-based: each player has their own board, and the pressure comes from your opponent instead of a clock. Clearing multiple rows at once lets you trigger a special action against the other player, such as hiding part of their board (blind), making their blocks harder to control (heavy), or choosing the block they have to play next (force).",
    details: [
      "The main challenge was designing something that could keep growing without constant rewrites. I structured the game around an MVC architecture and used the Observer pattern to separate the game logic from how it's displayed. The game runs with a text view and a graphical X11 view at the same time. Both observe the same game state, so they stay in sync and the core logic never needs to know how it's being drawn. Player input goes through a command interpreter, which keeps input handling out of the game rules.",
      "Difficulty is split into five levels (0 to 4), each with its own rules for which block comes next. I used the Factory pattern here, so each level is responsible for generating its own blocks. With inheritance and polymorphism in place of long chains of conditionals, adding a new level, block type, or special action mostly means writing a new class, not editing existing ones.",
      "I managed memory with smart pointers and RAII, so ownership of boards, blocks, and levels is explicit and cleanup happens automatically. Coming from Python and TypeScript, this was the project that made me think seriously about object lifetimes, and about how early design decisions determine how easy a codebase is to change later.",
    ],
    tags: ["C++20", "OOP", "Design Patterns", "X11"],
    highlight: false,
  },
  {
    name: "Genie AI Chatbot",
    description:
      "An AI based customer service Chatbot used by Generis Group to direct visitors to creating access requests.",
    tags: ["JavaScript", "Python", "FastAPI", "OpenAI API"],
    highlight: false,
  },
  {
    name: "Cuphead Mania",
    description:
      "A 2D mini-game inspired by Cuphead, featuring projectile shooting, collision detection, and gravity mechanics.",
    live: "https://drive.google.com/file/d/1h3xE_gs5eUN6ErQebLMUEkCuOh2mK4Rd/view",
    tags: ["Java", "JavaFX"],
    highlight: false,
  },
];

function ProjectCard({ project: p }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`card group ${p.highlight ? "border-blue-500/25" : ""}`}>
      <div className="flex gap-4 justify-between items-start mb-3">
        <div>
          <h3 className="text-xl font-bold text-white transition-colors group-hover:text-blue-300">
            {p.name}
          </h3>
          {p.period && (
            <span className="font-mono text-xs text-gray-400">{p.period}</span>
          )}
        </div>
        <div className="flex flex-shrink-0 gap-3">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-white"
              title="Live site"
            >
              <ExternalLinkIcon />
            </a>
          )}
          {p.link && (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-white"
              title="GitHub"
            >
              <GitHubIcon />
            </a>
          )}
        </div>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-gray-400">
        {p.description}
      </p>
      {p.details && (
        <div className="mb-4">
          {expanded &&
            p.details.map((d, i) => (
              <p key={i} className="mb-4 text-sm leading-relaxed text-gray-400">
                {d}
              </p>
            ))}
          <button
            type="button"
            aria-expanded={expanded}
            aria-label={`${expanded ? "Show less" : "Read more"} about ${p.name}`}
            onClick={() => setExpanded(!expanded)}
            className="text-sm font-medium text-blue-400 hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-28 bg-navy-900/30">
      <div className="mx-auto max-w-4xl">
        <FadeSection>
          <p className="mb-2 text-xs font-semibold tracking-widest text-blue-400 uppercase">
            Work
          </p>
          <h2 className="section-heading">Projects</h2>
          <div className="section-subline" />
        </FadeSection>

        <div className="grid gap-6">
          {projects.map((p, i) => (
            <FadeSection key={i}>
              <ProjectCard project={p} />
            </FadeSection>
          ))}
        </div>

        <FadeSection>
          <p className="mt-6 text-sm text-center text-gray-500">
            More on{" "}
            <a
              href="https://github.com/cduring"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              GitHub →
            </a>
          </p>
        </FadeSection>
      </div>
    </section>
  );
}
