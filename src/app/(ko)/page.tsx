import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HeroScene from "@/components/home/HeroScene";
import TapGame from "@/components/home/TapGame";
import HowItWorks from "@/components/home/HowItWorks";
import CompareCards from "@/components/home/CompareCards";
import LayerTech from "@/components/home/LayerTech";
import FilmScene from "@/components/home/FilmScene";
import ClarityPass from "@/components/home/ClarityPass";
import { OrgSection, PriceSection, RoadmapCards, TeamSection, FaqBlock, ClosingCta } from "@/components/home/Sections";
import ProgressRail from "@/components/kit/ProgressRail";
import RevealAll from "@/components/kit/RevealAll";
import JsonLd from "@/components/seo/JsonLd";

const RAIL = [
  { id: "try", label: "체험" },
  { id: "pass", label: "선명하게" },
  { id: "film", label: "영상" },
  { id: "tech", label: "기술" },
  { id: "how", label: "사용법" },
  { id: "compare", label: "비교" },
  { id: "org", label: "기관" },
  { id: "price", label: "가격" },
  { id: "roadmap", label: "로드맵" },
  { id: "team", label: "팀" },
  { id: "faq", label: "FAQ" },
] as const;

/** 홈 (토스 스타일 새 판, 2026-11-29) */
export default function Home() {
  return (
    <>
      <JsonLd lang="ko" />
      <SiteHeader />
      <ProgressRail items={RAIL} />
      <RevealAll />
      <main>
        <HeroScene />
        <TapGame />
        <ClarityPass />
        <FilmScene />
        <LayerTech />
        <HowItWorks />
        <CompareCards />
        <OrgSection />
        <PriceSection />
        <RoadmapCards />
        <TeamSection />
        <FaqBlock />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
