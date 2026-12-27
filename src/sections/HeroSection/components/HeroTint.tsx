// The bouquet's lilac over the lace. The opening video and the hero use the same tint,
// so nothing shifts in colour when one becomes the other.
export const HeroTint = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0"
    style={{
      background:
        "radial-gradient(ellipse 50% 50% at center, rgba(226,170,190,0.12) 0%, rgba(210,150,184,0.1) 66%, rgba(201,148,188,0.22) 88%, rgba(192,134,178,0.36) 125%)",
    }}
  ></div>
);
