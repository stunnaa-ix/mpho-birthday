import { useEffect, useRef } from "react";
import { Media } from "./Media";
import type { Memory } from "../content";

export function Lightbox({ items, index, onChange, onClose }:
  { items: Memory[]; index: number; onChange: (i: number) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef(0);
  const go = (d: number) => onChange((index + d + items.length) % items.length);

  useEffect(() => {
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", key);
    document.body.classList.add("locked");
    return () => { removeEventListener("keydown", key); document.body.classList.remove("locked"); };
  });

  const m = items[index];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
      <button ref={closeRef} className="lb-x" onClick={onClose} aria-label="Close">Close</button>
      <div className="lb-img"><Media key={m.file} file={m.file} alt={m.alt} poster={m.poster} eager controls /></div>
      <p className="lb-cap">{[m.date, m.caption].filter(Boolean).join("  /  ")}</p>
      <div className="lb-nav">
        <button onClick={() => go(-1)} aria-label="Previous photo">Prev</button>
        <span>{index + 1} / {items.length}</span>
        <button onClick={() => go(1)} aria-label="Next photo">Next</button>
      </div>
    </div>
  );
}
