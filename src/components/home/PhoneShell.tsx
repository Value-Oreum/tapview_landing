"use client";

import { forwardRef, useEffect, useRef, type ReactNode } from "react";

/**
 * 실제 휴대폰 틀(/hero/phone-crop.webp, 640×1295) + 화면.
 * 화면 안은 360dp 기준 UI를 화면 너비에 맞춰 줄여 넣는다(--k).
 * 화면 자리: 가운데 (320, 647), 564×1218, 모서리 58 (틀 이미지의 투명한 부분을 잰 값).
 */
const PhoneShell = forwardRef<HTMLDivElement, { children: ReactNode; className?: string; screenRef?: React.Ref<HTMLDivElement> }>(
  function PhoneShell({ children, className = "", screenRef }, ref) {
    const scr = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
      const el = scr.current;
      if (!el) return;
      const set = () => el.style.setProperty("--k", String(el.clientWidth / 360));
      set();
      const ro = new ResizeObserver(set);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    return (
      <div ref={ref} className={`phone ${className}`}>
        <div
          ref={(node) => {
            scr.current = node;
            if (typeof screenRef === "function") screenRef(node);
            else if (screenRef) (screenRef as React.RefObject<HTMLDivElement | null>).current = node;
          }}
          className="phone-scr"
        >
          {children}
        </div>
        <img className="phone-frame" src="/hero/phone-crop.webp" alt="" width={640} height={1295} draggable={false} />
      </div>
    );
  },
);

export default PhoneShell;
