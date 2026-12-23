const VERT = 'attribute vec4 a;uniform vec2 u;uniform float s;varying vec2 k;varying float o;void main(){gl_Position=vec4(a.x/u.x*2.-1.,1.-a.y/u.y*2.,0.,1.);gl_PointSize=s;k=vec2(mod(a.z,16.),floor(a.z/16.));o=a.w;}';
const FRAG = 'precision mediump float;uniform sampler2D t;uniform vec2 n;varying vec2 k;varying float o;void main(){gl_FragColor=texture2D(t,(floor(k+.5)+gl_PointCoord)/n)*o;}';

/** Menggambar ribuan simbol dalam satu perintah ke kartu grafis. */
export class Titik {
  private gl: WebGLRenderingContext | null; private isi = [new Float32Array(16384), new Float32Array(16384)]; private n = [0, 0];
  private u?: WebGLUniformLocation | null; private s?: WebGLUniformLocation | null; private kisi?: WebGLUniformLocation | null;
  private tekstur: { t: WebGLTexture; sisi: number; kolom: number; baris: number }[] = [];

  constructor(private el: HTMLCanvasElement) {
    const gl = this.gl = el.getContext('webgl', { antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    if (!gl) return;
    const p = gl.createProgram()!;
    for (const [jenis, sumber] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) { const s = gl.createShader(jenis)!; gl.shaderSource(s, sumber); gl.compileShader(s); gl.attachShader(p, s); }
    gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 0, 0);
    this.u = gl.getUniformLocation(p, 'u'); this.s = gl.getUniformLocation(p, 's'); this.kisi = gl.getUniformLocation(p, 'n');
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  /** Lembar simbol ke-i. Tiap kolom satu simbol, tiap baris satu warna. */
  lembar(i: number, gambar: HTMLCanvasElement, kolom: number, baris: number) {
    const { gl } = this;
    if (!gl) return;
    const t = this.tekstur[i]?.t ?? gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, gambar);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.tekstur[i] = { t, sisi: gambar.width / kolom, kolom, baris };
  }

  mulai() { this.n = [0, 0]; }

  /** Mencatat satu simbol untuk lembar ke-i. x dan y dalam piksel kanvas, di tengah simbol. */
  taruh(i: number, x: number, y: number, simbol: number, warna: number, alfa: number) {
    let b = this.isi[i]!, n = this.n[i]!;
    if (n + 4 > b.length) { const c = new Float32Array(b.length * 2); c.set(b); this.isi[i] = b = c; }
    b[n++] = x; b[n++] = y; b[n++] = simbol + warna * 16; b[n++] = alfa;
    this.n[i] = n;
  }

  /** Menggambar semua yang sudah dicatat sekaligus. */
  tampilkan() {
    const { gl, el } = this;
    if (!gl) return;
    gl.viewport(0, 0, el.width, el.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(this.u!, el.width, el.height);
    this.tekstur.forEach((l, i) => {
      const n = this.n[i]!;
      if (!n) return;
      gl.bindTexture(gl.TEXTURE_2D, l.t); gl.uniform1f(this.s!, l.sisi); gl.uniform2f(this.kisi!, l.kolom, l.baris);
      gl.bufferData(gl.ARRAY_BUFFER, this.isi[i]!.subarray(0, n), gl.DYNAMIC_DRAW); gl.drawArrays(gl.POINTS, 0, n / 4);
    });
  }

  buang() { setTimeout(() => { if (!this.el.isConnected) this.gl?.getExtension('WEBGL_lose_context')?.loseContext(); }, 500); }
}
