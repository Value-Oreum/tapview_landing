"use client";

import { useEffect } from "react";

/**
 * [data-rv]가 붙은 요소가 화면에 들어오면 아래에서 살짝 떠오르게 한다(흐림 없음).
 * --d(0,1,2…)로 순서대로 늦게. JS가 준비된 뒤에만 숨기므로(.rv-ready) 스크립트가 없어도 내용은 보인다.
 */
export default function RevealAll() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("rv-ready");
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    const watch = () => document.querySelectorAll("[data-rv]:not(.in)").forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    // 키보드로 초점이 먼저 들어온 곳은 바로 보이게 (떠오르기를 기다리지 않는다)
    const onFocus = (e: FocusEvent) => {
      let n = e.target instanceof Element ? e.target.closest("[data-rv]") : null;
      while (n) {
        n.classList.add("in");
        n = n.parentElement?.closest("[data-rv]") ?? null;
      }
    };
    document.addEventListener("focusin", onFocus);
    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("focusin", onFocus);
      html.classList.remove("rv-ready");
    };
  }, []);
  return null;
}
