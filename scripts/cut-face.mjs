// assets/face.png 를 머리·선글라스·코·입 조각으로 잘라 public/face/<이름>.webp 와
// src/face-parts.ts(위치표)로 저장. 인트로에서 조각이 날아와 얼굴이 완성되는 데 씀.
//   npm run parts
// 조각 모양은 SHAPES 의 SVG 도형(가장자리를 흐리게 처리). 사진이 바뀌면 SHAPES 좌표만 손보면 됨.

import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "assets", "face.png");
const { width: W, height: H } = await sharp(src).metadata();

// 사진(960×1280) 좌표. feather = 가장자리 흐림(px)
const SHAPES = {
  hair: { feather: 14, svg: `<path d="M90 700 C60 420 180 150 470 140 C760 130 900 380 880 700 C840 630 800 600 760 596 C620 586 330 586 200 596 C150 600 120 640 90 700 Z"/>` },
  glasses: { feather: 6, svg: `<rect x="84" y="596" width="776" height="182" rx="90"/>` },
  nose: { feather: 12, svg: `<ellipse cx="485" cy="835" rx="112" ry="92"/><rect x="420" y="700" width="130" height="120" rx="50"/>` },
  mouth: { feather: 12, svg: `<ellipse cx="490" cy="1050" rx="135" ry="68"/>` },
};

const outDir = path.join(root, "public", "face");
await mkdir(outDir, { recursive: true });
const base = await sharp(src).ensureAlpha().raw().toBuffer();
const parts = [];
for (const [name, s] of Object.entries(SHAPES)) {
  const pad = s.feather * 2;
  const mask = await sharp(Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><filter id="f"><feGaussianBlur stdDeviation="${s.feather}"/></filter></defs><g fill="#fff" filter="url(#f)">${s.svg}</g></svg>`,
  )).ensureAlpha().raw().toBuffer();
  const buf = Buffer.from(base);
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 0; i < W * H; i++) {
    const a = mask[i * 4 + 3] * (mask[i * 4] / 255);
    buf[i * 4 + 3] = a;
    if (a > 2) {
      const x = i % W, y = (i / W) | 0;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  await sharp(buf, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: x0, top: y0, width: w, height: h })
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(path.join(outDir, `${name}.webp`));
  parts.push({ name, x: x0, y: y0, w, h });
  void pad;
}
// 전체 사진 (조각이 다 모인 뒤 밑에 깔려 이음새를 메움 + 본문용)
await sharp(src).webp({ quality: 84 }).toFile(path.join(outDir, "full.webp"));

const ts = `// scripts/cut-face.mjs 가 만든 파일 — 직접 고치지 말 것 (npm run parts)
// 사진(${W}×${H}) 안에서 각 조각의 위치·크기(px)
export const FACE_W = ${W};
export const FACE_H = ${H};
export const faceParts = ${JSON.stringify(parts, null, 2)} as const;
export type FacePartName = (typeof faceParts)[number]["name"];
`;
await writeFile(path.join(root, "src", "face-parts.ts"), ts);
console.log(parts.map((p) => `${p.name} ${p.w}×${p.h} @${p.x},${p.y}`).join("\n"));
