import { useEffect, useRef, useState } from "react";
import { lessonById } from "../engine/content";
import { isLessonComplete, levelProgress } from "../engine/progress";
import { useGame, type GameState } from "../engine/store";
import { AUROR_FIRST_LESSON, hasFeature } from "../lore/levels";
import { HOUSES, LOADING_LINES, levelTitle } from "../lore/lore";
import { itemById } from "../lore/shop";
import { python, type RunnerStatus } from "../runtime/pythonRunner";
import { MusicToggle } from "./BackgroundMusic";
import { useDueCount } from "./deck";
import { useRoute, type Route } from "./router";

// The header has two tiers: the student's banner (who you are, what you've
// earned) and the nav rail (where you can go), grouped like the castle itself.

interface NavLink {
  href: string;
  icon: string;
  label: string;
  /** Shorter label for narrow screens. */
  short?: string;
  testId: string;
  /** Which routes light this tab up. */
  pages: Route["page"][];
  show?: (s: GameState) => boolean;
}

const NAV_GROUPS: { label: string; links: NavLink[] }[] = [
  {
    label: "The Castle",
    links: [
      { href: "#/", icon: "🏰", label: "Great Hall", short: "Hall", testId: "nav-hall", pages: ["map", "lesson"] },
      { href: "#/casefile", icon: "🔍", label: "Case File", short: "Case", testId: "nav-casefile", pages: ["casefile"] },
      { href: "#/spellbook", icon: "📖", label: "Spellbook", short: "Spells", testId: "nav-spellbook", pages: ["spellbook", "page394"] },
      { href: "#/shop", icon: "🪄", label: "Diagon Alley", short: "Shop", testId: "nav-shop", pages: ["shop"] },
    ],
  },
  {
    label: "Practice",
    links: [
      {
        href: "#/time-turner",
        icon: "⏳",
        label: "Time-Turner",
        short: "Review",
        testId: "nav-time-turner",
        pages: ["time-turner"],
        show: (s) => hasFeature(s.bestLevel, "time-turner"),
      },
      {
        href: "#/dueling-club",
        icon: "⚔️",
        label: "Dueling Club",
        short: "Duels",
        testId: "nav-dueling-club",
        pages: ["dueling-club"],
        show: (s) => hasFeature(s.bestLevel, "dueling-club"),
      },
      {
        href: "#/auror",
        icon: "🛡️",
        label: "Auror Academy",
        short: "Aurors",
        testId: "nav-auror",
        pages: ["auror", "auror-case"],
        show: (s) => isLessonComplete(lessonById(AUROR_FIRST_LESSON)!, s.exercises),
      },
    ],
  },
  {
    label: "Your Trunk",
    links: [
      { href: "#/progress", icon: "📒", label: "Ledger", testId: "nav-progress", pages: ["progress"] },
      { href: "#/trophies", icon: "🏆", label: "Trophies", testId: "nav-trophies", pages: ["trophies"] },
      { href: "#/marauders-map", icon: "🗺️", label: "Map", testId: "nav-map", pages: ["marauder"], show: (s) => s.marauderMap },
    ],
  },
];

export function Header() {
  const equipped = useGame((s) => s.equipped);
  const robe = equipped.robe ? itemById(equipped.robe)?.value : undefined;

  return (
    <header className={`header ${equipped.robe ? `wearing-${equipped.robe}` : ""}`} style={robe ? { borderBottomColor: robe } : undefined}>
      {equipped.banner === "banner-snitch" && (
        <span className="header-snitch" aria-hidden data-testid="header-snitch">
          <span />
        </span>
      )}
      <StudentBanner robe={robe} />
      <NavRail />
    </header>
  );
}

function StudentBanner({ robe }: { robe?: string }) {
  const name = useGame((s) => s.name);
  const house = HOUSES[useGame((s) => s.house)!];
  const xp = useGame((s) => s.xp);
  const galleons = useGame((s) => s.galleons);
  const housePoints = useGame((s) => s.housePoints);
  const equipped = useGame((s) => s.equipped);
  const lp = levelProgress(xp);
  const title = equipped.title ? itemById(equipped.title)?.value : undefined;
  const wand = equipped.wand ? itemById(equipped.wand) : undefined;
  const familiar = equipped.familiar ? itemById(equipped.familiar) : undefined;

  return (
    <div className="hdr-banner">
      <Pennant colors={house.colors} crest={house.crest} house={house.name} robe={robe} />
      <div className="hdr-identity">
        <div className="hdr-name">
          {name}
          {title && <span className="hdr-title"> {title}</span>}
        </div>
        <div className="hdr-level">
          Level {lp.level} · {levelTitle(lp.level)}
        </div>
      </div>
      <XpVial level={lp.level} fraction={lp.fraction} into={lp.into} needed={lp.needed} xp={xp} />
      <div className="hdr-right">
        {(wand || familiar) && (
          <span className="hdr-companions" title={[wand?.name, familiar?.name].filter(Boolean).join(" · ")}>
            {wand && <span aria-label={wand.name}>{wand.icon}</span>}
            {familiar && <span aria-label={familiar.name}>{familiar.icon}</span>}
          </span>
        )}
        <span className="hdr-purse" aria-label="Your purse">
          <span title="Galleons" data-testid="galleons">
            <span aria-hidden>🪙</span> {galleons}
          </span>
          <span className="hdr-purse-split" aria-hidden />
          <span title={`${house.name} house points`} className="hdr-points">
            <span aria-hidden>🏆</span> {housePoints}
          </span>
        </span>
        <span className="hdr-utils">
          <PythonChip />
          <MusicToggle />
          <a href="#/settings" className="hdr-icon" title="Settings" aria-label="Settings" data-testid="nav-settings">
            ⚙️
          </a>
        </span>
      </div>
    </div>
  );
}

/** A swallow-tailed house pennant with the crest on it. */
function Pennant({ colors, crest, house, robe }: { colors: [string, string]; crest: string; house: string; robe?: string }) {
  return (
    <a href="#/" className="hdr-pennant" title={`${house} - back to the Great Hall`} aria-label={`${house}: back to the Great Hall`}>
      <svg viewBox="0 0 44 56" aria-hidden>
        <path d="M2 2 H42 V52 L22 42 L2 52 Z" fill={colors[0]} stroke={robe ?? colors[1]} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M2 9 H42" stroke={colors[1]} strokeWidth="3" />
      </svg>
      <span className="hdr-crest" aria-hidden>
        {crest}
      </span>
    </a>
  );
}

/** XP as a potion vial that fills towards the next level. */
function XpVial({ level, fraction, into, needed, xp }: { level: number; fraction: number; into: number; needed: number | null; xp: number }) {
  const pct = Math.round(fraction * 100);
  const tip = needed ? `${into} / ${needed} XP to level ${level + 1} (${xp} XP in all)` : `Maximum level! ${xp} XP`;
  // The liquid fills the flask's body (y 14..40 in the SVG).
  const top = 40 - 26 * fraction;
  return (
    <div className="hdr-vial" title={tip} role="progressbar" aria-label="Experience" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <svg viewBox="0 0 28 44" aria-hidden>
        <defs>
          <clipPath id="vial-body">
            <path d="M10 4 H18 V14 Q26 18 26 28 A12 12 0 0 1 2 28 Q2 18 10 14 Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#vial-body)">
          <rect className="hdr-vial-liquid" x="0" y={top} width="28" height={44 - top} />
        </g>
        <path className="hdr-vial-glass" d="M10 4 H18 V14 Q26 18 26 28 A12 12 0 0 1 2 28 Q2 18 10 14 Z" />
        <rect className="hdr-vial-cork" x="9" y="1" width="10" height="4" rx="1.5" />
      </svg>
      <span className="hdr-vial-text">
        <strong>{level}</strong>
        <small>{pct}%</small>
      </span>
    </div>
  );
}

function NavRail() {
  const state = useGame();
  const route = useRoute();
  const due = useDueCount();
  const rail = useRef<HTMLDivElement>(null);
  // On narrow screens the rail scrolls; keep the current tab in view.
  useEffect(() => {
    rail.current?.querySelector<HTMLElement>("[aria-current=page]")?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [route.page]);

  return (
    <nav className="hdr-rail" aria-label="Castle">
      <div className="hdr-groups" ref={rail}>
        {NAV_GROUPS.map((g) => {
          const links = g.links.filter((l) => !l.show || l.show(state));
          if (links.length === 0) return null;
          return (
            <div className="hdr-group" key={g.label} role="group" aria-label={g.label}>
              <span className="hdr-group-label" aria-hidden>
                {g.label}
              </span>
              {links.map((l) => {
                const current = l.pages.includes(route.page);
                return (
                  <a key={l.href} href={l.href} className="hdr-tab" aria-current={current ? "page" : undefined} data-testid={l.testId}>
                    <span className="hdr-tab-icon" aria-hidden>
                      {l.icon}
                    </span>
                    <span className="hdr-tab-label">{l.label}</span>
                    {l.short && (
                      <span className="hdr-tab-short" aria-hidden>
                        {l.short}
                      </span>
                    )}
                    {l.testId === "nav-time-turner" && due > 0 && (
                      <span className="due-badge" title={`${due} cards due today`}>
                        {due}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

function usePythonStatus() {
  const [status, setStatus] = useState<RunnerStatus>(python.status);
  const [, setProgress] = useState(python.progress);
  useEffect(
    () =>
      python.onStatus((s) => {
        setStatus(s);
        setProgress(python.progress);
      }),
    [],
  );
  return status;
}

function PythonChip() {
  const status = usePythonStatus();
  const [line] = useState(() => LOADING_LINES[Math.floor(Math.random() * LOADING_LINES.length)]);
  if (status === "ready") return <span className="chip hdr-python ok" title="Python is ready">🐍 Ready</span>;
  if (status === "failed") return <span className="chip hdr-python bad" title="Python failed to load - try refreshing">🐍 Asleep</span>;
  return (
    <span className="chip hdr-python" title={line}>
      🐍 Waking{python.progress > 0 ? ` ${python.progress}%` : "..."}
    </span>
  );
}
