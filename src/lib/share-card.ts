/**
 * 공유 카드 이미지 (캔버스 → PNG). 흰 바탕에 눈도장·내 번호·QR(내 링크)을 한 장에.
 *   story  1080×1350 (인스타그램·사진·문자)
 *   square 1080×1080 (카카오톡 공유 카드)
 * 2026-11-29 새 판: 캐릭터·빛 번짐 없이, 사이트와 같은 흰 바탕 + 딥그린 도장.
 */
export type CardSize = "story" | "square";

const W = 1080;
const FG = "#0f1511";
const SUB = "#4e5652";
const SOFT = "#f4f5f3";
const LINE = "#e4e7e3";
const FOREST = "#013f15";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/** 눈도장: 딥그린 이중 원 + 글자, 살짝 기울여 찍은 느낌 */
function stamp(g: CanvasRenderingContext2D, cx: number, cy: number, r: number, date: string, font: string) {
  g.save();
  g.translate(cx, cy);
  g.rotate((-12 * Math.PI) / 180);
  g.strokeStyle = FOREST;
  g.lineWidth = r * 0.07;
  g.beginPath();
  g.arc(0, 0, r, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = r * 0.02;
  g.beginPath();
  g.arc(0, 0, r * 0.84, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = FOREST;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `800 ${Math.round(r * 0.36)}px ${font}`;
  g.fillText("첫 눈도장", 0, 0);
  g.font = `600 ${Math.round(r * 0.17)}px ${font}`;
  g.fillText("TapView", 0, -r * 0.55);
  g.fillText(date.replaceAll("-", "."), 0, r * 0.56);
  g.restore();
}

export async function drawCard({
  code,
  date,
  invite,
  size,
}: {
  code: string;
  date: string;
  invite: string;
  size: CardSize;
}): Promise<Blob | null> {
  const H = size === "story" ? 1350 : 1080;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  if (!g) return null;

  const font = getComputedStyle(document.body).fontFamily;
  await Promise.all(["800 80px", "600 40px", "400 40px"].map((w) => document.fonts.load(`${w} ${font}`).catch(() => [])));
  const logo = await loadImage("/brand/logo-green.webp").catch(() => null);

  // 바탕: 흰 종이 + 아래쪽 연회색 띠
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, W, H);
  g.fillStyle = SOFT;
  g.fillRect(0, H - (size === "story" ? 420 : 250), W, H);
  g.fillStyle = LINE;
  g.fillRect(0, H - (size === "story" ? 420 : 250), W, 2);

  // 로고
  if (logo) {
    const lw = 230;
    g.drawImage(logo, 80, 78, lw, (lw * logo.height) / logo.width);
  }

  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  if (size === "story") {
    g.fillStyle = FG;
    g.font = `800 84px ${font}`;
    g.fillText("같이 첫 눈도장", 80, 275);
    g.fillStyle = FOREST;
    g.fillText("찍어요!", 80, 375);

    stamp(g, W / 2, 660, 220, date, font);

    g.fillStyle = FG;
    g.font = `800 92px ${font}`;
    g.fillText(code, 80, 1040);
    g.font = `600 40px ${font}`;
    g.fillStyle = FG;
    g.fillText("사전 예약하면 출시 후 1년 무료", 80, 1110);
    g.fillStyle = SUB;
    g.font = `600 34px ${font}`;
    g.fillText("본인 + 가족 2명까지 · #첫눈에탭", 80, 1162);
  } else {
    g.fillStyle = FG;
    g.font = `800 76px ${font}`;
    g.fillText("같이 첫 눈도장", 80, 255);
    g.fillStyle = FOREST;
    g.fillText("찍어요!", 80, 345);
    stamp(g, 770, 520, 190, date, font);
    g.fillStyle = FG;
    g.font = `700 44px ${font}`;
    g.fillText("사전 예약하면 출시 후 1년 무료", 80, 920);
    g.fillStyle = SUB;
    g.font = `600 34px ${font}`;
    g.fillText(`${code} · 본인 + 가족 2명까지`, 80, 976);
  }

  // QR (내 링크) — 스토리 카드 오른쪽 아래
  if (size === "story") {
    const QR = await import("qrcode");
    const q = document.createElement("canvas");
    await QR.toCanvas(q, invite, { margin: 1, width: 200, color: { dark: FOREST, light: "#ffffff" } });
    roundRect(g, W - 80 - 236, H - 80 - 300, 236, 280, 28);
    g.fillStyle = "#ffffff";
    g.fill();
    g.strokeStyle = LINE;
    g.lineWidth = 2;
    g.stroke();
    g.drawImage(q, W - 80 - 218, H - 80 - 282, 200, 200);
    g.fillStyle = FOREST;
    g.textAlign = "center";
    g.font = `600 26px ${font}`;
    g.fillText("찍으면 바로 예약", W - 80 - 118, H - 80 - 42);
  }

  // 아래 주소
  g.textAlign = "left";
  g.fillStyle = SUB;
  g.font = `400 32px ${font}`;
  g.fillText("tapview.app · 선명하게 보이면, 탭.", 80, H - 80);

  return new Promise((res) => c.toBlob((b) => res(b), "image/png"));
}
