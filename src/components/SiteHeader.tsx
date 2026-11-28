"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { usePrefs } from "@/components/providers/PrefsProvider";
import { HOME, PRIMARY, type Lang } from "@/lib/i18n";

const T = {
  ko: {
    links: [
      { href: "#try", label: "체험" },
      { href: "#tech", label: "기술" },
      { href: "#how", label: "사용법" },
      { href: "#org", label: "기관" },
      { href: "#faq", label: "FAQ" },
    ],
    home: "탭뷰 처음으로",
    nav: "주요 메뉴",
    prefs: "읽기 편의",
    big: "글자 크게",
    bigMark: "가",
    calm: "움직임 줄이기",
    cta: "사전 예약",
    open: "메뉴 열기",
    close: "메뉴 닫기",
    other: { href: "/ja", label: "日本語", aria: "日本語ページへ" },
  },
  ja: {
    links: [
      { href: "#try", label: "体験" },
      { href: "#tech", label: "技術" },
      { href: "#how", label: "使い方" },
      { href: "#tester", label: "テスター募集" },
      { href: "#faq", label: "FAQ" },
    ],
    home: "TapView トップへ",
    nav: "メインメニュー",
    prefs: "読みやすさ",
    big: "文字を大きく",
    bigMark: "あ",
    calm: "動きを減らす",
    cta: "テスター応募",
    open: "メニューを開く",
    close: "メニューを閉じる",
    other: { href: "/", label: "한국어", aria: "한국어 페이지로" },
  },
} as const;

function Toggle({
  pressed,
  onClick,
  children,
  label,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={label}
      onClick={onClick}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-semibold transition-colors duration-200 ${
        pressed ? "bg-forest text-white" : "text-sub hover:bg-soft hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

/** 흰 상단 메뉴 (토스처럼 로고 · 가운데 메뉴 · 오른쪽 알약 버튼). 홈 첫 장면이 data-hidden으로 잠깐 숨긴다 */
export default function SiteHeader({ lang = "ko" }: { lang?: Lang }) {
  const t = T[lang];
  const { largeText, reduceMotion, toggleLargeText, toggleReduceMotion } = usePrefs();
  const [open, setOpen] = useState(false);
  const home = usePathname() === HOME[lang];
  const links = t.links.map((l) => ({ ...l, href: home ? l.href : `${HOME[lang]}${l.href}` }));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      data-site-header
      data-hidden="0"
      className={`fixed inset-x-0 top-0 z-50 bg-white/92 backdrop-blur-md transition-[transform,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] data-[hidden=1]:pointer-events-none data-[hidden=1]:-translate-y-full data-[hidden=1]:opacity-0 ${
        scrolled || open ? "shadow-[0_1px_0_0_var(--color-line)]" : ""
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between px-5 sm:h-[68px] sm:px-8">
        <a href={home ? "#top" : HOME[lang]} className="flex items-center" aria-label={t.home}>
          <img src="/brand/logo-green.webp" alt="TapView" width={400} height={139} className="h-[22px] w-auto sm:h-[24px]" />
        </a>

        <nav aria-label={t.nav} className="hidden min-w-0 flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-offset="68"
                  className="rounded-lg px-3 py-2 text-[0.9688rem] font-semibold whitespace-nowrap text-sub xl:px-4 transition-colors duration-200 hover:bg-soft hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-0.5 xl:flex" role="group" aria-label={t.prefs}>
            <Toggle pressed={largeText} onClick={toggleLargeText} label={t.big}>
              <span aria-hidden className="text-[0.95rem] leading-none font-extrabold">
                {t.bigMark}
              </span>
              {t.big}
            </Toggle>
            <Toggle pressed={reduceMotion} onClick={toggleReduceMotion} label={t.calm}>
              {t.calm}
            </Toggle>
          </div>
          <a
            href={t.other.href}
            lang={lang === "ko" ? "ja" : "ko"}
            aria-label={t.other.aria}
            className="hidden h-9 items-center rounded-full px-3 text-[0.8125rem] font-semibold text-sub transition-colors hover:bg-soft hover:text-fg sm:inline-flex"
          >
            {t.other.label}
          </a>
          <a
            href={PRIMARY[lang]}
            className="ml-1 inline-flex h-10 items-center rounded-full bg-forest px-5 text-[0.9375rem] font-extrabold text-white transition-colors duration-200 hover:bg-forest-2"
          >
            {t.cta}
          </a>
          <button
            type="button"
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full text-fg hover:bg-soft lg:hidden"
            aria-label={open ? t.close : t.open}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M4 16h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white px-5 pt-3 pb-6 lg:hidden">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-offset="60"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3.5 text-[1.25rem] font-semibold text-fg active:bg-soft"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4" role="group" aria-label={t.prefs}>
            <Toggle pressed={largeText} onClick={toggleLargeText} label={t.big}>
              <span aria-hidden className="text-[0.95rem] leading-none font-extrabold">
                {t.bigMark}
              </span>
              {t.big}
            </Toggle>
            <Toggle pressed={reduceMotion} onClick={toggleReduceMotion} label={t.calm}>
              {t.calm}
            </Toggle>
            <a
              href={t.other.href}
              lang={lang === "ko" ? "ja" : "ko"}
              aria-label={t.other.aria}
              className="inline-flex h-9 items-center rounded-full px-3 text-[0.8125rem] font-semibold text-sub hover:bg-soft hover:text-fg"
            >
              {t.other.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
