// Las manos que construyeron la historia · Dibujo sin tarjeta gráfica (v3.39)
// Motor común a los cinco capítulos. Cuando el navegador no puede usar WebGL, pinta en un lienzo 2D la misma escena de Three.js:
// proyecta los triángulos con la cámara de la etapa, resuelve qué queda delante punto a punto y aplica color, textura y luz.
// Las etapas no saben qué motor las dibuja: gestos, textos y progreso son los mismos. Sin sombras ni reflejos.
import * as THREE from "three";

const PEDIR_2D = new URLSearchParams(location.search).get("dibujo") === "2d";   // para verlo en un equipo que sí tiene WebGL
const G = 1 / 2.2;
const gamma = (x) => Math.pow(Math.max(0, x), G);

// ---------- Texturas: píxeles leídos de su lienzo, con versiones reducidas para verlas de lejos sin ruido ----------
const lector = document.createElement("canvas"), ctxL = lector.getContext("2d", { willReadFrequently: true });
const clavesFuente = new WeakMap(), texturas = new Map(); let nFuente = 0;
function pixeles(imagen, w, h) {
  lector.width = w; lector.height = h; ctxL.clearRect(0, 0, w, h); ctxL.drawImage(imagen, 0, 0, w, h);
  return new Uint32Array(ctxL.getImageData(0, 0, w, h).data.buffer);
}
const medidas = (t) => { const i = t && t.image; return i && (i.naturalWidth || i.width) ? [i.naturalWidth || i.width, i.naturalHeight || i.height] : null; };
function claveDe(t) { if (!clavesFuente.has(t.source)) clavesFuente.set(t.source, ++nFuente); return clavesFuente.get(t.source); }
// El relieve se incorpora al color una sola vez: cada punto se aclara o se oscurece según hacia dónde cae
function leerTextura(map, relieve, fuerza) {
  const base = map || relieve, m = medidas(base); if (!m) return null;
  const f = Math.min(1, 2048 / Math.max(m[0], m[1])), w = Math.max(1, Math.round(m[0] * f)), h = Math.max(1, Math.round(m[1] * f));
  const conRelieve = relieve && medidas(relieve), clave = claveDe(base) + "/" + (conRelieve ? claveDe(relieve) + "x" + fuerza : "") + (map ? "" : "b"), version = base.source.version + "/" + (conRelieve ? relieve.source.version : 0);
  const previa = texturas.get(clave); if (previa && previa.version === version) return previa;
  const px = map ? pixeles(map.image, w, h) : new Uint32Array(w * h).fill(0xffffffff);
  if (conRelieve) {
    const r = pixeles(relieve.image, w, h), k = fuerza * 0.0016 * Math.min(2, w / 512);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const n = y * w + x, a = r[((y + h - 1) % h) * w + ((x + 1) % w)] & 255, b = r[((y + 1) % h) * w + ((x + w - 1) % w)] & 255, l = Math.max(0.55, Math.min(1.45, 1 + (b - a) * k)), p = px[n];
      px[n] = (p & 0xff000000) | (Math.min(255, ((p >> 16) & 255) * l) << 16) | (Math.min(255, ((p >> 8) & 255) * l) << 8) | Math.min(255, (p & 255) * l);
    }
  }
  const t = { version, niveles: [{ w, h, px }] }; texturas.set(clave, t); return t;
}
function nivel(t, n) {
  while (t.niveles.length <= n) {
    const a = t.niveles[t.niveles.length - 1]; if (a.w < 2 || a.h < 2) return a;
    const w = a.w >> 1, h = a.h >> 1, px = new Uint32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = 2 * y * a.w + 2 * x, p = a.px[i], q = a.px[i + 1], r = a.px[i + a.w], s = a.px[i + a.w + 1];
      const c = (d) => (((p >>> d) & 255) + ((q >>> d) & 255) + ((r >>> d) & 255) + ((s >>> d) & 255) + 2) >> 2;
      px[y * w + x] = ((c(24) << 24) | (c(16) << 16) | (c(8) << 8) | c(0)) >>> 0;
    }
    t.niveles.push({ w, h, px });
  }
  return t.niveles[n];
}
// Posición dentro de la textura según se repita (1000), se corte en el borde (1001) o se refleje (1002)
function doblar(u, modo) {
  if (modo === 1000) return u - Math.floor(u);
  if (modo === 1001) return u < 0 ? 0 : u > 0.999999 ? 0.999999 : u;
  const k = Math.floor(u), f = u - k; return k & 1 ? 0.999999 - f * 0.999998 : f;
}

// ---------- Vértices ya proyectados ----------
let CAP = 0, VX, VY, VW, VR, VG, VB, VA, VU, VV, V0, V1, BR, BG, BB;
function reservar(n) {
  if (n + 8 <= CAP) return; CAP = Math.ceil((n + 8) * 1.5);
  [VX, VY, VW, VR, VG, VB, VA, VU, VV, V0, V1, BR, BG, BB] = Array.from({ length: 14 }, () => new Float32Array(CAP));
}
const pvm = new THREE.Matrix4(), pv = new THREE.Matrix4(), mw = new THREE.Matrix4(), mi = new THREE.Matrix4(), nm = new THREE.Matrix3(), blanco = new THREE.Color(1, 1, 1), ci = new THREE.Color();

function crearCapa(w, h) { const img = new ImageData(w, h); return { w, h, img, col: new Uint32Array(img.data.buffer), z: new Float32Array(w * h), fcol: new Uint32Array(w * h), fz: new Float32Array(w * h), fija: null }; }

// Estado de la pieza que se está pintando
const E = { capa: null, tex: null, wrapS: 1000, wrapT: 1000, fina: false, alfa: 1, corte: 0, suma: false, prof: true, escribe: true, simple: true, alfaTex: null, ma: null, niebla: null, vcol: false };

function triangulo(a, b, c) {
  const { capa } = E, W = capa.w, H = capa.h;
  if (VY[a] > VY[b]) { const t = a; a = b; b = t; } if (VY[b] > VY[c]) { const t = b; b = c; c = t; } if (VY[a] > VY[b]) { const t = a; a = b; b = t; }
  const x0 = VX[a], y0 = VY[a], x1 = VX[b], y1 = VY[b], x2 = VX[c], y2 = VY[c];
  if (y2 < 0 || y0 >= H || Math.max(x0, x1, x2) < 0 || Math.min(x0, x1, x2) >= W) return;
  const den = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(den) < 1e-9) return;
  const inv = 1 / den, q0 = 1 / VW[a], q1 = 1 / VW[b], q2 = 1 / VW[c];
  const dx = (f0, f1, f2) => ((f1 - f0) * (y2 - y0) - (f2 - f0) * (y1 - y0)) * inv, dy = (f0, f1, f2) => ((f2 - f0) * (x1 - x0) - (f1 - f0) * (x2 - x0)) * inv;
  const Qx = dx(q0, q1, q2), Qy = dy(q0, q1, q2), Rx = dx(VR[a], VR[b], VR[c]), Ry = dy(VR[a], VR[b], VR[c]), Gx = dx(VG[a], VG[b], VG[c]), Gy = dy(VG[a], VG[b], VG[c]), Bx = dx(VB[a], VB[b], VB[c]), By = dy(VB[a], VB[b], VB[c]);
  const { tex, simple, alfaTex, niebla } = E; let Ux = 0, Uy = 0, Tx = 0, Ty = 0, u0 = 0, v0 = 0;
  if (tex) { u0 = VU[a] * q0; v0 = VV[a] * q0; const u1 = VU[b] * q1, u2 = VU[c] * q2, v1 = VV[b] * q1, v2 = VV[c] * q2; Ux = dx(u0, u1, u2); Uy = dy(u0, u1, u2); Tx = dx(v0, v1, v2); Ty = dy(v0, v1, v2); }
  let Mx = 0, My = 0, Nx = 0, Ny = 0, m0 = 0, n0 = 0;
  if (alfaTex) { m0 = V0[a] * q0; n0 = V1[a] * q0; const m1 = V0[b] * q1, m2 = V0[c] * q2, n1 = V1[b] * q1, n2 = V1[c] * q2; Mx = dx(m0, m1, m2); My = dy(m0, m1, m2); Nx = dx(n0, n1, n2); Ny = dy(n0, n1, n2); }
  const Ax = E.vcol ? dx(VA[a], VA[b], VA[c]) : 0, Ay = E.vcol ? dy(VA[a], VA[b], VA[c]) : 0;
  const col = capa.col, zb = capa.z, prof = E.prof, escribe = E.escribe, sesgo = prof ? 0 : -1;
  const ya = Math.max(0, Math.ceil(y0 - 0.5)), yb = Math.min(H - 1, Math.ceil(y2 - 0.5) - 1);
  for (let y = ya; y <= yb; y++) {
    const py = y + 0.5, xl = x0 + (x2 - x0) * (py - y0) / (y2 - y0), xm = py < y1 ? x0 + (x1 - x0) * (py - y0) / (y1 - y0) : x1 + (x2 - x1) * (py - y1) / (y2 - y1);
    const xa = Math.max(0, Math.ceil(Math.min(xl, xm) - 0.5)), xb = Math.min(W - 1, Math.ceil(Math.max(xl, xm) - 0.5) - 1); if (xb < xa) continue;
    const ox = xa + 0.5 - x0, oy = py - y0; let n = y * W + xa, q = q0 + Qx * ox + Qy * oy, r = VR[a] + Rx * ox + Ry * oy, g = VG[a] + Gx * ox + Gy * oy, bl = VB[a] + Bx * ox + By * oy;
    let f = 0; if (niebla) { const w = 1 / Math.max(1e-6, q + Qx * (xb - xa) / 2), t = (w - niebla.near) / (niebla.far - niebla.near); f = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); }
    const e = 1 - f, fr = f * (niebla ? niebla.r : 0), fg = f * (niebla ? niebla.g : 0), fb = f * (niebla ? niebla.b : 0);
    if (!tex && simple) {
      for (let x = xa; x <= xb; x++, n++, q += Qx, r += Rx, g += Gx, bl += Bx) if (q > zb[n]) {
        zb[n] = q; const R = r * e + fr, V = g * e + fg, B = bl * e + fb;
        col[n] = 0xff000000 | ((B > 255 ? 255 : B < 0 ? 0 : B) << 16) | ((V > 255 ? 255 : V < 0 ? 0 : V) << 8) | (R > 255 ? 255 : R < 0 ? 0 : R);
      }
      continue;
    }
    let uq = 0, vq = 0, tw = 1, th = 1, px = null, fina = false;
    if (tex) {
      uq = u0 + Ux * ox + Uy * oy; vq = v0 + Tx * ox + Ty * oy;
      const k = (xb - xa) / 2, qm = q + Qx * k, um = uq + Ux * k, vm = vq + Tx * k, i2 = 1 / (qm * qm), t0 = tex.niveles[0];
      const lx = Math.hypot((Ux * qm - um * Qx) * t0.w, (Tx * qm - vm * Qx) * t0.h) * i2, ly = Math.hypot((Uy * qm - um * Qy) * t0.w, (Ty * qm - vm * Qy) * t0.h) * i2;
      const niv = Math.max(0, Math.min(10, Math.round(Math.log2(Math.max(1e-6, Math.sqrt(Math.max(lx, 0.25) * Math.max(ly, 0.25)))) - 0.2))), t = nivel(tex, niv);
      tw = t.w; th = t.h; px = t.px; fina = E.fina;
    }
    let mq = 0, nq = 0; if (alfaTex) { mq = m0 + Mx * ox + My * oy; nq = n0 + Nx * ox + Ny * oy; }
    let av = E.vcol ? VA[a] + Ax * ox + Ay * oy : 1;
    const { wrapS, wrapT, alfa, corte, suma } = E;
    for (let x = xa; x <= xb; x++, n++, q += Qx, r += Rx, g += Gx, bl += Bx, uq += Ux, vq += Tx, mq += Mx, nq += Nx, av += Ax) {
      if (prof ? q <= zb[n] : false) continue;
      const w = 1 / q; let R = r, V = g, B = bl, A = alfa * av;
      if (px) {
        const u = doblar(uq * w, wrapS), v = doblar(vq * w, wrapT); let pa;
        if (fina) {
          let fx = u * tw - 0.5, fy = v * th - 0.5; const ix = Math.floor(fx), iy = Math.floor(fy); fx -= ix; fy -= iy;
          const xi = ix < 0 ? (wrapS === 1000 ? tw - 1 : 0) : ix, xj = ix + 1 >= tw ? (wrapS === 1000 ? 0 : tw - 1) : ix + 1, yi = (iy < 0 ? (wrapT === 1000 ? th - 1 : 0) : iy) * tw, yj = (iy + 1 >= th ? (wrapT === 1000 ? 0 : th - 1) : iy + 1) * tw;
          const a0 = px[yi + xi], a1 = px[yi + xj], a2 = px[yj + xi], a3 = px[yj + xj], k3 = fx * fy, k1 = fx - k3, k2 = fy - k3, k0 = 1 - fx - k2;
          R *= ((a0 & 255) * k0 + (a1 & 255) * k1 + (a2 & 255) * k2 + (a3 & 255) * k3) * 0.00392157; V *= (((a0 >> 8) & 255) * k0 + ((a1 >> 8) & 255) * k1 + ((a2 >> 8) & 255) * k2 + ((a3 >> 8) & 255) * k3) * 0.00392157;
          B *= (((a0 >> 16) & 255) * k0 + ((a1 >> 16) & 255) * k1 + ((a2 >> 16) & 255) * k2 + ((a3 >> 16) & 255) * k3) * 0.00392157; pa = simple ? 1 : ((a0 >>> 24) * k0 + (a1 >>> 24) * k1 + (a2 >>> 24) * k2 + (a3 >>> 24) * k3) * 0.00392157;
        } else { const p = px[((v * th) | 0) * tw + ((u * tw) | 0)]; R *= (p & 255) * 0.00392157; V *= ((p >> 8) & 255) * 0.00392157; B *= ((p >> 16) & 255) * 0.00392157; pa = (p >>> 24) * 0.00392157; }
        A *= pa;
      }
      if (alfaTex) { const t = alfaTex.niveles[0], m = E.ma, mu = mq * w, mv = nq * w; A *= ((t.px[((doblar(m[1] * mu + m[4] * mv + m[7], m.t) * t.h) | 0) * t.w + ((doblar(m[0] * mu + m[3] * mv + m[6], m.s) * t.w) | 0)] >> 8) & 255) * 0.00392157; }
      if (A < corte) continue;
      if (f) { R = R * e + fr; V = V * e + fg; B = B * e + fb; }
      if (!simple && (A < 0.996 || suma)) {
        const d = col[n], k = suma ? 1 : 1 - A; if (A <= 0) continue;
        R = R * A + (d & 255) * k; V = V * A + ((d >> 8) & 255) * k; B = B * A + ((d >> 16) & 255) * k;
      }
      if (escribe) zb[n] = q;
      col[n] = 0xff000000 | ((B > 255 ? 255 : B < 0 ? 0 : B) << 16) | ((V > 255 ? 255 : V < 0 ? 0 : V) << 8) | (R > 255 ? 255 : R < 0 ? 0 : R);
    }
  }
}
// Lo que queda detrás de la cámara se recorta (el suelo del paisaje llega hasta ella)
const CERCA = 0.1;
function mezclarVertice(d, a, b, wa, wb, cx, cy) {
  const t = (CERCA - wa) / (wb - wa), m = (A) => { A[d] = A[a] + (A[b] - A[a]) * t; };
  const xa = (VX[a] - cx) * wa, xb = (VX[b] - cx) * wb, ya = (VY[a] - cy) * wa, yb = (VY[b] - cy) * wb;
  VX[d] = cx + (xa + (xb - xa) * t) / CERCA; VY[d] = cy + (ya + (yb - ya) * t) / CERCA; VW[d] = CERCA; [VR, VG, VB, VA, VU, VV, V0, V1].forEach(m);
}
function recortar(a, b, c, libre, cx, cy) {
  const e = [a, b, c], s = []; let k = libre;
  for (let i = 0; i < 3; i++) { const p = e[i], q = e[(i + 1) % 3], wp = VW[p], wq = VW[q]; if (wp >= CERCA) s.push(p); if ((wp >= CERCA) !== (wq >= CERCA)) { mezclarVertice(k, p, q, wp, wq, cx, cy); s.push(k++); } }
  for (let i = 2; i < s.length; i++) triangulo(s[0], s[i - 1], s[i]);
}

// ---------- Una pieza ----------
function pintarPieza(o, material, grupo, capa, vista, fina) {
  const g = o.geometry, P = g.attributes.position; if (!P) return;
  const N = g.attributes.normal, UV = g.attributes.uv, C = material.vertexColors ? g.attributes.color : null, nv = P.count, W = capa.w, H = capa.h, luces = vista.luces;
  reservar(nv);
  const basico = !!(material.isMeshBasicMaterial || material.isLineBasicMaterial), tex = !basico || material.map ? leerTextura(material.map || null, material.bumpMap || null, material.bumpScale || 0) : null, tm = material.map || material.bumpMap;
  E.capa = capa; E.tex = UV && tex; E.fina = fina; E.alfa = material.transparent ? material.opacity : 1; E.corte = material.alphaTest || 0; E.suma = material.blending === THREE.AdditiveBlending; E.prof = material.depthTest !== false; E.escribe = E.prof && material.depthWrite !== false;
  E.alfaTex = UV && material.alphaMap ? leerTextura(material.alphaMap, null, 0) : null; E.niebla = material.fog !== false ? vista.niebla : null; E.vcol = !!(C && C.itemSize === 4);
  E.simple = !material.transparent && !E.corte && !E.alfaTex && !E.suma && E.prof && E.escribe;
  let mt = null; if (E.tex) { if (tm.matrixAutoUpdate) tm.updateMatrix(); mt = tm.matrix.elements; E.wrapS = tm.wrapS; E.wrapT = tm.wrapT; }
  if (E.alfaTex) { const t = material.alphaMap; if (t.matrixAutoUpdate) t.updateMatrix(); E.ma = Float64Array.from(t.matrix.elements); E.ma.s = t.wrapS; E.ma.t = t.wrapT; E.ma.y = t.flipY; }
  const cr = gamma(material.color ? material.color.r : 1), cg = gamma(material.color ? material.color.g : 1), cb = gamma(material.color ? material.color.b : 1), em = !basico && material.emissive, ei = em ? material.emissiveIntensity ?? 1 : 0;
  const er = em ? material.emissive.r * ei : 0, eg = em ? material.emissive.g * ei : 0, eb = em ? material.emissive.b * ei : 0, lado = material.side, doble = lado === THREE.DoubleSide;
  const PA = P.array, NA = N && N.array, UA = UV && UV.array, CA = C && C.array, cs = C ? C.itemSize : 3, indice = g.index && g.index.array, veces = o.isInstancedMesh ? o.count : 1;
  const mcol = material.color || blanco;
  for (let k = 0; k < veces; k++) {
    let ir = cr, ig = cg, ib = cb;
    if (o.isInstancedMesh) { o.getMatrixAt(k, mi); mw.multiplyMatrices(o.matrixWorld, mi); if (o.instanceColor) { o.getColorAt(k, ci); ir *= gamma(ci.r); ig *= gamma(ci.g); ib *= gamma(ci.b); } } else mw.copy(o.matrixWorld);
    pvm.multiplyMatrices(vista.pv, mw); const m = pvm.elements, espejo = mw.determinant() < 0;
    let n = null; if (!basico && NA) n = nm.getNormalMatrix(mw).elements;
    for (let i = 0; i < nv; i++) {
      const x = PA[3 * i], y = PA[3 * i + 1], z = PA[3 * i + 2], w = m[3] * x + m[7] * y + m[11] * z + m[15], wi = Math.abs(w) < 1e-6 ? 1e6 : 1 / w;
      VX[i] = ((m[0] * x + m[4] * y + m[8] * z + m[12]) * wi * 0.5 + 0.5) * W; VY[i] = (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) * wi * 0.5) * H; VW[i] = w;
      let r = ir * 255, v = ig * 255, b = ib * 255;
      if (CA) { r *= gamma(CA[cs * i]); v *= gamma(CA[cs * i + 1]); b *= gamma(CA[cs * i + 2]); if (cs === 4) VA[i] = CA[cs * i + 3]; }
      if (n) {
        const a = NA[3 * i], c = NA[3 * i + 1], d = NA[3 * i + 2]; let nx = n[0] * a + n[3] * c + n[6] * d, ny = n[1] * a + n[4] * c + n[7] * d, nz = n[2] * a + n[5] * c + n[8] * d; const l = 1 / (Math.hypot(nx, ny, nz) || 1); nx *= l; ny *= l; nz *= l;
        for (let s = 0; s < (doble ? 2 : 1); s++) {
          const sg = s ? -1 : lado === THREE.BackSide ? -1 : 1; let lr = luces.er, lg = luces.eg, lb = luces.eb; const t = 0.5 + 0.5 * ny * sg, q = 0.85 + 0.15 * ny * sg; lr *= q; lg *= q; lb *= q;
          lr += luces.gr + (luces.cr - luces.gr) * t; lg += luces.gg + (luces.cg - luces.gg) * t; lb += luces.gb + (luces.cb - luces.gb) * t;
          for (const L of luces.dir) { const p = (nx * L.x + ny * L.y + nz * L.z) * sg; if (p > 0) { lr += p * L.r; lg += p * L.g; lb += p * L.b; } }
          if (em) { lr += er / Math.max(0.05, mcol.r); lg += eg / Math.max(0.05, mcol.g); lb += eb / Math.max(0.05, mcol.b); }
          const R = r * gamma(lr), V = v * gamma(lg), B = b * gamma(lb); if (s) { BR[i] = R; BG[i] = V; BB[i] = B; } else { VR[i] = R; VG[i] = V; VB[i] = B; }
        }
      } else { VR[i] = r; VG[i] = v; VB[i] = b; }
      if (E.tex) { const a = UA[2 * i], c = UA[2 * i + 1], v2 = mt[1] * a + mt[4] * c + mt[7]; VU[i] = mt[0] * a + mt[3] * c + mt[6]; VV[i] = tm.flipY ? 1 - v2 : v2; }
      if (E.alfaTex) { V0[i] = UA[2 * i]; V1[i] = UA[2 * i + 1]; }
    }
    if (E.alfaTex && E.ma.y && k === 0) { const e = E.ma; e[1] = -e[1]; e[4] = -e[4]; e[7] = 1 - e[7]; }
    if (o.isLine) { lineas(o, g, material, nv, capa); continue; }
    const total = indice ? indice.length : nv, ini = Math.max(grupo ? grupo.start : 0, g.drawRange.start), fin = Math.min(total, grupo ? grupo.start + grupo.count : total, g.drawRange.start + g.drawRange.count);
    const girar = doble && n;
    for (let i = ini; i + 2 < fin; i += 3) {
      const a = indice ? indice[i] : i, b = indice ? indice[i + 1] : i + 1, c = indice ? indice[i + 2] : i + 2, wa = VW[a], wb = VW[b], wc = VW[c];
      if (wa < CERCA && wb < CERCA && wc < CERCA) continue;
      const corta = wa < CERCA || wb < CERCA || wc < CERCA; let delante = true;
      if (!corta) { const ar = (VX[b] - VX[a]) * (VY[c] - VY[a]) - (VX[c] - VX[a]) * (VY[b] - VY[a]); delante = (ar < 0) !== espejo; if (!doble && delante === (lado === THREE.BackSide)) continue; }
      if (girar && !delante) {
        for (const j of [a, b, c]) { let t = VR[j]; VR[j] = BR[j]; BR[j] = t; t = VG[j]; VG[j] = BG[j]; BG[j] = t; t = VB[j]; VB[j] = BB[j]; BB[j] = t; }
        if (corta) recortar(a, b, c, nv, W / 2, H / 2); else triangulo(a, b, c);
        for (const j of [a, b, c]) { let t = VR[j]; VR[j] = BR[j]; BR[j] = t; t = VG[j]; VG[j] = BG[j]; BG[j] = t; t = VB[j]; VB[j] = BB[j]; BB[j] = t; }
      } else if (corta) recortar(a, b, c, nv, W / 2, H / 2); else triangulo(a, b, c);
    }
  }
}
function lineas(o, g, material, nv, capa) {
  const { w: W, h: H, col, z } = capa, I = g.index && g.index.array, D = material.isLineDashedMaterial && g.attributes.lineDistance, n = I ? I.length : nv, paso = o.isLineSegments ? 2 : 1, A = E.alfa, gr = Math.max(1, Math.round(W / 900 * 1.6));
  for (let i = 0; i + 1 < n + (o.isLineLoop ? 1 : 0); i += paso) {
    const a = I ? I[i % n] : i % n, b = I ? I[(i + 1) % n] : (i + 1) % n; if (VW[a] < CERCA || VW[b] < CERCA) continue;
    const L = Math.min(8000, Math.ceil(Math.max(Math.abs(VX[b] - VX[a]), Math.abs(VY[b] - VY[a]), 1)));
    for (let s = 0; s <= L; s++) {
      const t = s / L; if (D) { const d = D.getX(a) + (D.getX(b) - D.getX(a)) * t; if (d % (material.dashSize + material.gapSize) > material.dashSize) continue; }
      const x = Math.round(VX[a] + (VX[b] - VX[a]) * t - gr / 2), y = Math.round(VY[a] + (VY[b] - VY[a]) * t - gr / 2), q = 1 / VW[a] + (1 / VW[b] - 1 / VW[a]) * t;
      for (let j = 0; j < gr; j++) for (let k = 0; k < gr; k++) {
        const X = x + k, Y = y + j; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const m = Y * W + X; if (E.prof && q * 1.0005 < z[m]) continue;
        const d = col[m], e = 1 - A; col[m] = 0xff000000 | ((VB[a] * A + ((d >> 16) & 255) * e) << 16) | ((VG[a] * A + ((d >> 8) & 255) * e) << 8) | (VR[a] * A + (d & 255) * e);
      }
    }
  }
}
function pintarObjeto(o, capa, vista, fina) {
  if (Array.isArray(o.material)) { for (const gr of o.geometry.groups) { const m = o.material[gr.materialIndex]; if (m && m.visible) pintarPieza(o, m, gr, capa, vista, fina); } }
  else pintarPieza(o, o.material, null, capa, vista, fina);
}

// ---------- Motor: reparte la escena entre lo que está quieto (se pinta una vez) y lo que se mueve ----------
function crearMotor(lienzo) {
  let lz = null, c = null, ancho = 1, alto = 1, tope = 2, escala = 0, turno = 0, cl = null, capa = null, media = 16, quietud = 0, rehechos = 0, holgura = 0, fina = null, claveVista = "";
  const estados = new WeakMap(), nuevo = new Float64Array(44);
  function montar() {
    lz = document.createElement("canvas"); lz.id = "lienzo2d"; lz.setAttribute("aria-hidden", "true"); lz.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    lienzo.after(lz); c = lz.getContext("2d"); lienzo.style.opacity = 0; lz.motor2d = motor;
    lienzo.setAttribute("aria-label", "Dibujo en 2D de la etapa actual. Los elementos marcados se pueden mover con el dedo, con el ratón o con los controles alternativos.");
  }
  // ¿Ha cambiado la pieza desde la última vez?
  function cambio(o) {
    let e = estados.get(o); if (!e) estados.set(o, (e = { v: new Float64Array(44).fill(NaN), quieta: 0 }));
    const m = Array.isArray(o.material) ? o.material[0] : o.material, g = o.geometry, t = m.map, el = o.matrixWorld.elements, n = nuevo; n.fill(0);
    for (let i = 0; i < 16; i++) n[i] = el[i];
    n[16] = g.id; n[17] = g.attributes.position ? g.attributes.position.version : 0; n[18] = g.drawRange.start; n[19] = g.drawRange.count; n[20] = m.id; n[21] = m.opacity; n[22] = o.isInstancedMesh ? o.instanceMatrix.version : 0; n[23] = o.isInstancedMesh ? o.count : 0;
    if (m.color) { n[24] = m.color.r; n[25] = m.color.g; n[26] = m.color.b; } if (m.emissive) { const k = m.emissiveIntensity ?? 1; n[27] = m.emissive.r * k; n[28] = m.emissive.g * k; n[29] = m.emissive.b * k; }
    if (t) { n[30] = t.id; n[31] = t.source.version; n[32] = t.offset.x; n[33] = t.offset.y; n[34] = t.repeat.x; n[35] = t.repeat.y; n[36] = t.rotation; n[41] = medidas(t) ? 1 : 0; } if (m.bumpMap) n[37] = m.bumpMap.source.version;
    if (g.attributes.color) n[38] = g.attributes.color.version; if (o.instanceColor) n[39] = o.instanceColor.version; if (g.attributes.uv) n[40] = g.attributes.uv.version; if (m.alphaMap) n[42] = m.alphaMap.source.version; n[43] = g.attributes.normal ? g.attributes.normal.version : 0;
    let igual = true; for (let i = 0; i < 44; i++) if (n[i] !== e.v[i]) { igual = false; break; }
    if (!igual) { e.v.set(n); e.quieta = 0; } else e.quieta++;
    return e;
  }
  function vistaDe(escena, camara) {
    pv.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse);
    const l = { er: 0.44, eg: 0.47, eb: 0.53, cr: 0, cg: 0, cb: 0, gr: 0, gg: 0, gb: 0, dir: [] };
    escena.traverseVisible((o) => {
      if (o.isHemisphereLight) { const k = o.intensity * 0.32; l.cr = o.color.r * k; l.cg = o.color.g * k; l.cb = o.color.b * k; l.gr = o.groundColor.r * k; l.gg = o.groundColor.g * k; l.gb = o.groundColor.b * k; }
      else if (o.isDirectionalLight) { const d = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld).sub(new THREE.Vector3().setFromMatrixPosition(o.target.matrixWorld)).normalize(), k = o.intensity * 0.31, gris = (o.color.r + o.color.g + o.color.b) / 3, m = (x) => (x + gris) * 0.5 * k; l.dir.push({ x: d.x, y: d.y, z: d.z, r: m(o.color.r), g: m(o.color.g), b: m(o.color.b) }); }
    });
    const f = escena.fog, niebla = f && f.isFog ? { near: f.near, far: f.far, r: 255 * gamma(f.color.r), g: 255 * gamma(f.color.g), b: 255 * gamma(f.color.b) } : null;
    return { pv: pv.clone(), luces: l, niebla };
  }
  // La forma de ordenar es la de Three.js: lo opaco, por «renderOrder»; lo transparente, además, de lejos a cerca
  function repartir(escena, vista) {
    const op = [], tr = [], v = new THREE.Vector3(); let k = 0;
    escena.traverseVisible((o) => {
      if (!(o.isMesh || o.isLine)) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m || !m.visible) return;
      const e = cambio(o), p = { o, e, k: k++, orden: o.renderOrder, z: 0, prof: m.depthTest !== false };
      if (m.transparent && !(m.opacity >= 0.9 && !m.map?.userData?.calada && !m.alphaMap && m.isMeshStandardMaterial)) { p.z = v.setFromMatrixPosition(o.matrixWorld).applyMatrix4(vista.pv).z; tr.push(p); } else op.push(p);
    });
    op.sort((a, b) => a.orden - b.orden || a.k - b.k); tr.sort((a, b) => a.orden - b.orden || b.z - a.z || a.k - b.k);
    return { op, tr };
  }
  function pintarTodo(cp, l, vista, suave) { cp.col.fill(0); cp.z.fill(0); for (const p of l.op) pintarObjeto(p.o, cp, vista, suave); for (const p of l.tr) pintarObjeto(p.o, cp, vista, suave); }
  function volcar(cp) { if (lz.width !== cp.w || lz.height !== cp.h) { lz.width = cp.w; lz.height = cp.h; } c.putImageData(cp.img, 0, 0); }
  function pintar(escena, camara) {
    if (!lz) montar();
    escena.updateMatrixWorld(); if (!camara.parent) camara.updateMatrixWorld();   // sin el motor 3D nadie más recoloca las piezas
    if (turno++ % 2) return;   // 30 imágenes por segundo bastan y cansan menos al equipo
    const t0 = performance.now(), vista = vistaDe(escena, camara), l = repartir(escena, vista);
    const clave = Array.from(vista.pv.elements, (x) => x.toFixed(5)).join() + JSON.stringify(vista.luces) + JSON.stringify(vista.niebla) + ancho + "x" + alto, giro = clave !== claveVista; claveVista = clave;
    const lista = l.op.concat(l.tr), firma = lista.map((p) => p.o.id).join(), movido = giro || firma !== pintar.firma || lista.some((p) => p.e.quieta === 0); pintar.firma = firma;
    if (!movido) {
      if (++quietud === 8) { escala = Math.min(Math.sqrt(1.1e6 / (ancho * alto)), window.devicePixelRatio || 1, tope, escala * 1.18); media = 16; const k = Math.min(window.devicePixelRatio > 1 ? 2 : 1.6, Math.sqrt(3.2e6 / (ancho * alto))); if (k > escala * 1.15) { const w = Math.round(ancho * k), h = Math.round(alto * k); if (!fina || fina.w !== w || fina.h !== h) fina = crearCapa(w, h); pintarTodo(fina, l, vista, true); volcar(fina); lupa(escena, camara); } }   // en reposo, un dibujo más nítido
      return;
    }
    quietud = 0;
    if (!escala) escala = Math.min(window.devicePixelRatio || 1, tope, Math.sqrt(1.1e6 / (ancho * alto)));
    const w = Math.max(2, Math.round(ancho * escala)), h = Math.max(2, Math.round(alto * escala)); if (!capa || capa.w !== w || capa.h !== h) { capa = crearCapa(w, h); }
    let rehecho = giro;
    if (giro) { pintarTodo(capa, l, vista, false); capa.fija = null; }
    else {
      const fijas = l.op.filter((p) => p.prof && p.e.quieta > 3), idsF = fijas.map((p) => p.o.id), previas = capa.fija, sirve = previas && previas.every((id) => idsF.includes(id)) && (idsF.length - previas.length < 1 || turno - capa.hecha < 24);
      rehecho = !sirve;
      if (!sirve) { capa.col.fill(0); capa.z.fill(0); for (const p of fijas) pintarObjeto(p.o, capa, vista, true); capa.fcol.set(capa.col); capa.fz.set(capa.z); capa.fija = idsF; capa.hecha = turno; }
      else { capa.col.set(capa.fcol); capa.z.set(capa.fz); }
      const ya = new Set(capa.fija); for (const p of l.op) if (!ya.has(p.o.id)) pintarObjeto(p.o, capa, vista, true); for (const p of l.tr) pintarObjeto(p.o, capa, vista, true);
    }
    volcar(capa); lupa(escena, camara);
    // Si el equipo va justo, se baja la resolución poco a poco; si le sobra, se recupera. Un cuadro suelto en el que se rehace lo fijo no cuenta
    const ms = performance.now() - t0, max = Math.min(window.devicePixelRatio || 1, tope, Math.sqrt(1.1e6 / (ancho * alto))); rehechos = rehecho ? rehechos + 1 : 0;
    if (!rehecho || rehechos > 3) {
      media = media * 0.9 + Math.min(ms, 60) * 0.1;
      if (media > 34 && escala * Math.sqrt(ancho * alto) > 480) { escala *= 0.85; media = 24; } else if (media < 9 && escala < max && ++holgura > 40) { escala = Math.min(max, escala * 1.18); media = 16; holgura = 0; }
    }
    pintar.ms = ms;
  }
  const motor = { domElement: lienzo, shadowMap: {}, capabilities: { getMaxAnisotropy: () => 1 }, getContext: () => null, setPixelRatio(r) { tope = r; }, setSize(w, h) { if (w !== ancho || h !== alto) { ancho = Math.max(1, w); alto = Math.max(1, h); } }, render: pintar,
    setAnimationLoop(paso) { const seguir = (t) => { paso(t); requestAnimationFrame(seguir); }; requestAnimationFrame(seguir); } };
  // Mira de cerca: vuelve a pintar una zona pequeña de la escena, ampliada, dentro de un círculo
  // «motor.lupaDe» devuelve { desde, hasta, radio, aumento } en metros de la escena, o nada
  function lupa(escena, camara) {
    const d = motor.lupaDe && motor.lupaDe(); if (!d) return;
    const pt = (p) => { const v = new THREE.Vector3(...p).project(camara); return [(v.x * 0.5 + 0.5) * ancho, (0.5 - v.y * 0.5) * alto]; }, a = pt(d.desde), b = pt(d.hasta), arriba = pt([d.hasta[0], d.hasta[1] + d.radio, d.hasta[2]]), radio = Math.hypot(arriba[0] - b[0], arriba[1] - b[1]), aumento = d.aumento, k = lz.width / ancho, r = Math.max(4, Math.round(radio * k)), s = radio / aumento;
    if (!cl || cl.w !== 2 * r) { cl = crearCapa(2 * r, 2 * r); cl.lz = document.createElement("canvas"); cl.lz.width = cl.lz.height = 2 * r; }
    const vista = vistaDe(escena, camara), M = new THREE.Matrix4().set(ancho / (2 * s), 0, 0, -((a[0] / ancho) * 2 - 1) * ancho / (2 * s), 0, alto / (2 * s), 0, -(1 - (a[1] / alto) * 2) * alto / (2 * s), 0, 0, 1, 0, 0, 0, 0, 1); vista.pv.premultiply(M);
    pintarTodo(cl, repartir(escena, vista), vista, true); cl.lz.getContext("2d").putImageData(cl.img, 0, 0);
    c.save(); c.scale(k, k); c.strokeStyle = "#7c1d16"; c.lineWidth = 2; const n = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n;
    c.beginPath(); c.arc(a[0], a[1], s, 0, 6.2832); c.moveTo(a[0] + ux * s, a[1] + uy * s); c.lineTo(b[0] - ux * radio, b[1] - uy * radio); c.stroke();
    c.save(); c.beginPath(); c.arc(b[0], b[1], radio, 0, 6.2832); c.clip(); c.drawImage(cl.lz, b[0] - radio, b[1] - radio, 2 * radio, 2 * radio); c.restore(); c.lineWidth = 4; c.beginPath(); c.arc(b[0], b[1], radio, 0, 6.2832); c.stroke(); c.restore();
  }
  motor.diagnostico = () => ({ ms: pintar.ms, media, escala });
  return motor;
}

// ---------- Elección del motor. «sin3D» indica en todo momento si se está usando el dibujo en 2D ----------
export const grafico = { sin3D: PEDIR_2D, pedido: PEDIR_2D };
export function crearRenderizador(lienzo, alPerder3D) {
  let motor = null;
  if (!PEDIR_2D) { try { motor = new THREE.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: "high-performance" }); } catch (e) { grafico.sin3D = true; console.warn("Sin WebGL:", e.message); } }
  if (!motor) return crearMotor(lienzo);
  // Si la tarjeta gráfica falla a mitad de la actividad y no vuelve en 3 s, se sigue con el dibujo en 2D sin perder nada
  let espera = 0;
  lienzo.addEventListener("webglcontextlost", () => { clearTimeout(espera); espera = setTimeout(() => {
    if (grafico.sin3D) return; grafico.sin3D = true; const m2 = crearMotor(lienzo), t = motor.getSize(new THREE.Vector2());
    m2.setPixelRatio(motor.getPixelRatio()); m2.setSize(t.x, t.y); m2.lupaDe = () => motor.lupaDe && motor.lupaDe(); Object.assign(motor, { render: m2.render, setSize: m2.setSize, setPixelRatio: m2.setPixelRatio, diagnostico: m2.diagnostico }); alPerder3D();
  }, 3000); });
  lienzo.addEventListener("webglcontextrestored", () => clearTimeout(espera));
  return motor;
}
export function avisar2D(...anclas) {
  for (const [el, antes] of anclas) {
    if (!el) continue; const p = document.createElement("p"); p.className = "aviso-3d";
    p.textContent = (PEDIR_2D ? "Has elegido el dibujo en 2D." : "Este navegador no puede mostrar la escena en 3D, pero puedes hacer la actividad completa con un dibujo en 2D.") + " Mueve las piezas con el dedo, con el ratón o con los controles. La cámara no se usa.";
    el[antes ? "before" : "after"](p);
  }
}
