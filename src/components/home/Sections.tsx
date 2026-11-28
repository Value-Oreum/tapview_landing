import PillButton from "@/components/kit/PillButton";
import Marquee from "@/components/kit/Marquee";
import { FAQ_COPY } from "@/lib/faq";
import { COFFEE_GOAL, COFFEE_PRIZE } from "@/lib/event";
import { PRIMARY, type Lang } from "@/lib/i18n";
import "./home.css";

const br = (s: string) =>
  s.split("\n").map((line, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {line}
    </span>
  ));

/* ───────── 장면 7: 기관 (토스 '비즈니스' 대시보드 + 흐르는 띠) ───────── */
const ORG = {
  title: "복지관 교실에서 먼저,\n10분이면 함께 맞춰요",
  lead: "대표가 사회복지사라서, 가장 먼저 만나는 곳은 복지관이에요. 스마트폰 교실에서 강사·사회복지사와 함께 설치하고, 집에서는 혼자 매일 써요.",
  offer: {
    chip: "복지관 사전 사용 예약 받는 중",
    big: ["지금 예약한 복지관은 ", "1년 동안 무료"],
    d: "스마트폰 교실에서 함께 설치하고, 복지관 전용 관리자 화면까지 1년 동안 무료로 써요. 정식 출시 전에 먼저 시작해요.",
    cta: "복지관 사전 사용 예약",
  },
  steps: ["사전 사용 예약", "강사 QR로 설치", "1년 무료로 시작", "편한 그림 2~3번 탭", "내 화면 완성"],
  adminTitle: "복지관 전용 관리자 화면을 드려요",
  shotAlt: "복지관 관리자 화면 — 이용권을 한 번에 발급하고 코드를 나눠 주는 화면 (개발 중인 디자인)",
  features: [
    { t: "누가 어디까지 했는지 한눈에", d: "설치를 마쳤는지, 내 화면을 완성했는지, 일주일 뒤에도 잘 쓰고 계신지 한 화면에서 확인해요." },
    { t: "도움이 필요한 분만 골라서", d: "설치나 설정에서 막힌 분만 따로 보여 드려서, 사회복지사 한 사람이 많은 분을 챙길 수 있어요." },
    { t: "수업 진행과 실적 보고까지", d: "수업 때 강사 화면에 QR과 진행 순서를 띄우고, 사업 실적 보고에 쓰는 이용 리포트를 만들어 드려요." },
  ],
  consent: "원격으로 다시 맞추기는 본인이 동의했을 때만 해요.",
  status: "협약 추진 중",
  statusLine: "성남·대구·충남권 복지관과 협약을 추진하고 있어요.",
  partners: [
    "(주)뉴로아시스 업무협약 — 복지관·요양시설 현장 실증 (2026.11)",
    "대구보건대학교 안경광학과 — 화면 가독성 설계 자문 협력 (2026.11)",
  ],
  cta: "기관 도입 문의",
};

export function OrgSection() {
  return (
    <section id="org" className="sec" aria-labelledby="org-title">
      <div className="sec-in">
        <h2 id="org-title" className="sec-title" data-rv>
          {br(ORG.title)}
        </h2>
        <p className="sec-lead" data-rv style={{ ["--d" as string]: 1 }}>
          {ORG.lead}
        </p>

        <div className="org-offer on-dark" data-rv style={{ ["--d" as string]: 2 }}>
          <div>
            <span className="org-offer-chip">
              <i aria-hidden />
              {ORG.offer.chip}
            </span>
            <p className="org-offer-big">
              {ORG.offer.big[0]}
              <em>{ORG.offer.big[1]}</em>
            </p>
            <p className="org-offer-d">{ORG.offer.d}</p>
          </div>
          <div className="shrink-0">
            <PillButton href="/reserve?type=org" label={ORG.offer.cta} tone="white" />
          </div>
        </div>

        <div className="mt-10" data-rv style={{ ["--d" as string]: 3 }}>
          <Marquee label="복지관에서 함께 맞추는 순서" speed={36}>
            {ORG.steps.map((s, i) => (
              <span key={s} className="chip-s">
                <em>{i + 1}</em>
                {s}
              </span>
            ))}
          </Marquee>
        </div>
        <div className="mt-[clamp(56px,8vh,96px)] grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
          <div data-rv>
            <h3 className="text-[clamp(1.625rem,2.4vw,2.25rem)] leading-[1.3] font-extrabold tracking-[-0.035em]">{ORG.adminTitle}</h3>
            <ul className="mt-8 grid gap-7">
              {ORG.features.map((f) => (
                <li key={f.t}>
                  <p className="text-[1.25rem] font-bold tracking-[-0.02em]">{f.t}</p>
                  <p className="mt-2 text-[1.0625rem] leading-[1.7] text-sub">{f.d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] text-sub">{ORG.consent}</p>
          </div>
          <figure className="org-shot" data-rv style={{ ["--d" as string]: 1 }}>
            <img src="/home/admin-codes.webp" alt={ORG.shotAlt} width={1600} height={1125} loading="lazy" />
          </figure>
        </div>

        <div className="mt-14 flex flex-col gap-8 rounded-[28px] border border-line p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between" data-rv>
          <div>
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-[0.875rem] font-bold text-forest shadow-[inset_0_0_0_1px_var(--color-line)]">
              {ORG.status}
            </span>
            <p className="mt-4 text-[1.375rem] leading-[1.45] font-bold tracking-[-0.02em]">{ORG.statusLine}</p>
            <ul className="mt-4 grid gap-1.5 text-[1rem] text-sub">
              {ORG.partners.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="shrink-0">
            <PillButton href="/contact" label={ORG.cta} tone="soft" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 장면 8: 가격 · 혜택 ───────── */
const PRICE = {
  title: "연 9,900원 하나.\n기본 기능을 쪼개 팔지 않아요",
  lead: "7일 동안 무료로 써 보고 결정하세요. 매달 빠져나가지 않고 1년에 한 번 결제해요.",
  facts: ["7일 무료 체험", "1년에 한 번 결제 (매달 빠져나가지 않아요)", "체험이 끝나도 자동 결제 없음", "읽기 기본 기능은 무료에서도 막지 않아요"],
  cards: [
    {
      tag: "사전 예약",
      name: "첫 눈도장",
      big: ["출시 후 ", "첫 1년 무료"],
      d: "본인과 가족 2명까지. 지금 예약하고 출시 소식을 가장 먼저 받으세요.",
      cta: "첫 눈도장 찍기",
      href: "/reserve",
      tone: "forest" as const,
    },
    {
      tag: "체험단",
      name: "평생 눈도장",
      big: ["함께 만들면 ", "평생 무료"],
      d: "본인과 가족 2명까지. 출시 전에 먼저 써 보고 의견을 주시는 체험단을 모집해요.",
      cta: "체험단도 함께 신청",
      href: "/reserve?beta=1",
      tone: "soft" as const,
    },
  ],
  invite: `친구 초대 이벤트 · 첫 눈도장을 찍으면 받는 내 링크로 ${COFFEE_GOAL}명이 함께 찍으면, ${COFFEE_PRIZE}을 보내 드려요.`,
  fine: "평생 눈도장은 체험단으로 선발되어 정해진 기간 동안 사용하고 의견을 마친 탭뷰어가 대상입니다. 혜택은 출시 때 신청하신 이메일과 문자로 안내합니다.",
};

export function PriceSection() {
  return (
    <section id="price" className="sec sec--soft" aria-labelledby="price-title">
      <div className="sec-in">
        <h2 id="price-title" className="sec-title" data-rv>
          {br(PRICE.title)}
        </h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start">
          <p className="sec-lead !mt-0" data-rv style={{ ["--d" as string]: 1 }}>
            {PRICE.lead}
          </p>
          <ul className="grid gap-3" data-rv style={{ ["--d" as string]: 2 }}>
            {PRICE.facts.map((f) => (
              <li key={f} className="flex items-center gap-3 text-[1.125rem] font-semibold">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-white" aria-hidden>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {PRICE.cards.map((c, i) => (
            <article key={c.name} className="flex flex-col rounded-[28px] bg-white p-8 sm:p-10" data-rv style={{ ["--d" as string]: i }}>
              <p className="text-[0.9375rem] font-bold text-forest">{c.tag}</p>
              <h3 className="mt-2 text-[1.75rem] font-extrabold tracking-[-0.03em]">{c.name}</h3>
              <p className="mt-6 text-[clamp(1.75rem,2.6vw,2.375rem)] leading-[1.25] font-extrabold tracking-[-0.035em]">
                {c.big[0]}
                <span className="text-forest">{c.big[1]}</span>
              </p>
              <p className="mt-3 text-[1.0625rem] leading-[1.7] text-sub">{c.d}</p>
              <div className="mt-auto pt-8">
                <PillButton href={c.href} label={c.cta} tone={c.tone} />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 rounded-2xl bg-white px-6 py-4 text-[1rem] leading-[1.6] font-semibold" data-rv>
          {PRICE.invite}
        </p>
        <p className="mt-4 text-[0.875rem] leading-[1.7] text-sub">{PRICE.fine}</p>
      </div>
    </section>
  );
}

/* ───────── 장면 9: 로드맵 ───────── */
const ROAD = {
  title: "한국에서 시작해,\n세계로",
  lead: "한국에서 먼저 출시하고, 일본과 유럽으로 넓혀 가요.",
  stops: [
    { k: "지금", when: "개발 · 내부 테스트", d: "최종 화면 디자인 45개를 확정했고(2026.11.17), 안드로이드 앱을 만들어 내부 테스트 중이에요." },
    { k: "한국", when: "2027년 6월 정식 출시 예정", d: "복지관과 함께 시작해, 전국으로." },
    { k: "일본", when: "2028년 하반기 출시 예상", d: "가장 가까운 초고령 사회로." },
    { k: "유럽", when: "2029년 이후 진출 예상", d: "읽기가 불편한 곳이라면 어디든." },
  ],
  note: "일정은 현재 계획 기준의 예상이며, 개발·제휴 상황에 따라 바뀔 수 있어요.",
};

export function RoadmapCards() {
  return (
    <section id="roadmap" className="sec" aria-labelledby="road-title">
      <div className="sec-in">
        <h2 id="road-title" className="sec-title" data-rv>
          {br(ROAD.title)}
        </h2>
        <p className="sec-lead" data-rv style={{ ["--d" as string]: 1 }}>
          {ROAD.lead}
        </p>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROAD.stops.map((s, i) => (
            <li
              key={s.k}
              className={`flex min-h-[260px] flex-col rounded-[28px] p-7 ${i === 0 ? "bg-forest text-white" : "bg-soft"}`}
              data-rv
              style={{ ["--d" as string]: i }}
            >
              <span className={`text-[0.9375rem] font-bold ${i === 0 ? "text-mint" : "text-forest"}`}>{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-auto text-[2rem] font-extrabold tracking-[-0.04em]">{s.k}</p>
              <p className={`mt-1 text-[1rem] font-semibold ${i === 0 ? "text-white/80" : "text-fg"}`}>{s.when}</p>
              <p className={`mt-3 text-[1rem] leading-[1.6] ${i === 0 ? "text-white/72" : "text-sub"}`}>{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[0.875rem] text-sub">{ROAD.note}</p>
      </div>
    </section>
  );
}

/* ───────── 장면 10: 팀 · FAQ ───────── */
const TEAM = {
  title: "보는 불편을,\n가장 가까이에서 본 사람들",
  team: [
    { role: "현장 · 대표", line: "대신 읽어 드리던 사람이,\n이제 혼자 읽게 만듭니다.", career: "사회복지사 · 복지관 현장 경험", does: "현장의 눈으로 화면을 설계하고, 복지관의 문을 엽니다." },
    { role: "개발", line: "현장에서 나온 불편을,\n가장 빠르게 화면으로.", career: "AX 프로덕트 빌더 · 일본 IT 개발·사업PM 15년", does: "AI로 빠르게 만들어 안드로이드 앱으로 완성하고, 일본 빌드·현지화까지 맡습니다." },
    { role: "그로스", line: "15년, 앱을\n사람들 손에 쥐여 준 경험.", career: "앱 그로스 마케팅 15년 이상", does: "실제 활성 지표를 보며 탭뷰어를 눈덩이처럼 늘립니다." },
    { role: "사업 확대", line: "좋은 화면은,\n국경을 넘습니다.", career: "IT 소프트웨어 유통·제휴 20년 · 일본 현지 사업", does: "20년 IT 소프트웨어 유통과 제휴 확대 경험, 일본 현지 사업 경력 전문가가 함께합니다." },
  ],
  close: "꼭 필요한 기능만 담아 누구나 쓰기 좋게 만들고,\n한국의 선명함을 세계로 수출하겠습니다.",
};

export function TeamSection() {
  return (
    <section id="team" className="sec !pb-0" aria-labelledby="team-title">
      <div className="sec-in">
        <h2 id="team-title" className="sec-title" data-rv>
          {br(TEAM.title)}
        </h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.team.map((m, i) => (
            <article key={m.role} className="flex flex-col rounded-[28px] bg-soft p-7" data-rv style={{ ["--d" as string]: i }}>
              <p className="text-[0.9375rem] font-bold text-forest">{m.role}</p>
              <p className="mt-4 text-[1.25rem] leading-[1.45] font-extrabold tracking-[-0.03em]">{br(m.line)}</p>
              <p className="mt-6 text-[0.9375rem] font-semibold">{m.career}</p>
              <p className="mt-2 text-[0.9375rem] leading-[1.65] text-sub">{m.does}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.55] font-bold tracking-[-0.02em]" data-rv>
          {br(TEAM.close)}
        </p>
      </div>
    </section>
  );
}

export function FaqBlock({ lang = "ko" }: { lang?: Lang }) {
  const t = FAQ_COPY[lang];
  return (
    <section id="faq" className="sec" aria-labelledby="faq-title">
      <div className="sec-in grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <h2 id="faq-title" className="sec-title" data-rv>
          {br(t.title)}
        </h2>
        <div className="divide-y divide-line border-y border-line" data-rv style={{ ["--d" as string]: 1 }}>
          {t.faq.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(1.125rem,1.6vw,1.3125rem)] font-bold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-soft text-[1.25rem] text-sub transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-7 text-[1.0625rem] leading-[1.75] text-sub">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 일본어: 초기 버전 체험단(테스터) 모집 (소프트 런칭) ───────── */
const TESTER = {
  title: "日本語の初期版を、\n一緒に育ててください",
  lead: "TapViewは韓国で開発中のアプリです。日本でのリリースの前に、日本語の初期版を使って感想を聞かせてくださるテスターを募集しています。",
  facts: ["初期版は無料でお使いいただけます", "Androidスマートフォンから始めます", "ご家族のかわりの応募もできます", "画面の内容は端末の外に送りません"],
  steps: [
    { t: "応募する", d: "メールアドレスと年代・機種を入力するだけ。1分で終わります。" },
    { t: "ご案内が届く", d: "日本語の初期版の準備ができしだい、機種や年代を考えて少人数ずつお選びし、メールでご連絡します。" },
    { t: "ふだんどおりに使う", d: "1〜4週間ふだんどおりに使って、読みにくかった場面を短いアンケートで教えてください。" },
  ],
  road: [
    { k: "いま", v: "韓国でAndroidアプリを開発・社内テスト中" },
    { k: "韓国", v: "2027年6月 リリース予定" },
    { k: "日本", v: "2028年下半期 リリース予定" },
  ],
  team: "チームには、日本でIT開発・事業に15年以上携わってきたメンバーがいます。",
  note: "日程は現在の計画にもとづく予定で、開発や提携の状況によって変わることがあります。",
  cta: "テスターに応募する",
  ctaSub: "1分で完了",
  partner: "提携・導入のご相談",
};

export function TesterSection() {
  return (
    <section id="tester" className="sec" aria-labelledby="tester-title">
      <div className="sec-in">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <h2 id="tester-title" className="sec-title" data-rv>
              {br(TESTER.title)}
            </h2>
            <p className="sec-lead" data-rv style={{ ["--d" as string]: 1 }}>
              {TESTER.lead}
            </p>
          </div>
          <ul className="grid gap-3" data-rv style={{ ["--d" as string]: 2 }}>
            {TESTER.facts.map((f) => (
              <li key={f} className="flex items-center gap-3 text-[1.125rem] font-semibold">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-white" aria-hidden>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {TESTER.steps.map((s, i) => (
            <li key={s.t} className="flex flex-col rounded-[28px] bg-soft p-8" data-rv style={{ ["--d" as string]: i }}>
              <span className="text-[0.9375rem] font-bold text-forest">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-6 text-[1.5rem] font-extrabold tracking-[-0.02em]">{s.t}</p>
              <p className="mt-3 text-[1.0625rem] leading-[1.7] text-sub">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-5 grid gap-8 on-dark rounded-[28px] bg-forest p-8 text-white sm:p-10 lg:grid-cols-[minmax(0,7fr)_auto] lg:items-center" data-rv>
          <div>
            <dl className="grid gap-4 sm:grid-cols-3">
              {TESTER.road.map((r) => (
                <div key={r.k}>
                  <dt className="text-[0.9375rem] font-bold text-mint">{r.k}</dt>
                  <dd className="mt-1 text-[1.125rem] leading-[1.5] font-semibold">{r.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[1rem] leading-[1.7] text-white/80">{TESTER.team}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:flex-col">
            <PillButton href={PRIMARY.ja} label={TESTER.cta} sub={TESTER.ctaSub} tone="white" />
            <PillButton href="/ja/notify?type=partner" label={TESTER.partner} tone="ghost-dark" />
          </div>
        </div>
        <p className="mt-4 text-[0.875rem] text-sub">{TESTER.note}</p>
      </div>
    </section>
  );
}

/* ───────── 마지막 한 줄 ───────── */
const CLOSE = {
  ko: { line: "선명하게 보이면, 탭.", a: "사전 예약하기", aSub: "출시 후 1년 무료", b: "복지관 사전 사용 예약", bHref: "/reserve?type=org" },
  ja: { line: "くっきり見えたら、タップ。", a: "テスターに応募する", aSub: "初期版を無料で", b: "提携のご相談", bHref: "/ja/notify?type=partner" },
} as const;

export function ClosingCta({ lang = "ko" }: { lang?: Lang }) {
  const t = CLOSE[lang];
  return (
    <section className="sec text-center" aria-label={t.line}>
      <div className="sec-in">
        <p className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.1] font-extrabold tracking-[-0.05em]" data-rv>
          {t.line}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-rv style={{ ["--d" as string]: 1 }}>
          <PillButton href={PRIMARY[lang]} label={t.a} sub={t.aSub} tone="forest" />
          <PillButton href={t.bHref} label={t.b} tone="soft" />
        </div>
      </div>
    </section>
  );
}
