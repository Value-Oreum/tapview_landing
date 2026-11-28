"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/providers/PrefsProvider";
import PillButton from "@/components/kit/PillButton";
import { PRIMARY } from "@/lib/i18n";
import PhoneShell from "./PhoneShell";
import AppScreens from "./AppScreens";
import "./home.css";

const T = {
  ko: {
    title: "탭 체험: 선명하게 보일 때 탭 해보세요",
    l: ["이제 화면이", "내 눈에 맞춰질 때"],
    r: ["선명하게 보일 때", "탭 해보세요"],
    ok: "탭!",
    no: "아직 흐려요",
    hint: "지금 탭!",
    skip: "건너뛰기",
    toast: "✓ 내 눈에 맞췄어요",
    c2: ["탭하면, 내 눈에 ", "딱 맞는", " 화면"],
    cta: "사전 예약하기",
    ctaSub: "출시 후 1년 무료",
    film: "72초 영상 보기",
    again: "↺ 다시 해 보기",
    tapBtn: "화면 탭하기",
    live: {
      start: "선명하게 보일 때 탭 해보세요. 스페이스 키나 엔터 키로도 탭할 수 있어요.",
      ok: (n: number) => `${n}번째 탭! 선명하게 맞췄어요.`,
      no: "아직 흐려요. 선명해지면 탭하세요.",
      fin: "완성! 탭하면, 내 눈에 딱 맞는 화면. 탭뷰.",
    },
  },
  ja: {
    title: "タップ体験：くっきり見えたらタップしてみてください",
    l: ["これからは画面が", "目に合わせる番"],
    r: ["くっきり見えたら", "タップしてみて"],
    ok: "タップ！",
    no: "まだぼやけています",
    hint: "今タップ！",
    skip: "スキップ",
    toast: "✓ 目に合わせました",
    c2: ["タップすれば、", "自分の目にぴったり", "の画面"],
    cta: "テスターに応募する",
    ctaSub: "初期版を無料で",
    film: "紹介動画を見る",
    again: "↺ もう一度",
    tapBtn: "画面をタップ",
    live: {
      start: "くっきり見えたらタップしてください。スペースキーやエンターキーでもタップできます。",
      ok: (n: number) => `${n}回目のタップ！くっきり合わせました。`,
      no: "まだぼやけています。くっきりしたらタップしてください。",
      fin: "完成！タップすれば、自分の目にぴったりの画面。TapView。",
    },
  },
} as const;

const SC = { cx: 320, cy: 647, w: 564, h: 1218, W: 640, H: 1295 };
const TAPR = 427 / 320;
const cl = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * cl(x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 흐림 1.3초 → 선명해짐 0.7초 → 선명 1.7초 → 흐려짐 0.7초. 선명도 70% 이상일 때 탭하면 성공 */
const A = 1300,
  UP = 700,
  B = 1700,
  DOWN = 700,
  CYC = A + UP + B + DOWN,
  OK = 0.7;

/**
 * 장면 2: 탭 체험 (탭 게임 목업 v2 이식).
 * 화면이 흐림 ↔ 선명을 오가고, 선명할 때 탭하면 성공. 문자 → 이체 → 쇼핑 3번.
 * 끝나면 휴대폰이 작아지며 Tap [화면] View 로고가 양옆에 돌아오고 신청 버튼이 나온다.
 */
export default function TapGame({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  const root = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const scrRef = useRef<HTMLDivElement>(null);
  const gtl = useRef<HTMLParagraphElement>(null);
  const gtr = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const finRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const curRef = useRef<HTMLDivElement>(null);
  const tapHalf = useRef<HTMLImageElement>(null);
  const viewHalf = useRef<HTMLImageElement>(null);
  const logo1 = useRef<HTMLSpanElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);
  const tapBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = root.current!;
    const phone = phoneRef.current!;
    const scr = scrRef.current!;
    const apps = Array.from(scr.querySelectorAll<HTMLElement>(".app"));
    const toast = scr.querySelector<HTMLElement>(".tv-toast")!;
    const dots = Array.from(dotsRef.current!.querySelectorAll<HTMLElement>("i"));
    const hint = hintRef.current!;
    const fin = finRef.current!;
    const live = liveRef.current!;
    const cur = curRef.current!;
    const skip = skipRef.current!;
    const reduced = () => prefersReducedMotion();

    type St = {
      phase: "ready" | "play" | "fin";
      shown: number;
      pull: number;
      r: number;
      f: number;
      t0: number;
      locked: boolean;
      assist: boolean;
      af: number;
      at: number;
      miss: number;
      still: boolean;
      visible: boolean;
      timers: number[];
    };
    let st: St;
    let g = { vw: 0, vh: 0, mob: false, sGame: 0, sFin: 0, cyGame: 0, cyFin: 0, fs: 0 };
    let raf = 0;
    let last = performance.now();

    const geo = () => {
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      const mob = vw <= 720;
      g = {
        vw,
        vh,
        mob,
        sGame: mob ? Math.min((0.58 * vh) / SC.h, (0.62 * vw) / SC.w) : Math.min((0.76 * vh) / SC.h, (0.32 * vw) / SC.w),
        sFin: mob ? Math.min((0.4 * vh) / SC.h, (0.5 * vw) / SC.w) : Math.min((0.48 * vh) / SC.h, (0.24 * vw) / SC.w),
        cyGame: vh * (mob ? 0.6 : 0.52),
        cyFin: vh * (mob ? 0.38 : 0.36),
        fs: mob ? Math.min(vw * 0.19, 84) : Math.max(64, Math.min(vw * 0.085, 132)),
      };
    };

    const reset = () => {
      st?.timers.forEach(clearTimeout);
      st = {
        phase: "ready",
        shown: st?.shown ?? 0,
        pull: 0,
        r: 0,
        f: 0,
        t0: 0,
        locked: false,
        assist: false,
        af: 0,
        at: 0,
        miss: 0,
        still: false,
        visible: st?.visible ?? false,
        timers: [],
      };
      apps.forEach((a, i) => {
        a.style.setProperty("--f", "0");
        a.classList.toggle("on", i === 0);
      });
      dots.forEach((d, i) => (d.className = i === 0 ? "now" : ""));
      toast.classList.remove("on");
      hint.classList.remove("on");
      fin.classList.remove("on");
      el.classList.remove("playing");
    };
    const later = (fn: () => void, ms: number) => st.timers.push(window.setTimeout(fn, ms));

    const render = () => {
      const { vw, mob, fs } = g;
      const pull = ease(st.pull);
      const s = lerp(g.sGame, g.sFin, pull);
      const cx = vw / 2;
      const cy = lerp(g.cyGame, g.cyFin, pull);
      const fw = SC.W * s;
      const fh = SC.H * s;
      const H = SC.h * s;
      phone.style.width = `${fw}px`;
      phone.style.transform = `translate(${cx - SC.cx * s}px, ${cy - SC.cy * s}px)`;

      const go = st.shown * (1 - cl(st.pull * 3));
      const l = gtl.current!;
      const r = gtr.current!;
      if (mob) {
        for (const n of [l, r]) {
          n.style.left = "";
          n.style.right = "";
          n.style.transform = "none";
        }
        l.style.top = `${cy - fh / 2 - 132}px`;
        r.style.top = `${cy - fh / 2 - 104}px`;
      } else {
        l.style.left = "auto";
        l.style.right = `${vw - (cx - fw / 2 - 48)}px`;
        l.style.top = `${cy - 40}px`;
        l.style.transform = "translateY(-50%)";
        r.style.right = "auto";
        r.style.left = `${cx + fw / 2 + 48}px`;
        r.style.top = `${cy - 20}px`;
        r.style.transform = "translateY(-50%)";
      }
      l.style.opacity = String(go);
      r.style.opacity = String(go);
      skip.style.opacity = String(st.phase === "fin" ? 0 : st.shown);
      skip.disabled = st.phase !== "play";

      // 마지막: 로고가 휴대폰 양옆(휴대폰은 위)으로 돌아옴
      fin.style.top = `${cy + fh / 2 + (mob ? 20 : 26)}px`;
      fin.style.opacity = String(cl(st.pull * 1.6 - 0.6));
      const lo = mob ? 0 : cl(st.pull * 1.4 - 0.3);
      const lfs = Math.min(fs * 1.0, vw * 0.1);
      for (const [n, x] of [
        [tapHalf.current!, cx - fw / 2 - 26 - lfs * TAPR],
        [viewHalf.current!, cx + fw / 2 + 26],
      ] as const) {
        n.style.height = `${lfs}px`;
        n.style.transform = `translate(${x}px, ${cy - lfs * 0.55}px)`;
        n.style.opacity = String(lo);
      }
      logo1.current!.style.top = `${cy - fh / 2 - 60}px`;
      logo1.current!.style.opacity = String(mob ? cl(st.pull * 1.6 - 0.6) : 0);
      hint.style.transform = `translate(${cx - 50}px, ${cy + H * 0.06}px)`;
    };

    const setF = (f: number) => {
      st.f = f;
      apps[st.r].style.setProperty("--f", f.toFixed(3));
    };

    const startGame = () => {
      if (st.phase !== "ready") return;
      st.phase = "play";
      st.t0 = performance.now();
      st.still = reduced();
      el.classList.add("playing");
      live.textContent = t.live.start;
      if (st.still || window.matchMedia("(pointer: coarse)").matches) hint.classList.add("on");
      render();
    };

    const loop = (now: number) => {
      const dt = now - last;
      last = now;
      if (!st.visible) st.t0 += dt; // 화면 밖에서는 멈춤
      else if (st.phase === "play" && !st.locked && !st.still) {
        let f: number;
        if (st.assist) f = Math.min(1, st.af + (now - st.at) / 700);
        else {
          const tt = now - st.t0;
          const k = tt % CYC;
          f = k < A ? 0 : k < A + UP ? ease((k - A) / UP) : k < A + UP + B ? 1 : 1 - ease((k - A - UP - B) / DOWN);
          if (tt > CYC * 2) {
            st.assist = true;
            st.af = f;
            st.at = now;
            hint.classList.add("on");
          }
        }
        setF(f);
      }
      raf = requestAnimationFrame(loop);
    };

    const ripple = (x: number, y: number, c = "") => {
      const d = document.createElement("i");
      d.className = `tg-rip ${c}`;
      d.style.left = `${x}px`;
      d.style.top = `${y}px`;
      document.body.append(d);
      window.setTimeout(() => d.remove(), 800);
    };
    const pop = (x: number, y: number, text: string, c = "") => {
      const d = document.createElement("span");
      d.className = `tg-pop ${c}`;
      d.textContent = text;
      d.style.left = `${x}px`;
      d.style.top = `${y}px`;
      document.body.append(d);
      window.setTimeout(() => d.remove(), 1100);
    };
    const tween = (a: number, b: number, ms: number, fn: (v: number) => void, done?: () => void) => {
      const t0 = performance.now();
      const step = (n: number) => {
        const k = cl((n - t0) / ms);
        fn(lerp(a, b, ease(k)));
        if (k < 1) requestAnimationFrame(step);
        else done?.();
      };
      requestAnimationFrame(step);
    };

    const nextRound = () => {
      apps[st.r].classList.remove("on");
      st.r++;
      setF(0);
      apps[st.r].classList.add("on");
      dots[st.r].className = "now";
      st.locked = false;
      st.assist = false;
      st.miss = 0;
      st.t0 = performance.now();
      if (st.still) hint.classList.add("on");
    };
    const finale = () => {
      st.phase = "fin";
      el.classList.remove("playing");
      cur.classList.remove("on");
      hint.classList.remove("on");
      toast.classList.add("on");
      live.textContent = t.live.fin;
      later(() => {
        toast.classList.remove("on");
        if (reduced()) {
          st.pull = 1;
          render();
          fin.classList.add("on");
          return;
        }
        tween(
          0,
          1,
          1100,
          (v) => {
            st.pull = v;
            render();
          },
          () => fin.classList.add("on"),
        );
      }, 1100);
    };
    const tap = (x: number, y: number) => {
      if (st.phase !== "play" || st.locked) return;
      if (st.still || st.f >= OK) {
        st.locked = true;
        ripple(x, y);
        pop(x, y, t.ok);
        hint.classList.remove("on");
        tween(st.f, 1, 240, setF);
        dots[st.r].className = "ok";
        live.textContent = t.live.ok(st.r + 1);
        later(() => (st.r < 2 ? nextRound() : finale()), 1300);
      } else {
        st.miss++;
        ripple(x, y, "no");
        pop(x, y, t.no, "no");
        live.textContent = t.live.no;
        if (st.miss >= 2 && !st.assist) {
          st.assist = true;
          st.af = st.f;
          st.at = performance.now();
          hint.classList.add("on");
        }
      }
    };
    const tapCenter = () => {
      const r = scr.getBoundingClientRect();
      tap(r.left + r.width / 2, r.top + r.height * 0.45);
    };
    const skipAll = () => {
      if (st.phase !== "play") return;
      st.timers.forEach(clearTimeout);
      apps.forEach((a, i) => {
        a.classList.toggle("on", i === 2);
        a.style.setProperty("--f", "1");
      });
      st.r = 2;
      st.f = 1;
      dots.forEach((d) => (d.className = "ok"));
      st.phase = "fin";
      el.classList.remove("playing");
      hint.classList.remove("on");
      cur.classList.remove("on");
      st.pull = 1;
      render();
      fin.classList.add("on");
    };

    // 입력
    const onDown = (e: PointerEvent) => {
      if (e.button > 0 || (e.target as HTMLElement).closest("a,button")) return;
      if (e.pointerType === "mouse") cur.classList.add("down");
      tap(e.clientX, e.clientY);
    };
    const onUp = () => cur.classList.remove("down");
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cur.classList.toggle("on", el.classList.contains("playing"));
    };
    const onLeave = () => cur.classList.remove("on");
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === " " || e.key === "Enter") && st.phase === "play" && st.visible) {
        const tag = (e.target as HTMLElement).tagName;
        if (tag === "A" || tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        tapCenter();
      }
    };
    const onAgain = () => {
      reset();
      render();
      startGame();
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("keydown", onKey);
    skip.addEventListener("click", skipAll);
    tapBtn.current!.addEventListener("click", tapCenter);
    againRef.current!.addEventListener("click", onAgain);

    // 화면에 60% 이상 보이면 시작, 벗어나면 멈춤
    const io = new IntersectionObserver(
      ([en]) => {
        st.visible = en.isIntersecting;
        if (!en.isIntersecting) {
          cur.classList.remove("on");
          return;
        }
        if (st.shown < 1) {
          if (reduced()) {
            st.shown = 1;
            render();
          } else
            tween(0, 1, 600, (v) => {
              st.shown = v;
              render();
            });
        }
        startGame();
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    const onResize = () => {
      geo();
      render();
    };
    window.addEventListener("resize", onResize);

    reset();
    geo();
    render();
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      st.timers.forEach(clearTimeout);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      skip.removeEventListener("click", skipAll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} id="try" className="tg" aria-labelledby="tg-title">
      <h2 id="tg-title" className="sr-only">
        {t.title}
      </h2>

      <div ref={phoneRef} className="tg-phone" aria-hidden>
        <PhoneShell screenRef={scrRef}>
          <AppScreens lang={lang}>
            <div className="tv-toast">{t.toast}</div>
          </AppScreens>
        </PhoneShell>
      </div>

      <p ref={gtl} className="tg-gt l">
        {t.l[0]}
        <br className="max-[720px]:hidden" /> {t.l[1]}
      </p>
      <div ref={gtr} className="tg-gt r">
        {t.r[0]}
        <br className="max-[720px]:hidden" /> {t.r[1]} <span className="e">👆</span>
        <div ref={dotsRef} className="tg-dots" aria-hidden>
          <i />
          <i />
          <i />
        </div>
      </div>

      <button ref={skipRef} className="tg-skip" type="button">
        {t.skip}
      </button>
      <div ref={hintRef} className="tg-hint" aria-hidden>
        <span>👆</span>
        <b>{t.hint}</b>
      </div>

      <img ref={tapHalf} className="tg-half" src="/brand/logo-tap-green.webp" alt="" width={427} height={320} draggable={false} />
      <img ref={viewHalf} className="tg-half" src="/brand/logo-view-green.webp" alt="" width={529} height={320} draggable={false} />
      <span ref={logo1} className="tg-logo1" aria-hidden>
        <img src="/brand/logo-green.webp" alt="" width={400} height={139} />
      </span>

      <div ref={finRef} className="tg-fin">
        <p className="c2">
          {t.c2[0]}
          <b>{t.c2[1]}</b>
          {t.c2[2]}
        </p>
        <div className="ctas">
          <PillButton href={PRIMARY[lang]} label={t.cta} sub={t.ctaSub} tone="forest" />
          <PillButton
            href="#film"
            label={t.film}
            tone="soft"
            icon="play"
            onClick={() => window.dispatchEvent(new CustomEvent("tv:play-film"))}
          />
        </div>
        <button ref={againRef} className="tg-again" type="button">
          {t.again}
        </button>
      </div>

      {/* 키보드로 들어오면 보이는 '화면 탭하기' 버튼 (마우스·터치는 화면을 바로 누른다) */}
      <button ref={tapBtn} className="tg-key" type="button">
        {t.tapBtn}
      </button>
      <p ref={liveRef} className="sr-only" aria-live="polite" />
      <div ref={curRef} className="tg-cur" aria-hidden>
        <span>👆</span>
      </div>
    </section>
  );
}
