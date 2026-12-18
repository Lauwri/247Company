import { box, text, type Ctx } from './draw';
import { BRAND_DARK, BRAND_YELLOW, LOGO_BAR_PATH, LOGO_H, LOGO_MARK_PATH, LOGO_W, MARK_H } from './logoPaths';

export { BRAND_DARK, BRAND_YELLOW };

/** Path2D-oliot luodaan vasta ensimmäisessä piirrossa (testit ajetaan Nodessa ilman canvasia). */
let markPath: Path2D | null = null;
let barPath: Path2D | null = null;

function paths(): { mark: Path2D; bar: Path2D } {
  if (!markPath || !barPath) {
    markPath = new Path2D(LOGO_MARK_PATH);
    barPath = new Path2D(LOGO_BAR_PATH);
  }
  return { mark: markPath, bar: barPath };
}

/**
 * 247 Companyn koko logo (merkki ja 247COMPANY.FI-palkki) vasen yläkulma (x, y), leveys w.
 * Palkin kirjaimet jäävät reiäksi, joten tausta näkyy niiden läpi. Palauttaa korkeuden.
 */
export function drawBrandLogo(ctx: Ctx, x: number, y: number, w: number, color: string): number {
  const k = w / LOGO_W;
  const { mark, bar } = paths();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.fillStyle = color;
  ctx.fill(mark, 'evenodd');
  ctx.fill(bar, 'evenodd');
  ctx.restore();
  return LOGO_H * k;
}

/** Pelkkä 247-merkki keskitettynä pisteeseen (cx, cy), korkeus h. */
export function drawBrandMark(ctx: Ctx, cx: number, cy: number, h: number, color: string): void {
  const k = h / MARK_H;
  const { mark } = paths();
  ctx.save();
  ctx.translate(cx - (LOGO_W * k) / 2, cy - h / 2);
  ctx.scale(k, k);
  ctx.fillStyle = color;
  ctx.fill(mark, 'evenodd');
  ctx.restore();
}

/**
 * Koneiden kylkimerkki: musta kilpi, keltainen reunus, keltainen 247-merkki ja
 * teksti 247 / COMPANY. Keskipiste (cx, cy), leveys w, korkeus 0,44 × w.
 */
export function drawLogo(ctx: Ctx, cx: number, cy: number, w: number): void {
  const h = w * 0.44;
  const x0 = cx - w / 2;
  box(ctx, x0, cy - h / 2, w, h, w * 0.06, BRAND_DARK, BRAND_YELLOW, w * 0.024);
  const mh = h * 0.62;
  const mw = (mh * LOGO_W) / MARK_H;
  drawBrandMark(ctx, x0 + w * 0.07 + mw / 2, cy, mh, BRAND_YELLOW);
  const tx = x0 + w * 0.07 + mw + (w * 0.93 - w * 0.07 - mw) / 2;
  text(ctx, '247', tx, cy - h * 0.1, h * 0.5, BRAND_YELLOW, 'center', 900);
  text(ctx, 'COMPANY', tx, cy + h * 0.27, h * 0.25, '#ffffff', 'center', 800);
}
