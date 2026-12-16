import {
  BufferGeometry,
  Float32BufferAttribute,
  Shape,
  ShapeGeometry,
} from "three";

// Sweep a rounded rectangular glass section around an arch or a complete lens.
// Path coordinates and section coordinates stay independent of screen size.
export function casting(
  radius: number,
  rise: number,
  gauge: number,
  depth: number,
) {
  const pos: number[] = [],
    uv: number[] = [],
    index: number[] = [];
  const segments = 128,
    sides = 48;
  const path: [number, number, number][] = [];
  if (rise) path.push([radius, 0, 0]);
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * (rise ? 1 : 2);
    path.push([Math.cos(a) * radius, rise + Math.sin(a) * radius, a]);
  }
  if (rise) path.push([-radius, 0, Math.PI]);
  const profile = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.46);
  path.forEach(([x, y, a], i) => {
    for (let j = 0; j < sides; j++) {
      const b = (j / sides) * Math.PI * 2;
      const u = profile(Math.cos(b)),
        v = profile(Math.sin(b));
      pos.push(
        x + gauge * u * Math.cos(a),
        y + gauge * u * Math.sin(a),
        depth * v,
      );
      uv.push(u, v);
      if (i) {
        const p = (i - 1) * sides + j,
          q = (i - 1) * sides + ((j + 1) % sides);
        index.push(p, p + sides, q, q, p + sides, q + sides);
      }
    }
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export function opening(r: number, h: number) {
  const profile = new Shape();
  if (h) profile.moveTo(r, 0);
  profile.absarc(0, h, r, 0, h ? Math.PI : Math.PI * 2, false);
  if (h) profile.lineTo(-r, 0);
  if (h) profile.lineTo(r, 0);
  profile.closePath();
  const geometry = new ShapeGeometry(profile, 96);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++)
    uv.setXY(
      i,
      position.getX(i) / (2 * r) + 0.5,
      (position.getY(i) + (h ? 0 : r)) / (r + (h || r)),
    );
  return geometry;
}
