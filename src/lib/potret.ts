import { diam, gsap, kursor } from './gerak';
import { FRAGMENT } from './potret.frag';

export interface Potret { el: HTMLElement; gambar(waktu: number): void; ukur(): void; mulai(tunda: number): void }

const UNIFORM = ['photo', 'glyph', 'res', 'lens', 'box', 'cell', 'time', 'intro', 'rad', 'push'] as const;
const KARAKTER = ' .:-;=<>{0#@';

/**
 * Foto yang digambar dengan karakter. Lensa lembut mengikuti kursor, atau berkeliling
 * sendiri, dan memperlihatkan foto aslinya. Tanpa WebGL, fotonya tampil biasa.
 */
export function buatPotret(src: string): Potret {
  const biasa = (): Potret => {
    const i = new Image();
    i.className = 'still'; i.src = src; i.alt = '';
    return { el: i, gambar() {}, ukur() {}, mulai() {} };
  };
  if (diam) return biasa();
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return biasa();

  const program = gl.createProgram();
  for (const [jenis, kode] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const s = gl.createShader(jenis);
    if (!s) return biasa();
    gl.shaderSource(s, kode); gl.compileShader(s); gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return biasa();
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(UNIFORM.map(k => [k, gl.getUniformLocation(program, k)])) as Record<(typeof UNIFORM)[number], WebGLUniformLocation | null>;

  const wadah = [gl.createTexture(), gl.createTexture()];
  const tekstur = (unit: 0 | 1, sumber: TexImageSource) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, wadah[unit]!);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sumber);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  };

  const S = { intro: 0, x: 0, y: 0, r: 0, dorong: 0, sel: 8, siap: false };
  let W = 0, H = 0, D = 1, rasio = 1.2;
  let kotak: [number, number, number, number] = [0, 0, 1, 1];

  const ukur = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    if (!W) return;
    D = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = W * D; cv.height = H * D; gl.viewport(0, 0, cv.width, cv.height);
    const kecil = W < 861, h = kecil ? Math.min(H * 0.66, W * 1.08) : H * 0.86, w = h * rasio;
    kotak = [(W - w) / 2, kecil ? H * 0.27 : H * 0.09, w, h];
    const px = Math.round((kecil ? 7 : Math.max(8, Math.min(11, h / 74))) * D);
    const g = document.createElement('canvas');
    g.width = px * KARAKTER.length; g.height = px;
    const c = g.getContext('2d')!;
    c.fillStyle = '#000'; c.fillRect(0, 0, g.width, px); c.fillStyle = '#fff';
    c.font = `700 ${px * 1.18}px "Geist Mono",monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
    [...KARAKTER].forEach((ch, i) => c.fillText(ch, (i + 0.5) * px, px * 0.54));
    tekstur(1, g); S.sel = px;
    if (!S.x) { S.x = W / 2; S.y = H * 0.4; }
  };

  const img = new Image();
  img.onload = () => { tekstur(0, img); rasio = img.naturalWidth / img.naturalHeight; S.siap = true; ukur(); };
  fetch(src).then(r => r.blob()).then(b => { img.src = URL.createObjectURL(b); }).catch(() => { cv.replaceWith(biasa().el); });

  const gambar = (t: number) => {
    if (!S.siap || !W || !cv.isConnected || scrollY > H) return;
    const dalam = kursor.aktif && kursor.y + scrollY < H, [bx, by, bw, bh] = kotak;
    const tx = dalam ? kursor.x : bx + bw * (0.5 + 0.13 * Math.sin(t * 0.55));
    const ty = dalam ? kursor.y + scrollY : by + bh * (0.42 + 0.16 * Math.sin(t * 0.83));
    const px = S.x, py = S.y;
    S.x += (tx - S.x) * 0.075; S.y += (ty - S.y) * 0.075;
    S.r += (Math.min(W, H) * (W < 861 ? 0.34 : dalam ? 0.27 : 0.22) * (1 + 0.12 * Math.sin(t * 0.7)) - S.r) * 0.04;
    S.dorong += (Math.min(26, 3 + Math.hypot(S.x - px, S.y - py) * 2) - S.dorong) * 0.08;
    gl.uniform1i(U.photo, 0); gl.uniform1i(U.glyph, 1);
    gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.lens, S.x * D, S.y * D);
    gl.uniform4f(U.box, bx * D, by * D, bw * D, bh * D);
    gl.uniform1f(U.cell, S.sel); gl.uniform1f(U.time, t % 600); gl.uniform1f(U.intro, S.intro);
    gl.uniform1f(U.rad, S.r * D * gsap.utils.clamp(0, 1, S.intro * 3 - 2) + 1); gl.uniform1f(U.push, S.dorong * D);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const mulai = (tunda: number) => { S.intro = 0; S.r = 0; gsap.killTweensOf(S); gsap.to(S, { intro: 1, duration: 2.6, ease: 'power2.out', delay: tunda }); };
  return { el: cv, gambar, ukur, mulai };
}
