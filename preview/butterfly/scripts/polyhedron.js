'use strict';

const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const scale = (a, factor) => a.map(value => value * factor);
const minus = (a, b) => a.map((value, i) => value - b[i]);
const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
const unit = a => scale(a, 1 / Math.hypot(...a));
const centerOf = points => [0, 1, 2].map(i => points.reduce((sum, p) => sum + p[i], 0) / points.length);

// Signed permutations of (1, k, k) give the 24 vertices.
const k = Math.SQRT2 - 1;
const vertices = [];
for (const x of [-1, 1]) {
  for (const y of [-1, 1]) {
    for (const z of [-1, 1]) {
      vertices.push([x, k * y, k * z], [k * x, y, k * z], [k * x, k * y, z]);
    }
  }
}

const panels = [];
function addPanel(kind, rim, hole = []) {
  const center = centerOf(rim);
  const u = unit(minus(rim[1], rim[0]));
  const n = unit(cross(u, minus(rim[2], rim[0])));
  const v = cross(n, u);
  const position = center.map(value => `calc(var(--frame-half) * ${value.toFixed(6)})`);
  const basis = [...u, 0, ...v, 0, ...n, 0, 0, 0, 0, 1].map(x => +x.toFixed(6));
  let accents = '';
  const path = [rim, hole].filter(loop => loop.length).map(loop => {
    const points = loop.map(p => {
      const delta = minus(p, center);
      return [100 * dot(delta, u), 100 * dot(delta, v)];
    });
    const coords = (x, y) => x.toFixed(2) + ' ' + y.toFixed(2);
    let outline = 'M' + coords(...points[0]);
    points.forEach(([x, y], i) => {
      const [nextX, nextY] = points[(i + 1) % points.length];
      // A slight pen bow keeps the endpoints fixed at the geometric joints.
      const bow = i % 2 === 0 ? .009 : -.006;
      const midX = (x + nextX) / 2 - (nextY - y) * bow;
      const midY = (y + nextY) / 2 + (nextX - x) * bow;
      outline += 'Q' + coords(midX, midY) + ' ' + coords(nextX, nextY);
      // A short second pencil pass near the rim, leaving most of the paper bare.
      if (kind === 'outer' && loop === rim) {
        const along = t => coords(.97 * (x + t * (nextX - x)), .97 * (y + t * (nextY - y)));
        accents += 'M' + along(.09) + 'Q' + coords(midX * .96, midY * .96) + ' ' + along(i % 2 ? .54 : .77);
      }
    });
    return outline + 'Z';
  }).join('');
  panels.push({ kind, path, accents, normal: n.map(value => +value.toFixed(6)), transform: `translate3d(${position.join(',')}) matrix3d(${basis.join(',')})` });
}

// Each supporting plane yields one square or triangle. Cut a window in it,
// then connect the opening to the smaller interior shell with inked reveals.
for (const x of [-1, 0, 1]) {
  for (const y of [-1, 0, 1]) {
    for (const z of [-1, 0, 1]) {
      if (!x && !y && !z) continue;
      const normal = [x, y, z];
      const offset = Math.max(...vertices.map(p => dot(normal, p)));
      const rim = vertices.filter(p => Math.abs(dot(normal, p) - offset) < 1e-8);
      const center = centerOf(rim);
      const u = unit(minus(rim[0], center));
      const v = cross(unit(normal), u);
      const angle = p => Math.atan2(dot(p, v), dot(p, u));
      rim.sort((a, b) => angle(a) - angle(b));
      const apothem = Math.hypot(...minus(centerOf(rim.slice(0, 2)), center));
      const hole = rim.map(p => minus(p, scale(minus(p, center), .075 / apothem)));
      const inside = hole.map(p => scale(p, .91));
      addPanel('outer', rim, hole);
      addPanel('inner', rim.map(p => scale(p, .91)).reverse(), [...inside].reverse());
      hole.forEach((p, i) => {
        const j = (i + 1) % hole.length;
        addPanel('reveal', [p, hole[j], inside[j], inside[i]]);
      });
    }
  }
}

hexo.extend.helper.register('ph_frame_panels', () => panels);
