/*
 * Builds the line art that runs down the white part of the home page: a vine
 * rail in each side margin, with a medallion every so often, and an ornamental
 * divider between sections whose bands run from the rails in to a centre
 * emblem. Sizes are in CSS pixels of the area it is drawn over.
 *
 * Each stroke carries [a, b]: it starts drawing when the reveal line (a point
 * a little above the bottom of the screen) reaches y = a and is fully drawn at
 * y = b, so the art grows down the page as the visitor scrolls.
 */

export type Stroke = { d: string; a: number; b: number };

const f = (v: number) => Math.round(v * 10) / 10;

class Art {
  strokes: Stroke[] = [];
  add(d: string, a: number, b: number) {
    this.strokes.push({ d, a, b: Math.max(b, a + 1) });
  }
  line(x0: number, y0: number, x1: number, y1: number, a: number, b: number) {
    this.add(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, a, b);
  }
  circle(cx: number, cy: number, r: number, a: number, b: number) {
    this.add(
      `M${f(cx - r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 0 ${f(cx + r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 0 ${f(cx - r)} ${f(cy)}`,
      a,
      b,
    );
  }
  sparkle(cx: number, cy: number, s: number, a: number, b: number) {
    const k = s * 0.26;
    this.add(
      `M${f(cx)} ${f(cy - s)}Q${f(cx + k)} ${f(cy - k)} ${f(cx + s)} ${f(cy)}Q${f(cx + k)} ${f(cy + k)} ${f(cx)} ${f(cy + s)}Q${f(cx - k)} ${f(cy + k)} ${f(cx - s)} ${f(cy)}Q${f(cx - k)} ${f(cy - k)} ${f(cx)} ${f(cy - s)}`,
      a,
      b,
    );
  }
  diamond(cx: number, cy: number, s: number, a: number, b: number) {
    this.add(
      `M${f(cx)} ${f(cy - s)}L${f(cx + s)} ${f(cy)}L${f(cx)} ${f(cy + s)}L${f(cx - s)} ${f(cy)}Z`,
      a,
      b,
    );
  }
  leaf(
    bx: number,
    by: number,
    deg: number,
    len: number,
    a: number,
    b: number,
    rib = true,
  ) {
    const r = (deg * Math.PI) / 180;
    const tx = bx + Math.cos(r) * len;
    const ty = by + Math.sin(r) * len;
    const mx = (bx + tx) / 2;
    const my = (by + ty) / 2;
    const nx = -Math.sin(r) * len * 0.34;
    const ny = Math.cos(r) * len * 0.34;
    this.add(
      `M${f(bx)} ${f(by)}Q${f(mx + nx)} ${f(my + ny)} ${f(tx)} ${f(ty)}Q${f(mx - nx)} ${f(my - ny)} ${f(bx)} ${f(by)}`,
      a,
      b,
    );
    if (rib)
      this.line(
        bx + (tx - bx) * 0.15,
        by + (ty - by) * 0.15,
        bx + (tx - bx) * 0.8,
        by + (ty - by) * 0.8,
        a,
        b,
      );
  }
  rays(
    cx: number,
    cy: number,
    r0: number,
    r1: number,
    n: number,
    a: number,
    b: number,
  ) {
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const rr = i % 2 ? r1 * 0.8 + r0 * 0.2 : r1;
      this.line(
        cx + Math.cos(t) * r0,
        cy + Math.sin(t) * r0,
        cx + Math.cos(t) * rr,
        cy + Math.sin(t) * rr,
        a,
        b,
      );
    }
  }
}

/** A medallion on a rail: two rings and one of five emblems inside. */
function medallion(art: Art, cx: number, cy: number, k: number, kind: number) {
  const a = cy - 30 * k;
  const b = cy + 20 * k;
  art.circle(cx, cy, 19 * k, a, b);
  art.circle(cx, cy, 15 * k, a, b);
  switch (kind % 5) {
    case 0:
      art.sparkle(cx, cy, 9 * k, a, b);
      break;
    case 1:
      art.circle(cx, cy, 4 * k, a, b);
      art.rays(cx, cy, 6.5 * k, 11 * k, 12, a, b);
      break;
    case 2:
      art.diamond(cx, cy, 8 * k, a, b);
      art.diamond(cx, cy, 3.5 * k, a, b);
      break;
    case 3: {
      const r = 8 * k;
      const x0 = cx + Math.cos(-1.1) * r;
      const y0 = cy + Math.sin(-1.1) * r;
      const x1 = cx + Math.cos(1.1) * r;
      const y1 = cy + Math.sin(1.1) * r;
      art.add(
        `M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 1 0 ${f(x1)} ${f(y1)}A${f(r * 1.15)} ${f(r * 1.15)} 0 0 1 ${f(x0)} ${f(y0)}`,
        a,
        b,
      );
      break;
    }
    default:
      for (let i = 0; i < 6; i++) art.leaf(cx, cy, i * 60, 9 * k, a, b, false);
  }
}

/** One side's vine rail from y0 to y1, with medallions at `nodes`. */
function rail(
  art: Art,
  cx: number,
  y0: number,
  y1: number,
  k: number,
  nodes: number[],
  side: 1 | -1,
) {
  const gap = 26 * k; // the stem stops this far either side of a medallion
  const step = 36 * k; // half a wave
  const sway = 7 * k;
  const outer = cx - side * 30 * k; // straight rule on the page-edge side
  let y = y0;
  let i = 0;
  while (y < y1) {
    const yn = Math.min(y + step, y1);
    const blocked = nodes.some((n) => yn > n - gap && y < n + gap);
    if (!blocked) {
      const s = i % 2 ? 1 : -1;
      art.add(
        `M${f(cx)} ${f(y)}Q${f(cx + s * sway)} ${f((y + yn) / 2)} ${f(cx)} ${f(yn)}`,
        y,
        yn,
      );
      if (yn - y > step * 0.8) {
        // A leaf on the outside of each bend, pointing up and away.
        const ly = (y + yn) / 2;
        const deg = s > 0 ? -40 : 220;
        art.leaf(cx + s * sway * 0.5, ly, deg, 17 * k, ly - 8, ly + 14);
      }
    }
    // The outer rule, with a small diamond every few waves.
    art.line(outer, y, outer, yn, y, yn);
    if (i % 5 === 2) art.diamond(outer, (y + yn) / 2, 3.5 * k, y, yn);
    if (i % 7 === 4)
      art.sparkle(cx + side * 24 * k, (y + yn) / 2, 4.5 * k, y, yn);
    if (i % 7 === 1) art.circle(cx + side * 22 * k, (y + yn) / 2, 1.3, y, yn);
    y = yn;
    i++;
  }
  nodes.forEach((n, j) => medallion(art, cx, n, k, j + (side > 0 ? 0 : 2)));
  // Ends: a bud at the top, a small flower at the bottom.
  art.leaf(cx, y0, -90, 16 * k, y0 - 10, y0 + 10);
  for (let j = 0; j < 5; j++)
    art.leaf(cx, y1 + 6 * k, j * 72 - 90, 9 * k, y1 - 20, y1, false);
}

/** A divider at y: three bands from each rail in to a centre emblem. */
function divider(
  art: Art,
  W: number,
  y: number,
  xL: number,
  xR: number,
  k: number,
) {
  const cx = W / 2;
  const half = 64;
  // Emblem first, then the bands draw outward from it.
  const ea = y - 220;
  const eb = y - 140;
  art.diamond(cx, y, 11, ea, eb);
  art.diamond(cx, y, 5, ea, eb);
  art.circle(cx, y, 22, ea, eb);
  art.add(
    `M${f(cx - 34)} ${f(y - 2)}A34 34 0 0 1 ${f(cx + 34)} ${f(y - 2)}`,
    ea,
    eb,
  );
  art.rays(cx, y - 2, 40, 50, 0, ea, eb);
  for (let i = 0; i < 7; i++) {
    const t = Math.PI + (i / 6) * Math.PI;
    art.line(
      cx + Math.cos(t) * 40,
      y - 2 + Math.sin(t) * 40,
      cx + Math.cos(t) * (i % 2 ? 46 : 52),
      y - 2 + Math.sin(t) * (i % 2 ? 46 : 52),
      ea,
      eb,
    );
  }
  for (const s of [-1, 1]) {
    art.leaf(cx + s * 26, y + 14, 90 - s * 55, 18, ea, eb, false);
    art.sparkle(cx + s * 90, y - 24, 5, ea, eb);
    const end = s < 0 ? xL : xR;
    for (const o of [-6, 0, 6]) {
      art.line(cx + s * half, y + o, end, y + o, y - 140, y);
    }
    art.circle(cx + s * (half + 40), y + 14, 1.4, y - 140, y);
  }
  void k;
}

export function buildPageArt(
  W: number,
  H: number,
  dividers: number[],
): { strokes: Stroke[]; rails: boolean } {
  const art = new Art();
  // Same maths as the page container: 82rem wide, inside the gutter.
  const gutter = Math.min(48, Math.max(20, 9.6 + W * 0.03));
  const edge = Math.max(gutter, (W - 1312) / 2 + gutter);
  const rails = edge >= 44;
  const railW = Math.min(edge * 0.8, 120);
  const k = railW / 90;
  const cxL = edge / 2;
  const cxR = W - edge / 2;

  if (rails) {
    const y0 = 40;
    const y1 = H - 60;
    const nodes: number[] = [...dividers];
    // A medallion roughly every 420px, kept clear of the dividers.
    for (let y = y0 + 240; y < y1 - 160; y += 420) {
      if (dividers.every((d) => Math.abs(d - y) > 180)) nodes.push(y);
    }
    nodes.sort((p, q) => p - q);
    rail(art, cxL, y0, y1, k, nodes, -1);
    rail(art, cxR, y0, y1, k, nodes, 1);
  }
  const inset = rails ? 20 * k : 0;
  for (const d of dividers) {
    divider(
      art,
      W,
      d,
      rails ? cxL + inset : gutter,
      rails ? cxR - inset : W - gutter,
      k,
    );
  }
  return { strokes: art.strokes, rails };
}
