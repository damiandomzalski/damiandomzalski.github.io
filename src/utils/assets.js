// PUBLIC_URL is "" for a user page; using it keeps the CRA `homepage` setting honoured.
const base = process.env.PUBLIC_URL || "";

export const asset = (path) => `${base}${path}`;

// kind: d-top | d-tall | m-top | m-tall
export const shot = (id, kind) => asset(`/images/products/${id}-${kind}.webp`);

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const smoothstep = (t) => t * t * (3 - 2 * t);
export const pad = (n) => String(n).padStart(2, "0");

// "#a35cf5" -> [163, 92, 245]
const channels = (hex) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

// Dark text on light backgrounds, white text on dark ones.
const inkOn = (hex) => {
  const [r, g, b] = channels(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#111114" : "#ffffff";
};

// CSS custom properties for one product: its two accent colours (also as rgb channels for rgba()) and the
// colour of the page header, which the phone's status bar continues.
export const themeVars = (theme) => {
  const bar = theme.bar || "#0b0b10";
  return {
    "--c1": theme.c1,
    "--c2": theme.c2,
    "--c1-rgb": channels(theme.c1).join(", "),
    "--c2-rgb": channels(theme.c2).join(", "),
    "--bar": bar,
    "--bar-ink": inkOn(bar),
  };
};
