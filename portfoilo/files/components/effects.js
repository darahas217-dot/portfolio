// Floating equations, 3D four-bar linkage, gradient-descent surface. No libraries.
(function boot() {
  const q = s => document.querySelector(s);
  const root = q('.pf'), main = q('.stMain'), m = q('#mech'), l = q('#loss');
  if (!root || !main || !m || !l) return setTimeout(boot, 100);
  if (m.dataset.on) return;
  m.dataset.on = 1;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = '#64D6A0', C = '#A3ADA5';

  const bg = document.createElement('canvas');
  bg.id = 'fx';
  bg.setAttribute('aria-hidden', 'true');
  main.prepend(bg);
  const EQ = ['F = ma','L = r × p = Iω','τ = r × F','v² = u² + 2as','s = ut + ½at²','r = x î + y ĵ + z k̂',
    '∫ e⁻ˣ² dx = √π','d/dx (sin x) = cos x','Av = λv','det(A − λI) = 0','∇f = ⟨∂f/∂x, ∂f/∂y, ∂f/∂z⟩','∮ F·dr = ∬ (∇×F)·dS','[a b; c d][x; y] = [ax+by; cx+dy]',
    'θ ← θ − η∇J(θ)','ŷ = wᵀx + b','J = (1/2m) Σ(ŷ − y)²','a = σ(Wx + b)','∂J/∂w = (∂J/∂a)(∂a/∂w)'];
  const HUE = [G, '#F2F4F1', '#6FE3F0'];
  const sprite = (t, col) => {
    const c = document.createElement('canvas'), x = c.getContext('2d'), font = 'italic 44px Cambria, Georgia, serif';
    x.font = font; c.width = x.measureText(t).width + 40; c.height = 88;
    x.font = font; x.fillStyle = x.shadowColor = col; x.shadowBlur = 12; x.textBaseline = 'middle'; x.fillText(t, 20, 44);
    return c;
  };
  const eqs = Array.from({length: 30}, (_, i) => ({img: sprite(EQ[i % EQ.length], HUE[i % 3]), x: i * .618 % 1, y: i * .381 % 1, z: i * .733 % 1, kind: i % 3, v: .5 + i % 5 / 4}));
  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

  function fit(c) {
    const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2);
    if (c.width !== Math.round(r.width * d) || c.height !== Math.round(r.height * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
    const x = c.getContext('2d');
    x.setTransform(d, 0, 0, d, 0, 0);
    x.clearRect(0, 0, r.width, r.height);
    return [x, r.width, r.height];
  }
  // rotate about y then x, then apply perspective
  function proj([X, Y, Z], v, s, w, h) {
    const x = X * Math.cos(v.a) + Z * Math.sin(v.a), z = Z * Math.cos(v.a) - X * Math.sin(v.a);
    const y = Y * Math.cos(v.b) - z * Math.sin(v.b), k = 9 / (9 + Y * Math.sin(v.b) + z * Math.cos(v.b));
    return [w / 2 + x * k * s, h / 2 - y * k * s];
  }
  function line(x, pts, col, width, alpha) {
    x.strokeStyle = col; x.lineWidth = width; x.globalAlpha = alpha;
    x.beginPath();
    pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p));
    x.stroke(); x.globalAlpha = 1;
  }
  function dot(x, p, r, col) { x.fillStyle = col; x.beginPath(); x.arc(...p, r, 0, 7); x.fill(); }
  function orbit(c, v, click) {
    let last, moved;
    c.onpointerdown = e => { last = [e.clientX, e.clientY]; moved = 0; c.setPointerCapture(e.pointerId); };
    c.onpointermove = e => {
      if (!last) return;
      const dx = e.clientX - last[0], dy = e.clientY - last[1];
      v.a += dx * .01; v.b = Math.max(-1.2, Math.min(1.2, v.b + dy * .01));
      moved += Math.abs(dx) + Math.abs(dy); last = [e.clientX, e.clientY];
    };
    c.onpointerup = () => { if (last && moved < 5 && click) click(); last = null; };
    c.onpointercancel = () => last = null;
  }

  // four-bar linkage: crank 1, coupler 3, rocker 2.5, ground 3
  function pose(t) {
    const bx = Math.cos(t), by = Math.sin(t), dx = 3 - bx, dy = -by, r = Math.hypot(dx, dy);
    const k = (2.75 + r * r) / (2 * r), h = Math.sqrt(9 - k * k);
    const cx = bx + (k * dx - h * dy) / r, cy = by + (k * dy + h * dx) / r, ux = cx - bx, uy = cy - by;
    return [[0, 0], [bx, by], [cx, cy], [3, 0], [bx + .5 * ux - .55 * uy, by + .5 * uy + .55 * ux]];
  }
  const at = (p, z) => [p[0] - 1.4, p[1] - 1.3, z];
  const curve = Array.from({length: 181}, (_, i) => at(pose(i / 90 * Math.PI)[4], -.4));
  const mv = {a: -.5, b: .25}, lv = {a: .6, b: .55};
  orbit(m, mv);
  function fill(x, pts, col, alpha) { x.fillStyle = col; x.globalAlpha = alpha; x.beginPath(); pts.forEach(p => x.lineTo(...p)); x.fill(); x.globalAlpha = 1; }
  function gear(x, P, cx, cy, R, teeth, rot, col) {
    [.8, .6].forEach((z, front) => {
      const ring = Array.from({length: teeth * 4 + 1}, (_, i) => { const a = rot + i / teeth / 2 * Math.PI, r = R + (i % 4 < 2 ? .07 : -.07); return P(at([cx + r * Math.cos(a), cy + r * Math.sin(a)], z)); });
      fill(x, ring, col, .08); line(x, ring, col, 1.2, front ? .85 : .3);
    });
    line(x, [P(at([cx, cy], .6)), P(at([cx + R * .8 * Math.cos(rot), cy + R * .8 * Math.sin(rot)], .6))], col, 2, .8);
  }
  function drawMech(t) {
    const [x, w, h] = fit(m), s = Math.min(w, h) / 6.6, view = {a: mv.a + (still ? 0 : .2 * Math.sin(t * .0004)), b: mv.b}, P = p => proj(p, view, s, w, h);
    const th = still ? 1 : t * .0008, [O, B, Cc, D, Q] = pose(th), next = pose(th + .01)[4];
    for (let i = -3; i <= 3; i++) { line(x, [P([i * .8, -1.9, -2.4]), P([i * .8, -1.9, 2.4])], G, 1, .14); line(x, [P([-2.4, -1.9, i * .8]), P([2.4, -1.9, i * .8])], G, 1, .14); }
    [['x', [1, 0, 0], '#6FE3F0'], ['y', [0, 1, 0], G], ['z', [0, 0, -1], '#F2F4F1']].forEach(([name, d, col]) => {
      const o = [-2.4, -1.9, 0], e = P(o.map((c, i) => c + d[i]));
      line(x, [P(o), e], col, 2, .85); x.fillStyle = col; x.font = 'italic 15px Georgia'; x.fillText(name, e[0] + 4, e[1]);
    });
    gear(x, P, 0, 0, .9, 24, th, G);
    gear(x, P, -.96, -.96, .45, 12, -2 * th + .13, '#6FE3F0');
    x.shadowBlur = 9; x.shadowColor = G;
    line(x, curve.map(P), G, 2, .9);
    const link = (pts, z, col) => {
      x.shadowColor = col;
      pts.slice(1).forEach((p, i) => {
        const face = [[pts[i], -.14], [p, -.14], [p, .14], [pts[i], .14], [pts[i], -.14]].map(([u, d]) => P(at(u, z + d)));
        fill(x, face, col, .22); line(x, face, col, 1.8, .9);
      });
    };
    link([O, D], .4, '#4E7563'); link([O, B], .05, G); link([D, Cc], .05, '#A3ADA5');
    fill(x, [B, Cc, Q].map(p => P(at(p, -.4))), '#F2F4F1', .1); link([B, Cc, Q, B], -.4, '#F2F4F1');
    const v = [(next[0] - Q[0]) / .01, (next[1] - Q[1]) / .01], tip = P(at([Q[0] + v[0] * .6, Q[1] + v[1] * .6], -.55));
    x.shadowColor = '#6FE3F0'; line(x, [P(at(Q, -.55)), tip], '#6FE3F0', 2.5, 1); dot(x, tip, 4, '#6FE3F0'); x.fillText('v', tip[0] + 7, tip[1]);
    [O, B, Cc, D].forEach(p => dot(x, P(at(p, -.15)), 5, '#F2F4F1'));
    x.shadowColor = G; dot(x, P(at(Q, -.55)), 7, G); x.shadowBlur = 0;
    q('#mech-read').textContent = `θ = ${Math.round(th * 180 / Math.PI) % 360}°   |dP/dθ| = ${Math.hypot(...v).toFixed(2)}   drag to orbit`;
  }

  // loss surface with two-parameter gradient descent
  const f = (a, b) => .12 * (a * a + b * b) + .5 * Math.sin(1.7 * a) * Math.cos(1.7 * b);
  const lift = (a, b) => [a, f(a, b) * .9 - .85, b];
  const axis = Array.from({length: 25}, (_, i) => i / 4 - 3);
  const mesh = axis.flatMap(u => [axis.map(v => lift(u, v)), axis.map(v => lift(v, u))]);
  let path, pos, steps, grad, tick = 0;
  function step() {
    const [a, b] = pos;
    const ga = .24 * a + .85 * Math.cos(1.7 * a) * Math.cos(1.7 * b), gb = .24 * b - .85 * Math.sin(1.7 * a) * Math.sin(1.7 * b);
    grad = Math.hypot(ga, gb);
    if (grad < .02 || steps > 200) return false;
    pos = [a - .12 * ga, b - .12 * gb]; steps++; path.push(lift(...pos));
    return true;
  }
  function drop() {
    pos = [Math.random() * 5 - 2.5, Math.random() * 5 - 2.5]; path = [lift(...pos)]; steps = 0; grad = 1;
    if (still) while (step());
  }
  drop();
  orbit(l, lv, drop);
  const quads = axis.slice(1).flatMap((u, i) => axis.slice(1).map((v, j) => [lift(axis[i], axis[j]), lift(u, axis[j]), lift(u, v), lift(axis[i], v)]));
  let rest = 0;
  function drawLoss(t) {
    const [x, w, h] = fit(l), s = Math.min(w / 8, h / 5), view = {a: lv.a + (still ? 0 : t * .00007), b: lv.b}, P = p => proj(p, view, s, w, h);
    const far = p => p[1] * Math.sin(view.b) + (p[2] * Math.cos(view.a) - p[0] * Math.sin(view.a)) * Math.cos(view.b);
    quads.map(c => [far(c[0]) + far(c[2]), c]).sort((a, b) => b[0] - a[0]).forEach(([, c]) => {
      const k = Math.min(1, (c[0][1] + 1.25) / 2.6), pts = c.map(P);
      fill(x, pts, `hsl(${190 - 45 * k} 70% ${14 + 34 * k}%)`, .85); line(x, [...pts, pts[0]], G, .6, .35);
    });
    if (!still && ++tick % 5 === 0 && !step() && ++rest > 40) { rest = 0; drop(); }
    const end = P(path[path.length - 1]);
    x.shadowBlur = 18; x.shadowColor = '#fff';
    line(x, path.map(P), '#fff', 3, 1); line(x, [end, [end[0], end[1] - 34]], '#fff', 1, .8); dot(x, end, 8, '#fff'); x.shadowBlur = 0;
    q('#loss-read').textContent = `step ${steps}   loss ${(f(...pos) + .42).toFixed(3)}   ${grad < .02 ? 'settled in a minimum' : 'descending'}. Drag to rotate, click to drop again.`;
  }

  const n = q('#net'), input = [1, 0, 1], size = [3, 5, 4, 2];
  const W = size.slice(1).map((k, a) => Array.from({length: k}, (_, i) => Array.from({length: size[a]}, (_, j) => 2 * Math.sin(7 * a + 3 * i + 5 * j + 1))));
  const node = (a, i, w, h) => [w * (.1 + .72 * a / 3), h * (i + 1) / (size[a] + 1)];
  n.onclick = e => {
    const r = n.getBoundingClientRect();
    input.forEach((v, i) => { const p = node(0, i, r.width, r.height); if (Math.hypot(e.clientX - r.left - p[0], e.clientY - r.top - p[1]) < 28) input[i] = 1 - v; });
  };
  function drawNet(t) {
    const [x, w, h] = fit(n), A = [input], phase = still ? .5 : t * .0009 % 3;
    W.forEach(layer => { const prev = A[A.length - 1]; A.push(layer.map(row => 1 / (1 + Math.exp(-row.reduce((sum, wt, j) => sum + wt * prev[j], 0))))); });
    W.forEach((layer, a) => layer.forEach((row, i) => row.forEach((wt, j) => {
      const p = node(a, j, w, h), z = node(a + 1, i, w, h), col = wt > 0 ? G : '#6FE3F0', u = phase - a;
      line(x, [p, z], col, Math.abs(wt), .2);
      if (u >= 0 && u < 1 && A[a][j] > .3) dot(x, [p[0] + (z[0] - p[0]) * u, p[1] + (z[1] - p[1]) * u], 2.5, col);
    })));
    A.forEach((layer, a) => layer.forEach((v, i) => {
      const p = node(a, i, w, h);
      x.shadowBlur = 16 * v; x.shadowColor = G; dot(x, p, 12, '#121715'); x.globalAlpha = v; dot(x, p, 12, G); x.globalAlpha = 1; x.shadowBlur = 0;
      x.strokeStyle = G; x.stroke();
      if (a === 3) { x.fillStyle = '#F2F4F1'; x.font = '14px monospace'; x.fillText(v.toFixed(2), p[0] + 20, p[1] + 5); }
    }));
  }

  if (!still) document.querySelectorAll('.pf article').forEach(c => {
    c.onpointermove = e => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect();
      c.style.transform = `perspective(1200px) rotateY(${((e.clientX - r.left) / r.width - .5) * 4}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 4}deg)`;
    };
    c.onpointerleave = () => c.style.transform = '';
  });

  if (!still) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .05});
    document.querySelectorAll('.pf section > *').forEach(e => { e.classList.add('rv'); io.observe(e); });
  }
  const seen = c => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const wrap = (v, size) => (v % size + size) % size;
  function frame(t) {
    if (!m.isConnected) return bg.remove();
    const [x, w, h] = fit(bg), T = still ? 0 : t, sc = main.scrollTop, small = w < 700;
    for (let i = 0; i < (small ? 30 : 70); i++) {
      const k = .3 + i % 7 / 7;
      x.globalAlpha = .12 + .3 * k;
      dot(x, [wrap(i * .618 % 1 * w + T * .008 * k - mx * 30 * k, w), wrap(i * .371 % 1 * h - sc * .15 * k, h)], k * 1.5, HUE[i % 3]);
    }
    eqs.slice(0, small ? 14 : 30).forEach((e, i) => {
      let px = e.x * w, py = wrap(e.y * h - sc * .12 * (.4 + e.z), h), rot = 0;
      if (e.kind === 0) px = wrap(px + T * .012 * e.v, w + 300) - 150;
      else if (e.kind === 1) py += Math.sin(T * .0007 * e.v + i) * 18;
      else rot = Math.sin(T * .0004 * e.v + i) * .14;
      if (!still) { px -= mx * 60 * (e.z + .2); py -= my * 40 * (e.z + .2); }
      const k = (small ? .24 : .3) + e.z * .28, u = still ? .5 : (T * .00005 * e.v + i * .137) % 1;
      const show = Math.max(.01, Math.min(1, u * 6)), edge = Math.min(1, Math.abs(px - w / 2) / (w / 2));
      x.save(); x.translate(px, py); x.rotate(rot);
      x.globalAlpha = Math.max(0, (.08 + .77 * edge) * (.55 + .45 * e.z) * Math.min(1, (1 - u) * 8, py / 80, (h - py) / 80)) * (small ? .6 : 1);
      x.drawImage(e.img, 0, 0, e.img.width * show, e.img.height, -e.img.width * k / 2, -e.img.height * k / 2, e.img.width * k * show, e.img.height * k);
      x.restore();
    });
    if (seen(m)) drawMech(t);
    if (seen(n)) drawNet(t);
    if (seen(l)) drawLoss(t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
