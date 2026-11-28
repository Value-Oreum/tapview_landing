import type { ReactNode } from "react";

/** 가로로 천천히 흐르는 띠. 마우스를 올리면 멈추고, 움직임 줄이기면 줄바꿈해 그대로 보여 준다 */
export default function Marquee({ children, speed = 40, label }: { children: ReactNode; speed?: number; label?: string }) {
  return (
    <div className="mq" role={label ? "group" : undefined} aria-label={label}>
      <div className="mq-track" style={{ ["--mq-s" as string]: `${speed}s` }}>
        <div className="mq-set">{children}</div>
        <div className="mq-set" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
