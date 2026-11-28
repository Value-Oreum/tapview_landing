import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HeroScene from "@/components/home/HeroScene";
import TapGame from "@/components/home/TapGame";
import HowItWorks from "@/components/home/HowItWorks";
import CompareCards from "@/components/home/CompareCards";
import LayerTech from "@/components/home/LayerTech";
import FilmScene from "@/components/home/FilmScene";
import ClarityPass from "@/components/home/ClarityPass";
import { TesterSection, FaqBlock, ClosingCta } from "@/components/home/Sections";
import ProgressRail from "@/components/kit/ProgressRail";
import RevealAll from "@/components/kit/RevealAll";
import JsonLd from "@/components/seo/JsonLd";

const RAIL = [
  { id: "try", label: "体験" },
  { id: "pass", label: "くっきり" },
  { id: "film", label: "動画" },
  { id: "tech", label: "技術" },
  { id: "how", label: "使い方" },
  { id: "compare", label: "比較" },
  { id: "tester", label: "テスター" },
  { id: "faq", label: "FAQ" },
] as const;

/** 일본어 홈: 소프트 런칭 (서비스 소개 + 초기 버전 테스터 모집), 2026-11-29 */
export default function JaHome() {
  return (
    <>
      <JsonLd lang="ja" />
      <SiteHeader lang="ja" />
      <ProgressRail items={RAIL} />
      <RevealAll />
      <main>
        <HeroScene lang="ja" />
        <TapGame lang="ja" />
        <ClarityPass lang="ja" />
        <FilmScene lang="ja" />
        <LayerTech lang="ja" />
        <HowItWorks lang="ja" />
        <CompareCards lang="ja" />
        <TesterSection />
        <FaqBlock lang="ja" />
        <ClosingCta lang="ja" />
      </main>
      <SiteFooter lang="ja" />
    </>
  );
}
