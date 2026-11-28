import type { ReactNode } from "react";

type Tone = "forest" | "soft" | "white" | "ghost-dark";

/**
 * 알약 버튼. 마우스를 올리면 글자가 한 줄 위로 굴러 바뀐다(움직임 줄이기에서는 그대로).
 * 오른쪽 동그라미 안에 화살표·재생 아이콘.
 */
export default function PillButton({
  href,
  label,
  tone = "forest",
  icon = "arrow",
  small,
  onClick,
  sub,
  className = "",
  ...rest
}: {
  href: string;
  label: string;
  tone?: Tone;
  icon?: "arrow" | "play" | "none";
  small?: boolean;
  sub?: string;
  onClick?: () => void;
  className?: string;
  "data-offset"?: string;
}) {
  const chars = Array.from(label);
  const roll = (copy: number) => (
    <span className="pill-roll-line" aria-hidden={copy === 1 ? true : undefined}>
      {chars.map((c, i) => (
        <span key={i} style={{ ["--i" as string]: i }}>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
  const ic: ReactNode =
    icon === "arrow" ? (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) : icon === "play" ? (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
      </svg>
    ) : null;

  return (
    <a
      href={href}
      onClick={onClick}
      className={`pill pill--${tone} ${small ? "pill--sm" : ""} ${icon === "none" ? "pill--noic" : ""} ${className}`}
      {...rest}
    >
      <span className="pill-text">
        <span className="sr-only">{label}</span>
        <span className="pill-roll" aria-hidden>
          {roll(0)}
          {roll(1)}
        </span>
        {sub && <small className="pill-sub">{sub}</small>}
      </span>
      {ic && <span className="pill-ic">{ic}</span>}
    </a>
  );
}
