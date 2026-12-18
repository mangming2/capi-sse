// scripts/cut-face.mjs 가 만든 파일 — 직접 고치지 말 것 (npm run parts)
// 사진(960×1280) 안에서 각 조각의 위치·크기(px)
export const FACE_W = 960;
export const FACE_H = 1280;
export const faceParts = [
  {
    "name": "hair",
    "x": 56,
    "y": 111,
    "w": 855,
    "h": 606
  },
  {
    "name": "glasses",
    "x": 72,
    "y": 584,
    "w": 800,
    "h": 206
  },
  {
    "name": "nose",
    "x": 350,
    "y": 677,
    "w": 270,
    "h": 273
  },
  {
    "name": "mouth",
    "x": 331,
    "y": 968,
    "w": 318,
    "h": 164
  }
] as const;
export type FacePartName = (typeof faceParts)[number]["name"];
