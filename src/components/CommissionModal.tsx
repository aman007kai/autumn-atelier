import { useState } from "react";
import type { FormEvent } from "react";
import { ARTIST_NAME, CONTACT_EMAIL } from "../config";

const SIZE_OPTIONS = [
  "12 × 16 in (30 × 40 cm)",
  "16 × 20 in (40 × 50 cm)",
  "18 × 24 in (45 × 60 cm)",
  "24 × 36 in (60 × 90 cm)",
  "Custom size — I'll describe it below",
];

const MEDIUM_OPTIONS = [
  "Artist's choice",
  "Oil on canvas",
  "Acrylic on canvas",
  "Soft pastel on paper",
  "Ink / pen",
  "Colored pencil / graphite",
];

export default function CommissionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [size, setSize] = useState(SIZE_OPTIONS[0]);
  const [medium, setMedium] = useState(MEDIUM_OPTIONS[0]);
  const [description, setDescription] = useState("");

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Commission request from ${name}`);
    const body = encodeURIComponent(
      `Hi ${ARTIST_NAME},\n\nI'd like to commission a piece.\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Canvas size: ${size}\n` +
        `Preferred medium: ${medium}\n\n` +
        `What I have in mind:\n${description}\n`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal commission-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <h3>Commission a piece</h3>
        <p className="modal-meta">
          Tell {ARTIST_NAME} what you'd like made, and she'll follow up by email.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field-group">
              <label htmlFor="c-name">Your name</label>
              <input
                id="c-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field-group">
              <label htmlFor="c-email">Your email</label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field-group">
              <label htmlFor="c-size">Canvas size</label>
              <select id="c-size" value={size} onChange={(e) => setSize(e.target.value)}>
                {SIZE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="field-group">
              <label htmlFor="c-medium">Preferred medium</label>
              <select id="c-medium" value={medium} onChange={(e) => setMedium(e.target.value)}>
                {MEDIUM_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="c-description">What would you like created?</label>
            <textarea
              id="c-description"
              rows={4}
              placeholder="Subject, mood, colours, references — anything that helps."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="mail-button">
            Send commission request
          </button>
        </form>
        <p className="modal-note">Opens your email app with the details filled in.</p>
      </div>
    </div>
  );
}
