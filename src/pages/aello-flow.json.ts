// The aello run behind the flow pictures, trimmed for the browser: velocities as 16-bit
// integers, cells inside or beside a wing filled from their neighbours (the wing is drawn
// over them), and every second surface point.
import data from '../assets/aello/aello_two_element.json';

const { nx, nz } = data.grid;

function fill(values: (number | null)[]) {
  const out = values.slice();
  let holes = out.flatMap((v, i) => (v === null ? [i] : []));
  while (holes.length) {
    const found: [number, number][] = [];
    for (const i of holes) {
      const col = i % nx;
      const row = (i - col) / nx;
      const near = [
        col > 0 ? out[i - 1] : null,
        col < nx - 1 ? out[i + 1] : null,
        row > 0 ? out[i - nx] : null,
        row < nz - 1 ? out[i + nx] : null,
      ].filter((v): v is number => v !== null);
      if (near.length) found.push([i, near.reduce((a, b) => a + b, 0) / near.length]);
    }
    if (!found.length) break;
    found.forEach(([i, v]) => (out[i] = v));
    holes = holes.filter((i) => out[i] === null);
  }
  return out as number[];
}

function pack(u: number[], w: number[]) {
  const pairs = new Int16Array(u.length * 2);
  u.forEach((value, i) => {
    pairs[2 * i] = Math.round(value * 1000);
    pairs[2 * i + 1] = Math.round(w[i] * 1000);
  });
  return Buffer.from(pairs.buffer).toString('base64');
}

const thin = (a: number[]) => a.filter((_, i) => i % 2 === 0 || i === a.length - 1);

export const GET = () =>
  new Response(
    JSON.stringify({
      grid: data.grid,
      states: data.states.map((s) => ({
        flap: s.flap_deg,
        h: s.ride_height_mm,
        cdf: s.downforce_coefficient,
        uw: pack(fill(s.u), fill(s.w)),
        wings: Object.values(s.elements).map((e) => ({ x: thin(e.x), z: thin(e.z), cp: thin(e.cp) })),
      })),
    })
  );
