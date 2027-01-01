"use client";
import {
  useEffect,
  useState,
  useRef,
  type ReactNode,
  type FormEvent,
} from "react";
import {
  Code2,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Trophy,
  MapPin,
  Mouse,
  Menu,
  X,
  Mail,
  Gamepad2,
  Send,
  Lightbulb,
  Check,
  Home,
  Play,
  Pause,
  Bot,
  Layers,
  Monitor,
  ArrowDown,
  Zap,
  ArrowUp,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Journey } from "./Story";
import { Robot } from "./Robot";
import { Gallery, Honors } from "./Gallery";
import { email, github, college, tech, work } from "./content";

const nav = [
  "Home",
  "About",
  "Journey",
  "Tech Stack",
  "Projects",
  "Achievements",
  "Contact",
];
const link = (name: string) => name.toLowerCase().split(" ")[0];
type Open = (content: ReactNode) => void;
const logo = <img className="logo" src="/favicon.svg" alt="AP" />;
const gh = <img width="20" height="20" src="/icons/github.svg" alt="" />;
const social = [
  { label: "GitHub", url: github, icon: gh },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/abhishek-pattar-73a37a334/",
    icon: <b className="linkedin">in</b>,
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/abhishek_pattar_07/",
    icon: (
      <img className="insta" width="20" src="/icons/instagram.svg" alt="" />
    ),
  },
  { label: "Email", url: "mailto:" + email, icon: <Mail /> },
];
function Social({ full = false }) {
  return (
    <div className={"social " + (full ? "full" : "")}>
      {social.map((s) => (
        <a key={s.label} href={s.url} aria-label={s.label} title={s.label}>
          {s.icon}
          {full && <span>{s.label} ↗</span>}
        </a>
      ))}
    </div>
  );
}
function Loader({ done }: { done: () => void }) {
  const [pct, progress] = useState(0);
  useEffect(() => {
    let stop = false,
      loaded = 0;
    const files = [
      "desk",
      "hall",
      "keys",
      "gallery",
      "awards",
      "contact",
      "start",
    ];
    const tick = () => {
      if (!stop) {
        progress(Math.round((++loaded / files.length) * 100));
      }
    };
    files.forEach((f) => {
      let im = new Image();
      im.src = "/" + f + ".webp";
      im.decode().then(tick, tick);
    });
    const t = setTimeout(done, 4000);
    return () => {
      stop = true;
      clearTimeout(t);
    };
  }, []);
  useEffect(() => {
    if (pct === 100) {
      const t = setTimeout(done, 900);
      return () => clearTimeout(t);
    }
  }, [pct]);
  return (
    <div className="loader">
      <div className="loadbox">
        <div className="brandmark">{logo}</div>
        <h2>
          Abhishek <em>Pattar</em>
        </h2>
        <p>PORTFOLIO</p>
        <div className="digits">01000001 01010000</div>
        <div className="track">
          <i style={{ width: pct + "%" }} />
        </div>
        <small aria-live="polite">
          {pct === 100 ? "Workspace ready" : "Preparing your experience…"}{" "}
          &nbsp; {pct}%
        </small>
        <div className="stages">
          <Code2 />
          <Layers />
          <Monitor />
          <Check />
        </div>
      </div>
      <button onClick={done}>
        Skip intro <ArrowRight />
      </button>
    </div>
  );
}
function Header({
  motion,
  changeMotion,
}: {
  motion: boolean;
  changeMotion: (enabled: boolean) => void;
}) {
  const [active, set] = useState("home"),
    [menu, toggle] = useState(false);
  useEffect(() => {
    const watch = () => {
      const matches = Array.from(
        document.querySelectorAll("main section"),
      ).filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.42);
      set(matches.at(-1)?.id || "home");
    };
    watch();
    window.addEventListener("scroll", watch);
    return () => window.removeEventListener("scroll", watch);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <a className="brand" href="#home" onClick={() => toggle(false)}>
        {logo}Abhishek Pattar
      </a>
      <nav className={menu ? "visible" : ""}>
        {nav.map((n) => (
          <a
            onClick={() => toggle(false)}
            aria-current={link(n) === active ? "location" : undefined}
            key={n}
            href={"#" + link(n)}
          >
            {n === "Home" && <Home />}
            {n}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="motion"
          type="button"
          aria-label={motion ? "Pause animations" : "Play animations"}
          title={motion ? "Pause animations" : "Play animations"}
          onClick={() => changeMotion(!motion)}
        >
          {motion ? <Pause /> : <Play />}
        </button>
        <a
          className="btn navcta"
          href="#projects"
          onClick={() => toggle(false)}
        >
          View work <ArrowUpRight />
        </a>
        <button
          className="burger"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function MonitorDashboard({ motion }: { motion: boolean }) {
  const [index, select] = useState(0);
  const [hover, setHover] = useState(false);
  const [focused, focus] = useState(false);
  useEffect(() => {
    if (!motion || hover || focused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && document.querySelector("#home.onscreen"))
        select(i => (i + 1) % work.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [motion, hover, focused, index]);
  const item = work[index];
  return (
    <div className="ap-monitor" role="region" aria-label="Featured projects"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => focus(true)} onBlur={() => focus(false)}>
      <style>{`
        .ap-monitor{position:absolute;left:48.7%;top:26%;width:33.8%;height:30%;clip-path:polygon(3.5% 10%,100% 0,98% 100%,0 100%);background:radial-gradient(ellipse at 77% 65%,#185abe,transparent 58%),linear-gradient(130deg,#031028,#072758);color:white;container-type:size;transition:filter .5s}
        .dim .ap-monitor{filter:brightness(.76)}
        .ap-monitor .ap-bar{position:absolute;inset:17% 13% auto 10%;display:flex;justify-content:space-between;font:700 3cqw monospace;letter-spacing:.09em;color:#a2dfff}
        .ap-monitor .ap-bar span{color:#68ffcd}
        .ap-monitor a{position:absolute;inset:28% 6% 22% 10%;display:flex;justify-content:flex-start;text-align:left;align-items:center;color:white;text-decoration:none}
        .ap-monitor b{display:block;font-size:min(6.4cqw,13cqh);letter-spacing:-.045em}
        .ap-monitor small{display:block;margin-top:.65em;font-size:3.2cqw;color:#bce4ff}
        .ap-monitor img{width:46%;height:95%;object-fit:contain;mask-image:linear-gradient(90deg,transparent,#000 12% 88%,transparent);position:absolute;right:0;filter:drop-shadow(0 2cqh 2cqh #00153899)}
        .ap-monitor .ap-dots{position:absolute;inset:78% 20% 3% 20%;display:flex;justify-content:center}
        .ap-monitor button{width:21%;display:grid;place-items:center;background:none;border:none;padding:0}
        .ap-monitor button:before{content:"";width:5cqw;height:1.2cqw;border-radius:2em;background:#5976a4}
        .ap-monitor button[aria-pressed=true]:before,.ap-monitor button:hover:before{background:#76edff;box-shadow:0 0 2cqw cyan}
        .ap-monitor :focus-visible{outline:2px solid cyan}
        @keyframes apReveal{from{opacity:.25;transform:translateY(6%)}}
        html[data-motion=on] .ap-monitor a>*{animation:apReveal .55s ease-out}
      `}</style>
      <div className="ap-bar">AP OS / WORK <span>● ONLINE</span></div>
      <a href={item.url} target="_blank" rel="noreferrer">
        <div key={item.name}><b>{item.name}</b><small>Open project ↗</small></div>
        <img key={index} src={index === 3 ? "/game.webp" : "/device" + index + ".webp"} alt="" />
      </a>
      <div className="ap-dots">{work.map((p,i) => <button key={p.name} aria-label={"Preview " + p.name}
        aria-pressed={i === index} onClick={() => select(i)} />)}</div>
    </div>
  );
}

function Hero({ open, replay, motion }: { motion: boolean; open: Open; replay: () => void }) {
  const portfolioUrl = new URL("/", window.location.href).href;
  const [lamp, light] = useState(true);
  const guide = () =>
    open(
      <>
        <Bot size={46} />
        <h2>Hi, I’m AP.</h2>
        <p>Where would you like to go?</p>
        {nav.slice(1).map((n) => (
          <a
            key={n}
            className="row"
            href={"#" + link(n)}
            onClick={() => open(null)}
          >
            {n}
            <ArrowRight />
          </a>
        ))}
      </>,
    );
  return (
    <section id="home" className={lamp ? "" : "dim"}>
      <div className="scene">
        <MonitorDashboard motion={motion} />
        <button
          className="lamp"
          title="Switch desk lamp"
          aria-label="Desk lamp"
          aria-pressed={lamp}
          onClick={() => light(!lamp)}
        >
          <Lightbulb />
        </button>
        <Robot label="Ask AP for a tour" action={guide} />
        <button
          className="qr glass"
          onClick={() =>
            open(
              <>
                <h2>Open on mobile</h2>
                <QRCodeSVG
                  size={235}
                  marginSize={4}
                  value={portfolioUrl}
                  title="Portfolio QR code"
                />
                <p>Scan this code to open my portfolio on your phone.</p>
              </>,
            )
          }
        >
          <QRCodeSVG
            size={120}
            marginSize={4}
            value={portfolioUrl}
            title="Portfolio QR code"
          />
          Scan to open
        </button>
        <span className="bits" aria-hidden="true">
          01000001　01010000
        </span>
      </div>
      <div className="intro">
        <span className="tag">
          <Code2 /> BCA Student · Developer · Problem Solver
        </span>
        <h1>
          <small>Hi, I’m</small> Abhishek <em>Pattar</em>
          <i />
        </h1>
        <p>
          Building practical tech solutions for
          <br />
          <em>real-world problems.</em>
        </p>
        <div className="chips">
          <span>Web Development</span>
          <span>AI Enthusiast</span>
          <span>Civic Tech</span>
        </div>
        <div className="actions">
          <a className="btn" href="#projects">
            Explore My Work <ArrowRight />
          </a>
          <button className="btn white" onClick={replay}>
            <Play /> Replay Intro
          </button>
        </div>
        <Social />
      </div>
      <div className="stats">
        {[
          [<Code2 key="1" />, "4", "Featured projects"],
          [<Trophy key="2" />, "10", "Hackathons entered"],
          [<GraduationCap key="3" />, "8.4 / 10", "CGPA"],
          [<MapPin key="4" />, "35", "JanaDrishti wards"],
        ].map(([icon, n, s]) => (
          <div className="glass" key={String(n)}>
            {icon}
            <div>
              <strong>{n}</strong>
              {s}
            </div>
          </div>
        ))}
      </div>
      <a href="#about" className="scroll">
        <Mouse />
        Scroll to Explore
        <ArrowDown />
      </a>
    </section>
  );
}
function Keys() {
  const hint = useRef<HTMLDivElement>(null);
  const [current, pick] = useState(0),
    [group, filter] = useState("All"),
    [quiz, start] = useState<number[]>([]),
    [feedback, say] = useState(""),
    [score, point] = useState(0);
  const playing = quiz.length > 0,
    selected = tech[current];
  function change(c: string) {
    filter(c);
    pick(c === "All" ? 0 : tech.findIndex((t) => t[2] === c));
  }
  function press(i: number) {
    if (!playing) {
      pick(i);
      return;
    }
    if (i !== quiz[0]) {
      say("Try another key.");
      return;
    }
    say(quiz.length > 1 ? "Correct!" : "All five matched!");
    point(score + 1);
    start(quiz.slice(1));
    pick(i);
  }
  function play() {
    if (matchMedia("(max-width:900px)").matches)
      hint.current?.scrollIntoView({ block: "start" });
    change("All");
    point(0);
    say("");
    start(
      tech
        .map((_, i) => i)
        .sort(() => Math.random() - 0.5)
        .slice(0, 5),
    );
  }
  return (
    <section id="tech">
      <div className="center">
        <Robot pose={playing ? "cheer" : "present"} />
        <span className="tag">
          <Zap /> TECHNOLOGY
        </span>
        <h2>
          My Tech <em>Stack</em>
        </h2>
        <p>Select a key to explore how I use each technology.</p>
      </div>
      <div className="keyboard reveal">
        {tech.map(([name, id, c], i) => (
          <button
            key={name}
            style={{ "--delay": i * 40 + "ms" } as React.CSSProperties}
            className={!playing && current === i ? "lit" : ""}
            disabled={group !== "All" && group !== c}
            onClick={() => press(i)}
            onMouseEnter={() => {
              if (!playing && (group === "All" || group === c)) pick(i);
            }}
            onFocus={() => {
              if (!playing) pick(i);
            }}
          >
            <img src={"/icons/" + id + ".svg"} alt="" />
            {name}
          </button>
        ))}
        <div className="space">{logo}</div>
      </div>
      <div ref={hint} className="hint glass" aria-live="polite">
        <h3>{playing ? "Match " + (score + 1) + " / 5" : selected[0]}</h3>
        {playing ? tech[quiz[0]][3] : selected[3]}
        {playing && feedback && (
          <small className="match-status">{feedback}</small>
        )}
      </div>
      <div className="quiz glass">
        <Gamepad2 />
        <h3>Tech Challenge</h3>
        <p>{feedback || "Match five clues to the right keys."}</p>
        <button
          className="btn"
          onClick={() => {
            if (playing) {
              start([]);
              say("");
            } else play();
          }}
        >
          {playing ? "Exit game" : score === 5 ? "Play again" : "Play now"}{" "}
          <ArrowRight />
        </button>
      </div>
      <div className="filters">
        {["All", "Web", "Data", "Tools"].map((g) => (
          <button
            disabled={playing}
            key={g}
            aria-pressed={group === g}
            onClick={() => change(g)}
          >
            {g}
          </button>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  const [state, set] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    set("Sending…");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.status !== 201 || !((await res.json()) as { ok: boolean }).ok)
        throw Error();
      form.reset();
      set("Thanks! Your message was received.");
    } catch {
      set("Unable to send. Check your details or use Email.");
    }
  }
  return (
    <section id="contact">
      <div className="contactleft">
        <span className="tag">
          <Send /> Get in Touch
        </span>
        <h2>
          Let’s Build
          <br />
          Something <em>Together</em>
        </h2>
        <p>
          Have a project, internship or collaboration in mind? I’d love to hear
          from you.
        </p>
        <Social full />
        <img className="desk" src="/contact.webp" alt="" />
      </div>
      <form className="glass reveal" onSubmit={send}>
        <h3>
          <Mail />
          Send Me a Message
        </h3>
        <input
          name="name"
          placeholder="Your Name"
          aria-label="Your name"
          autoComplete="name"
          maxLength={100}
          required
        />
        <input
          name="email"
          aria-label="Your email"
          type="email"
          autoComplete="email"
          placeholder="Your Email"
          maxLength={200}
          required
        />
        <input
          name="mobile"
          aria-label="Mobile number (optional)"
          type="tel"
          placeholder="Mobile (optional)"
          autoComplete="tel"
          maxLength={22}
          minLength={7}
        />
        <select aria-label="Regarding" required name="topic" defaultValue="">
          <option disabled value="">
            Regarding
          </option>
          <option>Project</option>
          <option>Internship</option>
          <option>Collaboration</option>
          <option>Other</option>
        </select>
        <textarea
          name="message"
          aria-label="Your message"
          placeholder="Your Message…"
          maxLength={3000}
          required
        />
        <input
          name="website"
          type="text"
          className="trap"
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
        />
        <button className="btn" disabled={state === "Sending…"}>
          <Send />
          Send Message
        </button>
        <small role="status">{state}</small>
      </form>
      <footer>
        <span>
          <MapPin />
          Vijayapura, Karnataka, India
        </span>
        <span>
          <GraduationCap />
          {college}
        </span>
        <a href={"mailto:" + email}>
          <Mail />
          {email}
        </a>
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </section>
  );
}
export default function Portfolio() {
  const [modal, open] = useState<ReactNode>(null),
    [loading, load] = useState(true);
  const [motion, setMotion] = useState(true);
  function updateMotion(enabled: boolean) {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
    setMotion(enabled);
  }
  function changeMotion(enabled: boolean) {
    updateMotion(enabled);
    try {
      localStorage.setItem("ap-motion", enabled ? "on" : "off");
    } catch {}
  }
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
  }, [modal]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let explicit = null;
      try {
        explicit = localStorage.getItem("ap-motion");
      } catch {}
      updateMotion(explicit ? explicit === "on" : !media.matches);
    };
    sync();
    media.addEventListener("change", sync);
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("intro");
    } catch {}
    if (
      location.hash ||
      seen ||
      document.documentElement.dataset.motion === "off"
    )
      load(false);
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor?.matches("main section")) {
      anchor.scrollIntoView({ behavior: "instant" });
    }
    const stage = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          e.target.classList.toggle("onscreen", e.isIntersecting);
          if (e.isIntersecting) e.target.classList.add("entered");
        }),
      { rootMargin: "60px 0px" },
    );
    document
      .querySelectorAll("main section")
      .forEach((el) => stage.observe(el));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      stage.disconnect();
      media.removeEventListener("change", sync);
    };
  }, []);
  return (
    <>
      {loading && (
        <Loader
          done={() => {
            load(false);
            try {
              sessionStorage.setItem("intro", "1");
            } catch {}
          }}
        />
      )}
      <div inert={loading}>
        <Header motion={motion} changeMotion={changeMotion} />
        <main>
          <Hero motion={motion} open={open} replay={() => load(true)} />
          <Journey />
          <Keys />
          <Gallery open={open} motion={motion} changeMotion={changeMotion} />
          <Honors open={open} />
          <Contact />
        </main>
      </div>
      <dialog
        ref={dialog}
        onClose={() => open(null)}
        onClick={(e) => {
          if (e.target === dialog.current) open(null);
        }}
      >
        <div>
          <button
            className="circle close"
            onClick={() => open(null)}
            aria-label="Close"
          >
            <X />
          </button>
          {modal}
        </div>
      </dialog>
    </>
  );
}
