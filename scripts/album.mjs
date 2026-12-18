// assets/photos/album/* → public/photos/album/NN.webp (회전 보정·자르기·크기 줄임)
//   npm run album  (원본 assets/photos/album 은 .gitignore — 로컬에만 있음)
// 공개 페이지라 개인정보 정리: 05 화상회의 캡처는 실명·번호 줄 잘라냄, 08 책표지 패러디는 실명 줄 흐림,
// 06 인스타 스토리는 상태바·계정명 잘라냄, 03 은 옆 사람 잘라냄.
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const inDir = path.join(root, "assets", "photos", "album");
const outDir = path.join(root, "public", "photos", "album");
await mkdir(outDir, { recursive: true });

const crop = {
  "03": { left: 1150, top: 0, width: 3500, height: 3368 },
  "05": { left: 0, top: 310, width: 750, height: 760 },
  "06": { left: 0, top: 160, width: 666, height: 1100 },
};
const blur = { "08": { left: 540, top: 1040, width: 520, height: 80 } };

for (const f of (await readdir(inDir)).sort()) {
  const id = f.slice(0, 2);
  let buf = await sharp(path.join(inDir, f)).rotate().toBuffer();
  if (blur[id]) {
    const b = blur[id];
    const patch = await sharp(buf).extract(b).blur(18).toBuffer();
    buf = await sharp(buf).composite([{ input: patch, left: b.left, top: b.top }]).toBuffer();
  }
  let img = sharp(buf);
  if (crop[id]) img = img.extract(crop[id]);
  const info = await img.resize({ width: 800, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(outDir, `${id}.webp`));
  console.log(id, info.width, info.height);
}
