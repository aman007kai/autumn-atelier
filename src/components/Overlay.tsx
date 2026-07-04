import { useState } from "react";
import type { Painting } from "../data/paintings";
import {
  ARTIST_BIO,
  ARTIST_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  GALLERY_NAME,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  QUOTE,
  TAGLINE,
} from "../config";

function ContactLinks() {
  return (
    <div className="contact-row">
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      <a href={`tel:${CONTACT_PHONE.replace(/\s+/g, "")}`}>{CONTACT_PHONE}</a>
      <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
        {INSTAGRAM_HANDLE}
      </a>
    </div>
  );
}

export default function Overlay({
  index,
  total,
  paintings,
  onInquire,
  onCommission,
}: {
  index: number;
  total: number;
  paintings: Painting[];
  onInquire: (painting: Painting) => void;
  onCommission: () => void;
}) {
  const painting = index >= 0 && index < total ? paintings[index] : null;
  const isOutro = index === total;
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="overlay">
      <header className="overlay-header">
        <div className="brand-block">
          <span className="brand">{GALLERY_NAME}</span>
          <span className="artist">by {ARTIST_NAME}</span>
        </div>
        <div className="header-actions">
          <button type="button" className="commission-btn" onClick={onCommission}>
            Commission a piece
          </button>
          <ContactLinks />
        </div>
      </header>

      {!painting && !isOutro && (
        <div className="hero-card">
          <p className="quote">&ldquo;{QUOTE.text}&rdquo;</p>
          <p className="quote-attr">— {QUOTE.attribution}</p>
          <h1>{GALLERY_NAME}</h1>
          <p className="tagline">{TAGLINE}</p>
          <p className="scroll-hint">Scroll to walk through the gallery ↓</p>
        </div>
      )}

      {painting && (
        <div className={`info-card${collapsed ? " collapsed" : ""}`} key={painting.id}>
          <div className="info-head">
            <p className="info-count">
              {index + 1} / {total}
            </p>
            <button
              type="button"
              className="collapse-toggle"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Show painting details" : "Hide painting details"}
            >
              {collapsed ? "Details ⌃" : "Minimise ⌄"}
            </button>
          </div>
          <h2>{painting.title}</h2>
          {!collapsed && (
            <>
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
            </>
          )}
        </div>
      )}

      {isOutro && (
        <div className="outro-card">
          <p className="outro-label">About the artist</p>
          <h2>{ARTIST_NAME}</h2>
          <p className="outro-bio">{ARTIST_BIO}</p>
          <div className="outro-commission">
            <p>Want a piece made just for you?</p>
            <button type="button" className="commission-btn" onClick={onCommission}>
              Commission a piece
            </button>
          </div>
          <ContactLinks />
        </div>
      )}
    </div>
  );
}
