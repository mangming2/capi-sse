import Image from "next/image";
import Album from "@/components/Album";
import Capybara from "@/components/Capybara";
import Intro from "@/components/Intro";
import Sighting from "@/components/Sighting";
import YuzuPhoto from "@/components/YuzuPhoto";
import { dex, name, stats, tagline, ticker, versus } from "@/data";

export default function Home() {
  return (
    <>
      <Intro />

      <header className="bar">
        <a href="#top" className="bar__mark">
          CAPI<span>·</span>SSE
        </a>
        <nav className="bar__nav">
          <a href="#dex">도감</a>
          <a href="#vs">비교</a>
          <a href="#stats">지수</a>
          <a href="#album">사진첩</a>
        </nav>
      </header>

      <main id="top">
        {/* ───────── hero ───────── */}
        <section className="hero">
          <div className="hero__text">
            <p className="eyebrow">카피바라 도감 No.{dex.no}</p>
            <h1 className="hero__title">
              <span className="hero__line">카피바라 닮은</span>
              <span className="hero__line">
                친구 <em>{name}</em>을
              </span>
              <span className="hero__line">소개합니다</span>
            </h1>
            <p className="hero__tag">{tagline}</p>
            <a href="#dex" className="btn btn--ghost">
              도감 펼쳐보기 ↓
            </a>
          </div>
          <YuzuPhoto alt={`${name} 사진`} />
        </section>

        {/* ───────── ticker ───────── */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((k) => (
              <span key={k} className="ticker__set">
                {ticker.map((t) => (
                  <span key={t}>
                    {t} <b>🍊</b>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ───────── 도감 ───────── */}
        <section className="section" id="dex">
          <h2 className="section__title">
            <span>01</span> 카피바라 도감
          </h2>
          <article className="dex">
            <div className="dex__pic">
              <Image src="/face/full.webp" alt="" width={480} height={640} className="dex__img" />
              <span className="dex__no">No.{dex.no}</span>
            </div>
            <dl className="dex__body">
              <div className="dex__row dex__row--name">
                <dt>이름</dt>
                <dd>{name}</dd>
              </div>
              <div className="dex__row">
                <dt>분류</dt>
                <dd>{dex.kind}</dd>
              </div>
              <div className="dex__row">
                <dt>서식지</dt>
                <dd>{dex.habitat}</dd>
              </div>
              <div className="dex__row">
                <dt>키</dt>
                <dd>{dex.height}</dd>
              </div>
              <div className="dex__row">
                <dt>특기</dt>
                <dd>{dex.skill}</dd>
              </div>
              <div className="dex__row">
                <dt>좋아하는 것</dt>
                <dd className="chips">
                  {dex.likes.map((l) => (
                    <span key={l} className="chip">
                      {l}
                    </span>
                  ))}
                </dd>
              </div>
              <p className="dex__note">“{dex.note}”</p>
            </dl>
          </article>
        </section>

        <Sighting index={0} />

        {/* ───────── vs ───────── */}
        <section className="section section--onsen" id="vs">
          <h2 className="section__title">
            <span>02</span> 카피바라 vs {name}
          </h2>
          <div className="vs">
            <div className="vs__head">
              <div className="vs__who">
                <Capybara className="vs__capy" yuzu />
                <b>카피바라</b>
              </div>
              <span className="vs__mark">VS</span>
              <div className="vs__who">
                <Image src="/face/full.webp" alt="" width={240} height={320} className="vs__face" />
                <b>{name}</b>
              </div>
            </div>
            <ul className="vs__list">
              {versus.map((v) => (
                <li key={v.what} className="vs__row">
                  <span className="vs__cell">{v.capy}</span>
                  <span className="vs__what">{v.what}</span>
                  <span className="vs__cell">{v.friend}</span>
                </li>
              ))}
            </ul>
            <p className="vs__verdict">
              판정: <strong>동일 개체</strong>로 보임
            </p>
          </div>
        </section>

        <Sighting index={1} flip />

        {/* ───────── stats ───────── */}
        <section className="section" id="stats">
          <h2 className="section__title">
            <span>03</span> 카피바라 지수
          </h2>
          <ul className="stats">
            {stats.map((s, i) => (
              <li key={s.label} className="stat">
                <span className="stat__label">{s.label}</span>
                <span className="stat__bar">
                  <span
                    className="stat__fill"
                    style={{ ["--v" as string]: `${s.value}%`, animationDelay: `${i * 0.12}s` }}
                  />
                </span>
                <span className="stat__num">{s.value}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── 사진첩 ───────── */}
        <section className="section section--album" id="album">
          <h2 className="section__title">
            <span>04</span> {name} 사진첩
          </h2>
          <p className="section__lead">카피바라는 환경에 따라 다양한 형태로 관찰된다. 눌러서 크게 보기.</p>
          <Album />
        </section>

        <Sighting index={2} />

        <footer className="foot">
          <Capybara className="foot__capy" yuzu />
          <p className="foot__big">오늘도 평온하게.</p>
          <p className="foot__small">
            {name} 공식 소개 페이지 · 카피바라 협회 인증(아님)
          </p>
        </footer>
      </main>
    </>
  );
}
