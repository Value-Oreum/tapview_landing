"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePrefs } from "@/components/providers/PrefsProvider";

type Msg = { who: string; text: string; stop?: 0 | 1 };
type Fit = { src: string; big: [string, string]; small: string };

const T: Record<"ko" | "ja", { title: string; day: string; msgs: Msg[]; fits: [Fit, Fit]; chip: string; done: string; scroll: string; pause: string }> = {
  ko: {
    title: "문자",
    day: "12월 1일 월요일",
    msgs: [
      { who: "새봄마트", text: "[Web발신] (광고) 주말 과일 할인 안내. 사과·귤 최대 30% 할인" },
      { who: "새봄약국", text: "[새봄약국] 처방약이 준비되었습니다. 오늘 오후 6시까지 찾아가세요." },
      { who: "새봄내과의원", text: "[새봄내과의원] 진료 예약 안내 12월 3일(수) 오전 10:30 본관 2층 내과. 신분증을 챙겨 오세요.", stop: 0 },
      { who: "새봄은행", text: "[새봄은행] 김하늘님 입금 500,000원. 잔액 1,284,000원" },
      { who: "관리사무소", text: "[관리사무소] 12월 5일(금) 10~12시 단수 예정입니다. 미리 물을 받아 두세요.", stop: 1 },
      { who: "새봄택배", text: "[새봄택배] 오늘 14~16시 도착 예정. 집에 안 계시면 문 앞에 둘게요." },
      { who: "새봄도서관", text: "[새봄도서관] 대출 도서 반납일은 12월 8일입니다." },
    ],
    fits: [
      { src: "새봄내과의원 · 진료 예약", big: ["12월 3일(수)", "오전 10:30"], small: "본관 2층 내과 · 신분증 지참" },
      { src: "관리사무소 · 단수 안내", big: ["12월 5일(금)", "10~12시 단수"], small: "미리 물을 받아 두세요" },
    ],
    chip: "탭뷰로 최적화 중",
    done: "내 눈에 맞췄어요",
    scroll: "스크롤하는 동안 · 원래 화면",
    pause: "읽으려고 멈추면 · 탭뷰가 맞춰요",
  },
  ja: {
    title: "メッセージ",
    day: "12月1日 月曜日",
    msgs: [
      { who: "はるのマート", text: "【広告】週末のフルーツセール。りんご・みかん最大30%オフ" },
      { who: "はるの薬局", text: "【はるの薬局】お薬の準備ができました。本日18時までにお受け取りください。" },
      { who: "はるの内科クリニック", text: "【はるの内科クリニック】ご予約のお知らせ 12月3日(水) 午前10:30 本館2階 内科。保険証をお持ちください。", stop: 0 },
      { who: "はるの銀行", text: "【はるの銀行】山田 花子様 入金 50,000円。残高 128,400円" },
      { who: "管理事務所", text: "【管理事務所】12月5日(金) 10〜12時に断水の予定です。事前に水をためておいてください。", stop: 1 },
      { who: "はるの宅配", text: "【はるの宅配】本日14〜16時にお届け予定。ご不在時は玄関前に置きます。" },
      { who: "はるの図書館", text: "【はるの図書館】貸出中の本の返却日は12月8日です。" },
    ],
    fits: [
      { src: "はるの内科クリニック・ご予約", big: ["12月3日(水)", "午前10:30"], small: "本館2階 内科・保険証持参" },
      { src: "管理事務所・断水のお知らせ", big: ["12月5日(金)", "10〜12時 断水"], small: "事前に水をためておいてください" },
    ],
    chip: "TapViewで最適化中",
    done: "目に合わせました",
    scroll: "スクロール中・もとの画面",
    pause: "読もうと止まると・TapViewが合わせます",
  },
};

/**
 * 사용법 2 '읽으려고 멈추면, 그때 맞춥니다'를 움직이는 화면으로 보여 준다.
 * 문자 목록이 스크롤되다 멈추면 그 문자가 탭뷰 카드(얇은 선 하나)로 크게 뜨고, 다시 스크롤하면 사라진다.
 * 화면에 보일 때만 돌고, 움직임 줄이기면 '멈춰서 맞춘' 한 장면으로 둔다.
 */
export default function PauseDemo({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  const root = useRef<HTMLDivElement>(null);
  const { reduceMotion } = usePrefs();

  useEffect(() => {
    const el = root.current!;
    const list = el.querySelector<HTMLElement>(".pd-list")!;
    const stops = [0, 1].map((n) => el.querySelector<HTMLElement>(`[data-stop="${n}"]`)!);
    const cards = [0, 1].map((n) => el.querySelector<HTMLElement>(`[data-fit="${n}"]`)!);
    const state = el.querySelector<HTMLElement>(".pd-state")!;
    const TOP = 150; // 멈춘 문자가 오는 높이 (360dp 화면 기준)
    const y = (n: number) => -Math.max(0, stops[n].offsetTop - TOP);
    const mark = (p: boolean) => () => state.classList.toggle("pause", p);

    if (reduceMotion) {
      gsap.set(list, { y: y(0) });
      gsap.set(cards[1], { autoAlpha: 0 });
      gsap.set(cards[0], { autoAlpha: 1, scale: 1 });
      state.classList.add("pause");
      return;
    }

    gsap.set(cards, { autoAlpha: 0, scale: 0.94 });
    const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power2.inOut" } });
    tl.call(mark(false))
      .to(list, { y: y(0), duration: 1.8 }, "+=0.6")
      .call(mark(true))
      .to(cards[0], { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out" }, "+=0.35")
      .to(cards[0], { autoAlpha: 0, scale: 0.96, duration: 0.3 }, "+=2.4")
      .call(mark(false))
      .to(list, { y: y(1), duration: 1.4 })
      .call(mark(true))
      .to(cards[1], { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out" }, "+=0.35")
      .to(cards[1], { autoAlpha: 0, scale: 0.96, duration: 0.3 }, "+=2.4")
      .call(mark(false))
      .to(list, { y: 0, duration: 1.2 });

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.3 });
    io.observe(el);
    return () => {
      io.disconnect();
      tl.kill();
    };
  }, [lang, reduceMotion]);

  return (
    <div ref={root} className="tv-ui pd">
      <div className="app on pd-app">
        <div className="sbar">
          <span>8:42</span>
          <span className="ic">76%</span>
        </div>
        <div className="abar">
          <svg viewBox="0 0 24 24">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          <b>{t.title}</b>
          <span className="sp" />
        </div>
        <div className="pd-view">
          <div className="pd-list">
            <p className="day">{t.day}</p>
            {t.msgs.map((m) => (
              <div key={m.who} className="pd-msg" data-stop={m.stop}>
                <p className="pd-who">{m.who}</p>
                <p className="pd-bub">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {t.fits.map((f, n) => (
        <div key={f.src} className="pd-card" data-fit={n}>
          <span className="pd-chip">
            <i />
            {t.chip}
          </span>
          <p className="pd-src">{f.src}</p>
          <p className="pd-big">
            {f.big[0]}
            <br />
            {f.big[1]}
          </p>
          <p className="pd-small">{f.small}</p>
          <p className="pd-done">✓ {t.done}</p>
        </div>
      ))}
      <div className="pd-state">
        <span className="s1">{t.scroll}</span>
        <span className="s2">{t.pause}</span>
      </div>
    </div>
  );
}
