import type { Painting } from "../data/paintings";
import { ARTIST_NAME, GALLERY_NAME, QUOTE, TAGLINE } from "../config";

export default function Overlay({
  index,
  total,
  paintings,
  onInquire,
}: {
  index: number;
  total: number;
  paintings: Painting[];
  onInquire: (painting: Painting) => void;
}) {
  const painting = index >= 0 ? paintings[index] : null;

  return (
    <div className="overlay">
      <header className="overlay-header">
        <span className="brand">{GALLERY_NAME}</span>
        <span className="artist">by {ARTIST_NAME}</span>
      </header>

      {!painting && (
        <div className="hero-card">
          <p className="quote">&ldquo;{QUOTE.text}&rdquo;</p>
          <p className="quote-attr">— {QUOTE.attribution}</p>
          <h1>{GALLERY_NAME}</h1>
          <p className="tagline">{TAGLINE}</p>
          <p className="scroll-hint">Scroll to walk through the gallery ↓</p>
        </div>
      )}

      {painting && (
        <div className="info-card" key={painting.id}>
          <p className="info-count">
            {index + 1} / {total}
          </p>
          <h2>{painting.title}</h2>
          <p className="meta">
            {painting.medium}
            {painting.year ? ` · ${painting.year}` : ""} · {painting.size}
          </p>
          <p className="blurb">{painting.blurb}</p>
          <div className="info-footer">
            <span className="price">{painting.price}</span>
            <button type="button" onClick={() => onInquire(painting)}>
              Inquire to buy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
