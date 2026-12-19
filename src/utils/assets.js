// PUBLIC_URL is "" for a user page; using it keeps the CRA `homepage` setting honoured.
const base = process.env.PUBLIC_URL || "";

export const asset = (path) => `${base}${path}`;

// kind: d-top | d-tall | m-top | m-tall
export const shot = (id, kind) => asset(`/images/products/${id}-${kind}.webp`);

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const smoothstep = (t) => t * t * (3 - 2 * t);
export const pad = (n) => String(n).padStart(2, "0");

// "#a35cf5" -> "163, 92, 245", for use inside rgba(var(--c1-rgb), 0.3)
const rgbOf = (hex) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

// CSS custom properties for one product's colours.
export const themeVars = (theme) => ({
  "--c1": theme.c1,
  "--c2": theme.c2,
  "--c1-rgb": rgbOf(theme.c1),
  "--c2-rgb": rgbOf(theme.c2),
});
