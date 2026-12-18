"use client";

import { useCallback, useEffect, useState } from "react";
import { FACE_H, FACE_W, faceParts, type FacePartName } from "@/face-parts";
import { name } from "@/data";

// 첫 진입 인트로: 머리 → 선글라스 → 코 → 입이 차례로 날아와 붙고,
// 다 모이면 원본 사진이 밑에 깔리며 "합체!" → 제목 도장 → 커튼처럼 걷힘.
// 조각 이미지는 scripts/cut-face.mjs 가 만든 public/face/*.webp

const PLAN: Record<FacePartName, { at: number; kind: string }> = {
  hair: { at: 0.2, kind: "drop" },
  glasses: { at: 0.75, kind: "spin" },
  nose: { at: 1.2, kind: "pop" },
  mouth: { at: 1.55, kind: "rise" },
};
const MERGE = 2.0; // 다 모여서 사진이 완성되는 순간
const LEAVE = 4.3; // 커튼 걷기 시작

const px = (v: number, of: number) => `${(v / of) * 100}%`;

export default function Intro() {
  const [phase, setPhase] = useState<"wait" | "play" | "out" | "gone">("wait");
  const leave = useCallback(() => setPhase((p) => (p === "wait" || p === "play" ? "out" : p)), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      return;
    }
    document.documentElement.classList.add("is-intro");
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      setPhase((p) => (p === "wait" ? "play" : p));
    };
    const srcs = [...faceParts.map((p) => `/face/${p.name}.webp`), "/face/full.webp"];
    Promise.all(
      srcs.map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode().catch(() => undefined);
      }),
    ).then(start);
    const t = window.setTimeout(start, 2500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase === "play") {
      const t = window.setTimeout(leave, LEAVE * 1000);
      return () => window.clearTimeout(t);
    }
    if (phase === "out") {
      document.documentElement.classList.remove("is-intro");
      const t = window.setTimeout(() => setPhase("gone"), 1000);
      return () => window.clearTimeout(t);
    }
    if (phase === "gone") document.documentElement.classList.remove("is-intro");
  }, [phase, leave]);

  if (phase === "gone") return null;

  return (
    <div
      className={`intro ${phase === "play" ? "is-play" : ""} ${phase === "out" ? "intro--out" : ""}`}
      style={{ ["--merge" as string]: `${MERGE}s` }}
    >
      <div className="intro__steam" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} style={{ left: `${10 + i * 16}%`, animationDelay: `${i * 0.5}s` }} />
        ))}
      </div>
      <div className="intro__stage">
        <div className="intro__frame">
          {/* eslint-disable-next-line @next/next/no-img-element -- 조각들이 다 모인 뒤 밑에 깔리는 원본 */}
          <img src="/face/full.webp" alt="" className="intro__full" />
          <div className="intro__parts">
          {faceParts.map((p) => {
            const plan = PLAN[p.name];
            return (
              // eslint-disable-next-line @next/next/no-img-element -- 절대 위치·애니메이션용 조각
              <img
                key={p.name}
                src={`/face/${p.name}.webp`}
                alt=""
                className={`intro__part intro__part--${plan.kind}`}
                style={{
                  left: px(p.x, FACE_W),
                  top: px(p.y, FACE_H),
                  width: px(p.w, FACE_W),
                  animationDelay: `${plan.at}s`,
                }}
              />
            );
          })}
          </div>
          <div className="intro__flash" />
        </div>
        <span className="intro__ear intro__ear--l" aria-hidden="true" />
        <span className="intro__ear intro__ear--r" aria-hidden="true" />
        <span className="intro__yuzu" aria-hidden="true">
          🍊
        </span>
        <span className="intro__boom" aria-hidden="true">
          합체!
        </span>
      </div>
      <p className="intro__word">
        <span className="intro__small">카피바라 닮은 친구</span>
        <span className="intro__name">{name}</span>
        <span className="intro__small">을 소개합니다</span>
      </p>
      <button type="button" className="intro__skip" onClick={leave}>
        skip
      </button>
    </div>
  );
}
