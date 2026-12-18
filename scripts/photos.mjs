// assets/photos/*.jpeg → public/photos/*.webp (회전 보정·크기 줄임). bed 는 화면 캡처라 검은 테두리·재생 버튼 잘라냄.
//   npm run photos
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const crop = { bed: { left: 150, top: 70, width: 878, height: 700 } };
for (const name of ["home", "bed", "shades"]) {
  let img = sharp(path.join(root, "assets", "photos", `${name}.jpeg`)).rotate();
  if (crop[name]) img = img.extract(crop[name]);
  const info = await img.resize({ width: 900, withoutEnlargement: true }).webp({ quality: 82 })
    .toFile(path.join(root, "public", "photos", `${name}.webp`));
  console.log(name, info.width, info.height);
}
