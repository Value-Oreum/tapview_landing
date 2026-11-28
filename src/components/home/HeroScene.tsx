"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScene, seg, ease, lerp, clamp01 } from "@/components/kit/useScene";
import PhoneShell from "./PhoneShell";
import AppScreens from "./AppScreens";
import "./home.css";

gsap.registerPlugin(ScrollTrigger);

const T = {
  ko: {
    aria: "탭뷰 소개",
    copy: ["탭하면, 내 눈에 ", "딱 맞는", " 화면"],
    head: ["작고 흐린 글씨부터", "이제", "탭 한 번으로"],
    sub: "탭뷰는 내 눈에 맞춰 스마트폰 화면의 가독성을 높여 주는 서비스예요.",
    cardTitle: ["글자는 그대로,", "내 눈에 맞게", "다시 그려요"],
    cardText: "휴대폰은 화면 속 글자를 정확히 알고 있어요. 탭뷰는 그 글자를 내가 고른 크기·굵기·대비로 다시 보여 줘요. 원래 앱은 바꾸지 않아요.",
    alt: "버스 창가에서 휴대폰 문자를 편하게 읽고 있는 50대 여성",
    toast: "✓ 내 눈에 맞췄어요",
  },
  ja: {
    aria: "TapViewの紹介",
    copy: ["タップすれば、", "自分の目にぴったり", "の画面"],
    head: ["小さくぼやけた文字も", "これからは", "タップひとつで"],
    sub: "TapViewは、自分の目に合わせてスマートフォン画面の読みやすさを高めるサービスです。",
    cardTitle: ["文字はそのまま、", "目に合わせて", "描き直す"],
    cardText: "スマートフォンは画面の文字を正確に知っています。TapViewはその文字を、自分で選んだ大きさ・太さ・コントラストで表示し直します。元のアプリは変えません。",
    alt: "バスの窓際でスマートフォンのメッセージを楽に読んでいる50代の女性",
    toast: "✓ 目に合わせました",
  },
} as const;

/** 로고 반쪽 비율 (logo-tap 427×320, logo-view 529×320) */
const TAPR = 427 / 320;
const VIEWR = 529 / 320;
/** 사진 속 얼굴 위치 (가로·세로 비율). 데스크톱 원본 2720×1536, 휴대폰판 864×1536 */
const FACE = { desk: { w: 2720, h: 1536, x: 0.665, y: 0.47 }, mob: { w: 864, h: 1536, x: 0.453, y: 0.47 } };

type Rect = { l: number; t: number; r: number; b: number; rad: number };
const mix = (a: Rect, b: Rect, t: number): Rect => ({
  l: lerp(a.l, b.l, t),
  t: lerp(a.t, b.t, t),
  r: lerp(a.r, b.r, t),
  b: lerp(a.b, b.b, t),
  rad: lerp(a.rad, b.rad, t),
});

/**
 * 장면 1 (토스 첫 화면 구조를 탭뷰 렌즈로):
 * 흰 화면에 Tap|View → 가는 선이 렌즈로 열리며 렌즈 안 사진의 초점이 맞음 → 한 줄 카피
 * → 스크롤하면 렌즈가 전체 화면 사진으로 커지고 큰 문장 3단
 * → 사진이 둥근 카드로 줄며 왼쪽에 카드 문구, 휴대폰이 아래에서 올라온다.
 */
export default function HeroScene({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const tap = useRef<HTMLImageElement>(null);
  const view = useRef<HTMLImageElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLParagraphElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);

  useScene(root, ({ root: el, reduce }) => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    const beats = Array.from(head.current!.querySelectorAll<HTMLElement>("[data-beat]"));
    const sub = head.current!.querySelector<HTMLElement>("[data-sub]")!;
    const st = { lw: 2, lh: 0, gap: 0, logo: 0, copy: 0, cue: 0, blur: 0 };
    let p = 0;
    /** 실제로 스크롤했는지. 처음 불러올 때 진행도가 0이 아니라 0.0000004처럼 올 때가 있어 작은 값은 무시한다 */
    const moved = () => p > 0.002;
    let G = geo();

    function geo() {
      const vw = el.clientWidth;
      // 움직임 줄이기면 장면 아래에 카드 설명이 붙어 높이가 커지므로, 사진 장면 높이는 창 높이로 잰다
      const vh = reduce ? window.innerHeight : el.clientHeight;
      const mob = vw <= 720;
      const fs = mob ? Math.min(vw * 0.17, 74) : Math.max(64, Math.min(vw * 0.085, 132));
      const D = mob ? Math.min(vw * 0.5, vh * 0.25) : Math.min(fs * 1.75, vh * 0.3);
      const cx = vw / 2;
      const cy = vh * (mob ? 0.42 : 0.44);
      const hdr = mob ? 60 : 68;
      const full: Rect = mob ? { l: 12, t: hdr + 4, r: vw - 12, b: vh - 12, rad: 24 } : { l: 0, t: 0, r: vw, b: vh, rad: 0 };
      const cw = Math.min(vw - 2 * Math.max(24, vw * 0.04), 1320);
      const cardR: Rect = mob
        ? { l: 12, t: hdr + 4, r: vw - 12, b: vh * 0.56, rad: 24 }
        : { l: (vw - cw) / 2, t: hdr + 20, r: (vw + cw) / 2, b: vh - 92, rad: 32 };
      const F = mob ? FACE.mob : FACE.desk;
      const sc = Math.max(vw / F.w, vh / F.h);
      const fx = (vw - F.w * sc) / 2 + F.x * F.w * sc;
      const fy = (vh - F.h * sc) / 2 + F.y * F.h * sc;
      const ph = mob ? vh * 0.47 : Math.min(vh * 0.8, 740);
      const pw = (ph * 640) / 1295;
      const px = mob ? vw * 0.77 : cardR.l + (cardR.r - cardR.l) * 0.56;
      const pb = mob ? vh - 16 : vh - 18;
      return { vw, vh, mob, fs, D, cx, cy, full, card: cardR, fx, fy, pw, ph, px, pb };
    }

    function render() {
      const { vw, vh, mob, fs, D, cx, cy, full, card: C, fx, fy, pw, ph, px, pb } = G;
      const e1 = ease(seg(p, 0, 0.28)); // 렌즈 → 전체
      const hb = [seg(p, 0.26, 0.36), seg(p, 0.34, 0.44), seg(p, 0.42, 0.52)];
      const hOut = seg(p, 0.6, 0.67);
      const e2 = ease(seg(p, 0.62, 0.8)); // 전체 → 카드
      const cIn = seg(p, 0.72, 0.84);
      const pIn = ease(seg(p, 0.78, 0.97));

      // 잘라 보이기: 렌즈 → 전체 화면 → 카드
      const L: Rect = { l: cx - st.lw / 2, t: cy - st.lh / 2, r: cx + st.lw / 2, b: cy + st.lh / 2, rad: Math.min(st.lw, st.lh) / 2 };
      const R = mix(mix(L, full, e1), C, e2);
      media.current!.style.clipPath = `inset(${R.t}px ${vw - R.r}px ${vh - R.b}px ${R.l}px round ${R.rad}px)`;

      // 사진: 처음엔 얼굴이 렌즈 가운데, 커질수록 원래 자리로
      const k = 1 - e1;
      const im = img.current!;
      im.style.transformOrigin = `${fx}px ${fy}px`;
      // 렌즈 안에서는 사진을 줄여 얼굴과 어깨가 함께 보이게 (가장자리가 비지 않는 범위)
      im.style.transform = `translate(${(cx - fx) * k}px, ${(cy - fy) * k}px) scale(${lerp(1, mob ? 0.7 : 0.55, k)})`;
      im.style.filter = st.blur > 0.05 ? `blur(${st.blur}px)` : "";

      scrim.current!.style.opacity = String(Math.max(hb[0], 0) * (1 - e2));
      side.current!.style.opacity = mob ? "0" : String(cIn);

      // 로고 반쪽 + 렌즈 테두리
      const out = e1;
      const lo = st.logo * (1 - seg(p, 0, 0.2));
      const half = (moved() ? D : st.lw) / 2 + st.gap;
      let tx: number, ty: number, vx: number, vy: number;
      if (mob) {
        tx = cx - (fs * TAPR) / 2;
        ty = cy - half - fs - out * vh * 0.4;
        vx = cx - (fs * VIEWR) / 2;
        vy = cy + half + out * vh * 0.4;
      } else {
        tx = cx - half - fs * TAPR - out * vw * 0.38;
        ty = cy - fs * 0.53;
        vx = cx + half + out * vw * 0.38;
        vy = ty;
      }
      for (const [node, x, y] of [
        [tap.current!, tx, ty],
        [view.current!, vx, vy],
      ] as const) {
        node.style.height = `${fs}px`;
        node.style.transform = `translate(${x}px, ${y}px)`;
        node.style.opacity = String(lo);
      }
      const rw = moved() ? D : st.lw;
      const rh = moved() ? D : st.lh;
      ring.current!.style.width = `${rw}px`;
      ring.current!.style.height = `${rh}px`;
      ring.current!.style.transform = `translate(${cx - rw / 2}px, ${cy - rh / 2}px)`;
      ring.current!.style.opacity = String((st.lh > 2 ? 1 : 0) * (1 - seg(p, 0, 0.1)));

      // 한 줄 카피 · 스크롤 안내
      copy.current!.style.top = `${mob ? cy + D / 2 + st.gap + fs + 22 : cy + D / 2 + fs * 0.5}px`;
      copy.current!.style.opacity = String(st.copy * (1 - seg(p, 0, 0.08)));
      copy.current!.style.filter = st.copy < 1 ? `blur(${(1 - st.copy) * 12}px)` : "";
      cue.current!.style.opacity = String(st.cue * (1 - seg(p, 0, 0.05)));

      // 큰 문장 3단 (제목이라 흐림 → 선명 허용)
      beats.forEach((b, i) => {
        const v = hb[i];
        b.style.opacity = String(v * (1 - hOut));
        b.style.transform = `translateY(${(1 - v) * 26}px)`;
        b.style.filter = v < 1 ? `blur(${(1 - v) * 8}px)` : "";
      });
      // 설명 한 줄: 흐림 없이 또렷하게 떠오름
      const sv = seg(p, 0.5, 0.57);
      sub.style.opacity = String(sv * (1 - hOut));
      sub.style.transform = `translateY(${(1 - sv) * 14}px)`;

      // 움직임 줄이기: 카드 문구와 휴대폰은 CSS가 사진 아래에 놓는다
      if (reduce) {
        if (header) header.dataset.hidden = "0";
        return;
      }

      // 카드 문구
      const cc = card.current!;
      if (mob) {
        cc.style.transform = `translate(20px, ${C.b + 22 + (1 - cIn) * 16}px)`;
        cc.style.width = `${vw * 0.52 - 20}px`;
      } else {
        const ch = cc.offsetHeight;
        cc.style.transform = `translate(${C.l + Math.max(32, vw * 0.045)}px, ${(C.t + C.b) / 2 - ch / 2 + (1 - cIn) * 20}px)`;
        cc.style.width = "";
      }
      cc.style.opacity = String(cIn);

      // 휴대폰: 카드 아래에서 기울어진 채 올라와 자리 잡음
      const pe = phone.current!;
      pe.style.width = `${pw}px`;
      pe.style.opacity = String(clamp01(pIn * 3));
      const lift = (1 - pIn) * vh * 0.6;
      const rot = mob ? -4 - 10 * (1 - pIn) : -6 - 10 * (1 - pIn);
      pe.style.transform = `translate(${px - pw / 2}px, ${pb - ph + lift}px) rotate(${rot}deg)`;

      // 상단 메뉴
      if (header) header.dataset.hidden = st.copy < 0.5 && !moved() && !reduce ? "1" : "0";
    }

    // 크기가 바뀌면 다시 잰다 (스크롤바가 생기거나 휴대폰 주소창이 접힐 때도 — window resize만으로는 놓친다)
    let lastSize = "";
    const onResize = () => {
      const size = `${el.clientWidth}x${el.clientHeight}`;
      if (size === lastSize) return;
      lastSize = size;
      G = geo();
      render();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(el);
    window.addEventListener("resize", onResize);

    if (reduce) {
      // 움직임 줄이기: 고정 없이 '전체 사진 + 큰 문장' 한 장면으로
      Object.assign(st, { lw: G.D, lh: G.D, gap: G.fs * 0.12, logo: 1, copy: 1, cue: 0, blur: 0 });
      p = 0.58;
      render();
      // 카드 설명과 휴대폰은 사진 아래 보통 흐름으로 보여 준다(CSS .hs[data-motion="still"])
      card.current!.removeAttribute("style");
      phone.current!.removeAttribute("style");
      return () => {
        ro.disconnect();
        window.removeEventListener("resize", onResize);
      };
    }

    // ① 첫 등장(로고플레이): Tap|View 사이 가는 세로선 → 양옆으로 벌어지며 둥근 렌즈,
    //    렌즈 안 사진의 초점이 맞고, 카피가 떠오름 (약 4.5초)
    //    시계를 직접 돌린다: 화면이 실제로 보일 때 시작하고, 로딩 중 멈춘 시간은 건너뛰지 않는다(한 프레임 최대 34ms).
    const D = G.D;
    const tl = gsap.timeline({ paused: true, onUpdate: render });
    const tick = (_time: number, dt: number) => {
      tl.time(tl.time() + Math.min(dt, 34) / 1000);
      if (tl.progress() >= 1) gsap.ticker.remove(tick);
    };
    let started = false;
    let wait = 0;
    const begin = () => {
      if (started || document.visibilityState !== "visible") return;
      started = true;
      wait = window.setTimeout(() => gsap.ticker.add(tick), 350);
    };
    st.blur = 14;
    tl.to(st, { logo: 1, duration: 0.5, ease: "sine.out" }, 0)
      .to(st, { lh: D * 0.62, duration: 0.9, ease: "sine.inOut" }, 0.4)
      .to(st, { lw: D, lh: D, duration: 1.6, ease: "power2.inOut" }, 1.5)
      .fromTo(st, { gap: G.fs * 0.04 }, { gap: G.fs * 0.12, duration: 1.6, ease: "power2.inOut" }, 1.4)
      .to(st, { blur: 0, duration: 1.8, ease: "sine.inOut" }, 1.7)
      .to(st, { copy: 1, duration: 1.1, ease: "sine.out" }, 3.0)
      .to(st, { cue: 1, duration: 0.6, ease: "sine.out" }, 4.0);
    render();
    begin();
    document.addEventListener("visibilitychange", begin);

    ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: () => (G.mob ? "+=230%" : "+=300%"),
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        p = self.progress;
        if (moved() && tl.progress() < 1) {
          // 로고플레이 중에 스크롤하면 바로 끝 상태로
          window.clearTimeout(wait);
          gsap.ticker.remove(tick);
          tl.progress(1);
        }
        render();
      },
    });

    return () => {
      window.clearTimeout(wait);
      gsap.ticker.remove(tick);
      document.removeEventListener("visibilitychange", begin);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      if (header) header.dataset.hidden = "0";
    };
  });

  return (
    <section ref={root} id="top" className="hs" aria-label={t.aria}>
      <div ref={media} className="hs-media">
        <picture>
          <source media="(max-width: 720px)" srcSet="/home/bus-m.webp" />
          <img
            ref={img}
            className="hs-img"
            src="/home/bus-1600.webp"
            srcSet="/home/bus-1600.webp 1600w, /home/bus-2560.webp 2560w"
            sizes="100vw"
            alt={t.alt}
            fetchPriority="high"
            draggable={false}
          />
        </picture>
        <div ref={scrim} className="hs-scrim" aria-hidden />
        <div ref={side} className="hs-side" aria-hidden />
      </div>

      <div ref={ring} className="hs-ring" aria-hidden />
      <img ref={tap} className="hs-half" src="/brand/logo-tap-green.webp" alt="TapView" width={427} height={320} draggable={false} />
      <img ref={view} className="hs-half" src="/brand/logo-view-green.webp" alt="" width={529} height={320} draggable={false} />
      <p ref={copy} className="hs-copy">
        {t.copy[0]}
        <b>{t.copy[1]}</b>
        {t.copy[2]}
      </p>
      <div ref={cue} className="hs-cue" aria-hidden />

      <div ref={head} className="hs-head">
        <h1>
          {t.head.map((line) => (
            <span key={line} data-beat>
              {line}
            </span>
          ))}
        </h1>
        <p data-sub>{t.sub}</p>
      </div>

      <div ref={card} className="hs-card-copy">
        <h2>
          {t.cardTitle.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </h2>
        <p>{t.cardText}</p>
      </div>

      <div ref={phone} className="hs-phone" aria-hidden>
        <PhoneShell>
          <AppScreens lang={lang} fitted only={0}>
            <div className="tv-toast on">{t.toast}</div>
          </AppScreens>
        </PhoneShell>
      </div>
    </section>
  );
}
