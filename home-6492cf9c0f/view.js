// 다녀왔습니다: 창과 창밖. 벽을 뚫어 창을 벽 두께 안에 넣고, 구름과 마을과 도시를 그려 때와 철에 따라 빛을 바꿈
(() => {
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; return t; };
  const W = 2048;
  // ---------- 구름: 한 번만 계산해 둠. 빨강 = 볕을 받은 정도(투명도를 곱한 값), 투명도 = 구름의 두께 ----------
  function clouds() {
    const rt = new THREE.WebGLRenderTarget(W, 640, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, anisotropy: 4 });
    // [가운데 x, 밑 y, 반 너비, 높이] 가로 3.2, 세로 1 인 판에서
    const L = [[.50, .47, .36, .29], [1.32, .56, .25, .18], [2.14, .45, .42, .33], [2.86, .60, .22, .15], [.92, .26, .17, .075], [1.70, .24, .20, .08], [3.02, .25, .19, .085], [.16, .23, .13, .05]];
    const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { uK: { value: L.map(q => new THREE.Vector4(...q)) } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;uniform vec4 uK[8];
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float bil(vec2 p,float n){vec2 i=floor(p),f=fract(p);float d=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=i+g;c.x=mod(c.x,n);vec2 r=g+h2(c)-f;d=min(d,dot(r,r));}return 1.-sqrt(d);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define Q(a,b) h2(vec2(mod(i.x+a,n),i.y+b)).x
return mix(mix(Q(0.,0.),Q(1.,0.),f.x),mix(Q(0.,1.),Q(1.,1.),f.x),f.y);}
float fb(vec2 p){return vn(p*10.,32.)*.5+vn(p*20.+vec2(0.,7.),64.)*.25+vn(p*40.+vec2(0.,3.),128.)*.15+vn(p*80.,256.)*.1;}
float den(vec2 p){float w=fb(p);vec2 q=p+(w-.5)*vec2(.05,.045);float e=-1.;
for(int i=0;i<8;i++){vec4 k=uK[i];float dx=q.x-k.x;dx-=3.2*floor(dx/3.2+.5);float u=dx/k.z,y=(q.y-k.y)/k.w;float t=pow(max(0.,1.-u*u),.75)*(.66+.34*sin(u*4.6+k.x*9.));e=max(e,(y>0.?(t-y)*.9:t*.7+y*9.*(.55+.9*w))-max(0.,abs(u)-.80)*1.1);}
float b=bil(p*10.,32.)*.52+bil(p*20.+vec2(0.,4.),64.)*.30+bil(p*40.+vec2(0.,9.),128.)*.18;
return e+(b-.52)*.62+(w-.5)*.30;}
void main(){vec2 p=v*vec2(3.2,1.);float d=den(p),a=smoothstep(.0,.17,d);float o=0.;for(int i=1;i<=7;i++)o+=clamp(den(p+vec2(-.45,.9)*.016*float(i)),0.,.6)*.36;
float lo=1.;for(int i=0;i<8;i++){vec4 k=uK[i];float dx=p.x-k.x;dx-=3.2*floor(dx/3.2+.5);if(abs(dx)<k.z*1.1)lo=min(lo,smoothstep(-.05,.62,(p.y-k.y)/k.w));}
float l=exp(-o*1.15)*.72+.28*lo;l=mix(l,1.,(1.-a)*.35);
float s=fb(vec2(p.x*.5,p.y*3.))*fb(vec2(p.x,p.y*2.+.7)),ci=smoothstep(.27,.50,s)*.34*smoothstep(.66,.80,v.y)*smoothstep(1.,.9,v.y);
float A=a+ci*(1.-a);gl_FragColor=vec4((l*a+.92*ci*(1.-a)),0.,0.,A);}` });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), sc = new THREE.Scene(), old = gl.getRenderTarget(); q.frustumCulled = false; sc.add(q); gl.setRenderTarget(rt); gl.render(sc, new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)); gl.setRenderTarget(old); m.dispose(); q.geometry.dispose();
    return rt.texture;
  }
  // ---------- 땅: 그림, 그리고 표시 그림(빨강 불 켜지는 창, 초록 나뭇잎, 파랑 먼 안개)과 눈이 쌓이는 자리 ----------
  function land(kind) {
    const H = 512, [c, x] = cv(W, H), [m, y] = cv(W, H), [n, z] = cv(W, H), R = rng(kind * 7 + 5); z.fillStyle = '#000'; z.fillRect(0, 0, W, H);
    let hz = 0; const D = [-W, 0, W];
    const poly = (P, col, o = {}) => { for (const d of D) { if (d && !P.some(p => p[0] + d > -4 && p[0] + d < W + 4)) continue; for (const [g, f] of [[x, col], [y, `rgb(${o.lit ? 255 : 0},${o.leaf ? 255 : 0},${hz * 255 | 0})`], [z, o.snow ? '#fff' : '#000']]) { g.fillStyle = f; g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0] + d, H - p[1])); g.fill(); } } };
    const box = (a, b, w, h, col, o) => poly([[a, b], [a + w, b], [a + w, b + h], [a, b + h]], col, o);
    const dot = (X, Y, r, col, o, e = 1) => poly(Array.from({ length: 14 }, (_, i) => { const t = i / 14 * 6.2832; return [X + Math.cos(t) * r, Y + Math.sin(t) * r * e]; }), col, o);
    const g_ = v => { const q = Math.round(v); return `rgb(${q},${q},${q})`; };
    const tree = (X, Y, r) => { box(X - r * .09, Y - r * .5, r * .18, r * 1.1, '#6d5848'); const L = Array.from({ length: 24 }, () => { const t = R() * 6.28, k = Math.sqrt(R()) * .78; return [Math.cos(t) * k, Math.sin(t) * k]; }); for (const q of [[0, 0, .95, 104], ...L.map(([a, b]) => [a, b, .30 + .16 * R(), 128 + 46 * b - 34 * a + 16 * R()])]) dot(X + q[0] * r, Y + r + q[1] * r * .86, r * q[2], g_(q[3]), { leaf: 1, snow: q[1] > .25 }, .92); };
    const ridge = (base, amp, seed, col, hh, leaf) => { hz = hh; const f = u => base + amp * (.5 * Math.sin(u * 6.2832 * 2 + seed) + .28 * Math.sin(u * 6.2832 * 5 + seed * 2.3) + .14 * Math.sin(u * 6.2832 * 11 + seed * 4.1) + .05 * Math.sin(u * 6.2832 * 29 + seed)); poly([[0, -5], ...Array.from({ length: 129 }, (_, i) => [i * 16, f(i / 128)]), [W, -5]], col, { leaf }); return f; };
    const folds = (f, n_, col, len) => { for (let i = 0; i < n_; i++) { const X = R() * W, Y = f(X / W) - 4, s = 20 + 46 * R(); poly([[X, Y], [X + s * .5, Y - len * .5], [X + s * (1.0 + R() * .5), Y - len * (1 + R())], [X + s * .15, Y - len * .7]], col, { leaf: 1 }); } };
    let f = ridge(236, 60, 1.1, '#8d9d98', .80); f = ridge(190, 46, 3.4, g_(116), .60, 1); folds(f, 34, g_(104), 46);
    f = ridge(136, 26, 5.2, g_(118), .34, 1); for (let i = 0; i < 150; i++) { const X = R() * W, r = 8 + 9 * R(); dot(X, f(X / W) - 2 - R() * 46, r, g_(104 + 40 * R()), { leaf: 1, snow: R() < .5 }, .9); }
    const wires = (Y, k) => { for (let i = 0; i < 4; i++) { const a = 200 + i * 512; for (const d of D) for (const t of [0, 11]) for (const g of [x, y]) { g.strokeStyle = g == x ? '#5b5450' : 'rgb(0,0,70)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(a + d, H - Y - t); g.quadraticCurveTo(a + 256 + d, H - Y - t + k, a + 512 + d, H - Y - t); g.stroke(); } } };
    if (kind == 1) {
      const WALL = ['#eee3cb', '#e3d5c2', '#d8dccf', '#efe6da', '#d9c3ae', '#e8d9b8'], ROOF = ['#8b4b3a', '#4d6478', '#5a5f63', '#a3573f', '#5c7466', '#6d4a40'];
      const house = (X, Y, w, h, i) => {
        const wa = WALL[i % 6], ro = ROOF[(i * 5 + 1) % 6], e = w * .09, rh = h * .62, s = w * .20;
        box(X, Y, w, h, wa); box(X + w * .72, Y, w * .28, h, 'rgba(70,55,80,.20)'); box(X, Y + h - 7, w, 7, 'rgba(60,45,60,.32)'); box(X, Y, w, 5, 'rgba(90,75,70,.45)');
        poly([[X - e, Y + h - 2], [X + w + e, Y + h - 2], [X + w - s, Y + h + rh], [X + s, Y + h + rh]], ro, { snow: 1 });
        for (let k = 1; k < 13; k++) { const u = k / 13; poly([[X - e + (w + 2 * e) * u, Y + h], [X - e + (w + 2 * e) * u + 1.8, Y + h], [X + s + (w - 2 * s) * u + 1.2, Y + h + rh], [X + s + (w - 2 * s) * u, Y + h + rh]], 'rgba(30,20,30,.24)', { snow: 1 }); }
        box(X + s - 3, Y + h + rh - 3, w - 2 * s + 6, 6, 'rgba(35,25,30,.55)', { snow: 1 }); box(X - e, Y + h - 6, w + 2 * e, 5, 'rgba(35,25,30,.55)');
        for (const [a, on] of [[.12, i % 3 != 1], [.56, i % 2]]) { const q = X + w * a, r = Y + h * .30, ww = w * .24, hh = h * .40; box(q - 3, r - 3, ww + 6, hh + 6, '#f4efe4'); box(q, r, ww, hh, '#71838f', { lit: on }); box(q, r + hh * .55, ww, hh * .45, 'rgba(210,228,235,.45)', { lit: on }); box(q + ww / 2 - 1.2, r, 2.4, hh, '#efe8da'); }
        box(X + w * .40, Y, w * .11, h * .58, '#6f5442');
      };
      hz = .22; for (let i = 0; i < 13; i++) { const X = i * 158 + 40 * R(); house(X, 66 + 14 * R(), 92 + 22 * R(), 38 + 8 * R(), i * 3 + 1); if (i % 2) tree(X + 130, 62, 24 + 8 * R()); }
      hz = .08; box(0, 0, W, 74, g_(116), { leaf: 1 });
      for (let i = 0; i < 9; i++) { const X = i * 228 + 26 * R(); house(X, 22 + 10 * R(), 142 + 26 * R(), 58 + 12 * R(), i * 2 + (i >> 2)); if (i % 3 != 1) tree(X + 197, 20, 34 + 12 * R()); }
      hz = .03; for (let i = 0; i < 4; i++) { const X = 200 + i * 512; box(X - 4, 0, 8, 236, '#7c736b'); box(X - 24, 222, 48, 5, '#5b5450'); box(X - 18, 206, 36, 4, '#5b5450'); box(X + 6, 184, 13, 24, '#8b9094'); } hz = .1; wires(227, 26);
      hz = 0; box(0, 0, W, 34, '#b9ad9d'); for (let r = 0; r < 3; r++) { box(0, r * 11, W, 1.4, 'rgba(70,60,60,.35)'); for (let i = 0; i < 64; i++) box(i * 32 + r % 2 * 16, r * 11, 1.4, 11, 'rgba(70,60,60,.30)'); } box(0, 32, W, 6, '#8f8578', { snow: 1 });
      for (let i = 0; i < 9; i++) dot(R() * W, 40, 16 + 12 * R(), g_(112 + 26 * R()), { leaf: 1 }, .6);
    } else if (!kind) {
      const block = (X, Y, w, h, wa, fl, n_, sd) => {
        box(X, Y, w, h, wa, 0); box(X + w * .82, Y, w * .18, h, 'rgba(60,60,95,.22)'); box(X - 2, Y + h, w + 4, 5, 'rgba(70,70,85,.55)', { snow: 1 }); box(X + w * .34, Y + h, w * .22, 15, wa); box(X + w * .34, Y + h, w * .22, 15, 'rgba(60,60,80,.25)', { snow: 1 });
        const fh = (h - 12) / fl, cw = (w - 10) / n_; for (let j = 0; j < fl; j++) { box(X, Y + 6 + j * fh, w, 1.6, 'rgba(70,70,90,.20)'); for (let i = 0; i < n_; i++) { const on = R() < .36; box(X + 6 + i * cw, Y + 6 + j * fh + fh * .24, cw * .70, fh * .56, on ? '#8496a4' : '#76899a', { lit: on }); box(X + 6 + i * cw, Y + 6 + j * fh + fh * .56, cw * .70, fh * .24, 'rgba(225,238,244,.40)', { lit: on }); box(X + 6 + i * cw + cw * .33, Y + 6 + j * fh + fh * .24, 1.6, fh * .56, 'rgba(240,240,240,.7)'); } }
        if (sd) box(X + w * .04, Y + h * .80, w * .10, h * .10, sd);
      };
      const A = ['#dcd9d0', '#e6dccb', '#cfd6d8', '#e2d3c4'];
      hz = .58; for (let i = 0; i < 17; i++) block(i * 121 + 26 * R(), 40, 52 + 30 * R(), 150 + 120 * R(), A[i % 4], 14, 5);
      hz = .30; for (let i = 0; i < 9; i++) { const w = 88 + 40 * R(); block(i * 228 + 50 * R(), 30, w, 130 + 110 * R(), A[(i + 2) % 4], 11, 6, ['#4d7a8f', '#b0664a', '#5f8468'][i % 3]); }
      for (let i = 0; i < 30; i++) tree(i * 69 + 30 * R(), 26, 19 + 10 * R());
      hz = .08; for (let i = 0; i < 8; i++) { const X = i * 256 + 40 * R(), w = 150 + 34 * R(), h = 62 + 26 * R(); block(X, 6, w, h, ['#b98a72', '#d9cdb9', '#c7a48c', '#cfc8bc'][i % 4], 3, 5); if (i % 3 == 0) { box(X + w * .68, 6 + h + 5, 22, 14, '#d8b546'); } tree(X + w + 34, 4, 28 + 9 * R()); }
      hz = 0; for (let i = 0; i < 34; i++) dot(i * 61 + 20 * R(), 4, 22 + 12 * R(), g_(104 + 36 * R()), { leaf: 1, snow: i % 2 }, .75);
    } else if (kind == 3) { hz = .55; box(0, 0, W, 190, '#5f93a8'); hz = .2; box(0, 0, W, 120, '#4c8198'); hz = .1; for (let i = 0; i < 90; i++) box(R() * W, 6 + R() * 150, 40 + 90 * R(), 2.4, 'rgba(225,240,244,.55)'); }
    else { hz = .14; for (let i = 0; i < 74; i++) tree(R() * W, 34 + 50 * R(), 24 + 14 * R()); hz = .05; box(0, 0, W, 46, g_(120), { leaf: 1 }); for (let i = 0; i < 30; i++) tree(i * 69 + 24 * R(), 2, 34 + 16 * R()); }
    return [tex(c, 1), tex(m), tex(n)];
  }
  let CL = null; const LAND = {};
  const cloudTex = window.cloudTex = () => CL ??= clouds();
  // ---------- 때와 철 ----------
  const V3_ = (a, b, c) => ({ value: new THREE.Vector3(a, b, c) }), COL = c => ({ value: new THREE.Color(c) });
  const SK = { uA: COL('#5f9fd0'), uB: COL('#e4f0ee'), uH: COL('#b9ccd4'), uL: COL('#ffffff'), uC1: COL('#ffffff'), uC2: COL('#a9bfd6'), uLeaf: COL('#8fa36a'), uS: V3_(.6, .4, 0), uN: { value: 0 }, uSnow: { value: 0 }, uCo: { value: 1 }, uOv: { value: 0 }, uAll: U.all, uP: U.blobs, uTime: U.time };
  // 하늘 위, 하늘 아래, 안개, 땅에 드는 빛, 밝은 구름, 그늘진 구름, 밤, 해[x, y, 세기], 구름의 짙기
  const T = {
    day: ['#3f97e0', '#dcecef', '#b7cbd3', [1.06, 1.0, .92], '#ffffff', '#a8bfd6', 0, [.76, .80, .8], 1], spring: ['#58abe8', '#eaf2ea', '#bcd0cf', [1.06, 1.02, .93], '#ffffff', '#b4c8dc', 0, [.30, .82, .8], .95],
    home: ['#5fa4d8', '#f8ead0', '#cfc9bd', [1.12, .98, .82], '#fff8ea', '#c0bfc8', 0, [.72, .78, .8], 1], dawn: ['#5a80cc', '#f8d2b2', '#a9a6c0', [.70, .68, .84], '#ffe2cc', '#8f94bc', .22, [.24, .42, 1], .9],
    dusk: ['#7a72ae', '#fbd295', '#c99a8c', [1.02, .70, .54], '#ffd9ae', '#a8788a', .45, [.62, .46, 1], .95], night: ['#101a3c', '#33406c', '#1f294c', [.10, .13, .25], '#4a5680', '#202a50', 1, [.76, .82, .5], .6],
    rain: ['#8b9ca9', '#c3ced2', '#a9b7be', [.62, .68, .73], '#d4dcdf', '#8c9aa5', .25, [0, 0, 0], 1], snow: ['#b7c4d6', '#e9edf1', '#ccd6e0', [.84, .89, .98], '#f7f9fb', '#b3c0d0', .08, [0, 0, 0], .8], sleet: ['#1e2745', '#434d6c', '#30395a', [.15, .19, .30], '#4d5877', '#29324f', .95, [0, 0, 0], .8],
    hallnight: ['#22305c', '#7583ac', '#46537c', [.24, .28, .44], '#6f7ca6', '#333f6c', .85, [0, 0, 0], .7],
  };
  const LEAF = { spring: '#a9bf72', summer: '#7f9f5a', autumn: '#cf9148', winter: '#9a8a78' }, SEASON = { gyeot: 'autumn', final: 'autumn', e25: 'winter', e97: 'summer', hwajang: 'autumn', byeong: 'autumn', icu: 'autumn', jinryo: 'autumn' };
  function viewTo(n) {
    const v = T[n] || T.day, P = PLACE[era], s = n == 'snow' || n == 'sleet' ? 'winter' : SEASON[era] || ['spring', 'summer', 'autumn'].find(k => P?.sets.includes(k)) || 'summer';
    ['uA', 'uB', 'uH'].forEach((k, i) => SK[k].value.set(v[i])); SK.uL.value.setRGB(...v[3]); SK.uC1.value.set(v[4]); SK.uC2.value.set(v[5]); SK.uN.value = v[6]; SK.uS.value.set(...v[7]); SK.uCo.value = v[8]; SK.uOv.value = n == 'rain' ? 1 : n == 'snow' || n == 'sleet' ? .8 : 0; SK.uLeaf.value.set(LEAF[s]); SK.uSnow.value = n == 'snow' ? 1 : n == 'sleet' ? .55 : 0;
  }
  { const m_ = mood; mood = (n, now) => { m_(n, now); mood.name = n; viewTo(n); }; }
  /** 창밖 그림. san: 1 마을, 0 도시, 2 산. 보는 자리가 움직이면 멀리 있는 것처럼 조금 따라 움직임 */
  window.SKYL = SK;
  window.outlook = (san, x, w, h, big = 1) => {
    const [a, b, c] = LAND[san] ??= land(san);
    return new THREE.ShaderMaterial({ uniforms: { ...SK, tL: { value: a }, tM: { value: b }, tN: { value: c }, tC: { value: cloudTex() }, uBig: { value: big }, uW: { value: new THREE.Vector3(w, h, (x * .377 % 1 + 1) % 1) } }, vertexShader: 'varying vec2 q;varying vec3 vW;void main(){q=uv;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 q;varying vec3 vW;uniform vec3 uA,uB,uH,uL,uC1,uC2,uLeaf,uS,uW;uniform vec4 uP[24];uniform float uBig,uOv,uN,uAll,uSnow,uCo,uTime;uniform sampler2D tL,tM,tN,tC;
// 새 한 마리. 가운데가 0, 날개 끝이 1
float bird(vec2 p,float px,float f){float x=abs(p.x);if(x>1.2||abs(p.y)>1.2)return 0.;float y=x*(1.5-x)*(.20+.62*f)-.10;return smoothstep(px,-px,abs(p.y-y)-.17*(1.-x*.75))*step(x,1.);}
void main(){vec3 d=vW-cameraPosition;vec2 sl=clamp(d.xz/max(d.y,.3),-1.,1.)*vec2(.16,.10),p=(q-.5)*uW.xy+sl;float y=p.y+uW.y*.5+.03;
float sk=clamp(y/uW.y,0.,1.);vec3 c=mix(uB,uA,smoothstep(.12,1.05,sk));
vec2 sp=vec2(p.x+uW.x*.5,y)-uS.xy*uW.xy;float r=length(sp);
if(uS.z>0.){c=mix(c,vec3(1.,.96,.84)*mix(1.,.86,step(.9,uN)),smoothstep(.034,.029,r)*min(1.,uS.z*1.2));c+=vec3(.30,.20,.08)*uS.z*exp(-r*7.)*(1.-uN*.8);}
if(uOv>0.){vec2 v=vec2(p.x*.13/uW.y+uW.z+uTime*.003,y/uW.y);float o=texture2D(tC,v*vec2(1.,.55)+vec2(0.,.42),2.5).a*.5+texture2D(tC,v*vec2(1.7,.8)+vec2(.37,.12),2.).a*.5;c=mix(c,mix(uC2*.93,uC1,smoothstep(.1,.9,o)),uOv*smoothstep(.10,.45,sk)*.92);}
vec4 k=texture2D(tC,vec2(p.x*.319/uW.y+uW.z+uTime*.006,(y-.20*uW.y)/(uW.y*.98)));float ka=k.a*uCo*(1.-uOv*.72)*step(0.,y)*smoothstep(.20,.34,sk);if(k.a>.004)c=mix(c,mix(uC2,uC1,smoothstep(.22,.92,k.r/k.a))+vec3(.25,.15,.05)*uS.z*exp(-r*6.)*(1.-uN),ka);
// 가끔 새 네 마리가 지나감. 밤과 궂은 날에는 없음
if(uN<.6&&uOv<=0.){float T=uTime/24.+uW.z*7.,n=floor(T),h=fract(sin(n*12.99+uW.z*78.2)*43758.5),s=.034*uBig,px=fwidth(p.y)/s,g=0.;if(h>.25){float e=h>.62?1.:-1.;vec2 o=vec2((-uW.x*.5-.35*uBig+fract(T)*24.*.12*uBig)*e,uW.y*(.66+.16*fract(h*17.))+.02*uBig*sin(uTime*.5));
for(int i=0;i<4;i++){float k=float(i),a=uTime*(7.+k*.6)+k*2.1;vec2 c=o+vec2(-(k*.085+.022*sin(k*5.))*e,(mod(k,2.)*.066-.012*k)+.006*sin(uTime*.9+k*2.))*uBig;g=max(g,bird((vec2(p.x,y)-c)/(s*(1.-.09*k)),px,sin(a)*smoothstep(-.5,.3,sin(uTime*.8+k*1.7))));}c=mix(c,mix(vec3(.20,.21,.27),uH,.18),g*.88);}}
float z=uBig;vec2 u=vec2(p.x*.40/z+uW.z,max(.004,(y-.04*z)/(.62*z)));if(u.y<1.){vec4 a=texture2D(tL,u);if(a.a>.003){vec3 m=texture2D(tM,u).rgb;vec3 o=a.rgb;
o=mix(o,o*uLeaf*3.1,m.g);o=mix(o,vec3(.93,.95,.98),texture2D(tN,u).r*uSnow*.85);o*=uL;o=mix(o,mix(uH,uB,.35),m.b*(.95-.1*uN));o=mix(o,vec3(1.05,.74,.36),m.r*uN*(1.-m.b*.6));c=mix(c,o,a.a);}}
float on=uAll;for(int i=0;i<24;i++){if(distance(vW,uP[i].xyz)<uP[i].w)on=1.;}
gl_FragColor=vec4(mix(vec3(dot(c,vec3(.3,.59,.11)))*.25+.72,c,on),1.);}` });
  };
  // ---------- 벽을 뚫고 창틀을 넣음 ----------
  const WOOD = '#8f5a34', ALU = '#b9c0c2';
  /** [가운데 x, z, 너비, 높이, 벽 앞면 y, 창틀 색, 풍경, 둘레 너비] */
  const WIN = window.WIN = {
    w_house: [[-1.62, 1.35, .95, .75, 1.5, WOOD, 1], [-4.05, 1.42, 1.0, .75, 1.5, WOOD, 1], [-8.25, 1.42, .9, .75, 1.5, WOOD, 1], [7.35, 1.2, .9, .7, 1.72, WOOD, 1, .034]],
    w_gyeot: [[-.1, 1.42, 1.2, 1.2, 1.58, WOOD, 0]], w_final: [[-.1, 1.42, 1.2, 1.2, 1.58, WOOD, 0]], w_jachwi: [[-.95, 1.45, 1.0, .85, 1.5, '#a58a6c', 0]],
    w_bam: [[-1.95, 1.45, .84, .80, 1.5, WOOD, 0]],
    w_byeong: [[-3.6, 1.5, 1.3, .85, 1.6, ALU, 0]], w_jinryo: [[-1.75, 1.45, 1.05, .95, 1.6, ALU, 0]],
  };
  const DEEP = .125;
  /** 벽에 이미 구멍이 있거나 문과 계단인 곳. [지울 조각이 통째로 들어 있는 상자들, 새로 두는 창밖 그림들] */
  const OUT = {
    w_hwajang: [[[-6, 2.1, -.2, -1.6, 2.6, 3.2]], [['밖', -3.9, 2.45, 1.45, 3.6, 2.3, 2, 0, 2.4]]],      // 큰 창: 산과 나무
    w_lobby: [[[-4.7, 2.2, -.2, -2.3, 2.4, 2.3], [-4.36, 1.715, .02, -2.64, 1.765, 2.04]], [['밖', -3.5, 1.80, 1.0, 1.72, 2.1, 0, 0, 3]], [[-3.53, -3.47, 1.725, 1.755, .02, 2.03, '#6b6761'], [-4.32, -2.68, 1.722, 1.728, 1.025, 1.075, '#e8eef2'], [-4.34, -2.66, 1.725, 1.755, .0, .07, '#6b6761']]],      // 바깥으로 나가는 유리문
    w_jrye: [[[-4.7, 4.3, 1.3, -2.7, 4.5, 3.9]], [['밖', -3.7, 4.40, 2.03, 1.62, 1.16, 0, 0, 1.7]]],      // 지상으로 올라가는 계단 끝
    w_front: [[-1.70, .86].flatMap(x => [[x, -1.512, .1, x + .84, -1.488, 1.9]]).concat([-2.55, 1.71].map(x => [x, -1.482, .1, x + .84, -1.458, 1.9])), [['유리들', [[-1.28, -1.50, 1.0, .80, 1.75], [1.28, -1.50, 1.0, .80, 1.75], [-2.13, -1.47, 1.0, .80, 1.75], [2.13, -1.47, 1.0, .80, 1.75]], 1, 'front', 1]]],      // 마루 앞 유리 미닫이. 아래쪽은 젖빛 유리
    w_bada: [[[-3.95, -.53, .96, -2.65, -.49, 1.54], [-2.47, -.30, .96, -2.42, 1.0, 1.54]], [['밖', -3.3, -.517, 1.25, 1.2, .5, 3], ['밖', -2.432, .35, 1.25, 1.2, .5, 3, 1], ['유리들', [[-3.3, -.521, 1.25, 1.2, .5], [-2.428, .35, 1.25, 1.2, .5, 1]], 1]]],      // 배의 선실 창에 비친 바다
  };
  window.carve = (name, parts) => {
    const L = WIN[name]; if (!L) return parts;
    for (const p of parts) {
      const g = p.g, P = g.attributes.position.array, N = g.attributes.normal.array, C = g.attributes.color.array, I = g.index.array, n = P.length / 3, par = new Uint32Array(n).map((_, i) => i), M = new Map();
      const f = a => { while (par[a] != a) a = par[a] = par[par[a]]; return a; };
      const near = i => !L.length ? OUT[name][0].some(q => [0, 1, 2].every(c => P[i * 3 + c] > q[c] - .02 && P[i * 3 + c] < q[c + 3] + .02)) : L.some(q => Math.abs(P[i * 3] - q[0]) < q[2] / 2 + .4 && Math.abs(P[i * 3 + 1] - q[4]) < .4);
      for (let i = 0; i < n; i++) if (near(i)) { const k = P[i * 3].toFixed(4) + P[i * 3 + 1].toFixed(4) + P[i * 3 + 2].toFixed(4); M.has(k) ? par[f(i)] = f(M.get(k)) : M.set(k, i); }
      for (let i = 0; i < I.length; i += 3) { par[f(I[i])] = f(I[i + 1]); par[f(I[i])] = f(I[i + 2]); }
      const B = new Map(); for (let i = 0; i < n; i++) { const r = f(i); let b = B.get(r); if (!b) B.set(r, b = [9e9, 9e9, 9e9, -9e9, -9e9, -9e9]); for (let c = 0; c < 3; c++) { b[c] = Math.min(b[c], P[i * 3 + c]); b[c + 3] = Math.max(b[c + 3], P[i * 3 + c]); } }
      // 옛 창틀, 하늘, 먼 집, 창틀을 덮은 벽돌
      const drop = new Set(); if (!L.length) for (const [r, b] of B) if (OUT[name][0].some(q => [0, 1, 2].every(c => b[c] > q[c] && b[c + 3] < q[c + 3]))) drop.add(r);
      for (const [r, b] of B) for (const [x, z, w, h, Y] of L) {
        const e = .125, IN = b[0] > x - w / 2 - e && b[3] < x + w / 2 + e && b[2] > z - h / 2 - e && b[5] < z + h / 2 + e, FAR = b[0] > x - w / 2 - .2 && b[3] < x + w / 2 + .2 && b[2] > z - h / 2 - .2 && b[5] < z + h / 2 + .2;
        if (IN && b[1] > Y - .10 && b[4] < Y + .12 || FAR && p.k == 'glow' && b[1] > Y + .1 && b[4] < Y + .25) drop.add(r);
        if (b[4] - b[1] < .012 && b[1] > Y - .012 && b[4] < Y + .006 && b[3] - b[0] < .3 && b[3] > x - w / 2 - .05 && b[0] < x + w / 2 + .05 && b[5] > z - h / 2 - .05 && b[2] < z + h / 2 + .05) drop.add(r);
      }
      if (name == 'w_jrye') for (let i = 0; i < n; i++) if (P[i * 3] < -2.8 && P[i * 3] > -4.62 && P[i * 3 + 1] > 1.72 && P[i * 3 + 2] > 2.6) P[i * 3 + 2] = 2.6;      // 천장 위로 솟은 계단 벽
      const nP = Array.from(P), nN = Array.from(N), nC = Array.from(C), nI = [];
      const put = (v, s) => { nP.push(...v); for (let c = 0; c < 3; c++) { nN.push(N[s * 3 + c]); nC.push(C[s * 3 + c]); } return nP.length / 3 - 1; };
      const half = (A, ax, at, sg) => { const o = [[], []]; A.forEach((a, i) => { const b = A[(i + 1) % A.length], da = (a[ax] - at) * sg, db = (b[ax] - at) * sg; o[da >= 0 ? 0 : 1].push(a); if (da * db < 0) { const t = da / (da - db), m = a.map((v, c) => v + (b[c] - v) * t); o[0].push(m); o[1].push(m); } }); return o; };
      for (let i = 0; i < I.length; i += 3) {
        if (drop.has(f(I[i]))) continue; const T_ = [0, 1, 2].map(c => [...P.subarray(I[i + c] * 3, I[i + c] * 3 + 3)]), y0 = Math.min(...T_.map(a => a[1])), y1 = Math.max(...T_.map(a => a[1]));
        const q = y1 - y0 < .014 && L.find(q => y0 > q[4] - .02 && y1 < q[4] + .1 && Math.max(...T_.map(a => a[0])) > q[0] - q[2] / 2 && Math.min(...T_.map(a => a[0])) < q[0] + q[2] / 2 && Math.max(...T_.map(a => a[2])) > q[1] - q[3] / 2 && Math.min(...T_.map(a => a[2])) < q[1] + q[3] / 2);
        if (!q) { nI.push(I[i], I[i + 1], I[i + 2]); continue; }
        let A = T_; for (const [ax, at, sg] of [[0, q[0] - q[2] / 2, -1], [0, q[0] + q[2] / 2, 1], [2, q[1] - q[3] / 2, -1], [2, q[1] + q[3] / 2, 1]]) { const [out, inn] = half(A, ax, at, sg); if (out.length > 2) { const k = out.map(v => put(v, I[i])); for (let j = 2; j < k.length; j++) nI.push(k[0], k[j - 1], k[j]); } A = inn; if (A.length < 3) break; }
      }
      const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nP), 3)); e.setAttribute('normal', new THREE.BufferAttribute(new N.constructor(nN), 3, true)); e.setAttribute('color', new THREE.BufferAttribute(new C.constructor(nC), 3, true)); e.setIndex(new THREE.BufferAttribute(new Uint32Array(nI), 1)); p.g = e;
    }
    const O = { lit: [[], [], [], []], ink: [[], [], [], []] }, tone = (c, k) => { const q = new THREE.Color(c).multiplyScalar(k); return [q.r, q.g, q.b]; };
    const raw = (o, x0, x1, y0, y1, z0, z1, c, flip) => { const X = [x0, x1], Y = [y0, y1], Z = [z0, z1]; for (const [ax, s] of [[0, -1], [0, 1], [1, -1], [1, 1], [2, -1], [2, 1]]) { const k = o[0].length / 3, A = [X, Y, Z], b = (ax + 1) % 3, d = (ax + 2) % 3; for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const p = [0, 0, 0], m = [0, 0, 0]; p[ax] = A[ax][s > 0 ? 1 : 0]; p[b] = A[b][u]; p[d] = A[d][v]; m[ax] = s; o[0].push(...p); o[1].push(...m); o[2].push(...c); } o[3].push(...((s > 0) != !!flip ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2])); } };
    const box = (x0, x1, y0, y1, z0, z1, c, ln = .004, bk) => { raw(O.lit, x0, x1, y0, y1, z0, z1, c); if (ln) raw(O.ink, x0 - ln, x1 + ln, y0 - ln, bk ?? y1 + ln, z0 - ln, z1 + ln, [0, 0, 0], 1); };
    for (const [x, z, w, h, Y, col, , cs = .05] of L) {
      const a = x - w / 2, b = x + w / 2, d = z - h / 2, t = z + h / 2, c1 = tone(col, 1), c2 = tone(col, .82), c3 = tone(col, 1.14), F = Y - .014;
      box(a - cs, a + .004, F, Y + .01, d - .01, t + cs, c1, .004, Y - .003); box(b - .004, b + cs, F, Y + .01, d - .01, t + cs, c1, .004, Y - .003); box(a - cs - .012, b + cs + .012, F - .005, Y + .01, t - .004, t + cs, c3, .004, Y - .003);      // 벽에 두른 얇은 틀
      box(a - cs - .022, b + cs + .022, F - .016, Y + .03, d - .026, d + .004, c3, .004, Y - .003); box(a - cs, b + cs, F, Y + .01, d - .026 - cs * .7, d - .026, c1, .004, Y - .003);      // 창턱
      box(a - .02, a + .012, Y + .006, Y + DEEP, d, t, c2, 0); box(b - .012, b + .02, Y + .006, Y + DEEP, d, t, c2, 0); box(a, b, Y + .006, Y + DEEP, t - .012, t + .02, c2, 0); box(a, b, Y + .006, Y + DEEP, d - .02, d + .010, c3, 0);      // 벽 두께만큼 들어간 안쪽
      box(a, b, Y + .072, Y + .078, d + .010, d + .017, c2, 0);
      for (const [l, r, y] of [[a + .012, x + .020, Y + .082], [x - .020, b - .012, Y + .046]]) { const s = .036, e = d + .012, u = t - .012; box(l, l + s, y, y + .026, e, u, c1, .003); box(r - s, r, y, y + .026, e, u, c1, .003); box(l + s, r - s, y, y + .026, e, e + .048, c1, .003); box(l + s, r - s, y, y + .026, u - .036, u, c1, .003); }      // 미닫이 창 두 짝
      box(x + .012 - .020, x + .024 - .020, Y + .038, Y + .046, z - .045, z + .045, tone('#c9a56a', 1), .002);
    }
    for (const q of OUT[name]?.[2] || []) box(...q.slice(0, 6), tone(q[6], 1), .003);
    for (const k in O) { if (!O[k][3].length) continue; const [p, m, c, i] = O[k], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(m), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3)); g.setIndex(i); parts.push({ g, k }); }
    return parts;
  };
  for (const n in OUT) WIN[n] = [];
  // ---------- 유리: 방 안을 실제로 비추고, 옆에서 볼수록 더 비치고, 빛줄기가 걸음을 따라 움직임 ----------
  const RB = { uEnv: { value: null }, uMn: V3_(0, 0, 0), uMx: V3_(0, 0, 0), uPos: V3_(0, 0, 1.4), uHas: { value: 0 } };
  const GM = {}, gmat = (kind, cut = '') => GM[kind + cut] ??= new THREE.ShaderMaterial({
    transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide, defines: { KIND: kind }, uniforms: { ...SK, ...RB, tC: { value: cloudTex() }, uGlow: U.glow, uPane: U.pane, uCut: cut ? CUT[cut] : { value: 0 } },
    vertexShader: 'attribute vec2 sz;attribute float id;varying vec2 q,z;varying vec3 vW,n;varying float I;void main(){q=uv;z=sz;I=id;vec4 p=modelMatrix*vec4(position,1.);vW=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying vec2 q,z;varying vec3 vW,n;varying float I;uniform vec3 uA,uB,uH,uC1,uC2,uMn,uMx,uPos,uGlow,uPane;uniform vec4 uP[24];uniform float uAll,uN,uHas,uCut,uTime;uniform samplerCube uEnv;uniform sampler2D tC;
float band(float t,float a,float b){float f=fwidth(t)*1.5;return smoothstep(a-f,a+f,t)-smoothstep(b-f,b+f,t);}
vec3 sky(vec3 r){float e=r.z,az=atan(r.x,-r.y);vec3 c=mix(uB,uA,smoothstep(.0,.7,e));vec4 k=texture2D(tC,vec2(az*.42+I*.013,(e-.05)/.75));float a=k.a*step(.05,e)*smoothstep(.8,.6,e);if(k.a>.004)c=mix(c,mix(uC2,uC1,smoothstep(.22,.92,k.r/k.a)),a);
float h=.05+.035*sin(az*7.)+.02*sin(az*17.+1.);return mix(uH*vec3(.52,.55,.50),c,smoothstep(h-.02,h+.02,e));}
vec3 room(vec3 r){vec3 p=vW;if(uHas<.5||any(lessThan(p,uMn-.4))||any(greaterThan(p,uMx+.4)))return uGlow*mix(vec3(.42,.33,.27),vec3(.90,.80,.68),smoothstep(-.35,.5,r.z));
p=clamp(p,uMn+.01,uMx-.01);vec3 k=(mix(uMn,uMx,step(0.,r))-p)/(r+vec3(1e-4)*(step(0.,r)*2.-1.));vec3 d=p+r*min(k.x,min(k.y,k.z))-uPos;
#if KIND==2
const float B=0.;
#else
const float B=1.3;
#endif
vec4 s=textureCube(uEnv,d,B),b=textureCubeLodEXT(uEnv,d*vec3(1.,-1.,1.),5.5);      // 앞벽이 없는 자리: 뒷벽의 빛깔만 흐릿하게. 물건 모양은 비치지 않음
s=mix(b,s,smoothstep(.15,.6,s.a));return min(s.rgb,vec3(1.3));}
void main(){float on=uAll;for(int i=0;i<24;i++){if(distance(vW,uP[i].xyz)<uP[i].w)on=1.;}on*=1.-uCut;if(on<.004)discard;
vec3 v=normalize(cameraPosition-vW),N=normalize(n);if(dot(N,v)<0.)N=-N;float id=fract(I*.618);
#if KIND!=2
N=normalize(N+vec3(id-.5,0.,fract(I*.37)-.5)*.05+vec3(sin(q.y*8.+I)*.0016,0.,sin(q.x*6.+I*2.)*.0016));
#endif
vec3 r=reflect(-v,N);float c=clamp(dot(v,N),0.,1.),F=pow(1.-c,3.5);
vec2 e=z*.5-abs(q);float m=min(e.x,e.y);
#if KIND==4
m=z.x*.5-length(q);if(m<0.)discard;
#endif
float l=clamp(min(z.x,z.y)*.02,.003,.007);
#if KIND==2
vec3 s=room(r)*.93+.03;float b=smoothstep(.016,.012,m);s=mix(s,s*.72+.30,b*(.35+.4*step(e.y,e.x)));float t2=fract((q.x+q.y*.55)*1.3-(cameraPosition.x-vW.x)*.2+.3);s+=.10*band(t2,.40,.56)+.07*band(t2,.60,.64);
gl_FragColor=vec4(s,1.)*on;
#else
#if KIND==1
vec3 s=sky(r);float R=mix(.34,.96,F);
#elif KIND>=3
vec3 s=room(r);float R=mix(.13,.85,F);
#else
vec3 s=room(r);float R=mix(.25,.95,F);
#endif
float k=clamp(z.y,.4,1.3),t=fract((q.x+q.y*.55)/k*.62-(cameraPosition.x-vW.x+q.x)*.16+.62+id*.25);
float g=band(t,.28,.47)*mix(.35,1.,(t-.28)/.19)*.36+band(t,.505,.545)*.28;g*=.45+.55*smoothstep(-.5,.5,q.y/z.y);
#if KIND>=3
g*=.8;
#endif
vec3 L=mix(vec3(.55),vec3(1.),uGlow);float a=R*.62;vec3 o=s*R*.80;
float sh=.20*smoothstep(.05,0.,e.y)*step(0.,q.y)+.14*smoothstep(.04,0.,z.x*.5+q.x);o*=1.-sh;a=a+(1.-a)*sh;
o=mix(o,L,g);a=mix(a,1.,g);
#ifdef MILK
float w0=smoothstep(.004,-.004,q.y);vec3 mk=uPane*mix(vec3(.84,.89,.86),vec3(.95,.97,.93),.5+.5*sin(q.x*90.)*sin(q.y*90.));float ma=mix(.24,.80,w0);o=mix(o,mk*.92+o*.25,ma);a=mix(a,1.,ma);
#endif
float ed=smoothstep(l*1.1,l*.8,m),in_=smoothstep(l*2.1,l*1.8,m)*(1.-ed);o=mix(o,vec3(.20,.27,.26)*L,ed*.55);a=mix(a,1.,ed*.55);o=mix(o,L*vec3(.90,1.,.98),in_*.50);a=mix(a,1.,in_*.50);
gl_FragColor=vec4(o,a)*on;
#endif
}` });
  /** 유리 여러 장을 한 번에. L: [x, y, z, 너비, 높이, 옆면이면 1], kind: 0 방 안, 1 바깥(하늘이 비침), 2 거울, 3 액자, 4 둥근 시계 */
  const panes = window.panes = (L, kind = 0, cut = '', milk) => {
    const P = [], N = [], Q = [], Z = [], D = [], X = []; L.forEach(([x, y, z, w, h, s], i) => { const b = i * 4; for (const [u, v] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) { P.push(...(s ? [x, y + u * w, z + v * h] : [x + u * w, y, z + v * h])); N.push(...(s ? [1, 0, 0] : [0, -1, 0])); Q.push(u * w, v * h); Z.push(w, h); D.push(Math.round((x * 13 + z * 7 + 200) * 10) % 97); } X.push(b, b + 1, b + 2, b, b + 2, b + 3); });
    const g = new THREE.BufferGeometry(), A = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); A('position', P, 3); A('normal', N, 3); A('uv', Q, 2); A('sz', Z, 2); A('id', D, 1); g.setIndex(X);
    const m = gmat(kind, cut); if (milk) m.defines.MILK = 1; const o = new THREE.Mesh(g, m); o.renderOrder = 2; return o;
  };
  /** 모형에 불투명한 판으로 들어 있는 문의 작은 유리창(색으로 찾음)에 유리를 덧댐 */
  window.littlePanes = name => {
    const L = [], T_ = ['#e6eef0', '#e4eae8'].map(c => { const q = new THREE.Color(c); return [q.r, q.g, q.b]; });
    for (const p of geos(name)) if (p.k == 'glow') { const P = p.g.attributes.position, C = p.g.attributes.color; for (let i = 0; i < P.count;) { if (!T_.some(t => Math.abs(C.getX(i) - t[0]) + Math.abs(C.getY(i) - t[1]) + Math.abs(C.getZ(i) - t[2]) < .012)) { i++; continue; } const b = new THREE.Box3(), v = new THREE.Vector3(); for (let j = 0; j < 24 && i + j < P.count; j++) b.expandByPoint(v.fromBufferAttribute(P, i + j)); const s = b.getSize(new THREE.Vector3()); if (s.y < .03 && s.x > .1 && s.x < 1 && s.z > .2) L.push([(b.min.x + b.max.x) / 2, b.min.y - .004, (b.min.z + b.max.z) / 2, s.x, s.z]); i += 24; } }
    return L;
  };
  /** 유리에 비칠 방을 여섯 쪽으로 찍어 둠. 방이나 때가 바뀔 때만 다시 찍음 */
  let CC = null, key = '', T0 = 0, left = [];
  window.GLASS = { tick() {
    const P_ = PLACE[era]; if (!P_ || P_.out) { RB.uHas.value = 0; key = ''; return; }
    let R = 'room', b = P_.box; if (era == 'gyeot') b = [-2.0, 2.0, 37.2, 41.38]; else if (!b) { R = HOME(C.t.x, C.t.y); if (!['an', 'ai', 'factory'].includes(R)) R = 'maru'; b = { maru: [-2.44, 2.4, -1.3, 1.3], an: [-6.0, -2.9, -1.3, 1.3], ai: [-9.0, -6.5, -1.3, 1.3], factory: [2.94, 8.9, -2.1, 1.52] }[R]; }
    const k = era + R + mood.name, now = performance.now(); if (k != key) { key = k; T0 = now; left = slow > 1 ? [700] : [40, 700, 2600]; RB.uHas.value = 0; } if (!left.length || now - T0 < left[0]) return; left.shift();
    const t = gl.getRenderTarget(), bg = scene.background, al = gl.getClearAlpha(), all = U.all.value, hid = [], cu = {};
    CC ??= new THREE.CubeCamera(.05, 40, new THREE.WebGLCubeRenderTarget(slow > 1 ? 128 : 384, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }));
    for (const p of PEOPLE) if (p.root.visible) { hid.push(p.root); p.root.visible = false; } for (const o of [SETS.front, SETS.front2]) if (o && !o.visible && !P_.box && era != 'gyeot') { hid.push(o); o.visible = true; o.back_ = 1; }
    for (const n in CUT) { cu[n] = CUT[n].value; CUT[n].value = 0; } for (const n in GM) GM[n].visible = false; U.all.value = 1; scene.background = null; gl.setClearAlpha(0);
    RB.uMn.value.set(b[0] - .2, b[2] - .2, 0); RB.uMx.value.set(b[1] + .2, b[3] + .2, 2.4); CC.position.copy(RB.uPos.value.set((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, 1.35)); CC.update(gl, scene);
    scene.background = bg; gl.setClearAlpha(al); U.all.value = all; for (const n in GM) GM[n].visible = true; for (const n in cu) CUT[n].value = cu[n]; for (const o of hid) { o.visible = !o.back_; delete o.back_; } gl.setRenderTarget(t); RB.uEnv.value = CC.renderTarget.texture; RB.uHas.value = 1;
  } };
  const sash = name => WIN[name].flatMap(([x, z, w, h, Y]) => { const a = x - w / 2, b = x + w / 2, s = .034, e = z - h / 2 + .058, u = z + h / 2 - .046; return [[a + .012, x + .020, Y + .095], [x - .020, b - .012, Y + .059]].map(([l, r, y]) => [(l + r) / 2, y, (e + u) / 2, r - l - s * 2, u - e]); });
  window.winView = name => OUT[name] ? OUT[name][1] : [['유리들', sash(name)], ...winView_(name)];
  const winView_ = name => WIN[name].map(([x, z, w, h, Y, , san]) => ['밖', x, Y + DEEP - .003, z, w, h, san]);
})();
