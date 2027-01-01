"use client";
import { useRef, useState, useEffect, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Code2,
  Gamepad2,
  Check,
  Leaf,
  House,
  Layers,
  Crown,
  Trophy,
  Medal,
  Award,
  Star,
} from "lucide-react";
import { work, awards } from "./content";
import { Robot } from "./Robot";

type Props = { open: (node: ReactNode) => void };
const order = [0, 2, 3, 1];
const symbols = [Leaf, House, Layers, Gamepad2];
function ProjectLinks({ i }: { i: number }) {
  const w = work[i];
  return (
    <div className="actions">
      <a href={w.url} target="_blank" rel="noreferrer" className="btn">
        {i === 3 ? "Play Revolt" : "Live Demo"} <ArrowUpRight />
      </a>
      {w.repo && (
        <a className="btn white" target="_blank" rel="noreferrer" href={w.repo}>
          <img width="17" alt="" src="/icons/github.svg" />
          GitHub
        </a>
      )}
    </div>
  );
}
export function Gallery({
  open,
  motion,
  changeMotion,
}: Props & { motion: boolean; changeMotion: (enabled: boolean) => void }) {
  const [at, set] = useState(0),
    [paused, pause] = useState(false),
    [over, hover] = useState(false),
    [found, collect] = useState<number[]>([]);
  const section = useRef<HTMLElement>(null),
    x = useRef<number | null>(null);
  const [visible, show] = useState(false);
  const win = found.length === 4;
  const stopped = paused || !motion;
  useEffect(() => {
    const target = section.current!;
    const ob = new IntersectionObserver(
      (entries) => show(entries[0].isIntersecting),
      { threshold: 0.28 },
    );
    ob.observe(target);
    return () => ob.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || paused || over || !motion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !document.querySelector("dialog[open]"))
        set((v) => (v + 1) % 4);
    }, 5700);
    return () => clearInterval(timer);
  }, [visible, paused, over, motion, at]);
  function select(n: number) {
    set((n + 4) % 4);
    pause(true);
  }
  function about(i: number) {
    pause(true);
    open(
      <>
        <img className="cover" src={"/work" + i + ".webp"} alt="" />
        <h2>{work[i].name}</h2>
        <p>{work[i].detail}</p>
        <ProjectLinks i={i} />
      </>,
    );
  }
  function prize() {
    open(
      <>
        <Gamepad2 size={48} />
        <h2>All four found!</h2>
        <p>
          Play Revolt, the mini robot game Rajashekhar and I built in four hours
          at IEEE GAMEATHON.
        </p>
        <ProjectLinks i={3} />
      </>,
    );
  }
  function grab(i: number) {
    pause(true);
    if (found.includes(i)) return;
    collect([...found, i]);
    if (found.length === 3) prize();
  }
  return (
    <section
      ref={section}
      id="projects"
      className={stopped ? "paused" : ""}
      aria-label="Projects gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") select(at + 1);
        if (e.key === "ArrowLeft") select(at - 1);
      }}
    >
      <div className="project-top">
        <span className="ticker" aria-hidden="true">
          010010
        </span>
        <h2>
          <img src="/favicon.svg" alt="AP" /> Projects Gallery
        </h2>
        <span className="ticker" aria-hidden="true">
          101101
        </span>
      </div>
      <div className="sign sign-left" aria-hidden="true">
        const projects = [<br />
        　'JanaDrishti',
        <br />
        　'StudentStay',
        <br />
        　'Splitly', 'Revolt'
        <br />
        ];
      </div>
      <div className="sign sign-right" aria-hidden="true">
        &lt;Project /&gt;
        <br />
        &lt;Impact /&gt;
        <br />
        &lt;Innovation /&gt;
      </div>
      <div className="guide-tip">Pick a project to see how it works.</div>
      <Robot pose={win ? "cheer" : "present"} />
      <div
        className="deck"
        onTouchStart={(e) => (x.current = e.touches[0].clientX)}
        onTouchCancel={() => (x.current = null)}
        onTouchEnd={(e) => {
          if (x.current === null) return;
          const dx = e.changedTouches[0].clientX - x.current;
          x.current = null;
          if (Math.abs(dx) > 54) select(at + (dx < 0 ? 1 : -1));
        }}
      >
        {order.map((i, n) => {
          const diff = (n - at + 4) % 4,
            w = work[i],
            Icon = symbols[i];
          return (
            <article
              key={w.name}
              inert={diff === 2}
              className={"project glass card" + diff}
              onFocus={() => pause(true)}
              onPointerMove={(e) => {
                if (e.pointerType === "mouse" && (e.movementX || e.movementY))
                  hover(true);
              }}
              onPointerLeave={() => hover(false)}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a,button")) return;
                diff ? select(n) : about(i);
              }}
            >
              <div className="screen">
                <img
                  src={i !== 3 ? "/device" + i + ".webp" : "/game.webp"}
                  alt={
                    i === 3
                      ? "Game controller illustration"
                      : w.name + " design mockup"
                  }
                />
                {i !== 3 && <small>Design mockup</small>}
                {i === 0 && (
                  <span className="flag">
                    <Crown /> Flagship project
                  </span>
                )}
                <button
                  className="collect"
                  aria-label={"Collect code icon for " + w.name}
                  aria-pressed={found.includes(i)}
                  onClick={() => grab(i)}
                >
                  {found.includes(i) ? <Check /> : <Code2 />}
                </button>
              </div>
              <div className="project-copy">
                <h3>
                  <Icon />
                  {w.name}
                </h3>
                <p>{w.desc}</p>
                <div className="chips">
                  {w.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <ProjectLinks i={i} />
                <button
                  className="more"
                  onClick={() => (diff ? select(n) : about(i))}
                >
                  {diff ? "Select project" : "Project details"}
                  <ChevronRight />
                </button>
              </div>
            </article>
          );
        })}
        <button
          className="circle prev"
          aria-label="Previous project"
          onClick={() => select(at - 1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="circle next"
          aria-label="Next project"
          onClick={() => select(at + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="gallery-foot">
        <div className="dots">
          {order.map((i, n) => (
            <button
              key={i}
              aria-label={work[i].name}
              aria-pressed={at === n}
              onClick={() => select(n)}
            />
          ))}
          <button
            className="switch"
            onClick={() => {
              if (!motion) changeMotion(true);
              pause(!stopped);
            }}
            aria-label={stopped ? "Play gallery" : "Pause gallery"}
          >
            {stopped ? <Play /> : <Pause />}
          </button>
        </div>
        <div className="challenge glass">
          <Gamepad2 />
          <div>
            <strong>Project Challenge</strong>
            <small>
              {win
                ? "All codes collected!"
                : "Find the </> on each card to unlock a game."}
            </small>
          </div>
          {win ? (
            <button className="btn" onClick={prize}>
              Play
            </button>
          ) : (
            <b aria-live="polite">{found.length} / 4</b>
          )}
        </div>
      </div>
    </section>
  );
}
const ranks = [Trophy, Medal, Trophy, Award, Star, Medal];
const certificates = ["invictus", "gameathon", "acumen", "arena"];

function CertificateViewer({ initial }: { initial: number }) {
  const [current, show] = useState(initial);
  const [zoom, enlarge] = useState(false);
  const [place, name, event, college, story] = awards[current];
  const src = "/certificates/" + certificates[current] + ".webp";
  const scan = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = scan.current;
    if (!img || current !== 2) return;
    // Project the photographed ACUMEN paper corners onto a flat page.
    // Scale the translation and perspective terms with the rendered width.
    const observer = new ResizeObserver(([entry]) => {
      const s = entry.contentRect.width / 768;
      if (s) img.style.transform = `matrix3d(.907347,-.103234,0,${-.000294974/s},
        .057388,1.040044,0,${.000222052/s},0,0,1,0,${-26.073*s},${23.898*s},0,1)`;
    });
    observer.observe(img);
    return () => observer.disconnect();
  }, [current]);
  function step(by: number) {
    enlarge(false);
    show((current + by + certificates.length) % certificates.length);
  }
  return (
    <div className="proof">
      <div className="proof-nav">
        <button aria-label="Previous certificate" onClick={() => step(-1)}>←</button>
        Certificate {current+1} of {certificates.length}
        <button aria-label="Next certificate" onClick={() => step(1)}>→</button>
      </div>
      <h2 aria-live="polite">{name}</h2>
      <em>{place} · {event}</em>
      <div className="proof-scroll" key={src + zoom}>
        <div className={current === 2 ? "cert-sheet flat" : "cert-sheet"} style={{width: zoom ? "200%" : "100%"}}>
          <img ref={scan} src={src} alt={name + " · " + place + " certificate for Abhishek Pattar"} />
        </div>
      </div>
      <div className="proof-nav">
        <button onClick={() => enlarge(!zoom)}>{zoom ? "Fit to screen" : "Zoom in"}</button>
        <a href={src} target="_blank" rel="noreferrer">Original photo ↗</a>
      </div>
      <p>{story}</p>
      <strong>{college}</strong>
    </div>
  );
}

export function Honors({ open }: Props) {
  function details(i: number) {
    if (i < certificates.length) return open(<CertificateViewer key={i} initial={i} />);
    const [place, name, event, col, desc] = awards[i];
    open(
      <>
        <Trophy size={48} />
        <h2>{name}</h2>
        <em>
          {place} · {event}
        </em>
        <p>{desc}</p>
        <strong>{col}</strong>
      </>,
    );
  }
  const [index, choose] = useState(0);
  return (
    <section id="achievements">
      <div className="cabinet">
        <div className="podium">
          <img className="topmark" alt="AP" src="/favicon.svg" />
          <i className="glint" />
          <i className="glint second" />
          {[1, 0, 2].map((i) => (
            <button
              key={i}
              className={"plaque podium-" + i}
              onClick={() => details(i)}
              aria-label={
                awards[i][1] + " · " + awards[i][0] + " · View event details"
              }
            >
              <strong>{awards[i][1].split(" 20")[0]}</strong>
              {i !== 1 && <small>{i === 0 ? "2026–27" : "2026"}</small>}
              <span>{awards[i][0]}</span>
            </button>
          ))}
          <span className="plinth">
            <Trophy />
            Hackathons &amp; Competitions
          </span>
        </div>
        <div className="honor-title">
          <span className="tag">
            <Trophy /> ACHIEVEMENTS
          </span>
          <h2>
            Recognition for
            <br />
            <em>Innovation</em>
          </h2>
          <p>
            From a four-hour game build to a national reverse engineering win.
          </p>
          <button className="btn" onClick={() => details(index % certificates.length)}>
            View certificates <ArrowRight />
          </button>
        </div>
        <Robot pose="present" />
        <aside className="glass">
          <h3>At a glance</h3>
          {[
            [Trophy, "First place", "1"],
            [Medal, "Second place", "1"],
            [Award, "Runner-up", "1"],
            [Star, "AI Arena rank", "4 / 69"],
            [Code2, "Hackathons entered", "10"],
          ].map(([Icon, k, v]) => (
            <div key={String(k)}>
              <Icon />
              <span>{String(k)}</span>
              <b>{String(v)}</b>
            </div>
          ))}
        </aside>
      </div>
      <button className="btn cert-mobile" onClick={() => details(0)}>View certificates <ArrowRight /></button>
      <div className="honors">
        {awards.map((a, j) => {
          const i = (index + j) % awards.length,
            [place, name, event] = awards[i],
            Symbol = ranks[i];
          return (
            <button
              className="glass"
              key={name}
              onClick={() => details(i)}
              style={{ animationDelay: j * 85 + "ms" }}
            >
              <Symbol />
              <h3>{place}</h3>
              <b>{name}</b>
              <small>{event}</small>
              <ArrowRight />
            </button>
          );
        })}
      </div>
      <button
        className="circle award-prev"
        aria-label="Previous event"
        onClick={() => choose((index + 5) % 6)}
      >
        <ChevronLeft />
      </button>
      <button
        className="circle award-next"
        aria-label="Next event"
        onClick={() => choose((index + 1) % 6)}
      >
        <ChevronRight />
      </button>
    </section>
  );
}
