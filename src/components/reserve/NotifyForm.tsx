"use client";

import { useEffect, useRef, useState } from "react";
import CheckMark from "@/components/kit/CheckMark";

type Kind = "テスター" | "提携";

const KINDS: { v: Kind; label: string; hint: string }[] = [
  { v: "テスター", label: "テスターに応募する", hint: "個人の方・ご家族のかわりに" },
  { v: "提携", label: "提携・導入のご相談", hint: "企業・団体の方" },
];
const AGES = ["45歳未満", "45〜54歳", "55〜64歳", "65〜74歳", "75歳以上"];
const DEVICES = ["Android", "iPhone", "わからない"];
const WHO = ["自分", "家族のかわりに"];

function Chips({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(value === o ? "" : o)} className={`chip ${value === o ? "chip--on" : ""}`}>
          <span aria-hidden className="chip-check">✓</span>
          {o}
        </button>
      ))}
    </div>
  );
}

/**
 * 일본어 페이지: 초기 버전 테스터 응모 · 제휴 상담 (Apps Script '일본알림' 탭에 저장).
 * 시트 칸을 늘리지 않으려고 연령대·기종·사용자는 메모 앞에 붙여 보낸다.
 */
export default function NotifyForm() {
  const [kind, setKind] = useState<Kind>("テスター");
  const [f, setF] = useState<Record<string, string>>({});
  const [age, setAge] = useState("");
  const [device, setDevice] = useState("");
  const [who, setWho] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
    if (new URLSearchParams(location.search).get("type") === "partner") setKind("提携");
  }, []);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const partner = kind === "提携";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    let utm = "";
    try {
      utm = sessionStorage.getItem("tv-utm") || "";
    } catch {}
    const head = partner
      ? ""
      : [age && `年代:${age}`, device && `機種:${device}`, who && `使う人:${who}`].filter(Boolean).join(" / ");
    const memo = [head, (f.memo || "").trim()].filter(Boolean).join("\n");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "japan",
          lang: "ja",
          data: { name: f.name, email: f.email, memo, kind, privacy, marketing },
          utm,
          website: f.website || "",
          startedAt: startedAt.current,
        }),
      });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error || "送信できませんでした。");
      setDone(true);
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (done)
    return (
      <div className="text-center" role="status">
        <CheckMark className="mx-auto h-20 w-20" />
        <p className="mt-6 text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold tracking-[-0.02em] text-fg">
          {partner ? "ご相談を受け付けました。" : "ご応募ありがとうございます。"}
        </p>
        <p className="mt-3 text-[1.125rem] leading-[1.7] text-sub">
          {partner
            ? "ご入力いただいたメールアドレスに、担当者からご連絡します。"
            : "日本語の初期版の準備ができしだい、ご入力いただいたメールアドレスにご連絡します。確認メールもお送りしました。"}
        </p>
        <a href="/ja" className="mt-8 inline-flex h-12 items-center rounded-full border border-fg/20 px-6 text-[1rem] font-semibold text-fg/85 hover:border-fg/45">
          トップへ戻る
        </a>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-8">
      <fieldset>
        <legend className="mb-3 text-[1.0625rem] font-semibold text-fg">
          ご用件 <span className="text-forest">*</span>
        </legend>
        <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="ご用件">
          {KINDS.map((k) => (
            <button
              key={k.v}
              type="button"
              role="radio"
              aria-checked={kind === k.v}
              onClick={() => setKind(k.v)}
              className={`rounded-[20px] border p-5 text-left transition-colors ${
                kind === k.v ? "border-forest bg-forest/[0.05] shadow-[inset_0_0_0_1px_var(--color-forest)]" : "border-line bg-soft hover:border-fg/45"
              }`}
            >
              <span className="block text-[0.875rem] font-semibold text-sub">{k.hint}</span>
              <span className="mt-1 block text-[1.1875rem] font-semibold text-fg">{k.label}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[1.0625rem] font-semibold text-fg">
            {partner ? "会社・団体名とお名前" : "お名前"} <span className="text-[0.875rem] font-normal text-sub">（任意）</span>
          </span>
          <input className="field" autoComplete={partner ? "organization" : "name"} value={f.name || ""} onChange={set("name")} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[1.0625rem] font-semibold text-fg">
            メールアドレス <span className="text-forest">*</span>
          </span>
          <input className="field" type="email" inputMode="email" autoComplete="email" required value={f.email || ""} onChange={set("email")} />
        </label>
      </div>

      {!partner && (
        <>
          <fieldset>
            <legend className="mb-3 text-[1.0625rem] font-semibold text-fg">
              使う人 <span className="text-[0.875rem] font-normal text-sub">（任意）</span>
            </legend>
            <Chips name="使う人" options={WHO} value={who} onChange={setWho} />
            {who === "家族のかわりに" && <p className="mt-2 text-[0.9375rem] text-sub">使う方の同意を先にいただいてください。</p>}
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-[1.0625rem] font-semibold text-fg">
              使う方の年代 <span className="text-[0.875rem] font-normal text-sub">（任意）</span>
            </legend>
            <Chips name="年代" options={AGES} value={age} onChange={setAge} />
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-[1.0625rem] font-semibold text-fg">
              スマートフォンの機種 <span className="text-[0.875rem] font-normal text-sub">（任意）</span>
            </legend>
            <Chips name="機種" options={DEVICES} value={device} onChange={setDevice} />
            <p className="mt-2 text-[0.9375rem] text-sub">初期版はAndroidから始めます。iPhoneの方には対応のお知らせをお送りします。</p>
          </fieldset>
        </>
      )}

      <label className="block">
        <span className="mb-2 block text-[1.0625rem] font-semibold text-fg">
          {partner ? "ご相談内容" : "読みにくくて困る場面"} <span className="text-[0.875rem] font-normal text-sub">（任意）</span>
        </span>
        <textarea
          className="field min-h-36 py-4"
          placeholder={partner ? "例：介護施設での導入を検討しています" : "例：病院からのメッセージの文字が小さくて、日時を読み間違えそうになります"}
          value={f.memo || ""}
          onChange={set("memo")}
        />
      </label>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={f.website || ""} onChange={set("website")} />

      <div className="grid gap-3 border-t border-line pt-8">
        <label className="check">
          <input type="checkbox" checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} />
          <span>
            <b>個人情報の取扱いに同意します。</b> <span className="text-forest">*</span>
            <span className="mt-1 block text-[0.9375rem] text-sub">
              ご入力の情報は、テスターのご案内、日本でのリリースのお知らせ、ご相談への返信にのみ使用し、米国の事業者（Google、Vercel）のサーバーで保管します。{" "}
              <a href="/ja/privacy" target="_blank" className="underline underline-offset-4">
                詳しく
              </a>
            </span>
          </span>
        </label>
        <label className="check">
          <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
          <span>
            <b>開発の進み具合のニュースも受け取る</b>
            <span className="mt-1 block text-[0.9375rem] text-sub">任意です。いつでも配信を停止できます。</span>
          </span>
        </label>
      </div>

      {error && (
        <p role="alert" className="rounded-[18px] border border-tap/40 bg-tap/10 p-4 text-[1.0625rem] text-fg">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-16 items-center justify-center rounded-full bg-forest text-[1.1875rem] font-extrabold text-white disabled:opacity-60"
      >
        {busy ? "送信中…" : partner ? "相談内容を送る" : "テスターに応募する"}
      </button>
    </form>
  );
}
