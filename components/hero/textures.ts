import { CanvasTexture, SRGBColorSpace } from "three";

export function makeHomeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 540;
  canvas.height = 1170;
  const ctx = canvas.getContext("2d")!;
  ctx.beginPath();
  ctx.roundRect(0, 0, 540, 1170, 64);
  ctx.clip();
  const grad = ctx.createLinearGradient(0, 0, 540, 1170);
  grad.addColorStop(0, "#0f2a5c");
  grad.addColorStop(0.55, "#1450a0");
  grad.addColorStop(1, "#0aa6a6");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 540, 1170);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.beginPath(); ctx.arc(470, 180, 210, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(40, 980, 240, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 30px system-ui, sans-serif";
  ctx.fillText("7:45", 34, 52);
  ctx.textAlign = "right";
  ctx.fillText("5G  ▰", 506, 52);
  ctx.textAlign = "left";
  ctx.font = "300 118px system-ui, sans-serif";
  ctx.fillText("7:45", 36, 215);
  ctx.font = "500 34px system-ui, sans-serif";
  ctx.fillText("Sat, 19 Dec · 18° Kathmandu", 40, 268);
  const round = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  round(36, 310, 468, 72, 36, "rgba(255,255,255,0.96)");
  ctx.font = "700 40px system-ui, sans-serif";
  ctx.fillStyle = "#4285f4"; ctx.fillText("G", 66, 360);
  ctx.fillStyle = "#5f6368"; ctx.font = "400 32px system-ui, sans-serif";
  ctx.fillText("Search", 122, 359);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const apps: [string, string, string][] = [
    ["GGStream", "#1a1617", "G"], ["Post Scheduler", "#216ccc", "▦"],
  ];
  const realIcons: Record<string, string> = { GGStream: "/projects/ggstream-icon.webp", "Post Scheduler": "/projects/post-scheduler-icon.webp" };
  apps.forEach(([label, color, glyph], index) => {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const x = 48 + col * 122;
    const y = 450 + row * 176;
    round(x, y, 92, 92, 26, color);
    const iconSrc = realIcons[label];
    if (iconSrc) {
      const img = new Image();
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, 92, 92, 26);
        ctx.clip();
        ctx.drawImage(img, x, y, 92, 92);
        ctx.restore();
        texture.needsUpdate = true;
      };
      img.src = iconSrc;
    }
    ctx.fillStyle = label === "Browser" ? "#2563eb" : "#ffffff";
    ctx.font = "700 48px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(glyph, x + 46, y + 64);
    ctx.font = "500 21px system-ui, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(label.length > 11 ? label.slice(0, 10) + "…" : label, x + 46, y + 128);
    ctx.textAlign = "left";
  });
  round(28, 1012, 484, 118, 34, "rgba(255,255,255,0.22)");
  ["☎", "◉", "✉", "◎", "◐"].forEach((glyph, index) => {
    const x = 58 + index * 94;
    round(x, 1032, 76, 76, 22, ["#1a9e4b", "#374151", "#2563eb", "#f59e0b", "#ffffff"][index]);
    ctx.fillStyle = index === 4 ? "#2563eb" : "#ffffff";
    ctx.font = "700 40px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(glyph, x + 38, 1084);
    ctx.textAlign = "left";
  });
  return texture;
}

export function makeBackTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 540;
  canvas.height = 1170;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 540, 1170);
  grad.addColorStop(0, "#d7e4e8");
  grad.addColorStop(0.45, "#aec6cd");
  grad.addColorStop(1, "#c9d9de");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 540, 1170);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(0, 0, 150, 1170);
  ctx.strokeStyle = "rgba(90,115,125,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 392);
  ctx.lineTo(540, 392);
  ctx.stroke();
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function makeTnTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 360;
  const ctx = canvas.getContext("2d")!;
  ctx.strokeStyle = "#33424a";
  ctx.lineWidth = 13;
  ctx.strokeRect(78, 92, 176, 176);
  ctx.fillStyle = "#33424a";
  ctx.font = "700 118px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TN", 166, 222);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function makeShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, "rgba(17,24,39,0.55)");
  grad.addColorStop(0.55, "rgba(17,24,39,0.28)");
  grad.addColorStop(1, "rgba(17,24,39,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}
