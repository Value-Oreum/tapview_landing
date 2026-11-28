"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScene } from "@/components/kit/useScene";
import "./home.css";

gsap.registerPlugin(ScrollTrigger);

const T = {
  ko: {
    h: ["불 꺼진 밤에도,", "햇빛 쨍한 정류장에서도"],
    p: "흐리고 번져 보이는 순간에도, 화면은 내가 고른 그대로 또렷하게.",
    alt: "불을 끈 거실에서 안경을 탁자에 내려놓고 휴대폰을 읽는 50대 남성",
    title: "72초로 보는 탭뷰",
    meta: "1분 12초 · 소리와 함께 보세요",
    aria: "영상 보기 — 탭뷰 홍보영상 (1분 12초, 소리 있음)",
    play: "영상 보기",
    note: "영상 속 인물과 화면은 AI로 만든 가상 이미지입니다.",
  },
  ja: {
    h: ["明かりを消した夜も、", "日差しの強いバス停でも"],
    p: "ぼやけてにじんで見える瞬間も、画面は自分が選んだとおりにくっきり。",
    alt: "明かりを消したリビングで、メガネをテーブルに置いてスマートフォンを読む50代の男性",
    title: "72秒でわかるTapView",
    meta: "1分12秒・音声と一緒にご覧ください",
    aria: "動画を見る — TapView紹介動画（1分12秒、音声あり）",
    play: "動画を見る",
    note: "映像に登場する人物や画面は、AIで作成したイメージです。",
  },
} as const;

const PORTRAIT = "(max-width: 767px) and (orientation: portrait)";
const FILES = {
  ko: { v916: "/film/tapview-film-v2-916-720.mp4", v1080: "/film/tapview-film-v2-1080.mp4", v720: "/film/tapview-film-v2-720.mp4", p: "/film/poster-v2.webp", p916: "/film/poster-v2-916.webp" },
  ja: { v916: "/film/tapview-film-v2-ja-916-720.mp4", v1080: "/film/tapview-film-v2-ja-1080.mp4", v720: "/film/tapview-film-v2-ja-720.mp4", p: "/film/poster-v2-ja.webp", p916: "/film/poster-v2-ja-916.webp" },
} as const;

/**
 * 장면 6 (다크): 나쁜 조건의 장면을 전체 화면 사진으로(스크롤하면 둥근 카드가 화면 가득 열림)
 * → 72초 홍보영상. 재생은 누를 때 소리와 함께. 다른 장면의 '72초 영상 보기'는 tv:play-film으로 여기로 온다.
 */
export default function FilmScene({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  const f = FILES[lang];
  const fsRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useScene(fsRef, ({ root, reduce }) => {
    if (reduce) {
      mediaRef.current!.style.clipPath = "none";
      return;
    }
    gsap.fromTo(
      mediaRef.current!,
      { clipPath: "inset(10% 8% 10% 8% round 32px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 85%", end: "top top", scrub: true },
      },
    );
  });

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    v.controls = true;
    v.muted = false;
    void v.play();
    setPlaying(true);
    setStarted(true);
  };

  useEffect(() => {
    const on = () => window.setTimeout(play, 700);
    window.addEventListener("tv:play-film", on);
    return () => window.removeEventListener("tv:play-film", on);
  });

  return (
    <div id="film" data-tone="dark" className="on-dark bg-night text-white">
      <section ref={fsRef} className="fs" aria-labelledby="fs-title">
        <div ref={mediaRef} className="fs-media">
          <picture>
            <source media="(max-width: 720px)" srcSet="/home/night-m.webp" />
            <img src="/home/night-1600.webp" srcSet="/home/night-1600.webp 1600w, /home/night-2560.webp 2560w" sizes="100vw" alt={t.alt} loading="lazy" />
          </picture>
        </div>
        <div className="fs-copy">
          <h2 id="fs-title" data-rv>
            {t.h[0]}
            <br />
            {t.h[1]}
          </h2>
          <p data-rv style={{ ["--d" as string]: 1 }}>
            {t.p}
          </p>
        </div>
      </section>

      <section className="sec sec--dark !pt-[12vh]" aria-labelledby="film-title">
        <div className="sec-in">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between" data-rv>
            <h2 id="film-title" className="sec-title">
              {t.title}
            </h2>
            <p className="text-[1.0625rem] text-white/60">{t.meta}</p>
          </div>
          <div
            id="film-player"
            className="relative mt-10 aspect-video overflow-hidden rounded-[28px] bg-[#151b18] max-md:portrait:aspect-[9/16]"
            data-rv
          >
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              preload="none"
              playsInline
              onEnded={() => setPlaying(false)}
              onPause={() => setPlaying(false)}
              onPlay={() => setPlaying(true)}
            >
              <source src={f.v916} type="video/mp4" media={PORTRAIT} />
              <source src={f.v1080} type="video/mp4" media="(min-width: 1024px)" />
              <source src={f.v720} type="video/mp4" />
            </video>
            {!started && (
              <picture>
                <source srcSet={f.p916} media={PORTRAIT} />
                <img src={f.p} alt="" width={1600} height={900} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
              </picture>
            )}
            {!playing && (
              <button
                type="button"
                onClick={play}
                aria-label={t.aria}
                className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-black/45 via-transparent to-transparent"
              >
                <span className="inline-flex h-16 items-center gap-3 rounded-full bg-white pr-7 pl-2 text-[1.125rem] font-extrabold text-forest shadow-[0_10px_30px_rgb(0_0_0/0.25)] transition-transform duration-300 group-hover:scale-[1.04]">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-white">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                    </svg>
                  </span>
                  {t.play}
                </span>
              </button>
            )}
          </div>
          <p className="mt-4 text-[0.875rem] text-white/45">{t.note}</p>
        </div>
      </section>
    </div>
  );
}
