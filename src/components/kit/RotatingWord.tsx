"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefs } from "@/components/providers/PrefsProvider";

/**
 * 문장 속 한 단어가 위로 넘어가며 바뀐다 (토스 '대출 → 카드 → 보험'). 움직임 줄이기면 첫 단어에 멈춤.
 * 상자 너비는 지금 단어 너비로 부드럽게 바뀐다(가장 긴 단어만큼 비워 두면 문장 가운데가 비어 보여서).
 */
export default function RotatingWord({ words, every = 2200, className = "" }: { words: readonly string[]; every?: number; className?: string }) {
  const { reduceMotion } = usePrefs();
  const [i, setI] = useState(0);
  const [widths, setWidths] = useState<number[]>([]);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % words.length), every);
    return () => window.clearInterval(id);
  }, [reduceMotion, words.length, every]);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setWidths(refs.current.map((el) => (el ? el.getBoundingClientRect().width : 0))));
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    const mo = new MutationObserver(measure); // '글자 크게' 토글
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-text"] });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      mo.disconnect();
    };
  }, [words]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");
  const cur = reduceMotion ? 0 : i;
  const w = widths[cur];
  return (
    <span className={`rw ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      <span className="rw-box" aria-hidden style={w ? { width: `calc(${w}px + var(--rw-pad, 0px))` } : undefined}>
        <span className="rw-sizer">{longest}</span>
        {words.map((word, k) => (
          <span
            key={word}
            ref={(el) => {
              refs.current[k] = el;
            }}
            className={`rw-word ${k === cur ? "on" : k === (cur - 1 + words.length) % words.length ? "out" : ""}`}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
