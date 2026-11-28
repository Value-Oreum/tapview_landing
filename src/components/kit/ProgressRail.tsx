"use client";

import { useEffect, useState } from "react";

/** 왼쪽 가운데 세로 진행 표시 (토스처럼 짧은 선). 넓은 화면에서만. 누르면 그 장면으로 */
export default function ProgressRail({ items }: { items: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>("");
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) {
            setActive(e.target.id);
            setOnDark((e.target as HTMLElement).dataset.tone === "dark");
          }
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive("");
    };
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, [items]);

  return (
    <nav aria-label="페이지 위치" className={`rail ${active ? "on" : ""} ${onDark ? "dark" : ""}`}>
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} data-offset="68" aria-current={active === it.id ? "true" : undefined} className={active === it.id ? "cur" : ""}>
              <i />
              <span>{it.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
