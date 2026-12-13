export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Monospace advance is 0.6em in both JetBrains Mono weights. tracking is in em.
export const monoWidth = (chars, size, tracking = 0) => chars * (0.6 * size + tracking * size);

// Embedded faces first. The fallbacks only show if a client drops data-URL fonts.
export const MONO = "J, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
export const SANS = "G, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
