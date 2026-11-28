import type { CSSProperties, ReactNode } from "react";

/**
 * 휴대폰 속 앱 화면 (실제 안드로이드 360dp 기준으로 그린 HTML).
 * 0 병원 문자 · 1 이체 · 2 영양제는 탭 체험에도 쓰고, 3 약 봉투 · 4 택배 문자 · 5 관리비 · 6 가족 단톡방은 비교 카드에만 쓴다.
 * --f: 0 = 원래 화면(작고 흐림) → 1 = 내 눈에 맞춘 화면(크고 굵고 진함).
 * 병원·은행 이름은 가상(새봄 / はるの)이다. 일본어 페이지는 같은 화면을 일본어로 그린다.
 */
const C = {
  ko: {
    s0: { av: "새", name: "새봄내과의원", tel: "02-000-0000", day: "12월 1일 월요일", web: "[Web발신]", head: "[새봄내과의원] 진료 예약 안내", when: "12월 3일(수) 오전 10:30", where: "본관 2층 내과", prep: "준비: 신분증, 복용 중인 약", chg: "변경·취소: 02-000-0000", tm: "오전 8:10", input: "메시지 입력" },
    s1: { title: "이체", to: "받는 분", who: "김하늘", acct: "새봄은행 110-482-093617", amtL: "보낼 금액", amt: "500,000원", from: "출금 계좌", fromV: "새봄 123-45-678901", fee: "수수료", feeV: "면제", cta: "보내기" },
    s2: { title: "상품 정보", name: "데일리 비타민D·마그네슘 60정", price: "19,800원", was: "24,000원", how: "섭취 방법", dose: "1일 1회, 1회 2정", doseTail: "을 물과 함께 섭취하십시오.", fine: "섭취 시 주의사항: 특정 질환이 있거나 의약품을 복용하는 경우 전문가와 상담하십시오.", cart: "장바구니", buy: "구매하기" },
    s3: { time: "9:05", title: "복약 안내", who: "새봄약국 · 김하늘님", when: "아침·점심·저녁 식후 30분", dose: "하루 3번, 1포씩", rows: [["처방일", "12월 1일"], ["복용 기간", "5일"]], fine: "졸음이 올 수 있으니 운전은 피하세요." },
    s4: { time: "11:20", av: "택", name: "새봄택배", tel: "1588-0000", day: "12월 2일 화요일", head: "[새봄택배] 배송 안내", when: "오늘 14~16시 도착 예정", to: "받는 분: 김하늘", note: "집에 안 계시면 문 앞에 둘게요.", tm: "오전 11:20", input: "메시지 입력" },
    s5: { time: "19:40", title: "관리비", month: "11월분 관리비", amt: "187,400원", due: "납부 마감 12월 25일(목)", rows: [["일반관리비", "62,000원"], ["난방비", "81,300원"], ["전기료", "44,100원"]], cta: "납부하기" },
    s6: { time: "21:10", av: "가", name: "우리 가족", count: "4", tag: "공지", when: "토요일 12시, 엄마 생신 모임", where: "새봄식당 2층", from: "큰딸", reply: "다들 늦지 말고 와요", tm: "오후 9:10", input: "메시지 입력" },
  },
  ja: {
    s0: { av: "は", name: "はるの内科クリニック", tel: "03-0000-0000", day: "12月1日 月曜日", web: "", head: "【はるの内科クリニック】ご予約のお知らせ", when: "12月3日(水) 午前10:30", where: "本館2階 内科", prep: "お持ち物：保険証、お薬手帳", chg: "変更：03-0000-0000", tm: "午前8:10", input: "メッセージを入力" },
    s1: { title: "振込", to: "振込先", who: "山田 花子", acct: "はるの銀行 普通 1234567", amtL: "振込金額", amt: "50,000円", from: "出金口座", fromV: "はるの銀行 普通 7654321", fee: "手数料", feeV: "無料", cta: "振り込む" },
    s2: { title: "商品情報", name: "デイリー ビタミンD・マグネシウム 60粒", price: "1,980円", was: "2,400円", how: "お召し上がり方", dose: "1日1回、2粒", doseTail: "を水と一緒にお召し上がりください。", fine: "ご注意：持病のある方や薬を服用中の方は、専門家にご相談ください。", cart: "カートに入れる", buy: "購入する" },
    s3: { time: "9:05", title: "服薬のご案内", who: "はるの薬局・山田 花子様", when: "朝・昼・夕 食後30分", dose: "1日3回、1包ずつ", rows: [["処方日", "12月1日"], ["服用期間", "5日間"]], fine: "眠くなることがあるため、運転は避けてください。" },
    s4: { time: "11:20", av: "宅", name: "はるの宅配", tel: "0120-000-000", day: "12月2日 火曜日", head: "【はるの宅配】配達のお知らせ", when: "本日14〜16時にお届け予定", to: "お届け先：山田 花子様", note: "ご不在時は玄関前に置きます。", tm: "午前11:20", input: "メッセージを入力" },
    s5: { time: "19:40", title: "管理費", month: "11月分 管理費", amt: "18,740円", due: "お支払い期限 12月25日(木)", rows: [["管理費", "6,200円"], ["暖房費", "8,130円"], ["電気代", "4,410円"]], cta: "支払う" },
    s6: { time: "21:10", av: "家", name: "家族グループ", count: "4", tag: "お知らせ", when: "土曜12時、母の誕生日会", where: "はるの食堂 2階", from: "長女", reply: "みんな遅れないでね", tm: "午後9:10", input: "メッセージを入力" },
  },
} as const;

const k = (a: number, b: number): CSSProperties => ({ ["--a" as string]: `${a}px`, ["--b" as string]: `${b}px` });

const Nav = () => (
  <div className="nbar">
    <svg viewBox="0 0 24 24">
      <path d="M7 6v12M12 6v12M17 6v12" />
    </svg>
    <svg viewBox="0 0 24 24">
      <rect x="5" y="5" width="14" height="14" rx="4" />
    </svg>
    <svg viewBox="0 0 24 24">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  </div>
);

const Back = () => (
  <svg viewBox="0 0 24 24">
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export default function AppScreens({
  fitted = false,
  only,
  lang = "ko",
  children,
}: {
  fitted?: boolean;
  lang?: "ko" | "ja";
  only?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** 화면 위에 겹칠 것(알림 토스트 등) — 같은 360dp 배율로 그려진다 */
  children?: ReactNode;
}) {
  const f = fitted ? 1 : 0;
  const { s0, s1, s2, s3, s4, s5, s6 } = C[lang];
  const cls = (i: number) => `app ${only === undefined ? (i === 0 ? "on" : "") : only === i ? "on" : ""}`;
  const st = { ["--f" as string]: f } as CSSProperties;
  return (
    <div className="tv-ui">
      {/* ① 병원 예약 문자 */}
      {(only === undefined || only === 0) && (
        <div className={cls(0)} data-app="0" style={st}>
          <div className="sbar">
            <span>8:10</span>
            <span className="ic">87%</span>
          </div>
          <div className="abar">
            <Back />
            <i className="av">{s0.av}</i>
            <div>
              <b>{s0.name}</b>
              <small>{s0.tel}</small>
            </div>
            <span className="sp" />
          </div>
          <div className="body">
            <p className="day">{s0.day}</p>
            <div className="row">
              <div className="bub k" style={k(13, 24)}>
                {s0.web && (
                  <>
                    {s0.web}
                    <br />
                  </>
                )}
                {s0.head}
                <br />
                <br />
                <em>{s0.when}</em>
                <br />
                {s0.where}
                <br />
                {s0.prep}
                <br />
                {s0.chg}
              </div>
              <span className="tm">{s0.tm}</span>
            </div>
          </div>
          <div className="ibar">
            <span className="fld">{s0.input}</span>
          </div>
          <Nav />
        </div>
      )}
      {/* ② 이체 */}
      {(only === undefined || only === 1) && (
        <div className={cls(1)} data-app="1" style={st}>
          <div className="sbar">
            <span>12:40</span>
            <span className="ic">87%</span>
          </div>
          <div className="abar">
            <Back />
            <b>{s1.title}</b>
            <span className="sp" />
          </div>
          <div className="pad">
            <p className="lbl k" style={k(12, 18)}>
              {s1.to}
            </p>
            <p className="v k" style={k(16, 26)}>
              {s1.who}
            </p>
            <p className="lbl k" style={k(12, 17)}>
              {s1.acct}
            </p>
            <div className="amt">
              <p className="lbl k" style={k(12, 18)}>
                {s1.amtL}
              </p>
              <p className="money k" style={k(20, 40)}>
                {s1.amt}
              </p>
            </div>
            <ul className="info k" style={k(11.5, 16)}>
              <li>
                <span>{s1.from}</span>
                <span>{s1.fromV}</span>
              </li>
              <li>
                <span>{s1.fee}</span>
                <span>{s1.feeV}</span>
              </li>
            </ul>
          </div>
          <div className="cta">{s1.cta}</div>
          <Nav />
        </div>
      )}
      {/* ③ 쇼핑(영양제) */}
      {(only === undefined || only === 2) && (
        <div className={cls(2)} data-app="2" style={st}>
          <div className="sbar">
            <span>21:30</span>
            <span className="ic">64%</span>
          </div>
          <div className="abar">
            <Back />
            <b>{s2.title}</b>
            <span className="sp" />
          </div>
          <div className="pimg">
            <div className="bottle">
              <span>D · Mg</span>
            </div>
          </div>
          <div className="pad">
            <p className="pname">{s2.name}</p>
            <p className="price">
              {s2.price}
              <s>{s2.was}</s>
            </p>
            <p className="sec">{s2.how}</p>
            <p className="howto k" style={k(11.5, 22)}>
              <em>{s2.dose}</em>
              {s2.doseTail}
            </p>
            <p className="fine k" style={k(10.5, 14)}>
              {s2.fine}
            </p>
          </div>
          <div className="buy">
            <span>{s2.cart}</span>
            <b>{s2.buy}</b>
          </div>
          <Nav />
        </div>
      )}
      {/* ④ 약 봉투 복약 안내 */}
      {only === 3 && (
        <div className={cls(3)} data-app="3" style={st}>
          <div className="sbar">
            <span>{s3.time}</span>
            <span className="ic">72%</span>
          </div>
          <div className="abar">
            <Back />
            <b>{s3.title}</b>
            <span className="sp" />
          </div>
          <div className="pad">
            <p className="lbl k" style={k(12, 17)}>
              {s3.who}
            </p>
            <p className="v k" style={k(15, 24)}>
              {s3.when}
            </p>
            <div className="amt">
              <p className="money k" style={k(18, 34)}>
                {s3.dose}
              </p>
            </div>
            <ul className="info k" style={k(11.5, 16)}>
              {s3.rows.map(([a, b]) => (
                <li key={a}>
                  <span>{a}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="fine k" style={k(10.5, 15)}>
              {s3.fine}
            </p>
          </div>
          <Nav />
        </div>
      )}
      {/* ⑤ 택배 문자 */}
      {only === 4 && (
        <div className={cls(4)} data-app="4" style={st}>
          <div className="sbar">
            <span>{s4.time}</span>
            <span className="ic">58%</span>
          </div>
          <div className="abar">
            <Back />
            <i className="av">{s4.av}</i>
            <div>
              <b>{s4.name}</b>
              <small>{s4.tel}</small>
            </div>
            <span className="sp" />
          </div>
          <div className="body">
            <p className="day">{s4.day}</p>
            <div className="row">
              <div className="bub k" style={k(13, 24)}>
                {s4.head}
                <br />
                <br />
                <em>{s4.when}</em>
                <br />
                {s4.to}
                <br />
                {s4.note}
              </div>
              <span className="tm">{s4.tm}</span>
            </div>
          </div>
          <div className="ibar">
            <span className="fld">{s4.input}</span>
          </div>
          <Nav />
        </div>
      )}
      {/* ⑥ 관리비 고지서 */}
      {only === 5 && (
        <div className={cls(5)} data-app="5" style={st}>
          <div className="sbar">
            <span>{s5.time}</span>
            <span className="ic">81%</span>
          </div>
          <div className="abar">
            <Back />
            <b>{s5.title}</b>
            <span className="sp" />
          </div>
          <div className="pad">
            <p className="lbl k" style={k(12, 18)}>
              {s5.month}
            </p>
            <p className="money k" style={k(20, 40)}>
              {s5.amt}
            </p>
            <p className="lbl k" style={k(12, 19)}>
              {s5.due}
            </p>
            <ul className="info k" style={k(11.5, 16)}>
              {s5.rows.map(([a, b]) => (
                <li key={a}>
                  <span>{a}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="cta">{s5.cta}</div>
          <Nav />
        </div>
      )}
      {/* ⑦ 가족 단톡방 공지 */}
      {only === 6 && (
        <div className={cls(6)} data-app="6" style={st}>
          <div className="sbar">
            <span>{s6.time}</span>
            <span className="ic">43%</span>
          </div>
          <div className="abar">
            <Back />
            <i className="av">{s6.av}</i>
            <div>
              <b>{s6.name}</b>
              <small>{s6.count}</small>
            </div>
            <span className="sp" />
          </div>
          <div className="body">
            <div className="note k" style={k(12.5, 22)}>
              <span className="note-tag">{s6.tag}</span>
              <em>{s6.when}</em>
              <br />
              {s6.where}
            </div>
            <div className="row mt">
              <div>
                <p className="from">{s6.from}</p>
                <div className="bub k" style={k(13, 22)}>
                  {s6.reply}
                </div>
              </div>
              <span className="tm">{s6.tm}</span>
            </div>
          </div>
          <div className="ibar">
            <span className="fld">{s6.input}</span>
          </div>
          <Nav />
        </div>
      )}
      {children}
    </div>
  );
}
