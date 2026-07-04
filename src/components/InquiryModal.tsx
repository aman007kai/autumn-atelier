import type { Painting } from "../data/paintings";
import { ARTIST_NAME, CONTACT_EMAIL } from "../config";

export default function InquiryModal({
  painting,
  onClose,
}: {
  painting: Painting | null;
  onClose: () => void;
}) {
  if (!painting) return null;

  const subject = encodeURIComponent(`Inquiry: ${painting.title}`);
  const body = encodeURIComponent(
    `Hi ${ARTIST_NAME},\n\nI'm interested in "${painting.title}" (${painting.medium}). Could you share pricing and availability?\n\nThanks,\n`
  );
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <h3>Inquire about &ldquo;{painting.title}&rdquo;</h3>
        <p className="modal-meta">
          {painting.medium}
          {painting.year ? ` · ${painting.year}` : ""} · {painting.size}
        </p>
        <a className="mail-button" href={mailto}>
          Email {ARTIST_NAME} about this piece
        </a>
        <p className="modal-note">Opens your email app with the details filled in.</p>
      </div>
    </div>
  );
}
