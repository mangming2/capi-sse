"use client";

import Image from "next/image";
import { useState } from "react";

// 히어로 사진 + "유자 올려주기" — 카피바라가 온천에서 머리에 유자 올리고 있는 그거.
// 누를 때마다 유자가 하나씩 떨어져 머리 위에 쌓임(최대 7개, 그 다음엔 처음부터).
const MAX = 7;
const LINES = ["…", "평온.", "괜찮음.", "아직 괜찮음.", "무념무상.", "이 정도는 껌.", "(미동도 없음)", "카피바라 완성."];

export default function YuzuPhoto({ alt }: { alt: string }) {
  const [n, setN] = useState(0);
  const add = () => setN((v) => (v >= MAX ? 0 : v + 1));

  return (
    <div className="photo">
      <div className="photo__frame">
        <Image src="/face/full.webp" alt={alt} width={960} height={1280} priority className="photo__img" />
        <div className="photo__steam" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="photo__stack" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <span
            key={i}
            className="photo__yuzu"
            style={{
              bottom: `${i * 34}px`,
              left: `${(i % 2 ? 8 : -8) + (i % 3) * 3}px`,
              ["--rot" as string]: `${(i * 47) % 40 - 20}deg`,
            }}
          >
            🍊
          </span>
        ))}
      </div>
      <p className="photo__bubble" aria-live="polite">
        {LINES[n]}
      </p>
      <button type="button" className="btn btn--yuzu" onClick={add}>
        {n >= MAX ? "유자 치우기" : "🍊 유자 올려주기"}
        <span className="btn__count">{n}/{MAX}</span>
      </button>
    </div>
  );
}
