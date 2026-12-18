import Image from "next/image";
import { sightings } from "@/data";

// 섹션 사이 "목격 제보" 폴라로이드. flip 이면 사진이 오른쪽.
export default function Sighting({ index, flip = false }: { index: number; flip?: boolean }) {
  const s = sightings[index];
  return (
    <aside className={`sight ${flip ? "sight--flip" : ""}`}>
      <figure className="sight__polaroid" style={{ ["--tilt" as string]: flip ? "3deg" : "-3deg" }}>
        <span className="sight__tape" aria-hidden="true" />
        <Image src={s.src} alt={s.title} width={s.w} height={s.h} className="sight__img" sizes="(max-width: 820px) 80vw, 420px" />
        <figcaption>{s.place}</figcaption>
      </figure>
      <div className="sight__text">
        <p className="sight__label">목격 제보 #{index + 1}</p>
        <h3 className="sight__title">{s.title}</h3>
        <p className="sight__body">{s.text}</p>
      </div>
    </aside>
  );
}
