"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  GraduationCap,
  ChevronRight,
  ChevronLeft,
  Medal,
  Briefcase,
  Gamepad2,
  Trophy,
  UserRound,
  Route,
} from "lucide-react";
import { Robot } from "./Robot";
import { stops } from "./content";

const icons = [GraduationCap, Medal, Briefcase, Gamepad2, Trophy, MapPin];
export function Journey() {
  const [slot, setSlot] = useState(0);
  const current = stops[slot],
    Icon = icons[slot];
  const focusRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const group = focusRef.current!;
    const el = group.children[slot] as HTMLElement;
    if (group.scrollWidth > group.clientWidth) {
      group.scrollTo({
        left: el.offsetLeft - group.clientWidth / 2 + el.clientWidth / 2,
        behavior:
          document.documentElement.dataset.motion === "off"
            ? "instant"
            : "smooth",
      });
    }
  }, [slot]);
  return (
    <>
      <section id="about" className="about-studio">
        <div className="about-copy">
          <span className="tag">
            <UserRound /> About Me
          </span>
          <h2>
            Hi, I’m <em>Abhishek.</em>
          </h2>
          <p>
            I’m a BCA student in Vijayapura. I build web apps for problems I see
            around me and use AI tools to help write and debug code.
          </p>
          <p>
            When a pothole gets marked as fixed, who checks the repair? In my
            final-year project, <strong>JanaDrishti</strong>, residents can
            verify the work themselves.
          </p>
          <p>
            I like working with friends at hackathons. At IEEE GAMEATHON,
            Rajashekhar and I had four hours to build a robot game. We placed
            second.
          </p>
          <div className="actions">
            <a className="btn" href="#journey">
              My Journey <ArrowDown />
            </a>
            <a className="btn white" href="#projects">
              See projects <ArrowRight />
            </a>
          </div>
        </div>
        <div className="hologram">
          <div className="beam" />
          <div className="orbit" />
          <div className="orbit cross" />
          <Robot pose="present" />
          <div className="identity glass">
            <img src="/favicon.svg" alt="AP" />
            <div>
              <strong>Abhishek Pattar</strong>
              <span>
                <MapPin /> Vijayapura, India
              </span>
            </div>
          </div>
          <span className="orbit-icon glass">
            <GraduationCap /> BCA · 2027
          </span>
        </div>
      </section>
      <section id="journey" className="milestones">
        <div className="story-title">
          <span className="tag">
            <Route /> My Journey
          </span>
          <h2>
            From college to <em>code</em>
          </h2>
        </div>
        <div className="story-layout">
          <div className="stops" ref={focusRef} aria-label="Journey milestones">
            {stops.map((stop, i) => {
              const Symbol = icons[i];
              return (
                <button
                  key={stop.date}
                  aria-pressed={i === slot}
                  onClick={() => setSlot(i)}
                >
                  <span className="marker">
                    <Symbol />
                  </span>
                  <span>
                    <small>{stop.date}</small>
                    {stop.title}
                  </span>
                  <ChevronRight />
                </button>
              );
            })}
          </div>
          <div className="chapter glass">
            <div key={slot} className="flip" aria-live="polite">
              <div className="chapter-art">
                <img alt="" src={"/" + current.image + ".webp"} />
                <span className="tag">
                  <Icon />
                  {current.label}
                </span>
              </div>
              <div className="chapter-copy">
                <small>{current.date}</small>
                <h3>{current.title}</h3>
                <p>{current.story}</p>
              </div>
            </div>
            <div className="chapter-nav">
              <span>
                0{slot + 1} / 0{stops.length}
              </span>
              <div className="chapter-line">
                <i style={{ width: (100 * (slot + 1)) / stops.length + "%" }} />
              </div>
              <button
                className="circle"
                onClick={() => setSlot((slot + 5) % 6)}
                aria-label="Previous milestone"
              >
                <ChevronLeft />
              </button>
              <button
                className="circle"
                onClick={() => setSlot((slot + 1) % 6)}
                aria-label="Next milestone"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
