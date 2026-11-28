"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/components/providers/PrefsProvider";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type SceneSetup = (o: { root: HTMLElement; reduce: boolean }) => void | (() => void);

/**
 * 스크롤 장면 공통 틀.
 * - gsap.context로 묶어 정리(revert)를 한 번에 한다.
 * - '움직임 줄이기'(tv:motion)가 바뀌면 장면을 처음부터 다시 만든다.
 * - root에 data-motion="on" | "still"을 달아 CSS가 정지 화면을 고를 수 있게 한다.
 */
export function useScene(ref: RefObject<HTMLElement | null>, setup: SceneSetup) {
  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    let ctx: gsap.Context | null = null;
    let cleanup: void | (() => void);
    let built = false;

    const build = () => {
      if (typeof cleanup === "function") cleanup();
      ctx?.revert();
      const reduce = prefersReducedMotion();
      root.dataset.motion = reduce ? "still" : "on";
      ctx = gsap.context(() => {
        cleanup = setup({ root, reduce });
      }, root);
      if (built) requestAnimationFrame(() => ScrollTrigger.refresh());
      built = true;
    };

    build();
    window.addEventListener("tv:motion", build);
    return () => {
      window.removeEventListener("tv:motion", build);
      if (typeof cleanup === "function") cleanup();
      ctx?.revert();
    };
    // setup은 처음 한 번만 쓴다 (장면 구조가 바뀌지 않음)
  }, []);
}

/** 0~1로 자르기 */
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** a~b 구간에서의 진행도 0~1 */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
/** 부드러운 가감속 (sine in-out) */
export const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
