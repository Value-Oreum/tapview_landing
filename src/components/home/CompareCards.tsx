"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import RotatingWord from "@/components/kit/RotatingWord";
import AppScreens from "./AppScreens";
import "./home.css";

const T = {
  ko: {
    pre: "설정 메뉴를 뒤질 필요 없이",
    words: ["병원 문자", "은행 이체", "영양제 설명", "약 봉투", "택배 문자", "관리비 고지서", "가족 단톡방"],
    mid: "앞에서",
    post: "멈칫하던 순간이 줄어들어요",
    tagFit: "탭뷰로 최적화 중",
    tagOrig: "원래 화면",
    hold: "꾹 누르면 원래 화면",
    holdKey: "누르고 있는 동안 원래 화면을 보여 줍니다",
    rollLabel: "탭뷰로 맞춘 화면 예시 7가지. 마우스를 올리면 멈춥니다.",
    cards: [
      { t: "병원 예약 문자", d: "날짜와 시간이 먼저 눈에 들어오게, 크고 굵게." },
      { t: "은행 이체", d: "받는 분과 금액을 또렷하게. 잘못 읽을 걱정을 줄여요." },
      { t: "영양제 섭취 방법", d: "작게 적힌 섭취 방법을 읽기 편한 크기로." },
      { t: "약 봉투 복약 안내", d: "언제, 몇 번 먹는지 한눈에." },
      { t: "택배 문자", d: "도착 시간이 먼저 보이게." },
      { t: "관리비 고지서", d: "낼 금액과 마감일을 또렷하게." },
      { t: "가족 단톡방 공지", d: "모이는 날짜와 장소를 크게." },
    ],
  },
  ja: {
    pre: "設定メニューを探さなくても",
    words: ["病院のメッセージ", "銀行の振込", "サプリの説明", "お薬の袋", "宅配の通知", "管理費の明細", "家族のグループ"],
    mid: "の前で",
    post: "手が止まる瞬間が減ります",
    tagFit: "TapViewで最適化中",
    tagOrig: "もとの画面",
    hold: "長押しでもとの画面",
    holdKey: "押している間、もとの画面を表示します",
    rollLabel: "TapViewで合わせた画面の例7つ。マウスを重ねると止まります。",
    cards: [
      { t: "病院の予約メッセージ", d: "日付と時間が先に目に入るように、大きく太く。" },
      { t: "銀行の振込", d: "受取人と金額をくっきり。読み間違いを防ぎます。" },
      { t: "サプリの飲み方", d: "小さく書かれた飲み方を、読みやすい大きさで。" },
      { t: "お薬の飲み方", d: "いつ、何回飲むのかがひと目で。" },
      { t: "宅配の通知", d: "届く時間が先に目に入るように。" },
      { t: "管理費の明細", d: "支払う金額と期限をくっきり。" },
      { t: "家族グループのお知らせ", d: "集まる日時と場所を大きく。" },
    ],
  },
} as const;

type Idx = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const IDX: Idx[] = [0, 1, 2, 3, 4, 5, 6];

/** 카드 하나: 기본은 탭뷰로 맞춘 화면, 누르고 있는 동안만 원래 화면 */
function HoldCard({ i, t, lang }: { i: Idx; lang: "ko" | "ja"; t: (typeof T)["ko"] | (typeof T)["ja"] }) {
  const [orig, setOrig] = useState(false);
  const scr = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scr.current!;
    const set = () => el.style.setProperty("--k", String(el.clientWidth / 360));
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const on = () => setOrig(true);
  const off = () => setOrig(false);
  return (
    <div className="cmp-item">
      <div
        role="button"
        tabIndex={0}
        className={`cmp-card ${orig ? "orig" : ""}`}
        aria-pressed={orig}
        aria-label={`${t.cards[i].t} — ${t.holdKey}`}
        onPointerDown={on}
        onPointerUp={off}
        onPointerLeave={off}
        onPointerCancel={off}
        onKeyDown={(e) => {
          if (e.key !== " " && e.key !== "Enter") return;
          e.preventDefault(); // 스페이스로 페이지가 내려가지 않게
          on();
        }}
        onKeyUp={off}
        onBlur={off}
        onFocus={(e) => {
          // 키보드로 들어오면 흐름이 멈추고 옆으로 넘기는 줄이 된다(CSS). 들어온 카드를 화면 안으로
          const el = e.currentTarget;
          if (!el.matches(":focus-visible")) return;
          window.setTimeout(() => el.scrollIntoView({ block: "nearest", inline: "center" }), 0);
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span className="cmp-tag">
          {!orig && <i aria-hidden />}
          {orig ? t.tagOrig : t.tagFit}
        </span>
        <span className="cmp-hold">{t.hold}</span>
        <div ref={scr} className="cmp-scr" style={{ ["--f" as string]: orig ? 0 : 1 } as CSSProperties}>
          <AppScreens lang={lang} only={i} fitted={!orig} />
        </div>
      </div>
      <div className="cmp-body">
        <h3>{t.cards[i].t}</h3>
        <p>{t.cards[i].d}</p>
      </div>
    </div>
  );
}

/**
 * 장면 4: 큰 문장 + 돌아가는 단어 + 비교 카드 7장이 천천히 흐른다.
 * 마우스를 올리거나 카드를 누르고 있으면 멈추고, 움직임 줄이기면 옆으로 넘겨 보는 줄로 바뀐다.
 * 같은 줄을 두 번 이어 붙여 끊김 없이 돌고, 두 번째 줄은 inert(읽기·초점 제외).
 */
export default function CompareCards({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  return (
    <section id="compare" className="sec" aria-labelledby="cmp-title">
      <div className="sec-in">
        <h2 id="cmp-title" className="sec-title text-center" data-rv>
          {t.pre}
          <br />
          <RotatingWord words={t.words} className="rw--hl" />
          {lang === "ko" ? " " : ""}
          {t.mid}
          <br />
          {t.post}
        </h2>
      </div>
      <div className="cmp-roll" role="group" aria-label={t.rollLabel} data-rv>
        <div className="cmp-track">
          <div className="cmp-set">
            {IDX.map((i) => (
              <HoldCard key={i} i={i} t={t} lang={lang} />
            ))}
          </div>
          <div className="cmp-set" aria-hidden inert>
            {IDX.map((i) => (
              <HoldCard key={i} i={i} t={t} lang={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
