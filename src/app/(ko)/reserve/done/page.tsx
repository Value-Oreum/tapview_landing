import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DoneView from "@/components/reserve/DoneView";

export const metadata: Metadata = {
  title: "첫 눈도장 완료",
  robots: { index: false },
};

export default function DonePage() {
  return (
    <>
      <SiteHeader />
      <main className="relative overflow-hidden px-5 pt-36 pb-28 sm:px-10 sm:pt-44">
        <div className="relative">
          <DoneView />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
