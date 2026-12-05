import { useState } from "react";
import { content as c } from "../content";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Media, isVideo } from "./Media";
import { Lightbox } from "./Lightbox";
import { useParallax } from "../hooks";

export function Opening({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <div className={`opening ${open ? "gone" : ""}`} aria-hidden={open}>
      <p className="eyebrow">{c.birthday}</p>
      <h1 className="opening-name">{c.name}</h1>
      <p className="opening-line">{c.opening.line}</p>
      <button className="seal" onClick={onOpen} tabIndex={open ? -1 : 0}><span>{c.opening.hint}</span></button>
    </div>
  );
}

export function Hero() {
  const p = useParallax();
  return (
    <header className="hero">
      <div className="hero-media"><div ref={p} className="hero-par"><Photo file={c.hero.file} alt={c.hero.alt} eager /></div></div>
      <div className="hero-text">
        <p className="eyebrow light">{c.birthday}</p>
        <h2 className="hero-name">{c.name}</h2>
        <p className="hero-msg">{c.hero.message}</p>
      </div>
    </header>
  );
}

export function Memories() {
  const [i, setI] = useState<number | null>(null);
  return (
    <section className="sec" aria-labelledby="mem">
      <Reveal><p className="eyebrow">Our memories</p></Reveal>
      <Reveal as="h2" className="h2"><span id="mem">{c.memoriesIntro}</span></Reveal>
      <div className="archive">
        {c.memories.map((m, n) => (
          <Reveal key={m.file} className={`mem ${m.layout}`}>
            <button className={`mem-btn${isVideo(m.file) ? " vid" : ""}`} onClick={() => setI(n)} aria-label={`Open ${isVideo(m.file) ? "video" : "photo"}: ${m.alt}`}>
              <Media file={m.file} alt={m.alt} poster={m.poster} />
            </button>
            <p className="cap"><span>{m.date}</span>{m.caption}</p>
          </Reveal>
        ))}
      </div>
      {i !== null && <Lightbox items={c.memories} index={i} onChange={setI} onClose={() => setI(null)} />}
    </section>
  );
}

export function Loves() {
  return (
    <section className="sec loves" aria-labelledby="lv">
      <Reveal><p className="eyebrow">For you</p></Reveal>
      <Reveal as="h2" className="h2"><span id="lv">{c.lovesTitle}</span></Reveal>
      <ol>
        {c.loves.map((t, n) => (
          <Reveal as="li" key={n} className="love" delay={80}>
            <span className="num">{String(n + 1).padStart(2, "0")}</span>
            <p>{t}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Story() {
  return (
    <section className="sec story" aria-labelledby="st">
      <Reveal><p className="eyebrow">Our story</p></Reveal>
      <Reveal as="h2" className="h2"><span id="st">Chapter by chapter</span></Reveal>
      <ol className="timeline">
        {c.story.map((ch, n) => (
          <Reveal as="li" key={n} className="chap">
            <p className="eyebrow">{`Chapter ${n + 1}  /  ${ch.date}`}</p>
            <h3>{ch.title}</h3>
            <p>{ch.text}</p>
            {ch.file && <Photo file={ch.file} alt={ch.title} className="chap-img" />}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Letter() {
  const l = c.letter;
  return (
    <section className="letter" aria-label="A letter to you">
      <div className="sheet">
        <Reveal><p className="eyebrow">A letter to you</p></Reveal>
        <Reveal><p className="greet">{l.greeting}</p></Reveal>
        {l.paragraphs.map((t, n) => <Reveal as="p" key={n} className="para">{t}</Reveal>)}
        <Reveal><p className="sign">{l.signoff}<br />{l.from}</p></Reveal>
      </div>
    </section>
  );
}

export function Finale() {
  const f = c.finale;
  return (
    <footer className="finale">
      <Reveal className="finale-img"><Photo file={f.file} alt={f.alt} /></Reveal>
      <Reveal as="h2" className="h2 center">{f.message}</Reveal>
      <Reveal as="p" className="closing">{f.closing}</Reveal>
    </footer>
  );
}
