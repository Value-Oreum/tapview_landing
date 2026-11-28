import type { Lang } from "@/lib/i18n";

const T = {
  ko: {
    tagline: "선명하게 보이면, 탭.",
    team: "탭뷰 팀 (예비창업)",
    nav: "하단 메뉴",
    cols: [
      {
        title: "탭뷰",
        links: [
          { href: "/reserve", label: "사전 예약" },
          { href: "/reserve?type=org", label: "기관 신청" },
          { href: "/contact", label: "문의하기" },
        ],
      },
      {
        title: "안내",
        links: [
          { href: "/privacy", label: "개인정보처리방침", strong: true },
          { href: "/ja", label: "日本語", lang: "ja" },
        ],
      },
    ],
    legal: [
      "특허 출원 중 · 출원번호 10-2026-0240614 (2026. 11. 26.)",
      "탭뷰는 의료기기가 아닌 화면 읽기 보조 앱입니다.",
      "사이트의 인물 사진은 서비스 이해를 돕기 위한 가상 이미지로, AI로 만들었습니다.",
      "이 사이트의 글, 디자인, 이미지, 영상의 저작권은 탭뷰 팀에 있습니다. 허락 없이 복제·배포·변형하거나 다른 곳에 쓸 수 없습니다.",
    ],
    copy: "© 2026 탭뷰 TapView. All rights reserved.",
  },
  ja: {
    tagline: "くっきり見えたら、タップ。",
    team: "TapViewチーム（韓国・創業準備中）",
    nav: "フッターメニュー",
    cols: [
      {
        title: "TapView",
        links: [
          { href: "/ja/notify", label: "テスターに応募" },
          { href: "/ja/notify?type=partner", label: "提携のご相談" },
        ],
      },
      {
        title: "ご案内",
        links: [
          { href: "/ja/privacy", label: "プライバシーポリシー", strong: true },
          { href: "/", label: "한국어", lang: "ko" },
        ],
      },
    ],
    legal: [
      "特許出願中（韓国）・出願番号 10-2026-0240614（2026年11月26日）",
      "TapViewは医療機器ではなく、画面の読みやすさをサポートするアプリです。",
      "サイト内の人物写真は、サービスの理解を助けるためにAIで作成したイメージです。",
      "このサイトの文章・デザイン・画像・映像の著作権は、TapViewチームに帰属します。許可なく複製・配布・改変したり、他の目的で使用したりすることはできません。",
    ],
    copy: "© 2026 TapView. All rights reserved.",
  },
} as const;

/** 어두운 푸터 + 아래쪽 큰 외곽선 워드마크 */
export default function SiteFooter({ lang = "ko" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <footer className="on-dark relative overflow-hidden bg-night px-5 pt-16 text-white sm:px-8 sm:pt-20">
      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/brand/logo-white.webp" alt="TapView" width={400} height={139} className="h-7 w-auto" />
          <p className="mt-5 text-[1.125rem] font-semibold text-white/85">{t.tagline}</p>
          <p className="mt-6 text-[0.9375rem] leading-[1.8] text-white/60">
            {t.team}
            <br />
            <a href="mailto:tapview@tapview.app" className="underline-offset-4 hover:text-white hover:underline">
              tapview@tapview.app
            </a>
          </p>
        </div>
        {t.cols.map((c) => (
          <nav key={c.title} aria-label={`${t.nav} · ${c.title}`}>
            <p className="text-[0.875rem] font-semibold text-white/45">{c.title}</p>
            <ul className="mt-4 grid gap-3 text-[1rem]">
              {c.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    lang={"lang" in l ? l.lang : undefined}
                    className={`hover:text-white ${"strong" in l && l.strong ? "font-semibold text-white/90" : "text-white/70"}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-14 max-w-[1200px] space-y-1.5 border-t border-white/10 pt-6 text-[0.8125rem] leading-[1.7] text-white/45">
        {t.legal.map((x) => (
          <p key={x}>{x}</p>
        ))}
        <p className="text-white/60">{t.copy}</p>
      </div>
      <p
        aria-hidden
        className="pointer-events-none mx-auto mt-6 max-w-[1400px] text-center text-[19vw] leading-[0.78] font-extrabold tracking-[-0.05em] text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.16)] sm:text-[17vw]"
        style={{ fontFamily: "var(--font-paperlogy), sans-serif", marginBottom: "-0.12em" }}
      >
        TapView
      </p>
    </footer>
  );
}
