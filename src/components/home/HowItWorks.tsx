"use client";

import { useEffect, useRef, useState } from "react";
import PillButton from "@/components/kit/PillButton";
import PhoneShell from "./PhoneShell";
import PauseDemo from "./PauseDemo";
import "./home.css";

const T = {
  ko: {
    title: ["한 번 맞추면,", "매일 알아서"],
    lead: "숫자를 고르는 대신 화면을 고르고, 그다음은 탭뷰가 조용히 맞춰 줘요.",
    note: "",
    items: [
      {
        t: "숫자 대신, 화면을 고릅니다",
        d: "휴대폰 설정은 '글자 크기 3단계' 같은 숫자를 고르게 해요. 탭뷰는 두 화면을 보여 주고 더 편하게 보이는 쪽만 누르게 해요.",
        img: "/home/scr-compare.webp",
        alt: "두 화면 중 더 편하게 보이는 쪽을 누르는 탭뷰 화면",
        cta: { label: "직접 해 보기", href: "#try" },
      },
      {
        t: "읽으려고 멈추면, 그때 맞춥니다",
        d: "스크롤하는 동안은 원래 화면 그대로예요. 읽으려고 손을 멈추면 그 글자가 탭뷰 카드로 크게 떠오르고, 다시 스크롤하면 사라져요.",
        img: "/home/scr-pause.webp",
        alt: "병원 예약 문자 위에 내 눈에 맞춘 카드가 뜬 탭뷰 화면",
        cta: { label: "어떻게 맞추나요", href: "#tech" },
      },
      {
        t: "상황마다 저장해 두고 한 번에",
        d: "안경 벗고 읽을 때, 밖에서, 자기 전. 상황마다 맞춘 화면을 저장해 두고 위젯 한 번으로 불러와요.",
        img: "/home/scr-saved.webp",
        alt: "안경 벗고 읽기, 평소, 독서, 휴식으로 저장한 화면 목록",
        cta: null,
      },
      {
        t: "가족이 함께 맞춰요",
        d: "멀리 사는 부모님 화면을 자녀가 다시 맞춰 드릴 수 있어요(본인이 동의했을 때만). 이용권을 대신 결제하거나 선물할 수도 있어요.",
        img: "/home/scr-family.webp",
        alt: "가족이 엄마 화면의 글자 크기와 굵기를 맞춰 보내는 탭뷰 화면",
        cta: { label: "가족 대신 신청", href: "/reserve?type=family" },
      },
    ],
  },
  ja: {
    title: ["一度合わせれば、", "毎日おまかせ"],
    lead: "数字を選ぶかわりに画面を選ぶだけ。あとはTapViewが静かに合わせます。",
    note: "※ 画面は開発中の韓国語版です。日本語版はテスターの皆さんと一緒に仕上げていきます。",
    items: [
      {
        t: "数字ではなく、画面を選びます",
        d: "スマホの設定では「文字サイズ3段階」のような数字を選びます。TapViewは2つの画面を見せて、楽に見えるほうを押すだけです。",
        img: "/home/scr-compare.webp",
        alt: "2つの画面から楽に見えるほうを選ぶTapViewの画面",
        cta: { label: "試してみる", href: "#try" },
      },
      {
        t: "読もうと止まったら、そのとき合わせます",
        d: "スクロール中はもとの画面のまま。読もうと手を止めると、その文字がTapViewのカードで大きく表示され、またスクロールすると消えます。",
        img: "/home/scr-pause.webp",
        alt: "病院の予約メッセージの上に、目に合わせたカードが表示された画面",
        cta: { label: "しくみを見る", href: "#tech" },
      },
      {
        t: "場面ごとに保存して、ひと押しで",
        d: "メガネを外して読むとき、外出先で、寝る前に。場面ごとに合わせた画面を保存して、ウィジェットひと押しで呼び出せます。",
        img: "/home/scr-saved.webp",
        alt: "場面ごとに保存した画面の一覧",
        cta: null,
      },
      {
        t: "家族で一緒に合わせられます",
        d: "離れて暮らす親の画面を、子どもが合わせ直せます（本人が同意した場合のみ）。",
        img: "/home/scr-family.webp",
        alt: "家族が親の画面の文字サイズを合わせる画面",
        cta: null,
      },
    ],
  },
} as const;

/** 장면 3: 사용법 (토스 '내 자산' 목록처럼 — 왼쪽 글이 넘어가면 오른쪽 휴대폰 화면이 바뀜) */
export default function HowItWorks({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current!.querySelectorAll<HTMLElement>("[data-how]"));
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.how));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" className="sec" aria-labelledby="how-title">
      <div className="sec-in">
        <h2 id="how-title" className="sec-title" data-rv>
          {t.title[0]}
          <br />
          {t.title[1]}
        </h2>
        <p className="sec-lead" data-rv style={{ ["--d" as string]: 1 }}>
          {t.lead}
        </p>
        {t.note && <p className="mt-3 text-[0.9375rem] text-sub">{t.note}</p>}

        <div className="how-grid">
          <div ref={listRef}>
            {t.items.map((it, i) => (
              <article key={it.t} data-how={i} className={`how-item ${active === i ? "on" : ""}`}>
                <div className="how-mcard" aria-hidden>
                  <PhoneShell>
                    {i === 1 ? (
                      <div className="pd-wrap">
                        <PauseDemo lang={lang} />
                      </div>
                    ) : (
                      <img className="phone-img" src={it.img} alt="" loading="lazy" />
                    )}
                  </PhoneShell>
                </div>
                <span className="how-num" aria-hidden>
                  {i + 1}
                </span>
                <h3>{it.t}</h3>
                <p>{it.d}</p>
                {it.cta && (
                  <div>
                    <PillButton href={it.cta.href} label={it.cta.label} tone="soft" small data-offset="68" />
                  </div>
                )}
              </article>
            ))}
          </div>
          <div className="how-stage" aria-hidden>
            <div className="how-card">
              <PhoneShell>
                {t.items.map((it, i) =>
                  i === 1 ? (
                    <div key={it.img} className="pd-wrap" style={{ opacity: active === i ? 1 : 0 }}>
                      <PauseDemo lang={lang} />
                    </div>
                  ) : (
                    <img key={it.img} className="phone-img" src={it.img} alt="" loading="lazy" style={{ opacity: active === i ? 1 : 0 }} />
                  ),
                )}
              </PhoneShell>
            </div>
          </div>
        </div>
        {/* 화면 그림의 대체 글 (스크린리더) */}
        <ul className="sr-only">
          {t.items.map((it) => (
            <li key={it.alt}>{it.alt}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
