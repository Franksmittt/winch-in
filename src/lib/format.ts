/** ZAR price with a thin-space thousands separator: R25 995 (VAT inclusive as listed). */
export function zar(value: number | null | undefined, opts: { cents?: boolean } = {}): string {
  if (value == null) return "Price on request";
  const n = opts.cents ? value.toFixed(2) : String(Math.round(value));
  const [int, dec] = n.split(".");
  const spaced = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return `R${spaced}${dec ? "," + dec : ""}`;
}

/** Amortised monthly instalment, rounded to whole rand. No raw floats ever reach the UI. */
export function monthlyInstalment(principal: number, aprPercent: number, months: number): number {
  if (principal <= 0) return 0;
  const r = aprPercent / 100 / 12;
  if (r === 0) return Math.round(principal / months);
  const pay = (principal * r) / (1 - Math.pow(1 + r, -months));
  return Math.round(pay);
}
