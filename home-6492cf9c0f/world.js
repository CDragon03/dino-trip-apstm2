// 다녀왔습니다: 실시간 3D 세상. 블렌더에서 내보낸 모양을 읽어 카툰 명암과 연필선으로 그림
// 좌표는 블렌더와 같음: x 동쪽, y 북쪽(뒤), z 위
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q4 = () => new THREE.Quaternion();
const rad = d => d * Math.PI / 180, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
THREE.Object3D.DEFAULT_UP.set(0, 0, 1);

// ---------- 재질 ----------
const U = { all: { value: 1 }, blobs: { value: Array.from({ length: 24 }, () => new THREE.Vector4(0, 0, 0, 0)) }, glow: { value: new THREE.Color(1, 1, 1) }, pane: { value: new THREE.Color(1, 1, 1) }, paper: { value: new THREE.Color('#f6efe0') }, tint: { value: new THREE.Color(1, 1, 1) }, fine: { value: 1 }, tile: { value: 0 }, top: { value: null }, room: { value: 0 }, tc: { value: V3() }, time: { value: 0 } };
const ramp = a => { const t = new THREE.DataTexture(new Uint8Array(a.flatMap(v => [v, v, v, 255])), a.length, 1); t.needsUpdate = true; return t; };
const RAMP = ramp([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 40, 150, 150, 150, 150, 150, 150, 220, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255]);
const SOFT = ramp(Array.from({ length: 64 }, (_, i) => { const t = clamp((i / 63 - .34) / .4, 0, 1); return 60 + 195 * t * t * (3 - 2 * t); }));
RAMP.minFilter = RAMP.magFilter = THREE.NearestFilter; SOFT.minFilter = SOFT.magFilter = THREE.LinearFilter;
const PLAID = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#c9742c'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#8a4a2280'; x.fillRect(0, 0, 26, 64); x.fillRect(0, 0, 64, 26);
  x.fillStyle = '#3a3340'; x.fillRect(11, 0, 4, 64); x.fillRect(0, 11, 64, 4);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const NOGO = { p: { value: 0 }, q: { value: new THREE.Vector4(0, 0, 1, 0) } };      // 흩어지는 정도와 방향(dust.js)
const MAT = {}, WIND = { grass: 'gu*.22*position.z', leaf: 'gu*.012' };
/** 해 그림자: 물건에 가까우면 또렷하고 멀어질수록 번짐. 느린 기기(uFine 0)에서는 원래의 고른 그림자 */
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )', `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
#ifdef FINE
if(uFine>.5){float ga=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),bs=0.,bn=0.;vec3 sx=dFdx(shadowCoord.xyz),sy=dFdy(shadowCoord.xyz);float dt_=sx.x*sy.y-sx.y*sy.x;vec2 gz=abs(dt_)<1e-14?vec2(0.):clamp(vec2(sy.y*sx.z-sx.y*sy.z,sx.x*sy.z-sy.x*sx.z)/dt_,-5.,5.);
for(int i=0;i<18;i++){float k=pow((float(i)+.5)/18.,1.4),g=float(i)*2.39996;vec2 of=vec2(cos(g),sin(g))*k*.021;float z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+of));if(z<shadowCoord.z+dot(gz,of)-.0006){bs+=z;bn+=1.;}}
if(bn>.5){
float pr=clamp((shadowCoord.z-bs/bn)*33./14.*.085,.00042,.019),nn=bn>17.5?16.:48.;shadow=0.;
for(int i=0;i<48;i++){if(float(i)>=nn)break;float k=sqrt((float(i)+.5)/nn),g=ga+float(i)*2.39996;vec2 of=vec2(cos(g),sin(g))*k*pr;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+of,shadowCoord.z+dot(gz,of)-k*pr*.05);}
return shadow/nn;}}
#endif
`);
/** kind: lit glow face plaid ink. own: 사람과 든 물건은 선만 남은 방에서도 색을 지님. cut: 서서히 사라지는 앞벽의 값 */
function mat(kind, own, cut, key = '', gone) {
  const id = kind + (own ? 1 : 0) + key;
  if (!gone && MAT[id]) return MAT[id];
  const m = kind == 'ink' ? new THREE.MeshBasicMaterial({ color: '#4a3428' }) : kind == 'glow' ? new THREE.MeshBasicMaterial({ vertexColors: true })
    : new THREE.MeshToonMaterial({ vertexColors: kind != 'plaid', gradientMap: kind == 'face' ? SOFT : RAMP, map: kind == 'plaid' ? PLAID : null });
  if (kind == 'glow' && own) m.side = THREE.DoubleSide;   // 흰자와 눈동자는 면이 안쪽을 보고 있음
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uAll: own ? { value: 1 } : U.all, uB: U.blobs, uGlow: own ? { value: new THREE.Color('#fff6e2') } : key.startsWith('front') ? U.pane : U.glow, uPaper: U.paper, uFine: U.fine, uTile: U.tile, uTop: U.top, uRoom: U.room, uTc: U.tc, uTime: U.time, uCut: cut || { value: 0 }, uGo: gone?.p || NOGO.p, uGq: gone?.q || NOGO.q });
    if (WIND[key]) s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 iw=instanceMatrix[3].xyz;float gu=sin(uTime*1.3+iw.x*.9+iw.y*.5)*.6+sin(uTime*3.1+iw.x*3.+iw.z*4.)*.4;transformed.x+=' + WIND[key] + ';');
    s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n#ifdef USE_INSTANCING\nvW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvW=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
    if (WIND[key]) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));   // 얇은 잎은 어느 쪽에서 보아도 같은 밝기
    // 방 안에서 빛이 스치기만 하는 벽과 문에는 그림자 가장자리가 톱니처럼 끊기므로 고르게 어둡게 함
    if (kind == 'lit' && !own) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;)/, 'vec3 c0_ = directLight.color; $1 directLight.color = mix( directLight.color, c0_ * .6, uRoom * ( 1. - smoothstep( .1, .3, abs( dot( normal, directLight.direction ) ) ) ) );'));
    s.fragmentShader = `#define FINE
varying vec3 vW;uniform float uAll,uCut,uFine,uTile,uRoom;uniform sampler2D uTop;uniform vec3 uTc;uniform vec4 uB[24],uGq;uniform float uGo;uniform vec3 uGlow,uPaper;
float gone_=1.;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
` + s.fragmentShader.replace('void main() {', 'void main() {\nif(uGo>0.){gone_=clamp(dot(vW,uGq.xyz)-uGq.w,0.,1.)*.6+n3(vW*30.)*.2+n3(vW*8.)*.2-uGo;if(gone_<0.)discard;}\nif(uCut>.01&&fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))<uCut)discard;')
      .replace('#include <opaque_fragment>', `${kind == 'glow' ? 'outgoingLight*=uGlow;' : ''}
float gloss=0.;${kind == 'ink' ? 'outgoingLight*=mix(vec3(1.),uGlow,.6);' : `float nz=n3(vW*9.);${kind == 'lit' && !own && !WIND[key] ? `
vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float up=step(.6,abs(fn.z)),far_=smoothstep(15.,6.,distance(vW,cameraPosition));
float mx_=max(vColor.r,max(vColor.g,vColor.b)),mn_=min(vColor.r,min(vColor.g,vColor.b)),sat=1.-mn_/max(mx_,.004);
vec3 V_=normalize(cameraPosition-vW);if(dot(fn,V_)<0.)fn=-fn;
if(up>.5&&V_.z>0.){vec2 tq=(vW.xy-uTc.xy)/14.+.5;if(uTc.z>0.&&min(tq.x,tq.y)>.02&&max(tq.x,tq.y)<.98){float oc=0.,ow=0.,ta=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
for(int i=0;i<20;i++){if(uFine<.5&&i>=10)break;float k=sqrt((float(i)+.5)/(uFine<.5?10.:20.)),g=ta+float(i)*2.39996,h=texture2D(uTop,tq+vec2(cos(g),sin(g))*k*.0082).r-vW.z,w=1.2-k;oc+=smoothstep(.006,.03,h)*smoothstep(1.9,1.0,h)*w;ow+=w;}
outgoingLight*=mix(vec3(1.),vec3(.52,.47,.54),smoothstep(0.,.95,oc/ow));}}
float wash=n3(vW*.55)*.65+n3(vW*1.3)*.35;outgoingLight*=.965+.07*smoothstep(0.,1.,wash);
float wd=smoothstep(2.6,4.6,vColor.r/max(vColor.b,.004))*step(vColor.g,vColor.r*.72);vec3 g=up>.5?vec3(vW.x*1.5,vW.y*34.,1.):vec3(vW.z*1.5,(vW.x+vW.y)*34.,3.);
float gr_=n3(g),ring=n3(g*vec3(.35,.22,1.));
outgoingLight*=1.-wd*far_*(.13*smoothstep(.45,.8,gr_)+.10*smoothstep(.35,.75,ring)+.05*n3(g*vec3(2.,3.,1.)));
outgoingLight*=1.-(1.-wd)*(1.-up)*far_*.030*(n3(vW*vec3(60.,60.,60.))-.2);
outgoingLight*=1.-(1.-wd)*up*far_*.05*smoothstep(.55,.95,n3(vW*vec3(38.,38.,9.)));
float smooth_=(1.-wd)*smoothstep(.16,.03,sat)*smoothstep(.35,.75,mx_)*(1.-up);
#if NUM_DIR_LIGHTS>0
vec3 Ld=normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz),H_=normalize(Ld+V_);float hl=pow(max(dot(fn,H_),0.),mix(42.,26.,wd));
outgoingLight+=directionalLights[0].color*vec3(.9,.86,.78)*hl*(.10*wd*(.6+.8*gr_)+.06*smooth_)*uAll;
#endif
gloss=up*step(.5,fn.z)*(wd*.55*(.75+.4*gr_)+(1.-wd)*uTile);` : ''}${own && kind != 'glow' ? 'vec3 nv=normalize(vViewPosition);float fr=1.-clamp(dot(nv,normal),0.,1.),rm=pow(fr,3.);outgoingLight+=outgoingLight*uGlow*rm*.55*smoothstep(-.1,.7,normal.y);\n#if NUM_DIR_LIGHTS>0\nvec3 Lv=directionalLights[0].direction;outgoingLight+=directionalLights[0].color*(diffuseColor.rgb*.5+.035)*pow(fr,2.2)*smoothstep(-.25,.75,dot(normal,Lv))*.34;\n#endif\n' : ''}
if(uAll<.999){float on=uAll,ed=n3(vW*4.)*.45+nz*.12;for(int i=0;i<24;i++){vec3 q=vW-uB[i].xyz;float w=max(uB[i].w-ed,0.);if(dot(q,q)<w*w){on=1.;break;}}outgoingLight=mix(uPaper*mix(vec3(1.),uGlow,.8),outgoingLight,on);}`}
if(gone_<.05)outgoingLight=mix(vec3(.62,.36,.13)*uGlow,outgoingLight,.25+gone_*15.);
#include <opaque_fragment>
gl_FragColor.a=1.-gloss*uAll;`);
  };
  m.customProgramCacheKey = () => kind + (own ? 1 : 0) + (WIND[key] ? key : ''); m.userData = { again: g => mat(kind, own, cut, key, g) };
  return gone ? m : MAT[id] = m;
}

// ---------- 모양 읽기 ----------
const RAW = {}, LIN = new Uint16Array(256).map((_, i) => { const c = i / 255; return Math.round((c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4) * 65535); });
function MESH(h, b64) {
  const s = atob(b64), u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  RAW[h.name] = { h, b: u.buffer };
}
/** 눈과 입은 머리뼈에만 붙어 있으므로 입 위의 살도 머리뼈에만 붙임. 목뼈가 섞이면 고개를 숙일 때 눈과 입이 살에 묻힘 */
function stiff_(P, I, W, head, chin) {
  for (let v = 0; v < W.length / 4; v++) { const t = Math.min(1, Math.max(0, (P[v * 3 + 2] - chin + .065) / .04)), i = v * 4; if (!t) continue; let h = -1; for (let c = 0; c < 4; c++) if (I[i + c] == head && W[i + c]) h = c; if (h < 0) continue; for (let c = 0; c < 4; c++) W[i + c] = Math.round(c == h ? W[i + c] + (255 - W[i + c]) * t : W[i + c] * (1 - t)); }
}
/** 목을 머리 속까지 길게 하고 목덜미에 칠한 머리카락 색을 살색으로 되돌림. 고개를 숙이면 목 끝이 머리 밖으로 드러났음 */
function neck_(P, C, face) {
  const inn = i => Math.abs(P[i]) < .068 && P[i + 1] > -.119 && P[i + 1] < .044 && P[i + 2] > 1.034 && P[i + 2] < 1.276, n = P.length;
  for (let a = 0, b; a < n; a = b + 3) {
    for (b = a; b < n && inn(b);) b += 3;
    if (b - a < 434 * 3) continue;
    const s = [0, 0, 0]; let k = 0;
    for (let i = a; i < b; i += 3) if (P[i + 2] < 1.10 && P[i + 1] > -.05) { k++; for (let c = 0; c < 3; c++) s[c] += C[i + c]; }
    for (let i = a; i < b; i += 3) {
      const q = clamp((P[i + 1] + .06) / .04, 0, 1);
      if (face) for (let c = 0; c < 3; c++) C[i + c] = lerp(C[i + c], s[c] / k, q);
      if (P[i + 2] > 1.17) P[i + 2] += (P[i + 2] - 1.17) * .9;
    }
    return 1;
  }
}
function geos(name) {
  const R = RAW[name];
  if (!R) throw Error('모양 없음: ' + name);
  const lip = R.h.parts.find(p => p.smile), head = R.h.bones?.findIndex(b => b[0] == 'head'); let chin = null;
  if (lip && !R.geo) { chin = 9; const q = new Uint16Array(R.b, lip.p, lip.nv * 3); for (const i of new Uint32Array(R.b, lip.smile[1], lip.smile[0])) chin = Math.min(chin, lip.lo[2] + q[i * 3 + 2] / 65535 * lip.s[2]); }
  return R.geo ??= R.h.parts.map(p => {
    const g = new THREE.BufferGeometry(), n = p.nv, q = new Uint16Array(R.b, p.p, n * 3), P = new Float32Array(n * 3), c8 = new Uint8Array(R.b, p.c, n * 3), C = new Uint16Array(n * 3);
    for (let i = 0; i < n * 3; i++) { P[i] = p.lo[i % 3] + q[i] / 65535 * p.s[i % 3]; C[i] = LIN[c8[i]]; }
    const at = (k, a, s, nr) => g.setAttribute(k, new THREE.BufferAttribute(a, s, nr));
    if (R.h.bones && /face|ink/.test(p.k)) neck_(P, C, p.k == 'face');
    at('position', P, 3); at('normal', new Int8Array(R.b, p.n, n * 3), 3, true); at('color', C, 3, true);
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(R.b, p.t, p.nt), 1));
    if (p.uv !== undefined) at('uv', new Float32Array(R.b, p.uv, n * 2), 2);
    if (p.bi !== undefined) { at('skinIndex', new Uint8Array(R.b, p.bi, n * 4), 4); const W = new Uint8Array(R.b, p.bw, n * 4); if (chin !== null) stiff_(P, g.attributes.skinIndex.array, W, head, chin); for (let i = 0; i < n * 4; i += 4) W[i] += 255 - W[i] - W[i + 1] - W[i + 2] - W[i + 3]; at('skinWeight', W, 4, true); }   // 반올림으로 합이 1을 벗어나면 선이 살을 뚫고 나옴
    if (p.shut || p.smile) {
      g.morphTargetsRelative = true;
      g.morphAttributes.position = ['shut', 'smile'].map(k => { const a = new Float32Array(n * 3); if (p[k]) { const [m, i, d] = p[k], I = new Uint32Array(R.b, i, m), D = new Float32Array(R.b, d, m * 3); for (let j = 0; j < m; j++) a.set(D.subarray(j * 3, j * 3 + 3), I[j] * 3); } return new THREE.BufferAttribute(a, 3); });
    }
    return { g, k: p.k };
  });
}
function model(name, own = false, cut = null, key = '') {
  const o = new THREE.Group(); o.name = name;
  for (const { g, k } of geos(name)) {
    const m = new THREE.Mesh(g, mat(k, own, cut, key));
    m.castShadow = k != 'ink' && k != 'glow'; m.receiveShadow = k != 'ink' && k != 'glow';
    o.add(m);
  }
  return dress(o, name);
}
// ---------- 모양에 붙이는 사진과 글씨 ----------
const TEX = {};
const texOf = (key, src) => TEX[key] ??= (() => { const t = new THREE.Texture(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; })();
/** 글씨를 그린 그림. draw(x, W, H): 2D 붓과 크기 */
const board = (key, W, H, draw) => TEX[key] || texOf(key, (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; draw(c.getContext('2d'), W, H); return c; })());
const SANS = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Hiragino Sans","PingFang TC","Microsoft JhengHei","Thonburi","Leelawadee UI",sans-serif';
/** 칸에 맞게 글자를 줄여서 씀 */
function word_(x, t, X, Y, w, size, col, al = 'center', wt = 500) { t = tr(t); x.fillStyle = col; x.textAlign = al; x.textBaseline = 'middle'; let k = size; do x.font = `${wt} ${k}px ${SANS}`; while (x.measureText(t).width > w && (k -= 2) > 8); x.fillText(t, X, Y); }
const plate_ = (k, t, W, H, bg = '#46536b', col = '#fff') => board('pl_' + k, W, H, x => { x.fillStyle = bg; x.fillRect(0, 0, W, H); word_(x, t, W / 2, H * .53, W * .92, H * .62, col, 'center', 600); });
/** 세로로 읽는 글. 한글이 아니면 눕혀서 적음 */
function vert_(x, t, X, y0, y1, size, col, wt = 500) { t = tr(t); if (/[가-힣\u3040-\u9fff]/.test(t)) { const L = [...t.replace(/\s/g, '')], d = Math.min(size * 1.12, (y1 - y0) / L.length), a = (y0 + y1) / 2 - d * L.length / 2; L.forEach((c, i) => word_(x, c, X, a + (i + .5) * d, size * 1.3, Math.min(size, d * .92), col, 'center', wt)); } else { x.save(); x.translate(X, (y0 + y1) / 2); x.rotate(Math.PI / 2); word_(x, t, 0, 0, y1 - y0, size, col, 'center', wt); x.restore(); } }
/** 화장 진행 화면. BURN: -1 미리 가 볼 때, 0 접수 전, 1 기다리는 동안, 2 끝난 뒤 */
let BURN = -1;
function burn_(x) {
  x.fillStyle = '#1f2733'; x.fillRect(0, 0, 1216, 656); x.fillStyle = '#33415a'; x.fillRect(0, 0, 1216, 104); word_(x, '화장 진행 안내', 608, 56, 1100, 58, '#e8eef2');
  const w = ['대기', '화장 중', '수골 중'];
  [[BURN < 1 ? '김○○' : BURN < 2 ? '' : '정○○', ['수골 중', '비어 있음', '준비 중']], [BURN < 0 ? '정○○' : '한정임', w], ['박○○', ['화장 중', '화장 중', '수골 중']], ['이○○', ['준비 중', '화장 중', '화장 중']], ['최○○', ['대기', '준비 중', '화장 중']]].forEach(([b, c], i) => { const y = 164 + i * 100, on = i == 1 && BURN >= 0; if (on) { x.fillStyle = '#4a3f2c'; x.fillRect(0, y - 47, 1216, 94); } word_(x, String(i + 1), 110, y, 120, 54, '#8fb0b8'); if (b) word_(x, b, 470, y, 440, 56, on ? '#ffe2a0' : '#cfe0e4'); word_(x, c[Math.max(0, BURN)], 930, y, 440, 50, on ? '#ffb45a' : '#8fb0b8'); });
}
function reburn(k) { BURN = k; const t = TEX.burn; if (t) { burn_(t.image.getContext('2d')); t.needsUpdate = true; } }
const PIMG = []; const shotOf = i => texOf('photo' + i, PIMG[i]);
/** 모양 이름 -> [[자리 x, y, z, 너비, 높이, 그림, 스스로 빛남]]. 모두 -y 쪽을 봄 */
const SIGN = {
  i_pic0: () => [[0, -.0070, 0, .174, .234, shotOf(0)]], i_pic1: () => [[0, -.0070, 0, .174, .234, shotOf(1)]], i_pic2: () => [[0, -.0070, 0, .174, .234, shotOf(2)]],
  i_portrait: () => [[0, -.0070, .31, .396, .536, shotOf(J().photo ?? 0)]],
  i_wipae: () => [[0, -.0205, .20, .072, .235, board('wipae', 96, 312, x => { x.fillStyle = '#fbf7ea'; x.fillRect(0, 0, 96, 312); [...'顯妣孺人淸州韓氏神位'].forEach((c, i) => word_(x, c, 48, 22 + i * 29.6, 90, 27, '#2b2420')); })]],      // 자식이 어머니를 모실 때 쓰는 말. 이름은 쓰지 않음
  w_sangdam: () => [[1.38, 1.572, 1.45, 1.13, .83, board('price', 904, 664, x => {
    x.fillStyle = '#fbfaf4'; x.fillRect(0, 0, 904, 664); x.fillStyle = '#46536b'; x.fillRect(0, 0, 904, 96); word_(x, '장례식장 가격표', 452, 50, 840, 50, '#fff');
    PRICE.map(q => [q[0], q[2]]).forEach(([n, v], i) => { const y = 146 + i * 75; word_(x, n, 40, y, 520, 40, '#3f2c22', 'left'); word_(x, v.toLocaleString('en-US'), 864, y, 300, 40, '#8a4a3c', 'right'); x.fillStyle = '#d9d2c0'; x.fillRect(30, y + 36, 844, 2); });
  })]],
  w_binso: (big = 0) => { const j = J(), out = j.how ? '20일 08:00' : ['20일 05:00', '20일 12:00', '21일 07:00'][j.day || 0]; const rb = 'ribbon'; return [
    [3.10, 1.902, 1.40, .78, .4875, board('room' + (j.photo ?? 0) + out, 960, 600, x => {
      const g = x.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#f7f5ee'); g.addColorStop(1, '#e3e6e2'); x.fillStyle = g; x.fillRect(0, 0, 960, 600); x.fillStyle = '#3a4252'; x.fillRect(0, 0, 960, 100); word_(x, '2호실', 480, 52, 880, 58, '#fff');
      x.fillStyle = '#1f1c22'; x.fillRect(46, 136, 316, 408); x.drawImage(PIMG[j.photo ?? 0], 58, 148, 292, 384);
      word_(x, '고인', 410, 166, 480, 30, '#8a8378', 'left'); word_(x, '한정임', 410, 222, 500, 66, '#2b2420', 'left', 600); word_(x, '상주', 410, 312, 480, 30, '#8a8378', 'left'); word_(x, '아들 해인, 해준', 410, 356, 510, 42, '#2b2420', 'left'); word_(x, '발인', 410, 440, 480, 30, '#8a8378', 'left'); word_(x, out, 410, 486, 510, 46, '#2b2420', 'left');
    }), 1, Math.PI],
    [2.49, 2.122, 1.86, .19, .19, board('no2', 128, 128, x => { x.fillStyle = '#2b2a30'; x.fillRect(0, 0, 128, 128); word_(x, '2', 64, 70, 110, 100, '#fff', 'center', 600); }), 0, Math.PI],
    ...['옛 공장 식구 일동', '시장 상인회 일동', '초등학교 동창회 일동'].slice(0, big ? 3 : 2).flatMap((from, k) => [-1, 1].map(s => [(big ? .35 + k * 1.2 : .80 + k * 1.5) + s * .165, 4.45 - .142, .60, .084, .74, board(rb + s + k, 90, 792, x => { x.fillStyle = '#fbfaf4'; x.fillRect(0, 0, 90, 792); const t = tr(s < 0 ? '삼가 고인의 명복을 빕니다' : from); if (/[가-힣\u3040-\u9fff]/.test(t)) { const L = [...t.replace(/\s/g, '')], d = Math.min(70, 760 / L.length); L.forEach((c, i) => word_(x, c, 45, 30 + (i + .5) * d, 80, d * .88, '#1f1c22', 'center', 600)); } else { x.save(); x.translate(45, 396); x.rotate(Math.PI / 2); word_(x, t, 0, 0, 750, 52, '#1f1c22', 'center', 600); x.restore(); } })]))]; },
  w_binso2: () => SIGN.w_binso(1),
  w_minwon: () => {
    const post = (k, c, t, ...L) => board('post' + k, 340, 460, x => { x.fillStyle = c; x.fillRect(0, 0, 340, 460); x.fillStyle = '#5f8a70'; x.fillRect(0, 0, 340, 14); word_(x, t, 170, 74, 300, 44, '#2f3b34', 'center', 600); L.forEach((q, i) => { x.fillStyle = '#ffffff99'; x.fillRect(22, 132 + i * 76, 296, 60); word_(x, q, 170, 163 + i * 76, 280, 30, '#3f2c22'); }); });
    const num = (k, t, c) => board('num' + k, 310, 150, x => { x.fillStyle = '#20262c'; x.fillRect(0, 0, 310, 150); word_(x, t, 155, 80, 290, 116, c, 'center', 700); });
    return [[-.1, 1.533, 1.82, .60, .28, num(1, '27', '#ffb45a'), 1], [1.95, 1.533, 1.82, .60, .28, num(2, '26', '#8fd0a0'), 1], [.9, 1.563, 2.14, 1.98, .19, board('minwon', 1584, 152, x => { x.fillStyle = '#5f8a70'; x.fillRect(0, 0, 1584, 152); word_(x, '가족관계 신고 · 민원', 792, 80, 1500, 92, '#fff', 'center', 600); })],
      [-2.85, 1.559, 1.70, .33, .45, post(1, '#fbfaf4', '출생신고', '한 달 안에', '출생증명서', '신분증')], [-2.42, 1.559, 1.66, .35, .51, post(2, '#dfeadf', '사망신고', '한 달 안에', '사망진단서', '신분증')], [-2.02, 1.559, 1.72, .27, .39, post(3, '#f6e3c0', '안심상속', '사망신고와 함께', '한 번에 조회')]];
  },
  w_byeong: () => [[1.55, 1.562, 1.95, 1.84, .23, plate_('ward', '7층 간호사실', 1472, 184), 1], [3.80, 1.516, 2.08, .26, .07, board('fl7', 208, 56, x => { x.fillStyle = '#20242c'; x.fillRect(0, 0, 208, 56); word_(x, '7', 104, 31, 190, 46, '#ffb45a', 'center', 700); }), 1]],
  w_lobby: () => [[-.02, 1.642, 1.50, 1.18, 1.28, board('floors', 944, 1024, x => {
    x.fillStyle = '#46606e'; x.fillRect(0, 0, 944, 1024); word_(x, '층별 안내', 472, 70, 860, 64, '#fff', 'center', 600);
    [['5-11', '입원 병동'], ['4', '신경과, 중환자실'], ['3', '수술실'], ['2', '외래, 채혈실, 증명서 창구'], ['1', '응급의료센터, 입원과 퇴원, 약국'], ['B1', '영상 검사'], ['B2', '주차장, 기도실']].forEach(([a, b], i) => { const y = 190 + i * 106, on = a == '1'; if (on) { x.fillStyle = '#ffb45a'; x.fillRect(24, y - 50, 896, 100); } word_(x, a, 120, y, 160, 54, on ? '#3a2a20' : '#cfe0e4', 'center', 700); word_(x, b, 236, y, 670, 46, on ? '#3a2a20' : '#fff', 'left'); });
    word_(x, '장례식장은 본관 옆 별도 입구', 472, 965, 880, 42, '#cfe0e4'); })],
    [2.95, 1.638, 2.30, 2.24, .20, plate_('admit', '입원 · 퇴원 · 증명서', 1792, 160)], [2.08, 1.633, 1.90, .50, .20, plate_('n1', '304', 400, 160, '#20262c', '#ffb45a')], [3.82, 1.633, 1.90, .50, .20, plate_('n0', '- - -', 400, 160, '#20262c', '#5a6470')], [3.82, .808, 1.16, .42, .18, plate_('shut', '옆 창구로', 420, 180, '#fbfaf4', '#3f2c22')],
    [-2.45, 1.340, 1.35, .68, .58, board('way', 816, 696, x => { x.fillStyle = '#46606e'; x.fillRect(0, 0, 816, 696); [['→', '입원과 퇴원 창구'], ['→', '엘리베이터'], ['←', '응급의료센터'], ['↓', '장례식장 입구']].forEach(([a, b], i) => { const y = 100 + i * 166; word_(x, a, 90, y, 120, 80, '#ffcf7a', 'center', 700); word_(x, b, 170, y, 620, 58, '#fff', 'left'); }); })],
    [-1.55, 1.596, 2.08, .26, .07, plate_('fl1', '1', 208, 56, '#20242c', '#ffb45a'), 1]],
  w_jrye: () => [[-1.35, 1.627, 1.62, 1.52, .90, board('rooms', 1216, 720, x => {
    x.fillStyle = '#1f2733'; x.fillRect(0, 0, 1216, 720); x.fillStyle = '#3a4256'; x.fillRect(0, 0, 1216, 120); word_(x, '빈소 안내', 608, 64, 1100, 66, '#e8eef2');
    [['특실', '故 김○○', '발인 19일'], ['1호실', '故 박○○', '발인 20일'], ['2호실', '비어 있음', ''], ['3호실', '故 이○○', '발인 19일']].forEach(([a, b, c], i) => { const y = 205 + i * 135; word_(x, a, 150, y, 240, 56, '#8fb0b8'); word_(x, b, 560, y, 480, 60, c ? '#fff' : '#6f7c8c'); word_(x, c, 990, y, 400, 48, '#cfe0e4'); }); }), 1],
    [1.5, 1.647, 2.28, .94, .17, plate_('office', '장례식장 사무실', 940, 170, '#5a4030')], [3.62, 1.647, 2.28, 1.16, .17, plate_('inside', '빈소 1 · 2 · 3호실', 1160, 170, '#5a4030')]],
  w_anjok: () => [['영결식장', -1.96], ['참관실', .80], ['입관실', 3.97]].map(([n, x]) => [x, 1.662, 1.62, .33, .13, plate_('ak' + n, n, 330, 130, '#2b2a30', '#f4efe2')]),
  w_hwajang: () => [[.95, 1.632, 1.82, 1.52, .82, board('burn', 1216, 656, burn_), 1],
    [4.0, 1.648, 2.36, 1.14, .20, plate_('recv', '화장 접수', 1140, 200)], [-1.35, 1.648, 2.36, .87, .18, plate_('gob', '고별실', 870, 180)]],
  w_gobyeol: () => [[0, 1.648, 2.38, 1.08, .16, plate_('gob2', '고별실', 1080, 160)], ...[1, 2, 3].map((k, i) => [-1.75 + i * 1.75, 4.273, 1.92, .26, .20, plate_('fire' + k, String(k), 260, 200, '#2f2c2a', '#e8dcc0')])],
  w_sugol: () => [[0, 1.648, 2.38, .87, .16, plate_('sugol', '수골실', 870, 160)], [0, 1.692, 1.865, .90, .15, plate_('rest', '삼가 고인의 명복을 빕니다', 1080, 180, '#2f3b3a', '#e8eee8'), 1]],
  i_portrait_f: () => SIGN.i_portrait(), i_portrait_p: () => SIGN.i_portrait(),
  i_wp: () => [[0, -.0095, .083, .080, .120, board('wp', 320, 480, x => { x.fillStyle = '#f4f8f8'; x.fillRect(0, 0, 320, 480); vert_(x, '故 한정임', 160, 40, 440, 74, '#2b2a30', 600); vert_(x, '1953년 태어남', 262, 70, 410, 30, '#5a5a60'); vert_(x, '2025. 10. 18.', 58, 70, 410, 30, '#5a5a60'); })]],
  i_nameplate: () => [[0, -.0068, 0, .094, .144, board('np', 376, 576, x => { x.fillStyle = '#e6d3a8'; x.fillRect(0, 0, 376, 576); vert_(x, '한정임', 188, 70, 506, 104, '#4a3324', 600); vert_(x, '1953년 태어남', 306, 80, 496, 36, '#6b5240'); vert_(x, '2025. 10. 18.', 70, 80, 496, 36, '#6b5240'); })]],
  i_myeong: () => [[0, -.012, 1.14, .30, 1.36, board('myeong', 180, 816, x => { x.fillStyle = '#a8352f'; x.fillRect(0, 0, 180, 816); [...'孺人淸州韓氏之柩'].forEach((c, i) => word_(x, c, 90, 60 + i * 99, 170, 82, '#fbf7ea', 'center', 600)); })]],
  i_stone: () => [[0, -.0665, .55, .32, .72, board('stone', 320, 720, x => { x.fillStyle = '#4a4d52'; x.fillRect(0, 0, 320, 720); vert_(x, '한정임의 묘', 160, 60, 660, 92, '#f1eee2', 600); vert_(x, '1953년 태어남', 262, 120, 600, 34, '#d3d0c6'); vert_(x, '2025. 10. 18.', 58, 120, 600, 34, '#d3d0c6'); })]],
};
const dressMat = {}, GOODS = {};     // 진열된 물건은 goods.js
function dress(o, name) {
  if (SIGN[name]) for (const [x, y, z, w, h, t, lit, yaw] of pieces(o, SIGN[name]())) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), dressMat[t.uuid] ??= lit ? new THREE.MeshBasicMaterial({ map: t, color: '#d8d8d8' }) : new THREE.MeshToonMaterial({ map: t, gradientMap: SOFT, polygonOffset: true, polygonOffsetFactor: -1 })); m.rotation.x = Math.PI / 2; if (yaw) m.rotation.set(Math.PI / 2, yaw, 0); m.position.set(x, y, z); m.receiveShadow = !lit; o.add(m); }
  if (GOODS[name]) stock(o, name);
  return o;
}
function load(names, tick) {
  let n = 0; names = names.filter(f => !RAW[f]);
  return Promise.all(names.map(f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `data/${f}.js`; s.onload = () => { tick?.(++n / names.length); s.remove(); ok(); }; s.onerror = () => no(Error('파일 없음: ' + f)); document.head.append(s); })));
}

// ---------- 화면, 빛 ----------
const cv = document.getElementById('cv');
const gl = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 16 / 9, .1, 90);
scene.background = new THREE.Color('#f6efe0'); scene.fog = new THREE.Fog('#f6efe0', 16, 42);
const sun = new THREE.DirectionalLight('#fff', 2.4), ambient = new THREE.HemisphereLight('#fff', '#fff', 1.6);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 2.4; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 34 });
scene.add(sun, sun.target, ambient);
const LAMPS = { maru: [-.6, -1.0, 2.6], an: [-4.5, .1, 1.7], ai: [-7.75, .1, 1.7], factory: [5.9, -.5, 2.1], gyeot: [1.7, 41.1, 1.1] };
const LPOS = structuredClone(LAMPS), PANE = new THREE.Color('#ffd89a');
for (const k in LAMPS) { const l = new THREE.PointLight('#ffdcb6', 0, 9, 1.6); l.position.set(...LAMPS[k]); scene.add(l); LAMPS[k] = l; }
const MOOD = {
  snow: { sun: '#eef2ff', si: 1.7, am: '#c9d0e4', ai: 2.1, sky: '#dfe5ec', glow: '#ffffff', dir: [3, -5, 5] },
  day: { sun: '#fff1d6', si: 2.35, am: '#c3b4c4', ai: 1.75, sky: '#f3e6cc', glow: '#ffffff', dir: [3.2, -4.6, 5.2] },
  dusk: { sun: '#ffb27a', si: 2.0, am: '#d3b0b4', ai: 1.95, sky: '#f3c6a2', glow: '#f6dcc4', dir: [-6, -3.2, 2.4] },
  night: { sun: '#a9b6e6', si: .7, am: '#7a80ac', ai: 1.15, sky: '#2b3357', glow: '#5e6896', dir: [2.5, -4, 6] },
  rain: { sun: '#dfe8ee', si: 1.15, am: '#a9b8c2', ai: 2.0, sky: '#b9c6cc', glow: '#e6edf0', dir: [1.5, -3.5, 6] },
  spring: { sun: '#fff4e2', si: 2.3, am: '#cdbfcb', ai: 1.9, sky: '#e6f0f1', glow: '#ffffff', dir: [-2.6, -4.6, 5] },
  sleet: { sun: '#9fb0dc', si: .8, am: '#8088ac', ai: 1.3, sky: '#3b4568', glow: '#707aa6', dir: [2.5, -4, 6] },
  dawn: { sun: '#b9c8ee', si: 1.1, am: '#98a2c4', ai: 1.55, sky: '#8b9bc4', glow: '#aab6d8', dir: [4, -4, 4] },
  hall: { sun: '#f4f6f2', si: 1.55, am: '#c6c8cc', ai: 2.1, sky: '#e4e6e4', glow: '#ffffff', dir: [1.4, -3.6, 5.4] },
  hallnight: { sun: '#c3cbe6', si: .9, am: '#9298b6', ai: 1.5, sky: '#5d6684', glow: '#a3abc8', dir: [1.4, -3.6, 5.4] },
  sea: { sun: '#fff8ea', si: 2.2, am: '#bccbd6', ai: 1.9, sky: '#dcebf0', glow: '#ffffff', dir: [3, -4, 4.6] },
  home: { sun: '#ffd9a6', si: 2.0, am: '#c9b0b0', ai: 1.8, sky: '#f1dcc0', glow: '#ffffff', dir: [2.2, -3.2, 3.6] },
};
const L = { cur: null, to: null }, lampTo = {};
function mood(n, now) {
  const m = MOOD[n]; L.to = { sun: new THREE.Color(m.sun), am: new THREE.Color(m.am), sky: new THREE.Color(m.sky), glow: new THREE.Color(m.glow), si: m.si, ai: m.ai, dir: V3(...m.dir).normalize(), room: V3(0, -2.6, 5).normalize() };
  if (now || !L.cur) L.cur = { ...L.to, sun: L.to.sun.clone(), am: L.to.am.clone(), sky: L.to.sky.clone(), glow: L.to.glow.clone(), dir: (L.in ? L.to.room : L.to.dir).clone() };
  mood.name = n;
}
function lamps(o) { for (const k in LAMPS) lampTo[k] = o[k] || 0; if (o.p1) lampTo.maru = o.p1; if (o.p2) lampTo.an = o.p2; }

// ---------- 색이 돌아오는 자리 ----------
const spots = [];
function bloom(x, y, z = .6, r = 2.2) { spots.push({ x, y, z, r: 0, to: r }); if (spots.length > 22) { let i = 0; spots.forEach((s, k) => { if (s.to < spots[i].to) i = k }); spots.splice(i, 1); } sfx('line', .35); }
function paper(on) { U.all.to = on ? 0 : 1; if (on) { U.all.value = 0; spots.length = 0; } }

// ---------- 인물 ----------
const E_ = new THREE.Euler(), qA = Q4(), qB = Q4(), vA = V3(), vB = V3(), vC = V3(), vD = V3();
const STAND = { 'uparm.L': [0, 15, 0], 'uparm.R': [0, -15, 0], 'forearm.L': [-10, 0, 0], 'forearm.R': [-10, 0, 0] };
/** 장면마다 기본 입 모양. 장례 동안과 그 겨울에는 웃지 않음 */
const mien = () => { const q = typeof FLOW == 'undefined' ? 0 : FLOW()[S?.part]; return q?.ci == 7 && q.pi ? -.45 : q?.ci == 8 ? -.1 : .3; };
const PEOPLE = [], sM_ = new THREE.Matrix4();
class Who {
  constructor(id, name) {
    const h = RAW['p_' + id].h, root = this.root = new THREE.Group();
    this.id = id; this.name = name; this.sc = h.sc; this.B = {}; this.names = h.bones.map(b => b[0]); this.rest = h.bones;
    root.scale.setScalar(h.sc);
    const bones = h.bones.map(([n, hd, , p]) => { const b = new THREE.Bone(); b.name = n; const q = p < 0 ? [0, 0, 0] : h.bones[p][1]; b.position.set(hd[0] - q[0], hd[1] - q[1], hd[2] - q[2]); this.B[n] = b; if (p >= 0) this.B[h.bones[p][0]].add(b); return b; });
    root.add(bones[0]); root.updateMatrixWorld(true);
    const inv = h.bones.map(b => new THREE.Matrix4().makeTranslation(-b[1][0], -b[1][1], -b[1][2])), sk = new THREE.Skeleton(bones, inv);
    this.face = [];
    for (const { g, k } of geos('p_' + id)) {
      const m = new THREE.SkinnedMesh(g, mat(k, true)); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false;
      m.castShadow = k != 'ink' && k != 'glow'; m.receiveShadow = k == 'lit' || k == 'plaid';
      if (m.morphTargetInfluences) this.face.push(m);
      root.add(m);
    }
    this.W = {}; this.to = {}; this.cur = {}; for (const n of this.names) { this.W[n] = Q4(); this.to[n] = Q4(); this.cur[n] = Q4(); }
    Object.assign(this, { x: 0, y: 0, z: 0, yaw: 0, tilt: 0, vx: 0, vy: 0, phase: rnd(0, 6), t: rnd(0, 9), act: 'idle', opt: {}, smile: mien(), shut: 0, talk: 0, look: null, blink: rnd(1, 4), speed: 1.5, r: .17, z0: 0 });
    scene.add(root); PEOPLE.push(this); this.hide();
  }
  show(x, y, yaw = 0, act = 'idle', opt = {}) { Object.assign(this, { x, y, yaw, act, opt, tilt: 0, ox: 0, oy: 0, bp: null, yawTo: undefined, path: null, moving: 0, fresh: 1, on: true }); this.root.visible = true; this.z = this.zt = opt.z ?? groundZ(x, y); return this; }
  hide() { this.on = false; this.act = 'idle'; this.meal_(); this.root.visible = false; this.path = null; return this; }
  do(act, opt = {}) { this.act = act; this.opt = opt; return this; }
  face_(x, y) { this.yawTo = Math.atan2(x - this.x, -(y - this.y)) * 180 / Math.PI; return this; }
  hold(o, side = 'R', p = [0, -.06, -.10], r = [0, 0, 0], k = 1) { this.drop(); if (o) { o.position.set(...p); o.rotation.set(...r.map(rad)); o.scale.setScalar(k / this.sc); if (side == 'both') { const b = new THREE.Box3().setFromObject(o); this.grip = clamp((b.max.x - b.min.x) / 2 + .05, .07, .17); } (side == 'both' ? this.B.chest : this.B['hand.' + side]).add(o); this.held = o; this.heldBoth = side == 'both'; } return this; }
  /** 몸에 붙여 드는 것(우산, 지팡이): 팔 흔들림을 따라가지 않음 */
  carry(o, p = [0, 0, 0], r = [0, 0, 0], k = 1) { this.drop(); o.position.set(...p).divideScalar(this.sc); o.rotation.set(...r.map(rad)); o.scale.setScalar(k / this.sc); this.root.add(o); this.held = o; return this; }
  size(k) { this.sc = k; this.root.scale.setScalar(k); return this; }
  drop() { this.held?.removeFromParent(); this.held = null; this.heldBoth = 0; }
  pose(turns, hands, k) {
    for (const [n, , , p] of this.rest) {
      const wp = p < 0 ? qA.identity() : this.W[this.rest[p][0]], t = turns[n];
      if (t) { E_.set(rad(t[0]), rad(t[1]), rad(t[2]), 'ZYX'); qB.setFromEuler(E_); this.W[n].copy(qB).multiply(wp); } else this.W[n].copy(wp);
    }
    if (hands) for (const s of ['L', 'R']) if (hands[s]) this.ik(s, hands[s]);
    for (const [n, , , p] of this.rest) {
      const l = this.to[n].copy(this.W[n]); if (p >= 0) l.premultiply(qA.copy(this.W[this.rest[p][0]]).invert());
      this.cur[n].slerp(l, k); this.B[n].quaternion.copy(this.cur[n]);
    }
  }
  at(n, out = V3()) {       // 목표 자세에서 뼈 머리의 자리(인물 안쪽 좌표)
    const i = this.names.indexOf(n), [, h, , p] = this.rest[i];
    if (p < 0) return out.set(...h);
    const ph = this.rest[p][1]; this.at(this.rest[p][0], out);
    return out.add(V3(h[0] - ph[0], h[1] - ph[1], h[2] - ph[2]).applyQuaternion(this.W[this.rest[p][0]]));
  }
  ik(s, tgt) {              // 팔 두 마디를 손목 자리에 맞춤
    const u = 'uparm.' + s, f = 'forearm.' + s, h = 'hand.' + s, S = this.at(u, vA), T = vB.set(...tgt), q = s == 'L' ? 1 : -1;
    const ru = this.rest[this.names.indexOf(u)], rf = this.rest[this.names.indexOf(f)], d1 = V3(...ru[2]).sub(V3(...ru[1])), d2 = V3(...rf[2]).sub(V3(...rf[1])), a = d1.length(), b = d2.length();
    const D = T.clone().sub(S); let d = D.length(); if (d > (a + b) * .995) { D.multiplyScalar((a + b) * .995 / d); d = (a + b) * .995; } d = Math.max(d, .05);
    const n = D.clone().normalize(), ca = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), pole = tgt[4] || V3(q * .7, .55, -.75); pole.addScaledVector(n, -pole.dot(n)).normalize();
    const E = n.clone().multiplyScalar(a * ca).addScaledVector(pole, a * Math.sqrt(1 - ca * ca)), e2 = D.sub(E);
    this.W[u].setFromUnitVectors(d1.normalize(), E.normalize()); this.W[f].setFromUnitVectors(d2.normalize(), e2.normalize()); this.W[h].copy(this.W[f]); if (tgt[3]) this.W[h].premultiply(qB.setFromUnitVectors(e2, tgt[3])); this.W['fing.' + s].copy(this.W[h]);   // tgt[3]: 손끝이 향할 곳(없으면 팔뚝을 따라감)
  }
  /** 전화할 때와 문자를 볼 때 손에 들리는 것. 인물마다 그때의 전화기 */
  tel_(act) {
    if (this.telAct == act) return;
    this.telAct = act; this.tel?.removeFromParent(); this.tel = null;
    for (const o of Object.values(PROPS)) if (/^i_(phone06|smart)$/.test(o.name)) o.visible = !act;   // 바닥에 놓인 것을 집어 든 것이니
    this.off?.removeFromParent(); this.off = null;
    const n = 'i_' + ({ dad: 'handset86', oldmom: 'handset', me27: 'tel06' }[this.id] || 'smart');
    for (const o of Object.values(PROPS)) if (/^i_(homephone|phone86)$/.test(o.name)) {   // 수화기를 들면 본체에는 받침만 남음
      const up = act && /^i_handset/.test(n) && RAW[n] && RAW[o.name + '_off']; o.visible = !up; if (up) { const q = this.off = model(o.name + '_off'); q.position.copy(o.position); q.quaternion.copy(o.quaternion); scene.add(q); }
    }
    if (typeof TEL != 'undefined' && act == 'phone' && this.opt?.ui !== 0) TEL.open({ handset86: 'dial', handset: 'desk', tel06: 'flip' }[n.slice(2)] || 'smart', this.opt?.who, this.opt?.st); else if (typeof TEL != 'undefined' && !act) TEL.close();
    if (!act || !RAW[n]) return;
    const o = this.tel = model(n, true);
    if (act == 'phone') { o.quaternion.setFromEuler(E_.set(rad(-14), 0, 0, 'ZYX')).multiply(qB.setFromEuler(E_.set(rad(90), 0, rad(-90), 'ZYX'))); o.position.set(.202, -.040, .055); this.B.head.add(o); }
    else { o.rotation.set(rad(42), 0, rad(180), 'ZYX'); o.position.set(-.01, -.40, .93); this.root.add(o); }
  }
  /** 밥 먹을 때: 숟가락은 오른손에, 젓가락은 국 오른쪽에. 먹지 않는 동안은 숟가락도 상에 내려놓음. opt: {eat, meal 'end' 숟가락 없이, bowl [x,y] 국그릇 자리, top 상 높이, spoon 'spoon_y'} */
  meal_() {
    const o = /^(floor|sit)$/.test(this.act) && !this.moving && (this.opt.eat || this.opt.meal) ? this.opt : null;
    if (!o) { if (this.ml) { this.ml.sp.removeFromParent(); this.ml.ch.removeFromParent(); this.ml = null; } return; }
    const a = rad(this.yaw), f = [Math.sin(a), -Math.cos(a)], r = [-Math.cos(a), -Math.sin(a)], k = .55 + .45 * this.sc, top = o.top ?? .305, [bx, by] = o.bowl || [this.x + f[0] * .47 + r[0] * .05, this.y + f[1] * .47 + r[1] * .05];
    const m = this.ml ??= { sp: model('i_' + (o.spoon || 'spoon'), true), ch: model('i_chops', true) }; scene.add(m.sp, m.ch); m.b = [bx, by, top]; m.k = k; m.sp.visible = o.meal != 'end'; m.sp.scale.set(k * 1.6, k * 1.1, k * 1.8); m.ch.scale.set(k * 1.9, k * 1.15, k * 2.2);
    m.ch.position.set(bx + r[0] * .138 * k - f[0] * .02, by + r[1] * .138 * k - f[1] * .02, top); m.ch.rotation.set(0, 0, a + Math.PI);
    if (!o.eat) { m.sp.position.set(bx + r[0] * .100 * k - f[0] * .04, by + r[1] * .100 * k - f[1] * .04, top + .004); m.sp.rotation.set(0, 0, a + Math.PI); }
  }
  /** 숟가락질 한 번: 뜨고, 입으로 가져가 머물고, 내려놓음. 손목 자리를 돌려줌(인물 안쪽 좌표) */
  scoop_() {
    const m = this.ml; if (!m) return [-.12, -.40, .86];
    const c = (this.t / 3.9 + this.phase / 6.3) % 1, s = (a, b) => { const q = clamp((c - a) / (b - a), 0, 1); return q * q * (3 - 2 * q); }, e = s(.16, .42) - s(.62, .88), a = rad(this.yaw), dx = m.b[0] - this.x, dy = m.b[1] - this.y, L = .115 * m.k * 1.1 / this.sc;
    const D = V3((dx * Math.cos(a) + dy * Math.sin(a)) / this.sc, (-dx * Math.sin(a) + dy * Math.cos(a)) / this.sc, (m.b[2] - this.z) / this.sc + .052 * m.k / this.sc + .02 * Math.sin(Math.PI * clamp(c / .16, 0, 1)));
    const M = this.B.head.localToWorld(V3(0, -.232, .012)); this.root.worldToLocal(M); const d = m.d = V3(.42, -.30, -.80).lerp(V3(.74, .62, .04), e).normalize(); m.e = e;
    const tip = D.lerp(M, e); tip.z += .05 * Math.sin(Math.PI * e); return tip.addScaledVector(d, -L).add(V3(-.018, .052, .012).lerp(V3(-.052, -.012, -.052), e)).toArray();
  }
  tick(dt) {
    if (!this.on) return;
    this.meal_();
    this.tel_(!this.moving && !this.opt?.book && /^(phone|read)$/.test(this.act) ? this.act : '');
    this.t += dt;
    this.follow(dt);
    const A = ACTS[this.moving ? 'walk' : this.act] || ACTS.idle, o = A(this, this.t, this.moving ? {} : this.opt) || {};
    const T = { ...STAND, ...o.t };
    if (this.arm) o.hands = { ...o.hands, ...this.arm };
    if (this.heldBoth) o.hands = { L: [this.grip, -.27, .86], R: [-this.grip, -.27, .86] };   // 두 손은 든 물건의 너비에 맞춤
    const lk = this.look || this.glance;
    if (lk && !this.moving) {
      const a = Math.atan2(lk.x - this.x, -(lk.y - this.y)) * 180 / Math.PI, d = clamp(((a - this.yaw + 540) % 360) - 180, -62, 62), hz = clamp(((lk.h ?? 1.2) - this.sc * 1.3 - (this.z - (lk.z || 0))) * -18, -22, 22);
      const h = T.head || [0, 0, 0], n = T.neck || [0, 0, 0]; T.neck = [n[0] + hz * .4, n[1], n[2] + d * .35]; T.head = [h[0] + hz * .5, h[1], h[2] + d * .45];
    }
    this.pose(T, o.hands, this.fresh ? 1 : 1 - Math.exp(-dt * (o.k || 11)));
    this.lf = this.fresh ? o.lift || 0 : lerp(this.lf, o.lift || 0, 1 - Math.exp(-dt * (o.k || 11)));   // 몸 높이도 자세와 같은 빠르기로
    this.zt = o.z ?? groundZ(this.x, this.y);
    this.z = this.fresh ? this.zt : lerp(this.z, this.zt, 1 - Math.exp(-dt * 12));
    if (this.yawTo !== undefined) { const d = ((this.yawTo - this.yaw + 540) % 360) - 180; this.yaw += d * (1 - Math.exp(-dt * 10)); if (Math.abs(d) < 1) this.yawTo = undefined; }
    bump_(this, dt); this.root.position.set(this.x + this.ox, this.y + this.oy, this.z + this.lf * this.sc);
    E_.set(rad(o.tilt || 0), 0, rad(this.yaw), 'ZYX'); this.root.quaternion.setFromEuler(E_);
    if (this.ml?.d && this.opt.eat) {   // 손에 쥔 숟가락: 자리는 손을 따르고 방향은 그릇과 입을 향함
      this.root.updateMatrixWorld(true); const m = this.ml.sp; this.B['hand.R'].localToWorld(m.position.set(-.012, -.016, -.062)); vB.copy(this.ml.d).applyQuaternion(this.root.quaternion); vC.set(0, 0, 1).addScaledVector(vB, -vB.z).normalize(); vA.crossVectors(vB, vC); m.quaternion.setFromRotationMatrix(sM_.makeBasis(vA, vB, vC));
    }
    this.blink -= dt; if (this.blink < -.13) this.blink = rnd(1.8, 5);
    this.talk = Math.max(0, this.talk - dt);
    const sh = o.shut ?? (this.blink < 0 ? 1 : this.shut), sm = this.smile + (this.talk ? .45 * Math.sin(this.t * 17) : 0);
    for (const m of this.face) { m.morphTargetInfluences[0] = lerp(m.morphTargetInfluences[0], sh, .5); m.morphTargetInfluences[1] = lerp(m.morphTargetInfluences[1], sm, .3); }
    this.fresh = 0;
  }
  follow(dt) {
    if (!this.path) return;
    const p = this.path[0], dx = p[0] - this.x, dy = p[1] - this.y, d = Math.hypot(dx, dy), st = this.speed * (this.run ? 1.9 : 1) * dt;
    this.moving = 1; this.run_ = this.run;
    if (d <= st) { this.x = p[0]; this.y = p[1]; this.path.shift(); if (!this.path.length) { this.path = null; this.moving = 0; this.back = 0; const f = this.done; this.done = null; f?.(1); } }
    else { this.x += dx / d * st; this.y += dy / d * st; if (!this.back) this.yawTo = Math.atan2(dx, -dy) * 180 / Math.PI; }
  }
  /** 보던 쪽을 보면서 물러섬 */
  step(x, y) { this.stop(); this.run = 0; this.back = 1; this.path = [[x, y]]; return new Promise(r => this.done = r); }
  /** 길을 찾아 걸어감 */
  go(x, y, run = false) { this.done?.(0); this.done = null; this.back = 0; this.run = run; const p = route(this.x, this.y, x, y, this); if (!p || !p.length) { this.path = null; this.moving = 0; return Promise.resolve(!!p); } this.path = p; return new Promise(r => this.done = r); }
  stop() { this.path = null; this.moving = 0; this.back = 0; const f = this.done; this.done = null; f?.(0); }
}
/** 앉은 다리. 어른은 허벅지를 조금 내리고 발끝을 내려 바닥에 닿게 함. 다리가 짧은 아이는 발이 뜬 채로 둠 */
const BESIDE = [0.013, -0.08, 0.09];
const HUG = {
  old: { t: { spine: [28.7, 0, 0], chest: [-12.3, 0, 0], neck: [2, 0, 0], head: [-15.3, -22.9, -13.2] }, R: [[.169, .149, .141], [-.0471, -.504, .176]], L: [[.162, -.252, .0346], [.345, -.701, -1.65]] },
  me: { t: { spine: [31.3, 0, 0], chest: [-2.6, 0, 0], neck: [2, 0, 0], head: [-10.9, -21.4, -18.9] }, R: [[.189, .145, .0823], [-1.63, -.128, -.411]], L: [[-.253, -.0985, -.0332], [.797, 1.16, -.116]] }
};
const sit_ = (o, w, s) => { const c = (s?.seat ?? .367) - (s?.fg || 0) - .281 * w.sc, g = c > 0 && c < .15, h = g ? 84 - (c < .11 ? Math.min(12, c * 240) : Math.min(20, 12 + (c - .11) * 250)) : 84, f = g ? Math.asin(clamp((c - .24 * w.sc * (Math.cos(rad(h)) - .1045)) / (.13 * w.sc), 0, .45)) * 180 / Math.PI : 0; return { 'thigh.L': [-h, 0, 0], 'thigh.R': [-h, 0, 0], 'shin.L': [h, 0, 0], 'shin.R': [h, 0, 0], 'foot.L': [f, 0, 0], 'foot.R': [f, 0, 0], ...o }; };
/** 동작: {t: 뼈 각도, hands: 손목 자리(인물 안쪽), lift, z, tilt, shut} */
const ACTS = {
  idle(w, t) { const b = Math.sin(t * 1.7), s = Math.sin(t * .43 + w.phase); return { t: { spine: [b * .9, 0, s * 2], chest: [b * .8, 0, 0], head: [2 + s * 2, s * 1.5, s * 5], 'uparm.L': [b, 15, 0], 'uparm.R': [b, -15, 0] }, lift: b * .002 }; },
  walk(w) {
    const r = w.run_ ? 1 : 0, p = w.phase, a = Math.sin(p), am = w.old ? 11 : 25 + r * 14, k = w.old ? 18 : 46 + r * 34, c = Math.cos(p);
    const foot = (a, c) => { const tot = -am * a - 3 - r * 6 + Math.max(0, c) * k + 4, back = clamp((-a - .35) / .65, 0, 1); return -tot * (c < 0 ? 1 - back : back * .4 + .55 * clamp(a, 0, 1)) + (c < 0 ? back * 10 : 0); }, el = a => -10 - r * 50 - Math.max(0, a) * 22;
    return { k: 24, t: {
      'thigh.L': [-am * a - 3 - r * 6, 0, 0], 'thigh.R': [am * a - 3 - r * 6, 0, 0], 'shin.L': [Math.max(0, c) * k + 4, 0, 0], 'shin.R': [Math.max(0, -c) * k + 4, 0, 0], 'foot.L': [foot(a, c), 0, 0], 'foot.R': [foot(-a, -c), 0, 0],
      hips: [0, 0, a * 5], spine: [3 + r * 9 + (w.old ? 9 : 0), 0, -a * 7], chest: [1, 0, -a * 4], head: [-2 - r * 6, 0, a * 6], 'uparm.L': [4 + a * (24 + r * 20), 11, 0], 'uparm.R': [4 - a * (24 + r * 20), -11, 0], 'forearm.L': [el(-a), 0, 0], 'forearm.R': [el(a), 0, 0] }, lift: (.014 + r * .022) * Math.abs(c) };
  },
  reach(w, t, o) { const h = o.h ?? 1.0; return { t: { spine: [h < .6 ? 34 : 6, 0, 0], chest: [h < .6 ? 14 : 2, 0, 0], head: [h < .6 ? 10 : 0, 0, 0] }, hands: { R: [-.10, -.42, h], ...(o.both ? { L: [.10, -.42, h] } : {}) } }; },
  up(w, t) { return { lift: .035, t: { spine: [-6, 0, 0], neck: [-16, 0, 0], 'foot.L': [26, 0, 0], 'foot.R': [26, 0, 0] }, hands: { R: [-.40, -.10, 1.40 + Math.sin(t * 9) * .02], L: [.40, -.12, 1.34] } }; },
  crouch(w, t, o) { return { lift: -.348, t: { 'thigh.L': [-104, 0, 12], 'thigh.R': [-104, 0, -12], 'shin.L': [118, 0, 0], 'shin.R': [118, 0, 0], 'foot.L': [-14, 0, 0], 'foot.R': [-14, 0, 0], spine: [22, 0, 0], chest: [6, 0, 0], head: [6, 0, Math.sin(t) * 3] }, hands: { R: [-.09 + (o.busy ? Math.sin(t * 7) * .04 : 0), -.45, .548], L: [.09 - (o.busy ? Math.sin(t * 7) * .04 : 0), -.45, .548] } }; },
  sit(w, t, o) { const b = Math.sin(t * 1.5), q = o.eat ? w.scoop_() : 0, e = o.eat ? w.ml?.e || 0 : 0, sw = o.swing ? Math.sin(t * 3.4) * 14 : 0; return { z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .525 * w.sc, t: sit_({ spine: [4 + b, 0, 0], head: [(o.down || 2) + (o.eat ? 7 - e * 5 : 0), 0, b * 2], ...(o.swing ? { 'shin.L': [64 + sw, 0, 0], 'shin.R': [64 - sw, 0, 0], 'foot.L': [0, 0, 0], 'foot.R': [0, 0, 0] } : {}) }, w, o), hands: o.work ? { R: [-.10 + Math.sin(t * 5) * .09, -.34, .80], L: [.14, -.32, .78] } : o.eat ? { R: q, L: [.16, -.36, .84] } : { L: o.hold ? [.44, -.25, .755] : [.13, -.25, .69], R: o.dial ? [-.13 + Math.sin(t * 2.2) * .018, -.27, .715 + Math.cos(t * 2.2) * .018] : [-.13, -.25, .69] } }; },
  floor(w, t, o) { const b = Math.sin(t * 1.5), q = o.eat ? w.scoop_() : 0, e = o.eat ? w.ml?.e || 0 : 0; return { z: groundZ(w.x, w.y) - .45 * w.sc, t: { 'thigh.L': [-86, 0, 42], 'thigh.R': [-86, 0, -42], 'shin.L': [10, 0, -118], 'shin.R': [10, 0, 118], spine: [(o.lean ?? 5) + b, 0, 0], neck: [o.down || 0, 0, 0], head: [(o.down || 0) + (o.eat ? 7 - e * 5 : 0), 0, 0] }, hands: o.write ? { R: [-.10 + Math.sin(t * 6) * .025, -.42, .83], L: [.15, -.40, .82] } : o.eat ? { R: q, L: [.15, -.27, .70] } : { L: [.12, -.24, .67], R: [-.12, -.24, .67] } }; },
  sleep(w, t, o) { const b = Math.sin(t * 1.1); return { z: groundZ(w.x, w.y) + .11, tilt: -90, shut: o.open ? undefined : 1, t: { 'uparm.L': [b, 9, 0], 'uparm.R': [b, -9, 0], head: [o.open ? 0 : 4, 0, o.turn || 0], spine: [b * .8, 0, 0] } }; },
  cook(w, t) { const s = Math.sin(t * 4.2); return { t: { spine: [7, 0, s * 1.5], neck: [6, 0, 0], head: [9, 0, Math.sin(t * .5) * 4] }, hands: { R: [-.11 + s * .05, -.34, .83 + Math.abs(s) * .02], L: [.13, -.33, .82] } }; },
  plane(w, t) { const s = Math.sin(t * 2.6); return { t: { spine: [17 + s * 6, 0, 0], chest: [5, 0, s * 4], neck: [4, 0, 0], head: [6, 0, 0], 'thigh.L': [-14 - s * 5, 0, 0], 'shin.L': [14, 0, 0], 'thigh.R': [10, 0, 0] }, hands: { R: [-.08, -.36 - s * .10, .72], L: [.09, -.40 - s * .10, .74] } }; },
  phone(w, t) { return { t: { spine: [4, 0, 0], neck: [4, 0, 0], head: [6, -6, Math.sin(t * .8) * 3] }, hands: { L: [.275, -.10, 1.15], R: [-.24, -.10, .62] } }; },
  read(w, t) { return { t: { spine: [6, 0, 0], neck: [12, 0, 0], head: [14, 0, Math.sin(t * .6) * 2] }, hands: { R: [-.06, -.30, .86], L: [.06, -.29, .85] } }; },
  listen(w, t) { return { t: { spine: [2, -6, 0], head: [0, -12, 0] }, hands: { R: [-.16, -.26, 1.18], L: [.12, -.24, 1.12] } }; },
  wash(w, t) { const s = Math.sin(t * 10); return { lift: -.199, t: { 'thigh.L': [-70, 0, 8], 'thigh.R': [-70, 0, -8], 'shin.L': [82, 0, 0], 'shin.R': [82, 0, 0], 'foot.L': [-10, 0, 0], 'foot.R': [-10, 0, 0], spine: [28, 0, 0], head: [4, 0, 0] }, hands: { R: [-.03, -.46, .559 + s * .02], L: [.03, -.46 + s * .02, .559] } }; },
  cover(w, t) { return { lift: -.26, t: { 'thigh.L': [-88, 0, 10], 'thigh.R': [-88, 0, -10], 'shin.L': [100, 0, 0], 'shin.R': [100, 0, 0], spine: [30, 0, 0], head: [6, 0, 0] }, hands: { R: [-.14, -.46, .52], L: [.14, -.46, .52] } }; },
  cheer(w, t) { const s = Math.sin(t * 9); return { lift: Math.abs(s) * .05, t: { neck: [-12, 0, s * 4] }, hands: { R: [-.42, -.10, 1.34 + s * .05], L: [.42, -.10, 1.34 - s * .05] } }; },
  tall(w, t) { return { t: { head: [-2, 0, 0], 'uparm.L': [0, 8, 0], 'uparm.R': [0, -8, 0], chest: [-3, 0, 0] } }; },
  lean(w, t, o) { return { t: { spine: [o.a ?? 48, 0, 0], chest: [10, 0, 0], neck: [6, 0, 0], head: [8, 0, Math.sin(t) * 3] }, hands: { R: [-.16, -.52, .52], L: [.16, -.52, .52] } }; },
  open(w, t) { return { lift: -.351, t: { 'thigh.L': [-104, 0, 14], 'thigh.R': [-104, 0, -14], 'shin.L': [118, 0, 0], 'shin.R': [118, 0, 0], 'foot.L': [-14, 0, 0], 'foot.R': [-14, 0, 0], spine: [16, 0, 0], head: [-4, 0, 0] }, hands: { R: [-.30, -.46, .68 + Math.sin(t * 2) * .01], L: [.30, -.46, .68 + Math.sin(t * 2) * .01] } }; },
  bow(w, t, o) { return { k: 4, t: { spine: [o.a ?? 38, 0, 0], chest: [8, 0, 0], neck: [10, 0, 0], head: [10, 0, 0] }, hands: { R: [-.03, -.28, .52], L: [.03, -.28, .54] } }; },
  kneel(w, t, o) { const d = o.d ?? 0; return { k: 5, lift: -.481, t: { 'thigh.L': [-82, 0, 7], 'thigh.R': [-82, 0, -7], 'shin.L': [165, 0, 0], 'shin.R': [165, 0, 0], 'foot.L': [50, 0, 0], 'foot.R': [50, 0, 0], spine: [8 + d * 47, 0, 0], chest: [d * 20, 0, 0], neck: [6 + d * 8, 0, 0], head: [6, 0, 0] }, hands: d ? { R: [-.05, -.56, .58], L: [.05, -.56, .58] } : { R: [-.09, -.27, .66], L: [.09, -.27, .66] } }; },
  pray(w, t) { return { k: 4, t: { spine: [10, 0, 0], neck: [12, 0, 0], head: [12, 0, 0] }, hands: { R: [-.022, -.27, .93], L: [.022, -.27, .93] } }; },
  cross(w, t, o) { return { k: 9, t: { head: [6, 0, 0] }, hands: { R: [[-.03, -.27, 1.27], [-.02, -.25, .92], [.13, -.22, 1.04], [-.15, -.21, 1.04]][o.i || 0], L: [.03, -.24, .84] } }; },
  give(w, t, o) { return { t: { spine: [7, 0, 0], head: [6, 0, 0] }, hands: { R: [-.06, -.44, o.h ?? .92], L: [.06, -.44, o.h ?? .92] } }; },
  hug(w, t, o) { const b = Math.sin(t * 1.2) * 1.2, q = o.side || 1; return { k: 2.2, z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .525 * w.sc, shut: 1, t: sit_({ hips: [0, 0, q * 5], spine: [5 + b, q * -4, q * 10], chest: [4, q * -4, q * 8], neck: [4, q * -5, 0], head: [5, q * -13, 0] }, w, o), hands: o.old ? { L: [.24 * q, -.30, .74], R: [-.05, -.30, .70] } : { L: [q * .42, -.20, .92], R: [q * .30, -.34, .80] } }; },
  /** 마주 앉아 안음. with: 안는 상대, open: 팔을 벌리고 있음(손 이름). 손은 상대의 가슴뼈에서 본 자리를 따라감. 몸이 서로 파고들지 않게 재어서 맞춘 값(HUG) */
  embrace(w, t, o) {
    const H = HUG[o.old ? 'old' : 'me'], c = o.with.B.chest, to = (x, y, z) => w.root.worldToLocal(c.localToWorld(V3(x, y, z)));
    const on = s => { let [[x, y, z], e] = H[s]; if (o.open?.includes(s)) { x = Math.sign(x) * .37; y = -.04; } const k = clamp((y + .05) / .18, 0, 1), p = to(x, y, z); return [...p.toArray(), to(x - Math.sign(x) * k, y + (1 - k) * .8 + .1, z + .25).sub(p).normalize(), V3(...e)]; };
    return { k: 1.8, z: (o.gz ?? 0) + (o.seat ?? .367) - .525 * w.sc, shut: 1, t: sit_({ ...H.t, spine: [H.t.spine[0] + Math.sin(t * 1.1) * .3, 0, 0] }, w, o), hands: { L: on('L'), R: on('R') } };
  },
  beside(w, t, o) { const q = o.side || 1, b = Math.sin(t * 1.4), d = P.olddad, a = rad(d.yaw), h = d.B[q > 0 ? 'hand.R' : 'hand.L'].getWorldPosition(V3(0, 0, 0)), [x, y, z] = BESIDE; h.x += q * x * Math.cos(a) - y * Math.sin(a); h.y += q * x * Math.sin(a) + y * Math.cos(a); h.z += z; w.root.worldToLocal(h); // 손은 아버지의 손등을 따라감
    return { z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .525 * w.sc, t: sit_({ spine: [4 + b, 0, 0], head: [o.down || 3, 0, 0] }, w, o), hands: { [q > 0 ? 'L' : 'R']: [h.x, h.y, h.z, V3(q * .6, -1, -.69).normalize(), V3(q * -.73, -.09, .64)], [q > 0 ? 'R' : 'L']: [-q * .13, -.25, .69] } }; },
  measure(w, t) { return { t: { spine: [6, 0, 0], neck: [6, 0, 0], head: [14, 0, 0] }, hands: { R: [-.06, -.50, 1.17 + Math.sin(t * 8) * .008], L: [.14, -.44, 1.17] } }; },
};

// ---------- 집의 생김새: 바닥 높이, 막힌 곳, 길 찾기 ----------
const HOME = (x, y) => x > 2.68 && y > -2.35 ? 'factory' : y > -1.5 && x < 2.7 && x > -9.3 ? x > -2.64 ? 'maru' : x > -6.24 ? 'an' : 'ai' : y > -2.27 && x < 2.65 && x > -9.25 ? 'porch' : 'yard';
const region = (x, y) => era == 'gyeot' ? 'gyeot' : PLACE[era]?.box ? era : HOME(x, y);
const groundZ = (x, y) => { const p = PLACE[era]?.sets[0]; if (p == 'gyomun') return y > .54 ? .04 : y > .26 ? .08 : 0; if (p == 'binso' || p == 'binso2') return x > .2 && x < 2.9 && y > .15 ? -.06 : 0; return ['factory', 'yard'].includes(region(x, y)) ? -.25 : 0; };   // 길턱과 보도, 빈소 현관은 한 단 낮음
const WALLS = [[-9.4, 2.72, 1.42, 1.7], [-2.70, -2.58, -1.55, -.58], [-2.70, -2.58, .28, 1.6], [-6.30, -6.18, -1.5, 1.6], [-9.35, -9.18, -2.3, 1.6], [2.58, 2.74, -1.55, -.18], [2.58, 2.74, .73, 1.8], [2.62, 2.86, -2.4, -1.5],
  [2.7, 9.2, 1.66, 1.9], [9.02, 9.3, -2.4, 1.9], [2.7, 3.95, -2.42, -2.24], [7.85, 9.2, -2.42, -2.24], [-9.3, -8.14, -1.57, -1.43], [-7.26, -4.84, -1.57, -1.43], [-3.96, -.88, -1.57, -1.43], [.88, 2.7, -1.57, -1.43],
  [-10.6, -9.95, -9, 2], [9.6, 10.2, -9, 2], [-11, 11, -8.6, -8.05], [-10.4, -9.3, -2.2, 2], [9.2, 9.8, -2.4, 2],
  [-2.95, -1.85, -4.42, -3.62], [1.0, 2.5, -3.66, -2.82], [-8.46, -6.74, -4.76, -3.64], [-5.56, -5.24, -5.36, -5.04], [.82, .98, -6.28, -6.12], [4.52, 4.68, -6.28, -6.12],
  [-.76, .56, 1.0, 1.5], [.78, 1.40, .96, 1.5], [5.65, 7.05, .46, 1.02]];
const ERA = {
  e86: [[-1.24, -.26, -.38, .28], [-2.6, -2.14, .48, 1.36], [-6.2, -5.68, -.06, 1.16], [-4.86, -3.54, -.22, 1.34], [-3.3, -2.8, .74, 1.2], [-7.64, -6.66, .94, 1.5], [-7.42, -6.98, .5, .94], [-6.66, -6.28, -.6, -.02], [3.85, 4.95, .28, 1.02], [2.95, 3.72, 1.12, 1.6], [7.5, 8.8, -.02, 1.6], [2.9, 3.9, 1.3, 1.7]],
  e79: [[-4.35, -3.15, -.12, 1.4], [-6.12, -5.58, .25, 1.25], [-3.28, -2.7, .88, 1.32], [-1.2, -.3, -.5, .4], [-2.6, -2.14, .48, 1.36], [3.85, 4.95, .28, 1.02], [2.9, 3.9, 1.3, 1.7]],
  e97: [[-1.24, -.26, -.38, .28], [-2.6, -2.14, .48, 1.36], [-6.2, -5.68, -.06, 1.16], [-4.86, -3.54, -.22, 1.34], [-3.3, -2.8, .74, 1.2], [-7.8, -6.7, .94, 1.5], [-6.68, -6.36, -.87, -.03], [-9.05, -8.05, -.35, 1.3], [3.85, 4.95, .28, 1.02], [2.9, 3.9, 1.3, 1.7], [7.4, 8.5, 1.2, 1.6]],
  e06: [[-1.24, -.26, -.38, .28], [-2.6, -2.14, .48, 1.36], [-6.2, -5.68, -.06, 1.16], [-4.86, -3.54, -.22, 1.34], [-3.3, -2.8, .74, 1.2], [-7.64, -6.66, .94, 1.5], [-8.85, -7.95, .85, 1.45], [7.3, 8.7, .9, 1.6], [1.42, 2.25, 1.15, 1.5]],
  e25: [[-2.02, -1.05, .62, 1.28], [-6.2, -5.68, -.06, 1.16], [-5.15, -4.15, .6, 1.15], [-7.42, -6.98, .75, 1.15], [7.3, 8.7, .9, 1.6], [6.95, 7.45, .3, .8]],
  gyeot: [],
};
/** 장소. sets: 켤 모양들, era: 살림의 막힌 칸, box: 걸을 수 있는 네모(집이 아닌 곳), b: 막힌 칸, cam: 거리와 각도, p1 p2: 전등 자리, hard: 신발 소리 */
const HS_ = ['house', 'yard', 'front', 'front2'];
const T_ = (l, r = .2) => l.map(([x, y]) => [x - r, x + r, y - r, y + r]);
const PLACE = {
  e79: { sets: [...HS_, 'e79'] }, e80: { sets: [...HS_, 'spring', 'e79'], era: 'e79' }, e86: { sets: [...HS_, 'autumn', 'e86'] }, e91: { sets: [...HS_, 'summer', 'e86'], era: 'e86' },
  e97: { sets: [...HS_, 'e97'] }, e24: { sets: [...HS_, 'summer', 'e06'], era: 'e06' }, e06: { sets: [...HS_, 'spring', 'e06'] }, e23: { sets: [...HS_, 'autumn', 'e06'], era: 'e06' }, e25: { sets: [...HS_, 'e25'] },
  gyeot: { sets: ['gyeot'], y: 40 },
  final: { sets: ['final'], box: [-1.6, 1.75, -1.3, -.12], b: [], cam: [6.4, 21, -.3, .5, .2], p1: [1.2, -.6, 2.0] },
  gil97: { sets: ['gil97'], box: [-10.6, 10.6, -3.1, 1.2], b: [[6.3, 8.5, -3.2, -2.05]], cam: [8.4, 19, -8, 8, .3], out: 1, hard: 1 },
  gyomun: { sets: ['gyomun'], box: [-10.6, 10.6, -3.1, 1.2], b: [[6.3, 8.5, -3.2, -2.05]], cam: [8.4, 19, -8, 8, .3], out: 1, hard: 1 },
  jachwi: { sets: ['jachwi'], box: [-2.3, 2.3, -1.4, 1.5], b: [[-1.55, -.35, .9, 1.5], [-1.85, -1.58, .95, 1.5], [.06, .64, .92, 1.5], [1.15, 2.2, -.6, 1.15], [-2.3, -1.8, .05, .55]], cam: [6.0, 23, -.8, .8, .3], p1: [-1.5, .8, 1.3], p2: [1, -.3, 2.2] },
  san: { sets: ['san'], box: [-10, 10, -1.3, .8], b: [], cam: [7.6, 18, -8.5, 8.5, .5], out: 1 },
  byeong: { sets: ['byeong'], box: [-5.4, 5.4, -1.7, 1.5], b: [[-1.54, -1.36, -.14, 1.7], [-4.14, -3.06, -.6, 1.45], [-2.87, -2.33, .8, 1.3], [-4.75, -4.3, .95, 1.35], [-2.6, -2.1, -.15, .35], [.18, 2.95, .68, 1.4], [4.42, 5.1, -.05, 1.25], [-5.1, -4.15, -.85, -.65]], cam: [6.2, 22, -3.6, 3.8, .2], p1: [-3.6, .2, 2.0], p2: [1.6, .2, 2.1], hard: 1 },
  jinryo: { sets: ['jinryo'], box: [-2.5, 2.5, -1.5, 1.4], b: [], cam: [6.0, 23, -.8, .8, .2], p1: [-.6, -.4, 2.0], p2: [1.2, -.4, 2.0], hard: 1 },
  sangdam: { sets: ['sangdam'], box: [-2.7, 2.7, -1.5, 1.5], b: [[-.99, .99, .02, .82], [-.68, -.22, -.55, -.05], [.22, .68, -.55, -.05], [-2.75, .66, 1.28, 1.6], [2.1, 2.7, .82, 1.4]], cam: [6.0, 23, -.9, .9, .2], p1: [0, 0, 2.0], hard: 1 },
  minwon: { sets: ['minwon'], box: [-3.4, 3.4, -1.6, 1.5], b: [[-1.28, 3.1, .30, 1.0], [-.35, .15, -.27, .25], [1.7, 2.2, -.27, .25], [-3.25, -1.85, .62, 1.3], [-1.65, -1.25, 1.15, 1.5], [-3.2, -1.7, -1.2, -.7], [3.08, 3.5, 1.0, 1.5]], cam: [6.2, 22, -1.6, 1.4, .2], p1: [-1.6, 0, 2.1], p2: [1.6, 0, 2.1], hard: 1 },
  yeong: { sets: ['yeong'], box: [-3.7, 3.7, -3.0, 1.1], b: [[-.42, .42, -1.62, 1.0], [.90, 3.0, -1.80, -1.15], [-3.0, -.90, -1.80, -1.15], [.90, 3.0, -2.80, -2.15], [-3.0, -.90, -2.80, -2.15], [-2.7, -2.0, .45, .90]], cam: [6.6, 24, -1.2, 1.2, .2], p1: [-1.9, -.6, 2.5], p2: [1.9, -.6, 2.5], hard: 1 },
  seong: { sets: ['seong'], box: [-3.7, 3.7, -3.0, 1.1], b: [[-.42, .42, -1.62, 1.0], [.85, 3.3, -1.80, -1.15], [-3.3, -.85, -1.80, -1.15], [.85, 3.3, -2.80, -2.15], [-3.3, -.85, -2.80, -2.15], [-2.7, -2.0, .45, .90], [.88, 1.22, .60, .95]], cam: [6.6, 24, -1.2, 1.2, .2], p1: [-1.9, -.6, 2.5], p2: [1.9, -.6, 2.5] },
  binso: { sets: ['binso'], box: [-4.7, 8.1, -1.65, 1.5], b: [[-4.3, .2, .64, 1.75], [-4.25, -3.75, .50, 1.0], [-4.75, -4.12, -1.35, -.10], [.1, .3, -.05, 1.75], [.2, .72, .32, 1.6], [2.48, 3.0, .10, 1.75], [2.95, 6.0, 1.14, 1.75], [3.65, 4.85, -.92, .62], [5.20, 6.40, -.92, .62], [6.75, 7.95, -.92, .62]], cam: [6.4, 23, -2.4, 6.0, .2], p1: [-2.1, -.2, 2.1], p2: [5.0, -.2, 2.1] },
  binso2: { sets: ['binso2'], box: [-4.7, 11.1, -1.65, 1.5], b: [[-4.3, .2, .64, 1.75], [-4.25, -3.75, .50, 1.0], [-4.75, -4.12, -1.35, -.10], [.1, .3, -.05, 1.75], [.2, .72, .32, 1.6], [2.48, 3.0, .10, 1.75], [2.95, 6.0, 1.14, 1.75], [3.65, 4.85, -.92, .62], [5.20, 6.40, -.92, .62], [6.75, 7.95, -.92, .62], [8.30, 9.50, -.92, .62], [9.85, 11.05, -.92, .62]], cam: [6.4, 23, -2.4, 9.0, .2], p1: [-2.1, -.2, 2.1], p2: [5.6, -.2, 2.1] },
  ipgwan: { sets: ['ipgwan'], box: [-2.5, 2.5, -1.6, 1.5], b: [[-.46, .46, -.62, 1.5], [1.55, 2.6, 1.18, 1.6]], cam: [6.0, 24, -.8, .8, .2], p1: [0, 0, 2.1], hard: 1 },
  lobby: { sets: ['lobby'], box: [-4.6, 4.6, -1.7, 1.45], b: [[1.1, 4.8, .65, 1.5], [-.75, 1.45, -.9, -.3], [-2.85, -2.05, 1.2, 1.6], [4.2, 4.7, .0, .5]], cam: [6.4, 22, -3.0, 3.0, .3], p1: [-2.6, 0, 2.2], p2: [2.4, 0, 2.2], hard: 1 },
  anjok: { sets: ['anjok'], box: [-4.6, 4.6, -1.7, 1.5], b: [[1.0, 2.1, .98, 1.5], [-1.75, -1.15, 1.1, 1.6], [4.2, 4.7, 1.1, 1.6]], cam: [6.4, 22, -3.0, 3.0, .3], p1: [-1.6, 0, 2.2], p2: [2.6, 0, 2.2], hard: 1 },
  jrye: { sets: ['jrye'], box: [-4.6, 4.6, -1.7, 1.45], b: [[2.72, 4.38, -.12, .45], [-2.32, -.38, -.75, .05], [-2.8, -2.3, 1.15, 1.6], [0, .5, 1.15, 1.6]], cam: [6.4, 22, -3.0, 3.0, .3], p1: [-1.6, 0, 2.2], p2: [2.6, 0, 2.2], hard: 1 },
  hwajang: { sets: ['hwajang'], box: [-5.2, 5.2, -1.7, 1.5], b: [[-5.22, -2.08, .66, 1.25], [-.17, 1.37, -1.03, -.42], [-4.17, -3.13, -.03, .43], [2.8, 5.2, 1.26, 1.6], [2.07, 2.77, 1.12, 1.6], [-2.5, -2.06, 1.14, 1.6], [-.64, -.2, 1.14, 1.6], [.28, 1.62, 1.44, 1.6]], cam: [6.8, 22, -3.5, 3.5, .3], p1: [-2.6, 0, 2.3], p2: [1.8, 0, 2.3], hard: 1 },
  gobyeol: { sets: ['gobyeol'], box: [-3.0, 3.0, -1.7, 1.5], b: [[1.45, 2.65, 1.06, 1.6], [-3.07, -2.03, 1.07, 1.6], [-.42, .42, -1.15, 1.15]], cam: [6.4, 23, -1.0, 1.0, .3], p1: [0, -.3, 2.3], p2: [0, 3.0, 2.3], hard: 1 },
  sugol: { sets: ['sugol'], box: [-2.4, 2.4, -1.7, 1.28], b: [[-2.42, -1.95, -.3, 1.0], [1.95, 2.42, -.3, 1.0], [-1.88, -1.42, 1.13, 1.6], [1.42, 1.88, 1.13, 1.6]], cam: [6.0, 23, -.8, .8, .3], p1: [0, -.2, 2.2], hard: 1 },
  bongan: { sets: ['bongan'], box: [-3.5, 3.5, -1.6, 1.22], b: [[-3.44, -2.76, -.27, .87], [2.62, 3.3, -.3, .9]], cam: [6.2, 20, -1.8, 1.8, .4], p1: [0, 0, 2.2], hard: 1 },
  sup: { sets: ['sup'], box: [-9, 9, -3.2, 2.7], b: [...T_([[-6.2, 1.6], [-3.9, .9], [-1.7, 1.9], [.9, .8], [3.2, 1.8], [5.4, .9], [7.6, 1.9]]), [-3.75, -2.25, -.68, -.05]], cam: [7.8, 20, -7, 7, .6], out: 1 },
  jandi: { sets: ['jandi'], box: [-9, 9, -3.2, 2.7], b: [[-6.3, -4.9, .75, 1.05], [-8.2, -6.6, .4, 1.2], [2.8, 6.4, -.55, 2.95], [.88, 2.32, -.1, .46]], cam: [7.8, 21, -7, 7, .5], out: 1 },
  bada: { sets: ['bada'], box: [-4.4, 4.1, -1.2, 1.38], b: [[-4.2, -2.4, -.56, 1.26], [-2.32, -.68, .95, 1.45]], cam: [7.6, 17, -1.5, 2.6, .8], out: 1 },
  myo: { sets: ['myo'], box: [-9, 9, -3.3, 2.7], b: [...[-7.4, -4.4, 4.4, 7.4].map(x => [x - 1.45, x + 1, -.72, 1.95]), [-.52, .52, -.22, 2.02], [.75, 2.15, -.1, 2.1]], cam: [7.8, 21, -7, 7, .5], out: 1 },
};
let blocks = []; const extra = new Map();
const CELL = .12; let X0 = -10.2, Y0 = -8.4, NX = 170, NY = 88;
function free(x, y, r, me) {
  if (era == 'gyeot') return x > -1.55 && x < 1.75 && y > 38.7 && y < 39.45;
  const B = PLACE[era].box; if (B && (x < B[0] || x > B[1] || y < B[2] || y > B[3])) return false;
  for (const b of blocks) if (x > b[0] - r && x < b[1] + r && y > b[2] - r && y < b[3] + r) return false;
  if (r > .05 && GR && me) { const s = me.skull ??= skull_(me), z = (me.rest[me.names.indexOf('head')][1][2] + s.c.z) * me.sc + groundZ(x, y), h = s.z * me.sc * .8; if (disc_(x, y, .06, band_(z - h, z + h))) return false; }   // 머리 위치가 물건 속인 자리
  for (const p of PEOPLE) if (p !== me && p.on && !p.moving && p.act != 'sleep' && Math.hypot(p.x - x, p.y - y) < r + .17) return false;
  return true;
}
/** 머리와 어깨가 벽이나 가구 속으로 들어가지 않게 밀어냄. 막힌 자리는 블렌더가 실제 모양에서 계산해 둔 것(hit.js) */
const HB = {}, hC = .05; let GR = null;
function grid_() {
  const P_ = PLACE[era], L = P_.sets.filter(n => HITS[n]), k = L.join(); if (HB[k]) { GR = HB[k]; return; } if (!L.length) { GR = null; return; }
  const x0 = Math.min(...L.map(n => HITS[n][0])), y0 = Math.min(...L.map(n => HITS[n][1])), x1 = Math.max(...L.map(n => HITS[n][0] + HITS[n][2])), y1 = Math.max(...L.map(n => HITS[n][1] + HITS[n][3])), g = { x0, y0, nx: x1 - x0, ny: y1 - y0, dy: P_.y || 0 };
  g.a = new Uint32Array(g.nx * g.ny);
  for (const n of L) { const [a, b, w, , t] = HITS[n], d = new DataView(Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer); let i = 0; for (let p = 0; p < d.byteLength; p += 6) { const m = d.getUint16(p, true), v = d.getUint32(p + 2, true); if (v) for (let q = i; q < i + m; q++) g.a[(b - y0 + Math.floor(q / w)) * g.nx + a - x0 + q % w] |= v; i += m; } }
  GR = HB[k] = g;
}
const band_ = (z0, z1) => { const a = clamp(Math.floor((z0 - .5) / .075), 0, 24), b = clamp(Math.ceil((z1 - .5) / .075), 0, 24); let m = 0; for (let i = a; i < b; i++) m |= 1 << i; return m; };
/** 둥근 자리 하나가 막힌 칸과 겹치는 수 */
function disc_(x, y, r, m) {
  const g = GR, X = x / hC - g.x0, Y = (y - g.dy) / hC - g.y0, R = r / hC; let n = 0;
  for (let j = Math.max(0, Math.floor(Y - R)); j <= Math.min(g.ny - 1, Y + R); j++) for (let i = Math.max(0, Math.floor(X - R)); i <= Math.min(g.nx - 1, X + R); i++) if (g.a[j * g.nx + i] & m && (i + .5 - X) ** 2 + (j + .5 - Y) ** 2 < R * R) n++;
  return n;
}
const TRY = []; for (let r = 1; r <= 14; r++) for (let a = 0; a < 16; a++) TRY.push([Math.cos(a * Math.PI / 8) * r * .03, Math.sin(a * Math.PI / 8) * r * .03]);
/** 머리의 실제 크기: 머리뼈에 붙은 점들의 가운데와 반지름 */
function skull_(w) {
  const i = w.names.indexOf('head'), h = w.rest[i][1], lo = [9, 9, 9], hi = [-9, -9, -9];
  for (const { g, k } of geos('p_' + w.id)) if (k != 'ink') { const P = g.attributes.position.array, I = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array; for (let v = 0; v < P.length / 3; v++) if (I[v * 4] == i && W[v * 4] > 200) for (let c = 0; c < 3; c++) { const q = P[v * 3 + c]; if (q < lo[c]) lo[c] = q; if (q > hi[c]) hi[c] = q; } }
  return { c: V3((lo[0] + hi[0]) / 2 - h[0], (lo[1] + hi[1]) / 2 - h[1], (lo[2] + hi[2]) / 2 - h[2]), r: Math.max(hi[0] - lo[0], hi[1] - lo[1]) / 2, z: (hi[2] - lo[2]) / 2 };
}
const hV = V3(), FREE = /^(idle|cook|plane|reach|phone|read|listen|up|give|crouch|lean|tall|cheer|measure)$/;
/** 두 사람의 몸이 겹치지 않게 비켜섬. 걷는 사람이 더 많이 비키고 일하는 사람은 거의 그대로 있음. 안거나 앉거나 팔짱을 낀 때는 빼고 */
function apart_(w, tx, ty) {
  const ok = p => p.on && !p.arm && !p.lock_ && (p.moving || FREE.test(p.act)); if (!ok(w)) return [tx, ty];
  const h = p => p.moving ? 4 : p.act == 'idle' ? 1.5 : .3; let ax = 0, ay = 0;
  for (const p of PEOPLE) if (p !== w && ok(p)) {
    let dx = w.x - p.x, dy = w.y - p.y, d = Math.hypot(dx, dy); const need = .235 * (w.sc + p.sc) + (p.act == 'crouch' || w.act == 'crouch' ? .10 : 0); if (d >= need) continue;
    if (d < .02) { dx = PEOPLE.indexOf(w) < PEOPLE.indexOf(p) ? 1 : -1; dy = 0; d = 1; }
    const m = (need - Math.min(d, need)) * h(w) / (h(w) + h(p)); ax += dx / d * m; ay += dy / d * m;
  }
  if (!ax && !ay) return [tx, ty];
  const L = Math.hypot(ax, ay), a = Math.atan2(ay, ax), B = band_(w.z + .25 * w.sc, w.z + 1.2 * w.sc);
  for (const t of [0, .5, -.5, 1, -1, 1.5, -1.5]) for (const f of t ? [1.15] : [1]) { const x = tx + Math.cos(a + t) * L * f, y = ty + Math.sin(a + t) * L * f; if (!GR || disc_(w.x + x, w.y + y, .13 * w.sc, B) <= disc_(w.x + tx, w.y + ty, .13 * w.sc, B)) return [x, y]; }
  return [tx, ty];
}
function bump_(w, dt) {
  w.ox ??= 0; w.oy ??= 0; let tx = 0, ty = 0;
  if (GR && w.act != 'sleep' && !w.fresh) {
    const s = w.skull ??= skull_(w); w.B.head.updateWorldMatrix(true, false); hV.copy(s.c); w.B.head.localToWorld(hV);
    const x = hV.x - w.ox, y = hV.y - w.oy, z = hV.z, r = s.r * w.sc, m = band_(z - s.z * w.sc * .8, z + s.z * w.sc * .8), sit = /^(sit|floor|kneel|beside|bow|crouch)$/.test(w.act) && !w.moving, m2 = sit ? 0 : band_(z - .52 * w.sc, z - .3 * w.sc), r2 = .15 * w.sc;
    const hit = (dx, dy) => disc_(x + dx, y + dy, r, m) + (m2 ? disc_(w.x + dx, w.y + dy, r2, m2) : 0), h0 = hit(0, 0); w.hit = disc_(hV.x, hV.y, r * .9, m);
    if (h0 && !window.NOBUMP) {
      if (w.bp && w.bp[4] == m && Math.hypot(w.bp[0] - x, w.bp[1] - y) < .012) { tx = w.bp[2]; ty = w.bp[3]; }
      else {
        const see = (a, b) => { const n = Math.ceil(Math.hypot(a - w.x, b - w.y) / .04); for (let i = 0; i <= n; i++) if (disc_(lerp(w.x, a, i / n || 0), lerp(w.y, b, i / n || 0), .03, m)) return false; return true; };
        let best = h0, k = 0; for (const [a, b] of TRY) { const n = hit(a, b); if (n < best && see(x + a, y + b)) { best = n; tx = a; ty = b; if (!n) break; } }
        w.bp = [x, y, tx, ty, m];
      }
    }
  }
  [tx, ty] = apart_(w, tx, ty);
  const k = w.fresh ? 1 : 1 - Math.exp(-dt * 16); w.ox += (tx - w.ox) * k; w.oy += (ty - w.oy) * k;
}
function rebuild() { const p = PLACE[era]; blocks = p.box ? [...p.b, ...extra.values()] : [...WALLS, ...(ERA[p.era || era] || []), ...extra.values()]; }
function route(x, y, tx, ty, me) {
  if (era == 'gyeot') return [[clamp(tx, -1.5, 1.7), clamp(ty, 38.75, 39.4)]];
  const r = .15, ok = (a, b) => free(X0 + a * CELL, Y0 + b * CELL, r, me), cell = (a, b) => [clamp(Math.round((a - X0) / CELL), 0, NX - 1), clamp(Math.round((b - Y0) / CELL), 0, NY - 1)];
  let [sx, sy] = cell(x, y), [ex, ey] = cell(tx, ty);
  if (!ok(sx, sy)) { let best = 1e9; const [a0, b0] = [sx, sy]; for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) if (a * a + b * b < best && ok(a0 + a, b0 + b)) { best = a * a + b * b; sx = a0 + a; sy = b0 + b; } }
  if (!ok(ex, ey)) { let best = 1e9, bx, by; for (let a = -12; a <= 12; a++) for (let b = -12; b <= 12; b++) { const d = a * a + b * b; if (d < best && ex + a >= 0 && ey + b >= 0 && ex + a < NX && ey + b < NY && ok(ex + a, ey + b)) { best = d; bx = ex + a; by = ey + b; } } if (bx === undefined) return null; ex = bx; ey = by; tx = X0 + ex * CELL; ty = Y0 + ey * CELL; }
  const G = new Float32Array(NX * NY).fill(1e9), P = new Int32Array(NX * NY).fill(-1), id = (a, b) => b * NX + a, H = [[0, sx, sy]]; G[id(sx, sy)] = 0;
  const push = e => { let i = H.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break;[H[p], H[i]] = [H[i], H[p]]; i = p; } };
  const pop = () => { const t = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[i][0] <= H[c][0]) break;[H[i], H[c]] = [H[c], H[i]]; i = c; } } return t; };
  while (H.length) {
    const [, a, b] = pop(); if (a == ex && b == ey) break;
    const g = G[id(a, b)];
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (i || j) {
      const c = a + i, d = b + j; if (c < 0 || d < 0 || c >= NX || d >= NY || !ok(c, d) || i && j && (!ok(a + i, b) || !ok(a, b + j))) continue;
      const q = g + Math.hypot(i, j); if (q < G[id(c, d)] - 1e-4) { G[id(c, d)] = q; P[id(c, d)] = id(a, b); push([q + Math.hypot(ex - c, ey - d), c, d]); }
    }
  }
  if (P[id(ex, ey)] < 0 && !(sx == ex && sy == ey)) return null;
  let q = id(ex, ey); const out = [[tx, ty]]; while (P[q] >= 0) { q = P[q]; out.unshift([X0 + q % NX * CELL, Y0 + Math.floor(q / NX) * CELL]); } out.shift();
  const see = (p, q) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .08); for (let i = 1; i < n; i++) if (!free(lerp(p[0], q[0], i / n), lerp(p[1], q[1], i / n), r, me)) return false; return true; };
  const res = []; let at = [x, y], i = 0; while (i < out.length) { let j = out.length - 1; while (j > i && !see(at, out[j])) j--; res.push(at = out[j]); i = j + 1; }
  return res;
}

// ---------- 세상 ----------
let era = 'e86'; const SETS = {}, CUT = { front: { value: 0, to: 0 }, front2: { value: 0, to: 0 } };
const set_ = n => SETS[n] ??= (() => { const o = CUT[n] ? model('w_' + n, false, CUT[n], n) : model('w_' + n); scene.add(o); return o; })();
/** 고른 것에 따라 글씨와 사진이 달라지는 곳을 다시 붙임 */
function redress(n) { const o = SETS[n]; if (!o) return; for (const m of [...o.children]) if (!m.material) { m.removeFromParent(); for (const c of m.children) c.geometry.dispose(); } else if (m.material.map && m.material !== MAT.plaid0) { m.removeFromParent(); m.geometry.dispose(); } dress(o, 'w_' + n); }
function setEra(n) {
  if (typeof TEL != 'undefined') TEL.close();
  era = n; const P_ = PLACE[n]; U.tile.value = P_.hard ? .5 : 0; for (const k in SETS) SETS[k].visible = false;
  for (const k of P_.sets) { const o = set_(k); o.visible = true; o.position.y = P_.y || 0; }
  const b = P_.box; if (b) { X0 = b[0] - .2; Y0 = b[2] - .2; NX = Math.ceil((b[1] - b[0] + .4) / CELL); NY = Math.ceil((b[3] - b[2] + .4) / CELL); } else { X0 = -10.2; Y0 = -8.4; NX = 170; NY = 88; }
  LAMPS.maru.position.set(...(P_.p1 || LPOS.maru)); LAMPS.an.position.set(...(P_.p2 || LPOS.an));
  extra.clear(); rebuild(); grid_(); weather(); FAR.show(n); LEAF.show(n); PHYS.reset();
}
const PROPS = {};
/** 물건 놓기. o: 자리, yaw, k 크기, own 늘 색이 있음 */
function put(id, m, x, y, z, yaw = 0, k = 1, own = false) { take(id); const o = model('i_' + m, own); o.position.set(x, y, z); o.rotation.z = rad(yaw); o.scale.setScalar(k); scene.add(o); return PROPS[id] = o; }
function take(id) { PROPS[id]?.removeFromParent(); delete PROPS[id]; }
function clearProps() { for (const k in PROPS) take(k); }

// ---------- 비, 눈, 꽃잎 ----------
const WX = { kind: '', n: 0, m: null, p: [] };
const WK = { rain: [420, '#e9f2f6', .55, 8.5], sleet: [260, '#f2f5fa', .9, 2.6], snow: [220, '#ffffff', 1, .55], petal: [110, '#f4c6cf', 1, .42], leaf: [46, '#d98a3a', 1, .5], dust: [60, '#fff6dc', .55, .05] };
/** 하늘에서 내리는 것. 집 안에는 내리지 않음 */
function weather(k = '') {
  if (WX.kind == k) return; WX.kind = k; WX.m?.removeFromParent(); WX.m = null; if (!k) return;
  const [n, c, o] = WK[k], g = k == 'rain' ? new THREE.BoxGeometry(.006, .006, .34) : k == 'petal' ? new THREE.CircleGeometry(.026, 5) : k == 'leaf' ? new THREE.CircleGeometry(.05, 4) : new THREE.CircleGeometry(k == 'dust' ? .008 : k == 'sleet' ? .014 : .021, 6);
  const m = WX.m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false }), n); m.frustumCulled = false; scene.add(m);
  WX.p = Array.from({ length: n }, () => ({ x: rnd(-9, 9), y: rnd(-7, 9), z: rnd(-.2, 6), a: rnd(0, 6), s: rnd(.75, 1.25) }));
}
const wM = new THREE.Matrix4(), wO = new THREE.Object3D();
function tickWeather(dt) {
  if (!WX.m) return; const k = WX.kind, v = WK[k][3], cx = C.t.x, cy = C.t.y, home = !PLACE[era].box && era != 'gyeot', house = (x, y) => y > -2.75 && y < 2 && x > -9.6 && x < 9.4, near = home && k != 'dust' && house(cx, cy) ? cam.position.distanceTo(C.t) + .5 : 0;      // 방 안을 비출 때는 걷어 낸 앞벽 쪽의 눈과 비를 숨김
  WX.p.forEach((q, i) => {
    q.a += dt * 1.6; q.z -= v * q.s * dt; if (k != 'rain') { q.x += Math.sin(q.a) * dt * .32 + dt * .12; q.y += Math.cos(q.a * .7) * dt * .16; }
    if (q.z < -.25) { if (k == 'leaf' || k == 'petal') PHYS.land(cx + ((q.x - cx + 900) % 18) - 9, cy + ((q.y - cy + 1608) % 16) - 7, k); q.z += 6; q.x = rnd(-9, 9); q.y = rnd(-7, 9); }
    const x = cx + ((q.x - cx + 900) % 18) - 9, y = cy + ((q.y - cy + 1608) % 16) - 7, out = home && k != 'dust' && house(x, y);
    if (k == 'rain') wO.rotation.set(0, .04, 0); else if (k == 'dust' || k == 'snow' || k == 'sleet') wO.quaternion.copy(cam.quaternion); else wO.rotation.set(q.a, q.a * .7, q.a * .3);
    wO.position.set(x, y, k == 'dust' ? q.z % 2.2 : q.z); wO.scale.setScalar(out || near && cam.position.distanceTo(wO.position) < near || k == 'leaf' && cam.position.distanceTo(wO.position) < 3.6 || k == 'rain' && Math.hypot(x - cam.position.x, y - cam.position.y) < 2.2 ? 0 : 1); wO.updateMatrix(); WX.m.setMatrixAt(i, wO.matrix);
  });
  WX.m.instanceMatrix.needsUpdate = true;
}

// ---------- 카메라 ----------
const C = { p: V3(0, -8, 4), t: V3(0, 0, .8), zoom: 1, fix: null, fov: 30 };
function shot(from, to, fov = 30, k = 2.2) { C.fix = { p: V3(...from), t: V3(...to), fov, k }; }
function follow() { C.fix = null; }
let hero = null;
function camGoal() {
  if (C.fix) return C.fix;
  const h = hero, Q = PLACE[era];
  if (Q.box) { const [d0, an, a0, a1, dy = .3] = Q.cam, d = d0 * C.zoom, a = rad(an), tx = clamp(h.x, a0, a1), ty = clamp(h.y + dy, Q.box[2] + .9, Q.box[3]), z = .64 + h.sc * .2; return { t: V3(tx, ty, z), p: V3(tx + .5, ty - d * Math.cos(a), z + d * Math.sin(a)), fov: 30, k: 3.2 }; }
  if (era == 'gyeot') return { t: V3(clamp(h.x, -.5, .6), 40.0, .78), p: V3(clamp(h.x, -.5, .6) + .5, 40 - 5.9 * C.zoom, 2.7), fov: 30, k: 3.2 };
  const rg = region(h.x, h.y), inn = !['yard', 'porch'].includes(rg), d = (inn ? 6.3 : rg == 'porch' ? 7.2 : 8.2) * C.zoom, a = rad(inn ? 23 : 25);
  let tx = h.x, ty = h.y + (inn ? .25 : .7);
  if (rg == 'maru') { tx = clamp(h.x, -1.5, 1.5); ty = clamp(ty, -.5, .6); } else if (rg == 'an') { tx = clamp(h.x, -4.9, -4); ty = clamp(ty, -.5, .6); } else if (rg == 'ai') { tx = clamp(h.x, -8.2, -7.3); ty = clamp(ty, -.5, .6); } else if (rg == 'factory') { tx = clamp(h.x, 4.2, 7.6); ty = clamp(ty, -1, .6); }
  const z = groundZ(h.x, h.y) + .62 + h.sc * .22;
  return { t: V3(tx, ty, z), p: V3(tx + .55, ty - d * Math.cos(a), z + d * Math.sin(a)), fov: 30, k: 3.2 };
}
/** 위에서 내려다본 높이. 사람과 물건이 바닥이나 상에 닿는 자리에 그늘을 둠(응달과 방 안에서도) */
const TOP = (() => {
  const rt = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType, generateMipmaps: false }), c = new THREE.OrthographicCamera(-7, 7, 7, -7, .1, 4), hid = [], col = new THREE.Color(), low = new THREE.Color().setRGB(-9, 0, 0);
  const m = new THREE.ShaderMaterial({ vertexShader: '#include <common>\n#include <skinning_pars_vertex>\nvarying float vZ;void main(){vec3 transformed=position;\n#include <skinbase_vertex>\n#include <skinning_vertex>\nvec4 w=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\nw=modelMatrix*w;vZ=w.z;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying float vZ;void main(){gl_FragColor=vec4(vZ,0.,0.,1.);}', toneMapped: false });
  c.up.set(0, 1, 0); U.top.value = rt.texture;
  return () => {
    const q = 14 / 1024, x = Math.round(C.t.x / q) * q, y = Math.round(C.t.y / q) * q; U.tc.value.set(x, y, 0);
    c.position.set(x, y, 2.3); c.lookAt(x, y, 0); c.updateMatrixWorld();
    scene.traverseVisible(o => { if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && !o.castShadow) hid.push(o); }); for (const o of hid) o.visible = false;
    const bg = scene.background, nu = gl.shadowMap.needsUpdate, a = gl.getClearAlpha(); gl.getClearColor(col); scene.background = null; scene.overrideMaterial = m; gl.shadowMap.needsUpdate = false;
    gl.setClearColor(low, 1); gl.setRenderTarget(rt); gl.clear(); gl.render(scene, c); gl.setRenderTarget(null); gl.setClearColor(col, a);
    scene.background = bg; scene.overrideMaterial = null; gl.shadowMap.needsUpdate = nu; for (const o of hid) o.visible = true; hid.length = 0; U.tc.value.z = 1;
  };
})();
/** 해 그림자의 가운데를 그림자 격자 한 칸 단위로만 옮김. 카메라가 움직일 때 그림자 가장자리가 기어가지 않게 */
const SX = V3(0, 0, 0), SY = V3(0, 0, 0);
function sunAt(x, y, dir) {
  const p = sun.target.position.set(x, y, 0), q = 14 / sun.shadow.mapSize.x; SX.crossVectors(sun.shadow.camera.up, dir).normalize(); SY.crossVectors(dir, SX).normalize();
  const u = p.dot(SX), v = p.dot(SY); p.addScaledVector(SX, Math.round(u / q) * q - u).addScaledVector(SY, Math.round(v / q) * q - v);
}
function camJump() { const g = camGoal(); C.p.copy(g.p); C.t.copy(g.t); C.fov = g.fov; }

// ---------- 한 장면마다 ----------
let lastT = 0, snapWait = null, every = [], paused = false, timeK = 1;
const BOUNCE = new THREE.Color(.86, .74, .66);      // 땅에서 되비치는 따뜻한 빛
function step(dt) {
  if (hero) { control(dt); }
  for (const p of PEOPLE) { if (p.on && p.moving) { p.phase += dt * (p.run_ ? 13 : 8.6) * (.75 / Math.sqrt(p.sc) + .1) * (p.speed / 1.5); } p.tick(dt); }
  for (const s of spots) s.r += (s.to - s.r) * (1 - Math.exp(-dt * 1.3));
  if (U.all.to !== undefined) { U.all.value = U.all.to > .5 ? (U.all.value < 1 ? U.all.value + dt * .5 : 1) : 0; if (U.all.value > 1) U.all.value = 1; }
  const B = U.blobs.value; B.forEach((b, i) => { const s = spots[i]; s ? b.set(s.x, s.y, s.z, s.r) : b.w = 0; });
  if (hero && U.all.value < 1) B[23].set(hero.x, hero.y, hero.z + .5, 1.05 + .06 * Math.sin(performance.now() / 700));
  // 앞벽. 화면이 바뀐 직후에는 서서히가 아니라 바로 비킴
  const jump = C.p.distanceTo(L.at ??= V3(0, 0, 99)) > 1.2; L.at.copy(C.p);
  if (hero && !PLACE[era].box && era != 'gyeot') { const g = C.fix ? (C.fix.wall ? 'yard' : HOME(C.fix.t.x, C.fix.t.y)) : region(hero.x, hero.y); CUT.front.to = ['maru', 'an', 'ai', 'porch'].includes(g) ? 1 : 0; CUT.front2.to = g == 'factory' ? 1 : 0; }
  for (const k in CUT) { const c = CUT[k]; c.value = clamp(c.value + Math.sign(c.to - c.value) * dt * 2.6, 0, 1); if (jump || Math.abs(c.to - c.value) < .02) c.value = c.to; if (SETS[k] && !PLACE[era].box && era != 'gyeot') { SETS[k].visible = c.value < 1; for (const m of SETS[k].children) { m.cast0 ??= m.castShadow; m.castShadow = m.cast0 && !c.to; } } }
  // 빛
  const e = 1 - Math.exp(-dt * .9), a = L.cur, b = L.to;
  for (const k of ['sun', 'am', 'sky', 'glow']) a[k].lerp(b[k], e);
  a.si = lerp(a.si, b.si, e); a.ai = lerp(a.ai, b.ai, e);
  // 방 안에는 지붕이 있으니 해가 비스듬히 들지 않고 위에서 내려옴
  const P_ = PLACE[era]; L.in = P_.box ? !P_.out : era == 'gyeot' || !!(CUT.front.to || CUT.front2.to); U.room.value = jump ? +L.in : lerp(U.room.value, +L.in, 1 - Math.exp(-dt * 2.5));
  if (jump) a.dir.copy(L.in ? b.room : b.dir); else a.dir.lerp(L.in ? b.room : b.dir, 1 - Math.exp(-dt * 2.5));
  const pz = 1 - U.all.value;
  sun.color.copy(a.sun); sun.intensity = a.si; ambient.color.copy(a.am).multiplyScalar(1.13); ambient.groundColor.copy(a.am).multiply(BOUNCE); ambient.intensity = a.ai; U.glow.value.copy(a.glow); U.pane.value.copy(a.glow).lerp(PANE, (1 - a.glow.r) * Math.min(1, LAMPS.maru.intensity / 14));   // 밤에 마루 불을 켜면 창살문이 따뜻하게 비침
  FAR.void_(scene.background.copy(a.sky)).lerp(U.paper.value, pz * .85); scene.fog.color.copy(scene.background);
  for (const k in LAMPS) { const l = LAMPS[k]; l.intensity = lerp(l.intensity, lampTo[k] || 0, 1 - Math.exp(-dt * 4)); }
  tickWeather(dt); PHYS.step(dt);
  // 카메라
  if (hero) { const g = camGoal(), k = 1 - Math.exp(-dt * g.k); C.p.lerp(g.p, k); C.t.lerp(g.t, k); C.fov = lerp(C.fov, g.fov, k); }
  cam.position.copy(C.p); cam.fov = C.fov; cam.updateProjectionMatrix(); cam.lookAt(C.t); if (C.shake > 0) { C.shake -= dt; const q = C.shake * .06; cam.position.x += rnd(-q, q); cam.position.z += rnd(-q, q); }
  sunAt(C.t.x, C.t.y, a.dir); sun.position.copy(sun.target.position).addScaledVector(a.dir, 16);
}
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (t - lastT) / 1000 || .016); lastT = t;
  if (!L.cur || document.hidden && timeK == 1) return;
  if (!paused) for (let i = 0; i < timeK; i++) step(dt);
  for (const f of every) f(dt);
  if (introOn) return;
  tune(dt); POST.draw();
  if (snapWait) { const c = document.createElement('canvas'); c.width = 560; c.height = 350; const s = Math.min(cv.width / 560, cv.height / 350); c.getContext('2d').drawImage(cv, (cv.width - 560 * s) / 2, (cv.height - 350 * s) / 2, 560 * s, 350 * s, 0, 0, 560, 350); const w = snapWait; snapWait = null; w(c.toDataURL('image/jpeg', .76)); }
}
// 느린 컴퓨터에서는 그림자를 한 장 걸러 그리고 해상도를 낮춤
let slow = 0, acc = 0, cnt = 0, fr = 0; gl.shadowMap.autoUpdate = false;
function tune(dt) { U.fine.value = slow < 1 ? 1 : 0; U.time.value += dt; LEAF.thin([1, .6, .35, .2][slow]); gl.shadowMap.needsUpdate = slow < 1 || fr++ % 2 == 0; acc += dt; if (++cnt == 90) { if (!AUTO.off && acc / 90 > .021 && slow < 3 && !document.hidden) level(slow + 1); acc = cnt = 0; } }
const AUTO = { off: 0 };
/** 화질 단계: 0 높음, 1 보통, 2 가벼움, 3 가장 가벼움 */
function level(n) { const m = n ? 2048 : 4096; slow = n; if (sun.shadow.mapSize.x != m) { sun.shadow.mapSize.set(m, m); sun.shadow.map?.dispose(); sun.shadow.map = null; } resize(); }
/** 설정에서 고른 화질. 자동이면 속도를 보며 내려감 */
function gfx() { AUTO.off = opt.gq || 0; level(opt.gq ? opt.gq - 1 : 0); }
const snapshot = () => new Promise(r => { const q = snapWait; snapWait = u => { q?.(u); r(u); }; });
function resize() { const r = cv.parentElement.getBoundingClientRect(); gl.setPixelRatio(Math.min(devicePixelRatio, [2, 1.5, 1.2, 1][slow])); gl.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; }
addEventListener('resize', resize);
const project = (x, y, z) => { vC.set(x, y, z).project(cam); return [(vC.x + 1) / 2, (1 - vC.y) / 2, vC.z < 1]; };
