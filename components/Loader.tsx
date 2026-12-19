"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { logo } from "@/lib/brand";
import { site } from "@/lib/site";

const MIN_MS = 1700;
const MAX_MS = 4500;
const EXIT_MS = 1000;

// Скрипт, който се изпълнява преди първото рисуване: показва loader-а само при
// първото отваряне в сесията и има резервен таймер, ако JS се забави.
export const loaderBootScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem('kt-intro')){d.classList.add('no-loader');return}d.classList.add('is-loading');setTimeout(function(){d.classList.remove('is-loading')},6000)}catch(e){}})();`;

// Текст, който обикаля логото.
const ring = `${site.nameLatin} · Photography · ${site.city} · `.toUpperCase();

export function Loader() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");

  useEffect(() => {
    const root = document.documentElement;
    // Вече е показван в тази сесия: CSS го скрива (html.no-loader).
    if (root.classList.contains("no-loader")) return;

    const start = performance.now();
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      window.setTimeout(() => {
        setPhase("out");
        root.classList.remove("is-loading");
        try {
          sessionStorage.setItem("kt-intro", "1");
        } catch {}
        window.setTimeout(() => setPhase("done"), EXIT_MS);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const cap = window.setTimeout(finish, MAX_MS);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(cap);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden
      className={`loader fixed inset-0 z-[200] flex items-center justify-center bg-paper ${
        phase === "out" ? "loader-out" : ""
      }`}
    >
      <div className="loader-stage relative flex h-[300px] w-[300px] items-center justify-center sm:h-[340px] sm:w-[340px]">
        {/* Обикалящ текст */}
        <svg viewBox="0 0 300 300" className="loader-ring absolute inset-0 h-full w-full text-taupe-deep">
          <defs>
            <path id="loader-circle" d="M150,150 m-132,0 a132,132 0 1,1 264,0 a132,132 0 1,1 -264,0" />
          </defs>
          <text className="fill-current text-[9.5px] tracking-[0.42em]" style={{ fontFamily: "var(--font-sans)" }}>
            <textPath href="#loader-circle" textLength="826" lengthAdjust="spacing">
              {ring}
            </textPath>
          </text>
        </svg>

        {/* Тънък кръг и „бленда“, която се движи по него */}
        <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full" fill="none">
          <circle cx="150" cy="150" r="112" stroke="var(--color-ink)" strokeOpacity="0.08" strokeWidth="1" />
          <circle
            cx="150"
            cy="150"
            r="112"
            stroke="var(--color-ink)"
            strokeWidth="1"
            strokeLinecap="round"
            className="loader-arc"
            pathLength={100}
          />
          <g className="loader-orbit">
            <circle cx="150" cy="38" r="2.4" fill="var(--color-taupe-deep)" />
          </g>
        </svg>

        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          preload
          sizes="200px"
          className="loader-logo relative h-auto w-[150px] sm:w-[172px]"
        />
      </div>
    </div>
  );
}
