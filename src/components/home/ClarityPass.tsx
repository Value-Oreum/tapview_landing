"use client";

import { useEffect, useRef } from "react";
import "./home.css";

type Card = { app: string; who: string; key: string; sub: string; tone: string };

const T: Record<"ko" | "ja", { title: [string, string]; lead: string; steps: [string, string, string]; chip: string; foot: string; aria: string; cards: Card[] }> = {
  ko: {
    title: ["어떤 앱의 글자든,", "탭뷰 화면을 지나면 선명하게"],
    lead: "문자·은행·약 봉투·뉴스까지. 같은 글자도 탭뷰 화면 안에서는 내 눈에 맞춘 크기·굵기·대비로 보여요.",
    steps: ["원래 화면", "탭뷰로 최적화한 화면", "탭뷰 밖 화면"],
    chip: "탭뷰로 최적화 중",
    foot: "내 화면 설정 적용",
    aria: "여러 앱의 화면 카드가 왼쪽에서 오른쪽으로 지나갑니다. 가운데 탭뷰 휴대폰 화면 안에서만 크고 선명하게 보이고, 화면을 벗어나면 다시 작고 흐려집니다.",
    cards: [
      { app: "문자", who: "새봄내과의원", key: "12월 3일(수) 오전 10:30 진료 예약", sub: "본관 2층 내과 · 신분증 지참", tone: "#5e9f74" },
      { app: "은행", who: "이체 확인", key: "김하늘님께 500,000원", sub: "새봄은행 110-482-093617", tone: "#3f7fb8" },
      { app: "약국", who: "새봄약국 복약 안내", key: "식후 30분, 하루 3번", sub: "아침·점심·저녁 1포씩", tone: "#c0793a" },
      { app: "쇼핑", who: "비타민D·마그네슘", key: "1일 1회, 1회 2정", sub: "물과 함께 섭취하세요", tone: "#8a6bb8" },
      { app: "뉴스", who: "오늘의 소식", key: "내일 아침 영하 5도, 빙판길 조심", sub: "출근길 버스 배차 간격 늘어요", tone: "#d0504a" },
      { app: "택배", who: "새봄택배", key: "오늘 14~16시 도착 예정", sub: "집에 안 계시면 문 앞에", tone: "#c49a1c" },
      { app: "단톡방", who: "우리 가족 공지", key: "토요일 12시, 엄마 생신 모임", sub: "새봄식당 2층", tone: "#2d8a6a" },
      { app: "관리비", who: "11월분 관리비", key: "187,400원, 12월 25일까지", sub: "자동이체 미신청 세대", tone: "#6b7a86" },
    ],
  },
  ja: {
    title: ["どのアプリの文字も、", "TapViewの画面を通るとくっきり"],
    lead: "メッセージ、銀行、お薬の袋、ニュースまで。同じ文字も、TapViewの画面の中では自分の目に合わせた大きさ・太さ・コントラストで表示されます。",
    steps: ["もとの画面", "TapViewで最適化した画面", "TapViewの外の画面"],
    chip: "TapViewで最適化中",
    foot: "自分の画面設定を適用",
    aria: "いろいろなアプリの画面カードが左から右へ流れます。中央のTapViewのスマートフォン画面の中でだけ大きくくっきり見え、画面の外では小さくぼやけます。",
    cards: [
      { app: "メッセージ", who: "はるの内科クリニック", key: "12月3日(水) 午前10:30 ご予約", sub: "本館2階 内科・保険証持参", tone: "#5e9f74" },
      { app: "銀行", who: "振込の確認", key: "山田 花子様へ 50,000円", sub: "はるの銀行 普通 1234567", tone: "#3f7fb8" },
      { app: "薬局", who: "はるの薬局", key: "食後30分、1日3回", sub: "朝・昼・夕 1包ずつ", tone: "#c0793a" },
      { app: "通販", who: "ビタミンD・マグネシウム", key: "1日1回、2粒", sub: "水と一緒にどうぞ", tone: "#8a6bb8" },
      { app: "ニュース", who: "今日のニュース", key: "明朝は氷点下5度、路面凍結に注意", sub: "バスの本数が減ります", tone: "#d0504a" },
      { app: "宅配", who: "はるの宅配", key: "本日14〜16時にお届け予定", sub: "ご不在時は玄関前に", tone: "#c49a1c" },
      { app: "グループ", who: "家族のお知らせ", key: "土曜12時、母の誕生日会", sub: "はるの食堂 2階", tone: "#2d8a6a" },
      { app: "管理費", who: "11月分 管理費", key: "18,740円、12月25日まで", sub: "口座振替の未登録世帯", tone: "#6b7a86" },
    ],
  },
};

function Cards({ cards }: { cards: Card[] }) {
  return (
    <>
      {cards.map((c) => (
        <div key={c.who} className="pc">
          <p className="pc-app">
            <i style={{ background: c.tone }} />
            {c.app}
          </p>
          <p className="pc-who">{c.who}</p>
          <p className="pc-key">{c.key}</p>
          <p className="pc-sub">{c.sub}</p>
          <span className="pc-bar" />
          <span className="pc-bar short" />
        </div>
      ))}
    </>
  );
}

/**
 * 장면 3: 여러 앱의 카드가 가운데 휴대폰을 지나간다. 휴대폰(탭뷰) 화면 안에서만 크고 선명하게.
 * 같은 줄을 두 번 그린다 — 바깥 줄은 흐리게, 안쪽 줄은 휴대폰 화면 모양으로 잘라 선명하게. 두 줄은 같은 애니메이션이라 늘 겹친다.
 * 화면 밖에 있을 때와 마우스를 올렸을 때는 멈추고, 움직임 줄이기면 멈춘 한 장면으로.
 */
export default function ClarityPass({ lang = "ko" }: { lang?: "ko" | "ja" }) {
  const t = T[lang];
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current!;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("on", e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="pass" className="sec pass-sec" aria-labelledby="pass-title">
      <div className="sec-in text-center">
        <h2 id="pass-title" className="sec-title" data-rv>
          {t.title[0]}
          <br />
          <span className="text-forest">{t.title[1]}</span>
        </h2>
        <p className="sec-lead mx-auto" data-rv style={{ ["--d" as string]: 1 }}>
          {t.lead}
        </p>
        <ol className="pass-steps" aria-hidden data-rv style={{ ["--d" as string]: 2 }}>
          {t.steps.map((s, i) => (
            <li key={s} className={i === 1 ? "on" : ""}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div ref={stage} className="pass" role="img" aria-label={t.aria}>
        <div className="pass-track pass-blur" aria-hidden>
          <Cards cards={t.cards} />
          <Cards cards={t.cards} />
        </div>
        <div className="pass-win" aria-hidden>
          <div className="pass-track pass-clear">
            <Cards cards={t.cards} />
            <Cards cards={t.cards} />
          </div>
          <div className="pass-head">
            <img src="/brand/logo-green.webp" alt="" width={400} height={139} />
            <span>{t.chip}</span>
          </div>
          <p className="pass-foot">
            <b aria-hidden>✓</b> {t.foot}
          </p>
        </div>
        <img className="pass-phone" src="/hero/phone-crop.webp" alt="" width={640} height={1295} aria-hidden draggable={false} />
      </div>
    </section>
  );
}
