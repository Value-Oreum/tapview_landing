"use client";

import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScene, seg, ease, lerp } from "@/components/kit/useScene";
import AppScreens from "./AppScreens";
import "./home.css";

const T = {
  ko: {
    eb: "탭뷰는 어떻게 맞추나요?",
    title: ["원래 화면은 그대로 두고,", "내 설정 레이어를 얹습니다"],
    labs: [
      { n: 3, t: "내 눈에 맞춘 화면", d: "내가 고른 크기·굵기·대비로 보여 줘요" },
      { n: 2, t: "화면 맞춤 레이어", d: "화면의 글자를 읽어 다시 그려요. 모두 휴대폰 안에서" },
      { n: 1, t: "원래 앱 화면", d: "바꾸지 않아요. 누르기·입력은 그대로" },
    ],
    end: ["원래 앱은 그대로,", "보이는 화면만 ", "내 눈에 딱 맞게"],
    note: "자율주행차 화면이 카메라 영상 대신 도로를 다시 그려 보여 주는 것과 같은 원리예요.",
    illu: "원래 앱 화면 위에 화면 맞춤 레이어를 얹고, 그 위에 내 눈에 맞춘 화면이 보이는 개념도",
    cardsTitle: ["조용하게,", "안전하게 맞춰요"],
    cards: [
      {
        icon: "pause",
        t: "멈추면 맞춰요",
        d: "스크롤하는 동안은 원래 화면 그대로. 읽으려고 손을 멈추면 그때 다시 그려요. 화면이 튀거나 깜빡이지 않게요.",
      },
      {
        icon: "lock",
        t: "화면 내용은 휴대폰 밖으로 나가지 않아요",
        d: "화면 원문과 입력 내용은 기기 밖으로 보내지 않아요. 서버는 계정, 설정 동기화, 결제, 가족 연결만 맡아요.",
      },
      {
        icon: "doc",
        t: "고르면 내 화면이 되는 방법, 특허 출원",
        d: "비교 화면에서 고른 결과로 표시 설정을 만들고, 상황에 맞춰 적용하는 방법이에요. 출원번호 10-2026-0240614 (2026. 11. 26.)",
      },
    ],
  },
  ja: {
    eb: "TapViewはどうやって合わせるの？",
    title: ["もとの画面はそのまま、", "自分の設定レイヤーを重ねます"],
    labs: [
      { n: 3, t: "目に合わせた画面", d: "選んだ大きさ・太さ・コントラストで表示" },
      { n: 2, t: "画面合わせレイヤー", d: "画面の文字を読み取って描き直します。すべて端末の中で" },
      { n: 1, t: "もとのアプリ画面", d: "変えません。タップや入力もそのまま" },
    ],
    end: ["もとのアプリはそのまま、", "見える画面だけ", "目にぴったり"],
    note: "自動運転車の画面が、カメラ映像のかわりに道路を描き直して見せるのと同じ考え方です。",
    illu: "もとのアプリ画面の上に画面合わせレイヤーを重ね、その上に目に合わせた画面が見える概念図",
    cardsTitle: ["静かに、", "安全に合わせます"],
    cards: [
      { icon: "pause", t: "止まったら合わせます", d: "スクロール中はもとの画面のまま。読もうと手を止めたときに描き直します。画面がちらつかないように。" },
      { icon: "lock", t: "画面の内容は端末の外に出ません", d: "画面の文章や入力内容は端末の外に送りません。サーバーが扱うのは、アカウント、設定の同期、決済、家族との連携だけです。" },
      { icon: "doc", t: "選ぶだけで自分の画面になる方法、特許出願中（韓国）", d: "比較画面で選んだ結果から表示設定をつくり、場面に合わせて適用する方法です。出願番号 10-2026-0240614（2026年11月26日）" },
    ],
  },
} as const;

const SC = { cx: 320, cy: 647, w: 564, h: 1218, W: 640, H: 1295, r: 58 };

const Icon = ({ k }: { k: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {k === "pause" && <path d="M9 6v12M15 6v12" />}
    {k === "lock" && (
      <>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </>
    )}
    {k === "doc" && (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M10 12h5M10 16h5" />
      </>
    )}
  </svg>
);

/** 장면 5 (다크): 휴대폰이 기울며 세 층으로 벌어지고, 얇은 선 하나가 위에서 아래로 지나가며 맨 위층(내 화면)을 그린 뒤 다시 한 장으로 */
export default function LayerTech({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const persp = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const L1 = useRef<HTMLDivElement>(null);
  const L2 = useRef<HTMLDivElement>(null);
  const L3 = useRef<HTMLDivElement>(null);
  const host1 = useRef<HTMLDivElement>(null);
  const host3 = useRef<HTMLDivElement>(null);
  const scan = useRef<HTMLSpanElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);
  const endRef = useRef<HTMLParagraphElement>(null);

  useScene(root, ({ root: el, reduce }) => {
    const labs = Array.from(el.querySelectorAll<HTMLElement>(".lay-lab"));
    const head = el.querySelector<HTMLElement>(".lay-head")!;
    if (reduce) {
      // 움직이던 중에 '움직임 줄이기'를 켜도 글이 숨은 채 남지 않게 손으로 넣은 스타일을 지운다
      for (const n of [...labs, head, endRef.current!]) n.removeAttribute("style");
      return;
    }
    const lines = Array.from(linesRef.current!.querySelectorAll("line"));
    const app3 = host3.current!.querySelector<HTMLElement>(".app")!;
    const LYS: Record<number, HTMLDivElement> = { 1: L1.current!, 2: L2.current!, 3: L3.current! };
    let p = 0;
    let G = { vw: 0, vh: 0, mob: false, sw: 0, sh: 0, fw: 0, fh: 0, rad: 0, sep: 0, cx: 0, cy: 0 };

    const geo = () => {
      const s = stage.current!;
      const vw = s.clientWidth;
      const vh = s.clientHeight;
      const mob = vw <= 760;
      // 휴대폰을 크게: 데스크톱은 제목 오른쪽 가운데, 휴대폰은 화면 너비의 절반 가까이
      const sw = mob ? Math.min(vw * 0.46, vh * 0.21) : Math.min(vh * 0.31, vw * 0.21);
      const sh = (sw * SC.h) / SC.w;
      const fw = (sw * SC.W) / SC.w;
      const fh = (fw * SC.H) / SC.W;
      const rad = (SC.r * sw) / SC.w;
      G = { vw, vh, mob, sw, sh, fw, fh, rad, sep: mob ? 64 : 110, cx: mob ? vw / 2 : vw * 0.52, cy: mob ? vh * 0.5 : vh * 0.55 };
      L1.current!.style.width = `${fw}px`;
      L1.current!.style.height = `${fh}px`;
      const h1 = host1.current!;
      h1.style.left = `${((SC.cx - SC.w / 2) * fw) / SC.W}px`;
      h1.style.top = `${((SC.cy - SC.h / 2) * fh) / SC.H}px`;
      for (const n of [h1, L2.current!, L3.current!, host3.current!]) {
        n.style.width = `${sw}px`;
        n.style.height = `${sh}px`;
        n.style.borderRadius = `${rad}px`;
      }
      for (const n of [h1, host3.current!]) n.style.setProperty("--k", String(sw / 360));
    };

    const render = () => {
      const { vw, vh, mob, sep, cx, cy } = G;
      const out = ease(seg(p, 0.8, 0.94));
      const tilt = ease(seg(p, 0.04, 0.26)) * (1 - out);
      const sp = ease(seg(p, 0.16, 0.38)) * (1 - out);
      stack.current!.style.transform = `rotateX(${56 * tilt}deg) rotateZ(${-38 * tilt}deg)`;
      // 제목은 층이 벌어지기 시작하면 비켜난다(커진 휴대폰과 겹치지 않게). 층 이름표와 마지막 문장이 이어서 설명한다
      const hide = ease(seg(p, 0.08, 0.2));
      head.style.opacity = String(1 - hide);
      head.style.transform = `translateY(${-24 * hide}px)`;
      // 끝에서는 휴대폰이 왼쪽으로 비켜나고 오른쪽에 마지막 문장이 온다
      persp.current!.style.transform = `translate(${mob ? cx : lerp(cx, vw * 0.36, out)}px, ${lerp(cy, vh * (mob ? 0.45 : 0.56), out)}px)`;
      L1.current!.style.transform = "translate(-50%,-50%)";
      L2.current!.style.transform = `translate(-50%,-50%) translateZ(${sep * sp + 1}px)`;
      L3.current!.style.transform = `translate(-50%,-50%) translateZ(${2 * sep * sp + 2}px)`;
      const appear = seg(p, 0.14, 0.24);
      L2.current!.style.opacity = String(appear * (1 - out));
      L3.current!.style.opacity = String(appear);
      const sc = seg(p, 0.44, 0.7);
      scan.current!.style.top = `${sc * 100}%`;
      scan.current!.style.opacity = sc > 0 && sc < 1 ? "1" : "0";
      host3.current!.style.clipPath = `inset(0 0 ${(1 - sc) * 100}% 0)`;
      app3.style.setProperty("--f", sc.toFixed(3));
      L3.current!.style.boxShadow = `0 0 0 ${1.5 * (1 - out)}px rgb(139 242 194 / 0.9)`;

      const show: Record<number, number> = { 1: seg(p, 0.26, 0.32), 2: seg(p, 0.33, 0.39), 3: seg(p, 0.4, 0.46) };
      const fade = 1 - seg(p, 0.8, 0.86);
      const sr = stage.current!.getBoundingClientRect();
      for (const lab of labs) {
        const n = Number(lab.dataset.l);
        const o = show[n] * fade;
        const line = lines[3 - n];
        lab.style.opacity = String(o);
        if (mob) {
          lab.style.left = "";
          lab.style.top = "";
          line.style.opacity = "0";
          continue;
        }
        const rc = LYS[n].getBoundingClientRect();
        const ax = rc.left + rc.width * 0.8 - sr.left;
        const ay = rc.top + rc.height * 0.5 - sr.top;
        const lx = vw * 0.74;
        lab.style.left = `${lx}px`;
        lab.style.top = `${ay - 16}px`;
        line.setAttribute("x1", String(ax));
        line.setAttribute("y1", String(ay));
        line.setAttribute("x2", String(lx - 14));
        line.setAttribute("y2", String(ay));
        line.style.opacity = String(o);
      }
      const e = endRef.current!;
      e.style.opacity = String(seg(p, 0.9, 0.96));
      if (mob) {
        e.style.top = `${vh * 0.72}px`;
        e.style.left = "";
      } else {
        e.style.left = `${vw * 0.56}px`;
        e.style.top = `${vh * 0.56 - 60}px`;
      }
    };

    geo();
    render();
    const ro = new ResizeObserver(() => {
      geo();
      render();
    });
    ro.observe(stage.current!);
    ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        p = self.progress;
        render();
      },
    });
    return () => ro.disconnect();
  });

  return (
    <div id="tech" data-tone="dark" className="on-dark bg-night text-white">
      <section ref={root} className="lay" aria-labelledby="lay-title">
        <div ref={stage} className="lay-stage">
          <div className="lay-head">
            <p className="text-[1.0625rem] font-semibold text-white/60">{t.eb}</p>
            <h2 id="lay-title" className="mt-3 text-[clamp(1.875rem,3.2vw,3rem)] leading-[1.22] font-extrabold tracking-[-0.04em]">
              {t.title[0]}
              <br />
              <span className="text-mint">{t.title[1]}</span>
            </h2>
          </div>

          <div ref={persp} className="lay-persp" aria-hidden>
            <div ref={stack} className="lay-stack">
              <div ref={L1} className="ly ly1">
                <div ref={host1} className="ly-ui" style={{ filter: "blur(0.4px)" }}>
                  <AppScreens lang={lang} only={0} />
                </div>
                <img src="/hero/phone-crop.webp" alt="" />
              </div>
              <div ref={L2} className="ly ly2">
                <span ref={scan} className="ly-scan" />
              </div>
              <div ref={L3} className="ly ly3">
                <div ref={host3} className="ly-ui" style={{ inset: 0 }}>
                  <AppScreens lang={lang} only={0} />
                </div>
              </div>
            </div>
          </div>

          <img className="lay-illu" src="/home/layer-illust.webp" alt={t.illu} loading="lazy" />
          <svg ref={linesRef} className="lay-lines" aria-hidden>
            <line />
            <line />
            <line />
          </svg>
          <ol className="lay-labs">
            {t.labs.map((l) => (
              <li key={l.n} className="lay-lab" data-l={l.n}>
                <b>
                  <i>{l.n}</i>
                  {l.t}
                </b>
                <span>{l.d}</span>
              </li>
            ))}
          </ol>
          <p ref={endRef} className="lay-end">
            {t.end[0]}
            <br />
            {t.end[1]}
            <b>{t.end[2]}</b>
          </p>
          <p className="lay-note">{t.note}</p>
        </div>
      </section>

      <section className="sec sec--dark !pt-8" aria-labelledby="tech-cards-title">
        <div className="sec-in">
          <h2 id="tech-cards-title" className="sec-title" data-rv>
            {t.cardsTitle[0]}
            <br />
            {t.cardsTitle[1]}
          </h2>
          <div className="dk-grid">
            {t.cards.map((c, i) => (
              <article key={c.t} className="dk-card" data-rv style={{ ["--d" as string]: i }}>
                <span className="ic">
                  <Icon k={c.icon} />
                </span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
