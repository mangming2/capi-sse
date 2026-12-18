"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { album } from "@/data";

// 쎄종 사진첩: 비스듬히 흩어진 폴라로이드. 누르면 크게 보기(←/→, Esc).
export default function Album() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % album.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + album.length) % album.length));
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const cur = open === null ? null : album[open];

  return (
    <>
      <ul className="album">
        {album.map((p, i) => (
          <li key={p.id} className="album__item" style={{ ["--tilt" as string]: `${((i * 37) % 9) - 4}deg` }}>
            <button type="button" className="album__card" onClick={() => setOpen(i)}>
              <span className="album__tag">{p.tag}</span>
              <Image
                src={`/photos/album/${p.id}.webp`}
                alt={p.cap}
                width={p.w}
                height={p.h}
                sizes="(max-width: 640px) 45vw, (max-width: 1000px) 30vw, 320px"
                className="album__img"
              />
              <span className="album__cap">{p.cap}</span>
            </button>
          </li>
        ))}
      </ul>

      {cur && open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.cap} onClick={() => setOpen(null)}>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <Image src={`/photos/album/${cur.id}.webp`} alt={cur.cap} width={cur.w} height={cur.h} className="lightbox__img" />
            <figcaption>
              <b>{cur.tag}</b> {cur.cap}
            </figcaption>
          </figure>
          <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="이전"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + album.length) % album.length); }}>‹</button>
          <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="다음"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % album.length); }}>›</button>
          <button type="button" className="lightbox__close" aria-label="닫기" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </>
  );
}
