/** 접수 완료 표시: 딥그린 원 안의 체크 하나 (캐릭터 대신) */
export default function CheckMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid place-items-center rounded-full bg-forest text-white ${className}`}>
      <svg viewBox="0 0 24 24" width="46%" height="46%" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}
