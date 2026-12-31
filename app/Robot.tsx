"use client";
import { useId, useRef, useEffect } from "react";

// Each joint has its own pivot in the 260 × 320 viewBox.
export function Robot({
  pose = "wave",
  action,
  label,
}: {
  pose?: "wave" | "present" | "cheer";
  action?: () => void;
  label?: string;
}) {
  const key = useId().replace(/[^a-z0-9]/gi, "");
  const paint = (id: string) => "url(#" + key + id + ")";
  const pearl = paint("p"),
    cobalt = paint("b"),
    joint = paint("j"),
    chrome = paint("c");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!,
      section = el.closest("section")!;
    function look(e: PointerEvent) {
      if (
        e.pointerType !== "mouse" ||
        document.documentElement.dataset.motion === "off"
      )
        return;
      const r = el.getBoundingClientRect();
      const x = Math.tanh((e.clientX - r.left - r.width / 2) / 220);
      const y = Math.tanh((e.clientY - r.top - r.height * 0.28) / 190);
      el.style.setProperty("--gaze", x * 13 + "px");
      el.style.setProperty("--nod", y * 6 + "px");
      el.style.setProperty("--lean", x * 8 + "deg");
    }
    function rest() {
      el.removeAttribute("style");
    }
    section.addEventListener("pointermove", look);
    section.addEventListener("pointerleave", rest);
    return () => {
      section.removeEventListener("pointermove", look);
      section.removeEventListener("pointerleave", rest);
    };
  }, []);
  const model = (
    <svg className="apmodel" viewBox="0 0 260 320" aria-hidden="true">
      <defs>
        <radialGradient id={key + "p"} cx=".38" cy=".17" r=".9">
          <stop stopColor="#fff" />
          <stop offset=".43" stopColor="#f9faff" />
          <stop offset=".69" stopColor="#c3cde4" />
          <stop offset=".86" stopColor="#8795b2" />
          <stop offset=".94" stopColor="#bfcceb" />
          <stop offset="1" stopColor="#efffff" />
        </radialGradient>
        <linearGradient id={key + "c"} x2="1" y2=".18">
          <stop stopColor="#637cae" />
          <stop offset=".14" stopColor="#c4cef2" />
          <stop offset=".32" stopColor="#ffffff" />
          <stop offset=".68" stopColor="#adbada" />
          <stop offset=".87" stopColor="#7184a9" />
          <stop offset="1" stopColor="#dfe7ff" />
        </linearGradient>
        <radialGradient id={key + "b"} cx=".35" cy=".22" r=".78">
          <stop stopColor="#65e9ff" />
          <stop offset=".4" stopColor="#1684ff" />
          <stop offset=".8" stopColor="#052fa8" />
          <stop offset="1" stopColor="#081555" />
        </radialGradient>
        <linearGradient id={key + "j"} x2=".65" y2="1">
          <stop stopColor="#010821" />
          <stop offset=".35" stopColor="#384469" />
          <stop offset=".8" stopColor="#050c21" />
          <stop offset="1" stopColor="#506398" />
        </linearGradient>
        <linearGradient id={key + "v"} x1=".35" y1="0" x2=".6" y2="1">
          <stop stopColor="#4c5e87" />
          <stop offset=".16" stopColor="#142548" />
          <stop offset=".5" stopColor="#01071b" />
          <stop offset=".84" stopColor="#060d25" />
          <stop offset="1" stopColor="#203361" />
        </linearGradient>
        <linearGradient id={key + "shine"} x1="0" x2=".2" y2="1">
          <stop stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="bot-air">
        {[0, 1].map((side) => (
          <g
            key={side}
            transform={side ? "translate(218 0) scale(-1 1)" : undefined}
          >
            <g className={side ? "bot-leg leftleg" : "bot-leg"}>
              <path d="M78 191h30v66H77q-12-27 1-66" fill={joint} />
              <rect
                x="71"
                y="215"
                width="35"
                height="52"
                rx="16"
                fill={chrome}
              />
              <path d="M70 246q13-11 37 0l-4 31H68Z" fill={joint} />
              <path d="M68 253q19-11 37 1l-2 19-38 6Z" fill={pearl} />
              <path
                d="M53 281q2-17 26-17t24 20l-2 6q-25 8-48-2Z"
                fill={joint}
              />
              <path d="M53 283q-1-21 27-21 22 0 23 22Z" fill={pearl} />
              <path d="M56 283q12-16 24 0Z" fill={cobalt} />
              <path d="M56 285h39" stroke="#62eaff" strokeWidth="2" />
            </g>
          </g>
        ))}
        <g className="bot-arm">
          <circle cx="150" cy="157" r="16" fill={joint} />
          <path d="M146 156q1-18 20-11l27 21-13 24-25-12Z" fill={pearl} />
          <circle cx="184" cy="176" r="13" fill={joint} />
          <g className="wave-joint">
            <path
              d="M173 171q3-24 22-41l20 13-20 34q-24 11-22-6"
              fill={chrome}
            />
            <ellipse
              cx="204"
              cy="139"
              rx="14"
              ry="8"
              transform="rotate(35 204 139)"
              fill={joint}
            />
            <path d="M195 131l6-12 20 12-9 11" fill={cobalt} />
            <g className="wave-hand">
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={201 + i * 8}
                  y={96 + Math.abs(i - 1) * 3}
                  width="8"
                  height="27"
                  rx="4"
                  fill={pearl}
                  stroke="#a7b5d0"
                  strokeWidth=".9"
                  transform={
                    "rotate(" + (i * 12 + 4) + " " + (205 + i * 8) + " 119)"
                  }
                />
              ))}
              <path
                d="M202 112Q225 113 230 125L216 138Q197 137 196 118Z"
                fill={pearl}
              />
              <rect
                x="190"
                y="108"
                width="11"
                height="23"
                rx="5"
                transform="rotate(-24 195 119)"
                fill={pearl}
              />
            </g>
          </g>
        </g>
        <ellipse cx="110" cy="205" rx="39" ry="26" fill={joint} />
        <path
          d="M81 213Q108 225 137 213L129 221Q111 230 92 220"
          fill="#108cff"
        />
        <rect x="92" y="113" width="35" height="40" rx="15" fill={joint} />
        <path
          d="M65 155C72 127 140 125 153 153Q165 180 142 211Q113 225 76 207Q62 184 65 155"
          fill={pearl}
          stroke="#94a7c0"
        />
        <path d="M76 144q31 25 69-1-38-25-69 1" fill="#3e598b" opacity=".28" />
        <path
          d="M82 201q30 15 57 4"
          stroke="white"
          strokeWidth="2"
          fill="none"
        />
        <image href="/favicon.svg" x="97" y="163" width="36" height="25" />
        <g className="swing-arm">
          <circle cx="70" cy="158" r="17" fill={joint} />
          <path d="M65 144Q47 142 34 179L59 190Q86 156 65 144" fill={pearl} />
          <circle cx="50" cy="160" r="8" fill={cobalt} />
          <circle cx="45" cy="186" r="12" fill={joint} />
          <path d="M32 185q-11 16-6 41l22 3 11-37q-8-13-27-7" fill={chrome} />
          <ellipse cx="37" cy="226" rx="12" ry="6" fill={joint} />
          <path d="M27 229q12-4 21 2l1 14-25-1Z" fill={pearl} />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={24 + i * 8}
              y="240"
              width="8"
              height={i === 1 ? 15 : 12}
              rx="4"
              fill={joint}
            />
          ))}
        </g>
        <g className="bot-neck">
          <g className="bot-head">
            <path d="M93 28l3-15q8-8 16-1l5 17" fill={joint} />
            <ellipse
              cx="104"
              cy="12"
              rx="7"
              ry="3"
              fill="#46faff"
              className="signal"
            />
            <ellipse cx="185" cy="89" rx="21" ry="30" fill={chrome} />
            <ellipse cx="193" cy="89" rx="12" ry="24" fill={cobalt} />
            <path
              d="M27 89C27 50 57 20 107 20C166 19 193 49 193 89C193 127 163 142 109 141Q27 141 27 89Z"
              fill={pearl}
              stroke="#a2b4d2"
              strokeWidth="1.5"
            />
            <path
              d="M42 69Q64 19 135 26"
              fill="none"
              stroke="white"
              strokeWidth="3"
            />
            <ellipse cx="33" cy="90" rx="21" ry="29" fill={chrome} />
            <ellipse
              cx="30"
              cy="91"
              rx="15"
              ry="24"
              fill={cobalt}
              stroke="#f1ffff"
              strokeWidth="2"
            />
            <ellipse
              cx="31"
              cy="91"
              rx="10"
              ry="18"
              fill="#113290"
              stroke="#41dcff"
              strokeWidth="2.5"
            />
            <path
              d="M49 89C49 46 86 41 122 41S184 48 184 90Q184 123 119 124Q47 124 49 89"
              fill={paint("v")}
              stroke="#667898"
              strokeWidth="3"
            />
            <path
              d="M57 83Q56 43 128 45Q165 47 176 69Q104 53 57 83"
              fill={paint("shine")}
              opacity=".33"
            />
            <path
              d="M61 66Q74 48 105 48"
              stroke="#fff"
              opacity=".56"
              strokeWidth="2"
              fill="none"
            />
            <g className="bot-look">
              <g className="bot-blink" fill="none" strokeLinecap="round">
                <path
                  d="M75 89c1-19 22-21 24-2m37 0c1-19 22-21 24-2"
                  stroke="#0078ff"
                  strokeWidth="11"
                />
                <path
                  d="M75 89c1-19 22-21 24-2m37 0c1-19 22-21 24-2"
                  stroke="#56faff"
                  strokeWidth="6"
                />
              </g>
              <path
                d="M107 98q11 13 22-1"
                stroke="#39dfff"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
  return (
    <div className={"guidebot " + pose} ref={box}>
      <i className="floor-ring" />
      {action ? (
        <button
          className="robot-action"
          aria-label={label}
          title={label}
          onClick={action}
        >
          {model}
        </button>
      ) : (
        model
      )}
    </div>
  );
}
