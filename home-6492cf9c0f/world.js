// 다녀왔습니다: 실시간 3D 세상. 블렌더에서 내보낸 모양을 읽어 카툰 명암과 연필선으로 그림
// 좌표는 블렌더와 같음: x 동쪽, y 북쪽(뒤), z 위
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q4 = () => new THREE.Quaternion();
const rad = d => d * Math.PI / 180, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
THREE.Object3D.DEFAULT_UP.set(0, 0, 1);

// ---------- 재질 ----------
/** 손으로 만지는 기기(휴대폰, 태블릿, 안드로이드 앱). 그림 장치의 기억 자리가 작아 그림자와 가장자리 다듬기를 줄임 */
const PHONE = !!window.phoneBox || matchMedia('(pointer:coarse)').matches;
/** 휴대폰에서 쓰는 무늬 그림. 나뭇결, 종이 결, 머릿결을 점마다 셈하지 않고 여기서 읽음. 초록 칸에는 (37,17) 옮긴 자리의 값을 넣어 두 층을 한 번에 읽음 */
const NZ = { value: PHONE ? (() => { const n = 256, v = new Uint8Array(n * n), d = new Uint8Array(n * n * 4); let q = 11; for (let i = 0; i < n * n; i++) v[i] = (q = q * 16807 % 2147483647) >> 7 & 255; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d.set([v[y * n + x], v[(y + 17) % n * n + (x + 37) % n], 0, 255], (y * n + x) * 4); const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })() : null };
const U = { all: { value: 1 }, dry: { value: 0 }, pit: { value: new THREE.Vector4() }, sweep: { value: new THREE.Vector4(0, 0, 0, 0) }, blobs: { value: Array.from({ length: 24 }, () => new THREE.Vector4(0, 0, 0, 0)) }, glow: { value: new THREE.Color(1, 1, 1) }, pane: { value: new THREE.Color(1, 1, 1) }, paper: { value: new THREE.Color('#f6efe0') }, tint: { value: new THREE.Color(1, 1, 1) }, fine: { value: 1 }, tile: { value: 0 }, top: { value: null }, room: { value: 0 }, win: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, winY: { value: new Float32Array(8) }, sd: { value: V3(-.3, .75, .65) }, sc: { value: new THREE.Color(0, 0, 0) }, tc: { value: V3() }, lp: { value: new THREE.Vector4(0, 0, 0, 0) }, time: { value: 0 } };
const ramp = a => { const t = new THREE.DataTexture(new Uint8Array(a.flatMap(v => [v, v, v, 255])), a.length, 1); t.needsUpdate = true; return t; };
/** 물건과 옷의 명암. 그늘에서 밝은 쪽으로 부드럽게 넘어가고, 넘어가는 자리에는 따뜻한 빛이 돎 */
const RAMP = (() => { const n = 128, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const x = i / (n - 1), t = clamp((x - .30) / .36, 0, 1), k = t * t * (3 - 2 * t), w = Math.sin(Math.PI * k) * .11; d.set([Math.min(255, 255 * (k + w)), 255 * (k + w * .12), 255 * Math.max(0, k - w * .55), 255], i * 4); } const t = new THREE.DataTexture(d, n, 1); t.needsUpdate = true; return t; })();
THREE.ShaderChunk.gradientmap_pars_fragment = THREE.ShaderChunk.gradientmap_pars_fragment.replace(/vec3\( texture2D\( gradientMap, coord \)\.r \)/, 'texture2D( gradientMap, coord ).rgb');
const SOFT = ramp(Array.from({ length: 64 }, (_, i) => { const t = clamp((i / 63 - .34) / .4, 0, 1); return 60 + 195 * t * t * (3 - 2 * t); }));
/** 살갗: 그늘로 넘어가는 자리에 붉은 기운이 돎 */
const SKIN = (() => { const n = 128, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const t = clamp((i / (n - 1) - .32) / .42, 0, 1), k = .22 + .78 * t * t * (3 - 2 * t), w = Math.sin(Math.PI * t) * .13; d.set([Math.min(255, 255 * (k + w)), 255 * (k + w * .10), 255 * Math.max(0, k - w * .25), 255], i * 4); } const t = new THREE.DataTexture(d, n, 1); t.needsUpdate = true; t.minFilter = t.magFilter = THREE.LinearFilter; return t; })();
RAMP.minFilter = RAMP.magFilter = THREE.LinearFilter; SOFT.minFilter = SOFT.magFilter = THREE.LinearFilter;
const PLAID = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#c9742c'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#8a4a2280'; x.fillRect(0, 0, 26, 64); x.fillRect(0, 0, 64, 26);
  x.fillStyle = '#3a3340'; x.fillRect(11, 0, 4, 64); x.fillRect(0, 11, 64, 4);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const NOGO = { p: { value: 0 }, q: { value: new THREE.Vector4(0, 0, 1, 0) } };      // 흩어지는 정도와 방향(dust.js)
const LN = 14, MAT = {}, WIND = { grass: 'gu*.22*position.z', leaf: 'gu*.012' };
/** 해 그림자: 물건에 가까우면 또렷하고 멀어질수록 번짐. 가까운 가림(28cm 안)과 먼 가림을 따로 재서 합침: 한데 평균 내면 사람이 지나갈 때 상판 밑의 또렷한 그림자가 번져 사라짐. 느린 기기(uFine 0)에서는 원래의 고른 그림자 */
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )', `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
#ifdef LITE
vec2 lp_=shadowCoord.xy*shadowMapSize-1.,lf=fract(lp_),lb=(floor(lp_)+.5)/shadowMapSize,ls=1./shadowMapSize;vec3 lx=vec3(1.-lf.x,1.,lf.x),ly=vec3(1.-lf.y,1.,lf.y);float lo=0.;
for(int j=0;j<3;j++)for(int i=0;i<3;i++)lo+=lx[i]*ly[j]*texture2DCompare(shadowMap,lb+vec2(float(i),float(j))*ls,shadowCoord.z);return lo*.25;
#endif
#ifdef FINE
if(uFine>.5){float ga=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),bs=0.,bn=0.;vec3 sx=dFdx(shadowCoord.xyz),sy=dFdy(shadowCoord.xyz);float dt_=sx.x*sy.y-sx.y*sy.x;vec2 gz=abs(dt_)<1e-14?vec2(0.):clamp(vec2(sy.y*sx.z-sx.y*sy.z,sx.x*sy.z-sy.x*sx.z)/dt_,-5.,5.);
float bf=0.,fn_=0.;for(int i=0;i<18;i++){float k=pow((float(i)+.5)/18.,1.4),g=float(i)*2.39996;vec2 of=vec2(cos(g),sin(g))*k*.021;float z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+of)),r=shadowCoord.z+dot(gz,of);if(z<r-.00022){if(z>r-.0085){bs+=z;bn+=1.;}else{bf+=z;fn_+=1.;}}}
if(bn+fn_>.5){float oc=0.,cu=.0085;if(bn>.5&&fn_>.5&&bs/bn-bf/fn_<.0065){bs+=bf;bn+=fn_;fn_=0.;cu=1.;}for(int c=0;c<2;c++){float n_=c==0?bn:fn_;if(n_<.5)continue;
float pr=clamp((shadowCoord.z-(c==0?bs:bf)/n_)*33./14.*.085,.00042,.0045),nn=n_>17.5?16.:48.,o_=0.;
for(int i=0;i<48;i++){if(float(i)>=nn)break;float k=sqrt((float(i)+.5)/nn),g=ga+float(i)*2.39996;vec2 of=vec2(cos(g),sin(g))*k*pr;float r=shadowCoord.z+dot(gz,of),z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+of));if(z<r-k*pr*.05&&(z>r-cu)==(c==0))o_+=1.;}
oc+=o_/nn;}
return max(0.,1.-oc);}}
#endif
`);
const EYE = { value: new THREE.Color('#fff6e2'), k: 1 };      // 사람의 흰자와 윤곽선이 받는 빛. 어두운 방에서는 함께 어두워짐
/** 휴대폰에서만: 이 장면에서 쓰지 않는 계산(땅 파임, 선으로 된 방, 눈, 창 햇살, 등불 그늘)을 재질에서 뺌. 조건문으로 건너뛰기만 해도 휴대폰의 그림 장치는 갑절 넘게 느려짐.
 *  새 장면을 준비할 때(POST.warm) 꼭 맞게 줄이고, 장면 도중에 필요해지면 그때 더함. 도중에 더하면 잠깐 멈추므로, 이 장면에서 곧 쓸 것(실내의 창 햇살, 켜질 스탠드, 유골을 묻을 자리)은 미리 셈 */
const TRIM = {
  on: 31, cut: [[2, 'if(uAll<.999)'], [4, 'if(uDry>.01&&vW.z<1.7&&vW.y<7.6)'], [8, 'if(uRoom>.01&&uSc_.r>.004)'], [16, 'if(uLp.w>0.)']],
  set(fresh) {
    if (!PHONE) return; fresh ||= this.no != stageNo; this.no = stageNo; /* 무대를 새로 차린 첫 장에서도 앞 무대의 것은 버림 */
    const dry = U.dry.value > .01, f = (U.pit.value.z > 0 || !dry && (era == 'sup' || era == 'jandi') ? 1 : 0) | (U.all.value < .999 ? 2 : 0) | (dry ? 4 : 0) | (!PLACE[era].out || U.win.value[0].z > 0 && U.sc.value.r > .004 ? 8 : 0) | (era == 'gyeot' && (U.lp.value.w > 0 || lampTo.gyeot > .05) ? 16 : 0), t = fresh ? f : this.on | f;
    if (t != this.on) { this.on = t; for (const k in MAT) if (MAT[k].customProgramCacheKey) MAT[k].needsUpdate = true; }
  },
  /** 물건이 톱밥으로 흩어지는 장면(dust.js 의 crumble 을 쓰는 38 39 70 71)에서는 흩어지는 재질도 막이 덮여 있을 때 만들어 둠. 그때 가서 만들면 휴대폰이 1초 넘게 멈춤 */
  kept: [],
  dust(add) {
    const old = this.kept, drop = () => { for (const m of old) m.dispose(); }; this.kept = []; if (!PHONE || ![38, 39, 70, 71].includes(S.part)) return drop();
    const by = new Map(), was = []; scene.traverse(o => { const m = o.isMesh && o.material; if (!m?.userData?.again) return; was.push([o, m]); if (!by.has(m)) by.set(m, m.userData.again(NOGO)); o.material = by.get(m); });
    add(); for (const [o, m] of was) o.material = m; this.kept = [...by.values()]; drop();      // 새것을 만든 뒤에 놓아야 같은 것을 다시 만들지 않음
  },
};
/** kind: lit glow face plaid ink. own: 사람과 든 물건은 선만 남은 방에서도 색을 지님. cut: 서서히 사라지는 앞벽의 값 */
function mat(kind, own, cut, key = '', gone) {
  const id = kind + (own ? 1 : 0) + key;
  if (!gone && MAT[id]) return MAT[id];
  const m = kind == 'ink' ? new THREE.MeshBasicMaterial({ color: '#5d4638', vertexColors: true }) : kind == 'glow' ? new THREE.MeshBasicMaterial({ vertexColors: true })
    : new THREE.MeshToonMaterial({ vertexColors: kind != 'plaid', gradientMap: kind == 'face' ? SKIN : RAMP, map: kind == 'plaid' ? PLAID : null });
  if (key == 'prop') m.shadowSide = THREE.DoubleSide;   // 얇은 소품은 앞면으로도 그림자를 지움. 뒷면만 쓰면 벽이나 상에 닿은 만큼 그림자가 사라짐
  if (kind == 'glow' && own) m.side = THREE.DoubleSide;   // 흰자와 눈동자는 면이 안쪽을 보고 있음
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uAll: own ? { value: 1 } : U.all, uDry: own ? { value: 0 } : U.dry, uSw: U.sweep, uPit: U.pit, uB: U.blobs, uGlow: own ? EYE : key.startsWith('front') ? U.pane : U.glow, uPaper: U.paper, uFine: U.fine, uTile: U.tile, uTop: U.top, uRoom: U.room, uWin: U.win, uWinY: U.winY, uSd: U.sd, uSc_: U.sc, uTc: U.tc, uLp: U.lp, uTime: U.time, uCut: cut || { value: 0 }, uGo: gone?.p || NOGO.p, uGq: gone?.q || NOGO.q, uNz: NZ });
    if (WIND[key]) s.vertexShader = 'varying float vTip;uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvTip=position.z*11.;vec3 iw=instanceMatrix[3].xyz;float gu=sin(uTime*1.3+iw.x*.9+iw.y*.5)*.6+sin(uTime*3.1+iw.x*3.+iw.z*4.)*.4;transformed.x+=' + WIND[key] + ';');
    const hair = own && (kind == 'lit' || kind == 'plaid'); if (hair) s.vertexShader = 'attribute vec4 hd;varying vec4 vHd;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvHd=hd;');
    s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n#ifdef USE_INSTANCING\nvW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvW=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
    const wall = kind == 'lit' && !own && !WIND[key]; if (wall) s.vertexShader = 'attribute vec2 wl;varying vec2 vWl;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWl=wl;');
    if (kind == 'ink') s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', 'if(max(vColor.r,max(vColor.g,vColor.b))>.002)diffuseColor.rgb=vColor;');      // 선은 둘러싼 물건의 색을 받음(tint_)
    if (WIND[key]) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));   // 얇은 잎은 어느 쪽에서 보아도 같은 밝기
    // 방 안에서 빛이 스치기만 하는 벽과 문에는 그림자 가장자리가 톱니처럼 끊기므로 고르게 어둡게 함
    if (kind == 'lit' && !own) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;)/, 'vec3 c0_ = directLight.color; $1 directLight.color = mix( directLight.color, c0_ * .6, uRoom * ( 1. - smoothstep( .1, .3, abs( dot( normal, directLight.direction ) ) ) ) );'));
    s.fragmentShader = `#define ${PHONE ? 'LITE' : 'FINE'}
${WIND[key] ? 'varying float vTip;' : ''}
${hair ? 'varying vec4 vHd;' : ''}
${wall ? 'varying vec2 vWl;' : ''}uniform vec4 uWin[8];uniform float uWinY[8];uniform vec3 uSd,uSc_;
varying vec3 vW;uniform vec4 uSw;uniform vec4 uPit;uniform float uDry,uAll,uCut,uFine,uTile,uRoom;uniform sampler2D uTop;uniform vec3 uTc;uniform vec4 uLp;uniform vec4 uB[24],uGq;uniform float uGo;uniform vec3 uGlow,uPaper;
float gone_=1.;
/* 창으로 드는 햇살: 이 자리에서 해 쪽으로 가는 줄이 창을 지나면 빛을 받음. 가운데 창살과 옆의 가구가 가림 */
float shine(vec3 n){float nl=dot(n,uSd);if(nl<.02)return 0.;float o=0.,T=0.;for(int i=0;i<8;i++){if(uWin[i].z<=0.)break;float t=(uWinY[i]-vW.y)/uSd.y;if(t<.02||t>7.)continue;vec3 p=vW+uSd*t;vec2 q=p.xz-uWin[i].xy,d=uWin[i].zw-.05-abs(q);float s=.008+.020*t;float a=smoothstep(-s,s,d.x)*smoothstep(-s,s,d.y)*smoothstep(-s,s,abs(q.x)-.035)*(1.-.75*smoothstep(s,-s,abs(q.y-uWin[i].w*.22)-.012));if(a>o){o=a;T=t;}}
if(o<.01||uTc.z<=0.)return o*nl;float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));vec2 b=(vW.xy-uTc.xy)/14.+.5;for(int i=0;i<${LN};i++){float t=.05+(float(i)+j)/${LN}.*min(T-.16,1.9);if(t>T-.14)break;vec2 k=b+uSd.xy*t/14.;if(min(k.x,k.y)<.01||max(k.x,k.y)>.99)break;float h=texture2D(uTop,k).r-(vW.z+uSd.z*t);if(h>.012&&h<1.1){o*=${'.72'};if(o<.05)return 0.;}}return o*nl;}
${PHONE ? `uniform sampler2D uNz;float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 k=texture2D(uNz,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).rg;return mix(k.x,k.y,f.z);}` : `float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`}
` + s.fragmentShader.replace('void main() {', 'void main() {\n' + (own || key == 'prop' ? '' : key == 'grass' ? 'if(uPit.z>0.&&uPit.z<.4&&abs(vW.x-uPit.x)<uPit.z+.02&&abs(vW.y-uPit.y)<uPit.w+.02&&vW.z<.4)discard;\n' : 'if(uPit.z>0.&&abs(vW.x-uPit.x)<uPit.z&&abs(vW.y-uPit.y)<uPit.w&&vW.z<.03&&vW.z>-.62)discard;\n') + 'if(uGo>0.){gone_=clamp(dot(vW,uGq.xyz)-uGq.w,0.,1.)*.6+n3(vW*30.)*.2+n3(vW*8.)*.2-uGo;if(gone_<0.)discard;}\nif(uCut>.01&&fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))<uCut)discard;')
      .replace('#include <opaque_fragment>', `${kind == 'glow' ? 'outgoingLight*=uGlow;' : ''}
float gloss=0.;${kind == 'face' ? 'outgoingLight+=diffuseColor.rgb*uGlow*vec3(.075,.028,.010);' : ''}${hair ? `if(vHd.w>.5){vec3 q=vHd.xyz;vec2 e=normalize(q.xy+1e-4);float s=n3(vec3(e*13.,q.z*7.)),s2=n3(vec3(e*34.,q.z*11.+5.));outgoingLight*=.74+.34*s+.24*s2;
vec3 c=normalize(q);float b=c.z*.86-c.y*.30-c.x*.18+(s-.5)*.16,k=smoothstep(.42,.60,b)*smoothstep(.86,.66,b);outgoingLight+=uGlow*(diffuseColor.rgb*.55+vec3(.060,.052,.056))*k*(.35+.9*s2)*(1.-.65*max(diffuseColor.r,diffuseColor.b));}
else if(vHd.w<-.5){vec3 v_=normalize(vViewPosition),l_=normalize((viewMatrix*vec4(-.35,-.45,.82,0.)).xyz);float s_=pow(max(dot(normal,normalize(l_+v_)),0.),38.),r_=pow(1.-max(dot(normal,v_),0.),2.);outgoingLight+=uGlow*(.34*smoothstep(.12,.75,s_)+.10*r_);}
else if(dot(vHd.xyz,vHd.xyz)>0.){vec3 q=vHd.xyz;float f=n3(q*vec3(17.,17.,6.)+3.)*.65+n3(q*vec3(40.,40.,15.))*.35;outgoingLight*=.90+.20*f;outgoingLight*=1.+.07*(n3(q*vec3(420.,420.,300.))-.5)*smoothstep(4.5,1.5,distance(vW,cameraPosition));}
` : ''}${kind == 'ink' ? 'outgoingLight*=mix(vec3(1.),uGlow,.6);' : `float nz=n3(vW*9.);vec3 li_=outgoingLight/max(diffuseColor.rgb,vec3(.015));${own ? '' : 'if(diffuseColor.g>diffuseColor.r*1.03&&diffuseColor.g>diffuseColor.b*1.3){float gv=n3(vW*vec3(.55,.8,.5))*.7+n3(vW*2.1)*.3;outgoingLight*=mix(vec3(.84,.94,.92),vec3(1.12,1.05,.86),smoothstep(.25,.78,gv));'+(key=='leaf'?'':'outgoingLight*=mix(vec3(1.),vW.y>7.6?vec3(1.12,.98,1.10):vW.z<1.15?vec3(1.95,.98,1.15)*(.90+.18*gv):vec3(1.),uDry);')+'}'}${kind == 'lit' && !own && !WIND[key] ? `
vec3 fn=normalize((vec4(normal,0.)*viewMatrix).xyz);float up=step(.6,abs(fn.z)),uw=smoothstep(.62,.90,abs(fn.z)),far_=smoothstep(15.,6.,distance(vW,cameraPosition));
float mx_=max(vColor.r,max(vColor.g,vColor.b)),mn_=min(vColor.r,min(vColor.g,vColor.b)),sat=1.-mn_/max(mx_,.004);
vec3 V_=normalize(cameraPosition-vW);if(dot(fn,V_)<0.)fn=-fn;
if(uw>0.&&V_.z>0.){vec2 tq=(vW.xy-uTc.xy)/14.+.5;if(uTc.z>0.&&min(tq.x,tq.y)>.02&&max(tq.x,tq.y)<.98){float oc=0.,ow=0.,ta=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
for(int i=0;i<${PHONE ? '10' : '20'};i++){${PHONE ? '' : 'if(uFine<.5&&i>=10)break;'}float k=sqrt((float(i)+.5)/${PHONE ? '10.' : '(uFine<.5?10.:20.)'}),g=ta+float(i)*2.39996,h=texture2D(uTop,tq+vec2(cos(g),sin(g))*k*.0082).r-vW.z,w=1.2-k;oc+=smoothstep(.006,.03,h)*smoothstep(1.9,1.0,h)*w;ow+=w;}
float ct=smoothstep(0.,.95,oc/ow);vec3 cd=mix(vec3(1.),vec3(.52,.47,.54),ct);
float nc=0.,nw=0.;for(int i=0;i<${LN};i++){float k=sqrt((float(i)+.5)/${LN}.),g=ta+float(i)*2.39996,h=texture2D(uTop,tq+vec2(cos(g),sin(g))*k*.0030).r-vW.z,w=1.25-k;nc+=smoothstep(.004,.016,h)*smoothstep(.9,.45,h)*w;nw+=w;}
float c2=smoothstep(.02,.62,nc/nw);cd*=mix(vec3(1.),vec3(.50,.43,.48),c2);ct=max(ct,c2);
if(uLp.w>0.){vec2 ld=uLp.xy-vW.xy;float ll=length(ld),sh=0.,j0=fract(ta*.7);for(int i=0;i<${PHONE ? 6 : 12};i++){float t=(float(i)+j0)/${PHONE ? 6 : 12}.*.34;if(ll-t<.15)break;float h=texture2D(uTop,tq+ld/ll*t/14.).r-vW.z,rz=(uLp.z-vW.z)*t/ll;sh=max(sh,smoothstep(.002,.022,h-rz)*smoothstep(.8,.5,h)*(1.-t/.36));}
sh*=uLp.w;cd*=mix(vec3(1.),vec3(.60,.50,.50),sh);ct=max(ct,sh);}
float mo=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));outgoingLight*=mix(vec3(1.),cd*mix(1.,.82/max(mo,.82),ct),uw);}}
if(vWl.x>.5){float hh=vW.z-vWl.y,c=abs(fn.x)>.5?vW.y:vW.x,fw=max(fwidth(c),fwidth(vW.z));outgoingLight*=mix(.84,1.,smoothstep(0.,1.0,hh))*mix(1.,.90,smoothstep(1.4,2.6,hh));
if(vWl.x>1.5){vec2 q=vec2(c/.39,hh/.19);q.x+=.5*mod(floor(q.y),2.);vec2 id=floor(q),f=abs(fract(q)-.5)*vec2(.39,.19);float d=min(.195-f.x,.095-f.y),j=smoothstep(.0062+fw,.0030,d),rnd_=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5),pit=n3(vW*vec3(95.))*smoothstep(.014,.004,fw);
outgoingLight*=(.955+.075*rnd_)*(1.-.24*j*smoothstep(.05,.01,fw))*(1.+.07*smoothstep(.013,.007,d)*(1.-j)*step(fract(q.y),.5))*(1.-.13*smoothstep(.60,.85,pit));
float pl=smoothstep(.60,.70,n3(vW*vec3(2.1,2.1,3.4))*.75+n3(vW*17.)*.25);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.86,.90,.93),pl*.75);outgoingLight*=mix(vec3(.80,.77,.74),vec3(1.),smoothstep(.0,.42,hh+n3(vW*5.)*.16));}
float wp=uRoom*step(vWl.x,1.5)*step(uTile,.01)*smoothstep(.014,.004,fw);if(wp>.01){outgoingLight*=1.+wp*.034*(smoothstep(.25,.75,abs(fract(c/.106)-.5)*2.)-.5);vec2 q=vec2(c/.212,hh/.24);q.x+=.5*mod(floor(q.y),2.);vec2 f=(fract(q)-.5)*vec2(.212,.24);float r=length(f),a=atan(f.x,f.y),pe=smoothstep(fw,-fw,r-.017*(.60+.40*cos(a*5.)))*smoothstep(-fw,fw,r-.0035);vec2 l=vec2(abs(f.x-.004)-.011,f.y+.030);pe=max(pe,.7*smoothstep(fw,-fw,length(l*vec2(1.,1.7)+vec2(0.,l.x*.8))-.0085));pe=max(pe,.6*smoothstep(fw,-fw,abs(f.x-.002)-.0012)*step(f.y,-.012)*step(-.052,f.y));outgoingLight*=mix(vec3(1.),vec3(.90,.845,.83),pe*wp);}}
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
gloss=up*step(.5,fn.z)*(wd*.55*(.75+.4*gr_)+(1.-wd)*uTile);` : ''}${own && kind != 'glow' ? 'vec3 nv=normalize(vViewPosition);float fr=1.-clamp(dot(nv,normal),0.,1.),rm=pow(fr,3.);outgoingLight+=outgoingLight*uGlow*rm*.62*smoothstep(-.1,.7,normal.y);\n#if NUM_DIR_LIGHTS>0\nvec3 Lv=directionalLights[0].direction;outgoingLight+=directionalLights[0].color*(diffuseColor.rgb*.6+.05)*pow(fr,2.4)*smoothstep(-.35,.65,dot(normal,Lv))*.62;\n#endif\n' : ''}
${kind == 'lit' && !own && key != 'leaf' ? `if(uDry>.01&&vW.z<1.7&&vW.y<7.6){float upw=${key == 'grass' ? '1.' : 'smoothstep(.42,.80,(vec4(normal,0.)*viewMatrix).z)'};
float sq=n3(vec3(vW.xy*.85,3.))*.46+n3(vec3(vW.xy*3.1,7.))*.30+n3(vec3(vW.xy*11.,1.))*.16+n3(vec3(vW.xy*46.,5.))*.08+smoothstep(.15,.6,vW.z)*.035;
if(uSw.w>.5){vec2 r_=normalize(uSw.xy-vec2(0.,.9)),p_=vW.xy-uSw.xy;float d_=length(vec2(dot(p_,vec2(-r_.y,r_.x))/.40,dot(p_,r_)/.24)),e_=(n3(vec3(vW.xy*9.,2.))-.5)*.5;sq+=.30*exp(-d_*d_*.5);sq-=uSw.z*smoothstep(1.15,.60,d_+e_);sq+=uSw.z*.14*smoothstep(.95,1.15,d_+e_)*smoothstep(1.5,1.2,d_+e_);}
float sn_=smoothstep(.485,.60,sq)*upw*uDry,rim_=sn_*(1.-smoothstep(.60,.70,sq));
outgoingLight=mix(outgoingLight,li_*mix(vec3(.80,.84,.92),vec3(.60,.67,.80),rim_*.8)*(.95+.09*n3(vec3(vW.xy*60.,4.))),sn_*${key == 'grass' ? '(.88-.80*smoothstep(.15,.85,vTip+.3*(n3(vW*40.)-.5)))' : '.96'});}` : ''}
${kind == 'glow' ? '' : 'if(uRoom>.01&&uSc_.r>.004)outgoingLight+=diffuseColor.rgb*uSc_*uRoom*shine(normalize((vec4(normal,0.)*viewMatrix).xyz));'}
if(uAll<.999){float on=uAll,ed=n3(vW*4.)*.45+nz*.12;for(int i=0;i<24;i++){vec3 q=vW-uB[i].xyz;float w=max(uB[i].w-ed,0.);if(dot(q,q)<w*w){on=1.;break;}}outgoingLight=mix(uPaper*mix(vec3(1.),uGlow,.8),outgoingLight,on);}`}
if(gone_<.05)outgoingLight=mix(vec3(.62,.36,.13)*uGlow,outgoingLight,.25+gone_*15.);
#include <opaque_fragment>
gl_FragColor.a=1.-gloss*uAll;`);
    if (PHONE && !gone) {
      for (const [b, c] of TRIM.cut) if (!(TRIM.on & b)) s.fragmentShader = s.fragmentShader.replace(c, 'if(false)');
      s.fragmentShader = s.fragmentShader.replace(/if\(uGo>0\..*?\n/, '\n'); if (!(TRIM.on & 1)) s.fragmentShader = s.fragmentShader.replace(/if\(uPit.*?discard;/, ''); if (!cut) s.fragmentShader = s.fragmentShader.replace(/if\(uCut.*?discard;/, '');      // discard 는 글자만 남아 있어도 가려진 면까지 다 칠하게 됨
    }
  };
  m.customProgramCacheKey = () => kind + (own ? 1 : 0) + (WIND[key] || key == 'prop' ? key : '') + (PHONE ? gone ? 'g' : TRIM.on + (cut ? 'c' : '') : ''); m.userData = { again: g => mat(kind, own, cut, key, g) };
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
      const u = clamp((P[i + 2] - 1.12) / .12, 0, 1); P[i] *= 1 - .3 * u; P[i + 1] -= .035 * u * clamp((P[i + 1] + .06) / .10, 0, 1);      // 숙일 때 뒤통수 밖으로 나오지 않게 위쪽을 좁히고 앞으로 당김
      if (P[i + 2] > 1.17) P[i + 2] += (P[i + 2] - 1.17) * .9;
    }
    return 1;
  }
}
/** 손가락 마디. 블렌더에서 온 손은 뼈가 하나뿐이라, 읽을 때 엄지 두 마디와 네 손가락 두 마디씩을 자리로 나눠 줌. 손 모형은 남녀 두 가지뿐이고 자리는 모두 같음 */
const st_ = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const FLEN = [.056, .064, .060, .046], FY = (i, k) => -.099 + (-.0315 + .0215 * i) * k;
const FB = k => [[.322, -.134, .616], [.313, -.161, .577], ...FLEN.map((l, i) => [.328, FY(i, k), .563]), ...FLEN.map((l, i) => [.326, FY(i, k) + (i - 1.5) * .0044, .56 - l * k * .45])];   // 마디가 꺾이는 자리: 엄지 둘, 첫 마디 넷, 둘째 마디 넷
function fingers_(P, I, W, h, ink) {
  const bones = h.bones;
  const id = bones.map(b => b[0]), nb = bones.length, H = ['L', 'R'].map(s => [id.indexOf('hand.' + s), id.indexOf('fing.' + s)]), n = P.length / 3, mine = []; let top = -9;
  for (let v = 0; v < n; v++) for (let s = 0; s < 2; s++) { let w = 0; for (let j = 0; j < 4; j++) if (H[s].includes(I[v * 4 + j])) w += W[v * 4 + j]; if (w > 200) { mine.push([v, s]); top = Math.max(top, P[v * 3 + 1]); } }
  if (ink && h.fw?.length == mine.length) { mine.forEach(([v], j) => { for (let c = 0; c < 4; c++) { I[v * 4 + c] = h.fw[j][c]; W[v * 4 + c] = h.fw[j][c + 4]; } }); return h.hk; }   // 테두리는 살과 점의 차례가 같음. 같은 값으로 움직여야 선이 살을 뚫지 않음
  if (!mine.length) return h.hk;
  const k = top > (ink ? -.048 : -.051) ? 1 : .9;
  for (const [v, s] of mine) {
    const x = Math.abs(P[v * 3]), y = P[v * 3 + 1], z = P[v * 3 + 2]; if (z > .628) continue;
    const base = nb + s * 10, q = clamp((.622 - z) / .066, 0, 1), ty = q < .36 ? lerp(-.129, -.151, q / .36) : lerp(-.151, -.1625, Math.min(1, (q - .36) / .36)), tx = lerp(.324, .310, q), d = Math.hypot(x - tx, y - ty), m = z < .5435 ? 0 : 1 - st_(z < .562 ? .0105 : .0125, z < .562 ? .0145 : .0195, d), out = [];
    if (m > .02) { const a = (1 - st_(.597, .618, z)) * m, b = 1 - st_(.569, .585, z); out.push([H[s][0], 1 - a], [base, a * (1 - b)], [base + 1, a * b]); }
    else {
      const c = clamp((.578 - z) / .018, 0, 1) + clamp((.56 - z) / .028, 0, 1) + clamp((.532 - z) / .022, 0, 1), f = clamp(1.5 + (y + .099 - .00075 * k) / (.0215 * k + .0022 * c), 0, 3), i = Math.min(2, Math.floor(f)), u = st_(.38, .62, f - i), a = 1 - st_(.553, .573, z);
      out.push([H[s][0], 1 - a]); for (const [g, w] of [[i, 1 - u], [i + 1, u]]) { const zb = .56 - FLEN[g] * k * .45, b = 1 - st_(zb - .008, zb + .008, z); out.push([base + 2 + g, a * w * (1 - b)], [base + 6 + g, a * w * b]); }
    }
    out.sort((a, b) => b[1] - a[1]); for (let j = 0; j < 4; j++) { const o = out[j] || [0, 0]; I[v * 4 + j] = o[0]; W[v * 4 + j] = Math.round(o[1] * 255); }
  }
  h.fw = mine.map(([v]) => [...I.subarray(v * 4, v * 4 + 4), ...W.subarray(v * 4, v * 4 + 4)]);
  return k;
}
/** 손 모양. a 첫 마디, b 둘째 마디(검지 기준), c 새끼손가락 쪽으로 갈수록 더 굽는 정도, t 엄지 [벌림, 손바닥 쪽으로], u 엄지 끝마디 */
const GRIP = {
  rest: { a: 16, b: 24, c: 5, t: [12, 14], u: 14 }, walk: { a: 28, b: 38, c: 5, t: [22, 24], u: 22 }, flat: { a: 1, b: 4, c: 0, t: [-6, 0], u: 4 }, soft: { a: 12, b: 15, c: 3, t: [4, 10], u: 12, s: 2 },
  fist: { a: 76, b: 92, c: 2, d: 52, t: [58, 40], u: 48 }, ring: { a: 48, b: 66, c: 5, t: [44, 46], u: 34 }, knee: { a: 9, b: 15, c: 2, t: [-2, 8], u: 10, s: 3 }, cup: { a: 24, b: 30, c: 3, t: [14, 30], u: 22, s: 2 }, book: { a: 7, b: 10, c: 1, t: [14, 52], u: 14 }, pinch: { a: 50, b: 34, c: 7, d: 14, t: [40, 46], u: 18 },
  join: { a: 0, b: 1, c: 0, d: 0, t: [16, -4], u: 0 }, over: { a: 16, b: 14, c: 1, t: [26, 10], u: 10 }, under: { a: 20, b: 18, c: 1, t: [34, 8], u: 14 },
  wrap: { a: 26, b: 34, c: 2, t: [18, 10], u: 16 }, let1: { a: 26, b: 34, c: 2, t: [-8, -4], u: 2 }, let2: { a: 2, b: 5, c: 1, t: [-8, -4], u: 2 },      // 손을 감쌈, 엄지부터 풀고, 손가락을 폄
};
/** 테두리의 색: 가장 가까운 겉면의 색을 눌러서 씀. 흰 벽에는 옅은 선, 짙은 옷에는 짙은 선이 그려짐 */
const LINE_ = c => [c[0] * .20 + .030, c[1] * .17 + .015, c[2] * .16 + .010];
function tint_(parts) {
  const man = parts.some(q => q.g.attributes.skinIndex), H = man ? .012 : .02, key = (x, y, z) => ((x + 900) * 2048 + y + 900) * 1024 + z + 200, M = new Map(), S = [];
  for (const { g, k } of parts) if (k != 'ink') { const p = g.attributes.position.array, c = g.attributes.color, w = k == 'plaid' ? [.45, .17, .04] : null; for (let i = 0; i < p.length; i += 3) { const q = key(Math.round(p[i] / H), Math.round(p[i + 1] / H), Math.round(p[i + 2] / H)), a = M.get(q), v = i / 3, e = [p[i], p[i + 1], p[i + 2], ...(w || [c.getX(v), c.getY(v), c.getZ(v)])]; if (!a) M.set(q, [e]); else if (a.length < (man ? 60 : 12)) a.push(e); } }
  for (const { g, k } of parts) if (k == 'ink') {
    const p = g.attributes.position.array, C = new Float32Array(p.length);
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i], y = p[i + 1], z = p[i + 2], X = Math.round(x / H), Y = Math.round(y / H), Z = Math.round(z / H); let b = null, d = 1e9;
      const see = q => { const a = M.get(q); if (a) for (const e of a) { const r = (e[0] - x) ** 2 + (e[1] - y) ** 2 + (e[2] - z) ** 2; if (r < d) { d = r; b = e; } } };
      see(key(X, Y, Z)); if (d > 1e-4) for (let a = -1; a < 2; a++) for (let e = -1; e < 2; e++) for (let f = -1; f < 2; f++) if (a || e || f) see(key(X + a, Y + e, Z + f));
      if (b) { C.set(LINE_([b[3], b[4], b[5]]), i); if (d < 1.5e-4) { p[i] += (b[0] - x) * .42; p[i + 1] += (b[1] - y) * .42; p[i + 2] += (b[2] - z) * .42; } }      // 선은 겉면 쪽으로 당겨 가늘게
    }
    g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  }
  return parts;
}
/** 같은 자리에서 만나는 면의 방향을 고름. 완만하게 이어진 면만 섞으므로 상자의 모서리는 그대로 남음 */
function round_(parts) {
  for (const { g, k } of parts) if (k == 'lit') {
    const p = g.attributes.position.array, N = g.attributes.normal, n = p.length / 3, M = new Map(), V = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { V[i * 3] = N.getX(i); V[i * 3 + 1] = N.getY(i); V[i * 3 + 2] = N.getZ(i); const q = Math.round(p[i * 3] * 2e3) * 4e9 + Math.round(p[i * 3 + 1] * 2e3) * 6e4 + Math.round(p[i * 3 + 2] * 2e3); const a = M.get(q); a ? a.push(i) : M.set(q, [i]); }
    const O = V.slice(); for (const L of M.values()) if (L.length > 1) for (const i of L) { let x = 0, y = 0, z = 0; for (const j of L) if (V[i * 3] * V[j * 3] + V[i * 3 + 1] * V[j * 3 + 1] + V[i * 3 + 2] * V[j * 3 + 2] > .60) { x += V[j * 3]; y += V[j * 3 + 1]; z += V[j * 3 + 2]; } const l = Math.hypot(x, y, z) || 1; O[i * 3] = x / l; O[i * 3 + 1] = y / l; O[i * 3 + 2] = z / l; }
    g.setAttribute('normal', new THREE.BufferAttribute(O, 3));
  }
  return parts;
}
/** 넓은 벽면을 찾아 적어 둠(wl: 벽이면 1, 벽의 아랫단 높이). 셰이더가 벽지 무늬와 위아래 명암을 그림 */
function wall_(name, parts) {
  const tile = name == 'w_bam', shop = name == 'w_house';      // 욕실(x 1.5 오른쪽)은 타일이라 벽지 무늬를 넣지 않음. 옛집의 공장(x 2.7 오른쪽)은 칠한 블록 벽(2)
  if (name.startsWith('w_')) for (const { g, k } of parts) if (k == 'lit') {
    const p = g.attributes.position.array, c = g.attributes.color, x = g.index.array, W = new Float32Array(p.length / 3 * 2), M = new Map();
    for (let t = 0; t < x.length; t += 3) { const [a, b, d] = [x[t] * 3, x[t + 1] * 3, x[t + 2] * 3], ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[a], vy = p[d + 1] - p[a + 1], vz = p[d + 2] - p[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (l < .004 || Math.abs(nz) > l * .02) continue; const ax = Math.abs(nx) > l * .999 ? 0 : Math.abs(ny) > l * .999 ? 1 : -1; if (ax < 0) continue; const v = x[t], r = c.getX(v), G = c.getY(v), B = c.getZ(v); if (r > B * 2.6 || Math.max(r, G, B) < .22) continue; const q = [ax, Math.sign(ax ? ny : nx), Math.round(p[a + ax] * 100), Math.round(r * 60), Math.round(B * 60)].join(), o = M.get(q) || M.set(q, { a: 0, lo: 9, hi: -9, t: [] }).get(q); o.a += l / 2; o.t.push(t); for (const i of [a, b, d]) { o.lo = Math.min(o.lo, p[i + 2]); o.hi = Math.max(o.hi, p[i + 2]); } }
    for (const o of M.values()) if (o.a > 1.9 && o.hi - o.lo > 1.5) for (const t of o.t) if (!tile || (p[x[t] * 3] + p[x[t + 1] * 3] + p[x[t + 2] * 3]) / 3 < 1.52) for (let j = 0; j < 3; j++) { W[x[t + j] * 2] = shop && (p[x[t] * 3] + p[x[t + 1] * 3] + p[x[t + 2] * 3]) / 3 > 2.715 ? 2 : 1; W[x[t + j] * 2 + 1] = o.lo; }
    g.setAttribute('wl', new THREE.BufferAttribute(W, 2));
  }
  return parts;
}
/** 머리카락 자리에 머리 가운데에서 잰 좌표를 적어 둠. 결과 윤기는 셰이더가 그림 */
function hair_(R, parts) {
  const h = R.h.bones?.findIndex(b => b[0] == 'head') ?? -1; if (h < 0) return parts;
  for (const { g, k } of parts) if ((k == 'lit' || k == 'plaid') && g.attributes.skinIndex) {
    if (g.userData.soft) { g.setAttribute('hd', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 4), 4)); continue; }      // 뭉게 파마는 결을 모양에 새겨 두었음
    const p = g.attributes.position.array, I = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, n = p.length / 3, D = new Float32Array(n * 4).map((_, i) => i % 4 < 3 ? p[(i >> 2) * 3 + i % 4] : 0), lo = [9, 9, 9], hi = [-9, -9, -9], on = [];
    for (let i = 0; i < n; i++) { let w = 0; for (let j = 0; j < 4; j++) if (I[i * 4 + j] == h) w += W[i * 4 + j]; if (w > 200) { on.push(i); for (let c = 0; c < 3; c++) { lo[c] = Math.min(lo[c], p[i * 3 + c]); hi[c] = Math.max(hi[c], p[i * 3 + c]); } } }
    const m = lo.map((v, c) => (v + hi[c]) / 2), s = 2 / Math.max(.01, hi[0] - lo[0]); m[2] = hi[2] - 1 / s;
    for (const i of on) { for (let c = 0; c < 3; c++) D[i * 4 + c] = (p[i * 3 + c] - m[c]) * s; D[i * 4 + 3] = 1; }
    if (on.length > 9000) for (const o of WEAR.lumps(g)) { const w = o.hi.map((x, c) => x - o.lo[c]); if (o.n == 168 && o.lo[2] > 1.19 && Math.max(...w) < .10) for (const i of o.v) for (let c = 0; c < 3; c++) D[i * 4 + c] = (p[i * 3 + c] - (o.lo[c] + o.hi[c]) / 2) / w[c] * 2 * (c == 2 ? 1 : .9) + (c == 2 ? .1 : 0); }      // 파마는 말린 컬마다 윤기가 돎
    g.setAttribute('hd', new THREE.BufferAttribute(D, 4));
  }
  return parts;
}
/** 같은 모형에 때맞춘 옷을 입힌 사람. 87 은 1987년 여름, 06 은 2006년 봄, 14 는 2014년 추석 무렵. 파일은 그대로 쓰고 옷과 머리만 wear.js 가 다시 지음 */
const VARY = { kid87: 'kid', bro87: 'bro', mom87: 'mom', dad87: 'dad', mom14: 'oldmom', dad14: 'olddad', mom06: 'mom', dad06: 'dad', mom10: 'oldmom', dad10: 'olddad', hn73: 'hn', momsick: 'oldmom', dadthin: 'olddad', nuicu: 'nu', dricu: 'dr' };
/** 옷을 지으면 받은 자료를 고쳐 쓰므로, 다시 지을 사람은 처음 것을 남겨 둠 */
function rawOf_(n) { const v = VARY[n.slice(2)]; if (n[1] != '_' || n[0] != 'p' || !v) return RAW[n]; const o = RAW['p_' + v]; return RAW[n] ??= o && (LINES_[n.slice(2)] ? lines_(o, RAW['p_' + LINES_[n.slice(2)]], n) : { h: { ...o.h, name: n }, b: (o.b0 || o.b).slice(0) }); }
/** 2006년의 두 분: 1997년 얼굴에 나이 든 얼굴의 선 묶음을 이어 붙임. 어느 주름을 남길지는 wear.js 가 고름 */
const LINES_ = { mom06: 'oldmom', dad06: 'olddad' };
function lines_(o, q, name) {
  const a = o.b0 || o.b, c = q.b0 || q.b, n = a.byteLength + 7 & ~7, b = new Uint8Array(n + c.byteLength), up = m => m && [m[0], m[1] + n, m[2] + n]; b.set(new Uint8Array(a)); b.set(new Uint8Array(c), n);
  return { h: { ...o.h, name, parts: [...o.h.parts, ...q.h.parts.filter(p => p.k == 'glow').map(p => ({ ...p, p: p.p + n, n: p.n + n, c: p.c + n, t: p.t + n, bi: p.bi + n, bw: p.bw + n, shut: up(p.shut), smile: up(p.smile), add: 1 }))] }, b: b.buffer };
}
/** 2026년 가을의 아버지: 같은 모형의 몸통과 팔다리, 뺨을 조금 좁힘. 뼈도 같은 만큼 옮김 */
function slim_(R) {
  const f = (x, y, z) => { const w = 1 - clamp((z - 1.08) / .10, 0, 1), c = Math.exp(-(((z - 1.255) / .045) ** 2)); return [x * (1 - .13 * w - .055 * c), y * (1 - .13 * w), z]; };
  for (const { g } of R.geo) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) [p[i], p[i + 1]] = f(p[i], p[i + 1], p[i + 2]); }
  if (R.palm) R.palm.slim = .87; R.h.bones = R.h.bones.map(b => [b[0], f(...b[1]), f(...b[2]), ...b.slice(3)]); if (R.trim) R.trim = Object.fromEntries(Object.entries(R.trim).map(([k, v]) => [k, f(...v)])); return R.geo;
}
const ICU_ = {};
function geos(name) {
  if (name == 'p_dadthin' && !rawOf_(name).slim) { const R = rawOf_(name); R.slim = 1; geos(name); return slim_(R); }
  if (name == 'w_icu') return ICU_.g ??= wall_(name, carve(name, SHOES.get(...SHOES.ITEM[name], 1).map(({ g, k }) => { if (!g.attributes.normal) g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); return { g, k }; })));      // 코드로 지은 방: 벽에 창을 뚫음
  if (SHOES.ITEM[name]) return SHOES.get(...SHOES.ITEM[name], 1);
  const R = rawOf_(name.split('__')[0]);      // i_form2__gyul 처럼 적으면 모양은 같고 입힌 그림만 다름
  if (!R) throw Error('모양 없음: ' + name); if (!R.geo && Object.values(VARY).includes(name.slice(2))) R.b0 ??= R.b.slice(0);
  const lip = R.h.parts.find(p => p.smile), head = R.h.bones?.findIndex(b => b[0] == 'head'); let chin = null;
  if (lip && !R.geo) { chin = 9; const q = new Uint16Array(R.b, lip.p, lip.nv * 3); for (const i of new Uint32Array(R.b, lip.smile[1], lip.smile[0])) chin = Math.min(chin, lip.lo[2] + q[i * 3 + 2] / 65535 * lip.s[2]); }
  return R.geo ??= wall_(name, SALIM.clear(name.split('__')[0], hair_(R, WEAR.dress(R, HANDS.bare(R, SHOES.bare(R, tint_(round_(bare(name.split('__')[0], carve(name, R.h.parts.map(p => {
    const g = new THREE.BufferGeometry(), n = p.nv, q = new Uint16Array(R.b, p.p, n * 3), P = new Float32Array(n * 3), c8 = new Uint8Array(R.b, p.c, n * 3), C = new Uint16Array(n * 3);
    for (let i = 0; i < n * 3; i++) { P[i] = p.lo[i % 3] + q[i] / 65535 * p.s[i % 3]; C[i] = LIN[c8[i]]; }
    const at = (k, a, s, nr) => g.setAttribute(k, new THREE.BufferAttribute(a, s, nr));
    if (R.h.bones && /face|ink/.test(p.k)) neck_(P, C, p.k == 'face');
    at('position', P, 3); at('normal', new Int8Array(R.b, p.n, n * 3), 3, true); at('color', C, 3, true);
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(R.b, p.t, p.nt), 1));
    if (p.uv !== undefined) at('uv', new Float32Array(R.b, p.uv, n * 2), 2);
    if (p.bi !== undefined) { at('skinIndex', new Uint8Array(R.b, p.bi, n * 4), 4); const W = new Uint8Array(R.b, p.bw, n * 4); if (R.h.bones) R.h.hk = fingers_(P, g.attributes.skinIndex.array, W, R.h, p.k == 'ink'); if (chin !== null) stiff_(P, g.attributes.skinIndex.array, W, head, chin); for (let i = 0; i < n * 4; i += 4) W[i] += 255 - W[i] - W[i + 1] - W[i + 2] - W[i + 3]; at('skinWeight', W, 4, true); }   // 반올림으로 합이 1을 벗어나면 선이 살을 뚫고 나옴
    if (p.shut || p.smile) {
      g.morphTargetsRelative = true;
      g.morphAttributes.position = ['shut', 'smile'].map(k => { const a = new Float32Array(n * 3); if (p[k]) { const [m, i, d] = p[k], I = new Uint32Array(R.b, i, m), D = new Float32Array(R.b, d, m * 3); for (let j = 0; j < m; j++) a.set(D.subarray(j * 3, j * 3 + 3), I[j] * 3); } return new THREE.BufferAttribute(a, 3); });
    }
    if (p.add) g.userData.add = 1; return { g, k: p.k };
  })))))))))));
}
/** 국과 찻상의 김. 방의 빛깔에 물들지 않음 */
const STEAM_ = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .42, depthWrite: false });
function model(name, own = false, cut = null, key = '') {
  const o = new THREE.Group(); o.name = name; if (!own && !key && name.startsWith('i_') && !name.startsWith('i_hand_')) key = 'prop';      // 둥근 손은 뒷면으로만 그림자를 지워야 제 몸에 얼룩이 안 짐
  for (const { g, k } of geos(name)) {
    if (own && k == 'lit' && !g.attributes.hd) g.setAttribute('hd', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 4), 4));      // 없으면 머리카락으로 그려짐
    const m = new THREE.Mesh(g, k == 'glow' && /^i_(soup|sangcha)$/.test(name) ? STEAM_ : mat(k, own, cut, key));
    m.castShadow = k != 'ink' && k != 'glow' && !g.userData.thin; m.receiveShadow = k != 'ink' && k != 'glow';
    o.add(m);
  }
  return dress(o, name);
}
// ---------- 모양에 붙이는 사진과 글씨 ----------
const TEX = {};
const texOf = (key, src) => TEX[key] ??= (() => { const t = new THREE.Texture(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; })();
/** 글씨를 그린 그림. draw(x, W, H): 2D 붓과 크기 */
/** 민원실 창구의 번호판. 부르면 바뀜 */
const numb_ = (x, t, c) => { x.fillStyle = '#20262c'; x.fillRect(0, 0, 310, 150); word_(x, t, 155, 80, 290, 116, c, 'center', 700); };
const callNo = t => { const T = TEX.num1; if (!T) return; numb_(T.image.getContext('2d'), t, '#ffb45a'); T.needsUpdate = true; };
const board = (key, W, H, draw) => TEX[key] || texOf(key, (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; WF_ = BFONT[key] || ''; const x = c.getContext('2d'); draw(x, W, H); WF_ = ''; BAFTER[key]?.(x, W, H); return c; })());
/** 안내판마다 쓰는 간판 글꼴과, 다 그린 뒤에 더하는 테두리와 빛 (sign.js) */
let WF_ = ''; const BFONT = Object.fromEntries('floors way minwon hush rooms burn fl7 ward price gate pole'.split(' ').map(k => [k, '"DoHyeon",'])), BAFTER = { floors: (x, W, H) => PRT.panel(x, W, H), way: (x, W, H) => PRT.panel(x, W, H), minwon: (x, W, H) => PRT.panel(x, W, H, H * .05), hush: (x, W, H) => PRT.panel(x, W, H), price: (x, W, H) => PRT.panel(x, W, H, 14) };
const SANS = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Hiragino Sans","PingFang TC","Microsoft JhengHei","Thonburi","Leelawadee UI","Noto Thai",sans-serif';
/** 칸에 맞게 글자를 줄여서 씀 */
function word_(x, t, X, Y, w, size, col, al = 'center', wt = 500, ff = WF_) { t = tr(t); if (/DoHyeon|Jua|YeonSung|BlackHan/.test(ff)) wt = 400; x.fillStyle = col; x.textAlign = al; x.textBaseline = 'middle'; let k = size; do x.font = `${wt} ${k}px ${ff}${SANS}`; while (x.measureText(t).width > w && (k -= 2) > 8); x.fillText(t, X, Y); }
const plate_ = (k, t, W, H, bg = '#46536b', col = '#fff') => board('pl_' + k, W, H, x => PRT.plate(x, t, W, H, bg, col));
/** 세로로 읽는 글. 한글이 아니면 눕혀서 적음 */
function vert_(x, t, X, y0, y1, size, col, wt = 500, ff = WF_) { t = tr(t); if (/[가-힣\u3040-\u9fff]/.test(t)) { const L = [...t.trim()], w = L.map(c => /\s/.test(c) ? .5 : 1), n = w.reduce((p, q) => p + q, 0), d = Math.min(size * 1.12, (y1 - y0) / n); let a = (y0 + y1) / 2 - d * n / 2; L.forEach((c, i) => { if (w[i] == 1) word_(x, c, X, a + d / 2, size * 1.3, Math.min(size, d * .92), col, 'center', wt, ff); a += d * w[i]; }); } else { x.save(); x.translate(X, (y0 + y1) / 2); x.rotate(Math.PI / 2); word_(x, t, 0, 0, y1 - y0, size, col, 'center', wt); x.restore(); } }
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
    PRICE.map(q => [q[0], q[2]]).forEach(([n, v], i) => { const y = 121 + i * 43; word_(x, n, 40, y, 520, 33, '#3f2c22', 'left'); word_(x, v.toLocaleString('en-US'), 864, y, 300, 33, '#8a4a3c', 'right'); x.fillStyle = '#d9d2c0'; x.fillRect(30, y + 21, 844, 2); });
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
    const post = (k, c, t, ...L) => board('post' + k, 340, 460, x => { x.fillStyle = c; x.fillRect(0, 0, 340, 460); x.fillStyle = '#5f8a70'; x.fillRect(0, 0, 340, 14); word_(x, t, 170, 74, 300, 56, '#1f2b24', 'center', 400, '"DoHyeon",'); L.forEach((q, i) => { x.fillStyle = '#5f8a7033'; x.fillRect(22, 132 + i * 76, 296, 60); x.fillStyle = '#4f7a60'; x.fillRect(22, 132 + i * 76, 8, 60); word_(x, q, 174, 165 + i * 76, 270, 38, '#1f1510', 'center', 400, '"DoHyeon",'); }); });
    const num = (k, t, c) => board('num' + k, 310, 150, x => numb_(x, t, c));
    return [[-.1, 1.533, 1.82, .60, .28, num(1, '28', '#ffb45a'), 1], [1.95, 1.533, 1.82, .60, .28, num(2, '27', '#8fd0a0'), 1], [.9, 1.563, 2.14, 1.98, .19, board('minwon', 1584, 152, x => { x.fillStyle = '#5f8a70'; x.fillRect(0, 0, 1584, 152); word_(x, '가족관계 신고 · 민원', 792, 80, 1500, 92, '#fff', 'center', 600); })],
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
  i_wp: () => [[0, -.0095, .083, .080, .120, board('wp' + RT_(), 320, 480, x => { x.fillStyle = '#f4f8f8'; x.fillRect(0, 0, 320, 480); vert_(x, ['故 한정임', '故 한정임 연화심', '故 집사 한정임', '故 한정임 안젤라', '故 한정임', '故 한정임 은선'][RT_()], 160, 40, 440, 74, '#2b2a30', 600); vert_(x, '1953년 태어남', 262, 70, 410, 30, '#5a5a60'); vert_(x, '2025. 10. 18.', 58, 70, 410, 30, '#5a5a60'); })]],
  i_myflat: () => [[0, 0, .026, .41, 1.62, board('myflat', 206, 816, x => { x.fillStyle = '#a8352f'; x.fillRect(0, 0, 206, 816); [...'孺人淸州韓氏之柩'].forEach((c, i) => word_(x, c, 103, 60 + i * 99, 190, 86, '#fbf7ea', 'center', 600)); })]],
  i_nameplate: () => [[0, -.0068, 0, .094, .144, board('np' + RT_(), 376, 576, x => { x.fillStyle = '#e6d3a8'; x.fillRect(0, 0, 376, 576); vert_(x, NAME_(), 188, 70, 506, 104, '#4a3324', 600); vert_(x, '1953년 태어남', 306, 80, 496, 36, '#6b5240'); vert_(x, '2025. 10. 18.', 70, 80, 496, 36, '#6b5240'); })]],
  i_myeong: () => [[0, -.012, 1.14, .30, 1.36, board('myeong', 180, 816, x => { x.fillStyle = '#a8352f'; x.fillRect(0, 0, 180, 816); [...'孺人淸州韓氏之柩'].forEach((c, i) => word_(x, c, 90, 60 + i * 99, 170, 82, '#fbf7ea', 'center', 600)); })]],
  i_stone: () => [[0, -.0665, .55, .32, .72, board('stone' + RT_(), 320, 720, x => { x.fillStyle = '#4a4d52'; x.fillRect(0, 0, 320, 720); vert_(x, ['한정임의 묘', '한정임 연화심의 묘', '집사 한정임의 묘', '한정임 안젤라의 묘', '한정임의 묘', '한정임 은선의 묘'][RT_()], 160, 60, 660, 92, '#f1eee2', 600); vert_(x, '1953년 태어남', 262, 120, 600, 34, '#d3d0c6'); vert_(x, '2025. 10. 18.', 58, 120, 600, 34, '#d3d0c6'); })]],
};
/** 천주교식을 골랐으면 이름 뒤에 세례명을 붙임 */
const RT_ = () => typeof J == 'function' ? J().rite : 4, CA_ = () => RT_() == 3 ? 'ca' : '';
/** 고른 종교에 따라 어머니의 이름을 적는 방식. 번호는 RITE7 과 같음 */
const NAME_ = () => ['한정임', '한정임 연화심', '집사 한정임', '한정임 안젤라', '한정임', '한정임 은선'][RT_()];
const dressMat = {}, GOODS = {};     // 진열된 물건은 goods.js
function dress(o, name) {
  if (name.startsWith('w_')) { const L = littlePanes(name); if (L.length) o.add(panes(L)); }
  if (SIGN[name]) for (const [x, y, z, w, h, t, lit, yaw] of pieces(o, SIGN[name]())) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), dressMat[t.uuid] ??= lit ? new THREE.MeshBasicMaterial({ map: t, color: '#d8d8d8' }) : new THREE.MeshToonMaterial({ map: t, gradientMap: SOFT, polygonOffset: true, polygonOffsetFactor: -1 })); m.rotation.x = Math.PI / 2; if (yaw) m.rotation.set(Math.PI / 2, yaw, 0); m.position.set(x, y, z); m.receiveShadow = !lit; o.add(m); }
  if (GOODS[name]) stock(o, name);
  CLOCK.fit(o, name); CAL.fit(o, name);
  return o;
}
async function load(names, tick) {
  await FONTS_; let n = 0; names = [...new Set(names.map(f => f.split('__')[0]))].filter(f => !RAW[f]);
  return Promise.all(names.map(f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `data/${f}.js`; s.onload = () => { tick?.(++n / names.length); s.remove(); ok(); }; s.onerror = () => no(Error('파일 없음: ' + f)); document.head.append(s); })));
}

// ---------- 화면, 빛 ----------
const cv = document.getElementById('cv');
const gl = new THREE.WebGLRenderer({ canvas: cv, antialias: !PHONE, powerPreference: 'high-performance' });
gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 16 / 9, .1, 90);
scene.background = new THREE.Color('#f6efe0'); scene.fog = new THREE.Fog('#f6efe0', 17, 56);
const sun = new THREE.DirectionalLight('#fff', 2.4), ambient = new THREE.HemisphereLight('#fff', '#fff', 1.6);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 2.4; sun.shadow.bias = -.00022; sun.shadow.normalBias = .009;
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
/** 방 안에서 달라지는 빛. 천장에서 내려오는 빛은 덜 물들이고, 때의 색은 창으로 드는 빛(w)이 맡음. d: 해가 있는 쪽 */
const ROOM = {
  day: { si: 2.0, am: '#bdb2c6', w: '#ffe2ae', wi: 1.15, d: [-.34, .78, .72] }, spring: { si: 2.0, w: '#ffe8c0', wi: 1.0, d: [.36, .78, .74] }, home: { sun: '#ffe3c0', si: 1.72, am: '#bfb2c0', ai: 1.75, w: '#ffd38e', wi: 1.25, d: [-.40, .78, .66] },
  dusk: { sun: '#ffd8ba', si: 1.30, am: '#b4a6c2', ai: 1.70, glow: '#f6e2d0', w: '#ffa562', wi: 1.4, d: [-.52, .80, .46] }, dawn: { w: '#ffc2a0', wi: .55, d: [.50, .80, .46] }, snow: { w: '#eaf0ff', wi: .40, d: [-.30, .78, .78] }, night: { w: '#8ea6ea', wi: .30, d: [.34, .78, .80] }, sleet: { w: '#8ea6ea', wi: .16, d: [.34, .78, .80] },
};
const L = { cur: null, to: null }, lampTo = {};
function mood(n, now) { TV.mood(n); CLOCK.mood(n);
  const m = MOOD[n]; L.to = { sun: new THREE.Color(m.sun), am: new THREE.Color(m.am), sky: new THREE.Color(m.sky), glow: new THREE.Color(m.glow), si: m.si, ai: m.ai, dir: V3(...m.dir).normalize(), room: V3(0, -2.6, 5).normalize() };
  if (now || !L.cur) L.cur = { ...L.to, sun: L.to.sun.clone(), am: L.to.am.clone(), sky: L.to.sky.clone(), glow: L.to.glow.clone(), dir: (L.in ? L.to.room : L.to.dir).clone() };
  const r = ROOM[n] || {}, q = { ...m, ...r }; L.to.rm = { sun: new THREE.Color(q.sun), am: new THREE.Color(q.am), sky: L.to.sky, glow: new THREE.Color(q.glow), si: q.si, ai: q.ai, w: new THREE.Color(r.w || '#000').multiplyScalar(r.wi || 0), d: r.d ? V3(...r.d).normalize() : null }; if (now) L.snap = 1;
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
const WRIST = 1.33;      // 손목이 꺾이는 한도(라디안, 76도)
const APRON = /^p_(mom|mom87|mom06|mom14)$/, AP_ = [.038, .18, .046, .028, -.14];      // 앉았을 때 앞치마를 허벅지에서 띄우는 높이, 벌리는 폭, 그 위에 얹는 손을 올리는 높이(걸터앉음, 바닥), 바닥에 앉았을 때의 폭
let TOUCH_ = null;
/** 손이 닿을 수 있는 것들. 사람과 들린 물건, 외곽선, 비치는 것은 뺌 */
function touchables_() {
  setTimeout(() => TOUCH_ = null, 400); const L = [], go = q => { if (!q.visible || q.userData.who || q.userData.k == 'ink') return; const m = q.isMesh && !q.isSkinnedMesh && !q.isInstancedMesh && q.material; if (m && !Array.isArray(m) && !m.transparent && m.depthWrite && m.side != THREE.BackSide) L.push(q); q.children.forEach(go); };
  go(scene); return L;
}
/** a 에서 b 까지 가는 길에 처음 닿는 면. {p 자리, n 면이 보는 쪽}. 길을 감싼 상자 밖의 세모는 바로 넘김 */
function surf_(L, a, b, near) {
  const A = V3(), B = V3(), ray = new THREE.Ray(), M = new THREE.Matrix4(), P = [V3(), V3(), V3()], hit = V3(), mid = a.clone().lerp(b, .5), half = a.distanceTo(b) / 2; let best = null, bd = half * 2;
  for (const m of L) {
    const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const c = A.copy(g.boundingSphere.center).applyMatrix4(m.matrixWorld); if (c.distanceTo(mid) > half + g.boundingSphere.radius * m.matrixWorld.getMaxScaleOnAxis()) continue;
    M.copy(m.matrixWorld).invert(); A.copy(a).applyMatrix4(M); B.copy(b).applyMatrix4(M); ray.origin.copy(A); ray.direction.copy(B).sub(A).normalize();
    const p = g.attributes.position, ix = g.index?.array, F = p.array, st = p.isInterleavedBufferAttribute ? 0 : p.itemSize, n = ix ? ix.length : p.count, lo = [Math.min(A.x, B.x), Math.min(A.y, B.y), Math.min(A.z, B.z)], hi = [Math.max(A.x, B.x), Math.max(A.y, B.y), Math.max(A.z, B.z)]; if (!st || p.normalized) continue;
    const [x0, y0, z0] = lo, [x1, y1, z1] = hi;
    for (let i = 0; i < n; i += 3) {
      const u = ix ? ix[i] : i, v = ix ? ix[i + 1] : i + 1, w = ix ? ix[i + 2] : i + 2, a0 = F[u * st], b0 = F[v * st], c0 = F[w * st]; if ((a0 < x0 && b0 < x0 && c0 < x0) || (a0 > x1 && b0 > x1 && c0 > x1)) continue;
      const a1 = F[u * st + 1], b1 = F[v * st + 1], c1 = F[w * st + 1]; if ((a1 < y0 && b1 < y0 && c1 < y0) || (a1 > y1 && b1 > y1 && c1 > y1)) continue;
      const a2 = F[u * st + 2], b2 = F[v * st + 2], c2 = F[w * st + 2]; if ((a2 < z0 && b2 < z0 && c2 < z0) || (a2 > z1 && b2 > z1 && c2 > z1)) continue;
      P[0].fromBufferAttribute(p, u); P[1].fromBufferAttribute(p, v); P[2].fromBufferAttribute(p, w); if (!ray.intersectTriangle(P[0], P[1], P[2], false, hit)) continue;
      hit.applyMatrix4(m.matrixWorld); const d = hit.distanceTo(a); if (d < near || d >= bd) continue;
      bd = d; best = { p: hit.clone(), n: P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0])).normalize().transformDirection(m.matrixWorld) };
    }
  }
  return best;
}
class Who {
  constructor(id, name) {
    if (id == 'dadthin') geos('p_' + id); const h = rawOf_('p_' + id).h, root = this.root = new THREE.Group(); root.userData.who = 1; this.raw = 'p_' + id;
    this.id = VARY[id] || id; this.name = name; this.sc = h.sc; this.B = {}; this.names = h.bones.map(b => b[0]); this.rest = h.bones;
    root.scale.setScalar(h.sc);
    const bones = h.bones.map(([n, hd, , p]) => { const b = new THREE.Bone(); b.name = n; const q = p < 0 ? [0, 0, 0] : h.bones[p][1]; b.position.set(hd[0] - q[0], hd[1] - q[1], hd[2] - q[2]); this.B[n] = b; if (p >= 0) this.B[h.bones[p][0]].add(b); return b; });
    root.add(bones[0]); root.updateMatrixWorld(true); geos('p_' + id);
    const inv = h.bones.map(b => new THREE.Matrix4().makeTranslation(-b[1][0], -b[1][1], -b[1][2])); this.F = {};
    for (const s of ['L', 'R']) { const S = s == 'L' ? 1 : -1, J = HANDS.joints(h.hk || 1, rawOf_('p_' + id).palm?.slim), hd = h.bones[this.names.indexOf('hand.' + s)][1]; this.F[s] = J.map((j, i) => { const b = new THREE.Bone(), q = HANDS.PARENT[i] < 0 ? [hd[0] * S, hd[1], hd[2]] : J[HANDS.PARENT[i]]; b.position.set((j[0] - q[0]) * S, j[1] - q[1], j[2] - q[2]); return b; }); this.F[s].forEach((b, i) => { (HANDS.PARENT[i] < 0 ? this.B['hand.' + s] : this.F[s][HANDS.PARENT[i]]).add(b); bones.push(b); inv.push(new THREE.Matrix4().makeTranslation(-J[i][0] * S, -J[i][1], -J[i][2])); }); }
    this.hem = ['L', 'R'].map(s => { const b = new THREE.Bone(); this.B.hips.add(b); b.position.set(0, -h.bones[0][1][1], -h.bones[0][1][2]); bones.push(b); inv.push(new THREE.Matrix4()); return [b, this.B['thigh.' + s], b.position.clone()]; });      // 앞자락 뼈(wear.js 의 lap)
    { const [y, z] = WEAR.FOLD, b = this.fold = new THREE.Bone(); this.B.hips.add(b); b.position.set(0, y - h.bones[0][1][1], z - h.bones[0][1][2]); bones.push(b); inv.push(new THREE.Matrix4().makeTranslation(0, -y, -z)); const [y2, z2] = WEAR.DROP, d = this.fold2 = new THREE.Bone(); b.add(d); d.position.set(0, y2 - y, z2 - z); bones.push(d); inv.push(new THREE.Matrix4().makeTranslation(0, -y2, -z2)); } this.trim = ['L', 'R'].map(s => { const b = new THREE.Bone(), q = h.bones.find(e => e[0] == 'uparm.' + s)[1]; this.B['uparm.' + s].add(b); bones.push(b); inv.push(new THREE.Matrix4().makeTranslation(-q[0], -q[1], -q[2])); return [b, s, q]; });      // 앞치마를 꺾는 뼈와 무릎 앞에서 끝단을 늘어뜨리는 뼈
    const sk = new THREE.Skeleton(bones, inv);
    this.face = []; this.sk = sk;
    for (const { g, k } of geos('p_' + id)) {
      const m = new THREE.SkinnedMesh(g, mat(k, true)); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false;
      m.castShadow = k != 'ink' && k != 'glow' && !g.userData.thin; m.receiveShadow = k == 'lit' || k == 'plaid';
      if (m.morphTargetInfluences) this.face.push(m); m.userData.k = k;
      root.add(m);
    }
    HANDS.wear(this, sk);
    this.W = {}; this.to = {}; this.cur = {}; for (const n of this.names) { this.W[n] = Q4(); this.to[n] = Q4(); this.cur[n] = Q4(); }
    Object.assign(this, { x: 0, y: 0, z: 0, yaw: 0, tilt: 0, vx: 0, vy: 0, phase: rnd(0, 6), t: rnd(0, 9), act: 'idle', opt: {}, smile: mien(), shut: 0, talk: 0, look: null, blink: rnd(1, 4), speed: 1.5, r: .17, z0: 0 });
    scene.add(root); PEOPLE.push(this); this.hide();
  }
  show(x, y, yaw = 0, act = 'idle', opt = {}) { Object.assign(this, { x, y, yaw, act, opt, tilt: 0, ox: 0, oy: 0, bp: null, yawTo: undefined, path: null, moving: 0, fresh: 1, on: true }); this.root.visible = true; this.z = this.zt = opt.z ?? groundZ(x, y); return this; }
  /** 발밑의 높이. 걸을 때 턱을 오르면 앞발이 닿기 전에 다 오르고, 내려가면 뒷발이 떠난 뒤에 내려감 */
  tread_() {
    const g = groundZ(this.x, this.y), R = .26, E = .14, up = a => { const k = clamp((R + E - a) / R, 0, 1); return k * k * (3 - 2 * k); }; let h = g;
    if (this.fresh || !this.moving) this.off_ = null; else if (this.g0 > g + .001) this.off_ = [this.x, this.y, this.g0 - g]; else if (g > this.g0 + .001) this.off_ = null;
    this.g0 = g; if (this.off_) { const [x, y, d] = this.off_; h += d * up(Math.hypot(this.x - x, this.y - y)); }
    let a = 0, x = this.x, y = this.y; if (this.moving) for (const p of this.path || []) { const L = Math.hypot(p[0] - x, p[1] - y); for (let s = .01; s <= L && a + s < R + E; s += .01) { const q = groundZ(x + (p[0] - x) / L * s, y + (p[1] - y) / L * s); if (q > g + .001) return Math.max(h, g + (q - g) * up(a + s)); } a += L; if (a >= R + E) break; [x, y] = p; }
    return h;
  }
  /** 걷고 달릴 때 낮은 쪽 발바닥이 늘 땅에 닿도록 몸 높이를 맞춤 */
  plant_(dt) {
    this.wk = this.moving ? 1 : lerp(this.wk || 0, 0, 1 - Math.exp(-dt * (/^(sit|floor|kneel|crouch|wash|bed|sleep|lie)/.test(this.act) ? 14 : 5))); if (this.wk < .02) return;      // 걷기 시작하는 순간부터 발을 바닥에 맞추고, 멈춘 뒤에도 다리가 펴질 때까지 맞춤
    this.fp ??= this.shM?.length ? this.shM.filter(m => m.castShadow).flatMap(m => { const p = m.geometry.attributes.position, s = new Set(); for (let a = -75; a <= 75; a += 15) for (const x of [-.3, .3]) { const y = Math.sin(rad(a)), z = -Math.cos(rad(a)); let b = -9, k = 0; for (let i = 0; i < p.count; i++) { const d = p.getX(i) * x + p.getY(i) * y + p.getZ(i) * z; if (d > b) { b = d; k = i; } } s.add(k); } return [...s].map(i => [m, new THREE.Vector3().fromBufferAttribute(p, i)]); }) : ['foot.L', 'foot.R'].flatMap(n => { const i = this.sk.bones.indexOf(this.B[n]), I = this.sk.boneInverses[i], c = new THREE.Vector3().setFromMatrixPosition(I.clone().invert()); return [[0, .045, 0], [.03, -.075, 0], [-.03, -.075, 0], [0, -.128, .012]].map(p => [this.B[n], new THREE.Vector3(c.x + p[0], c.y + p[1], p[2]).applyMatrix4(I)]); });   // 신은 신발의 바닥에서 기울기마다 가장 낮은 점. 신발이 바뀌면 shoes.js 가 지움
    this.root.updateMatrixWorld(true); let m = 9; for (const [b, p] of this.fp) m = Math.min(m, vA.copy(p).applyMatrix4(b.matrixWorld).z);
    if (!this.moving) this.air = (this.air || 0) * Math.exp(-dt * 12);      // 달리다 멈출 때 몸이 뚝 떨어지지 않게 함
    this.root.position.z += (this.gw + (this.air || 0) * this.sc - m) * this.wk;
  }
  /** 허벅지를 앞으로 든 만큼 앞자락을 들어 허벅지 위에 얹음 */
  /** 조끼 팔 구멍의 단: 팔을 앞이나 위로 뻗으면 조끼 천이 팔을 덮으므로 단을 그 속으로 넣음 */
  trim_() { const T = RAW[this.raw].trim; if (!T) return; for (const [b, s, q] of this.trim) { vA.set(0, 0, -1).applyQuaternion(this.B['uparm.' + s].quaternion); const c = clamp((Math.acos(clamp(-vA.z, -1, 1)) - .30) / .22, 0, 1), k = 1 - .34 * c * c * (3 - 2 * c); b.scale.setScalar(k); b.position.set(...T[s].map((x, i) => (x - q[i]) * (1 - k))); } }
  hem_() { let f = 0, up = 0, go = 0; const wk = this.wk || 0; for (const [b, th, p] of this.hem) { vA.set(0, 0, -1).applyQuaternion(th.quaternion); const c = clamp((-vA.y - .35) / .60, 0, 1), r = c * c * (3 - 2 * c); const s_ = wk * clamp(-vA.y - .20, 0, .5); go = Math.max(go, s_); b.position.set(p.x, p.y - .045 * r - .16 * s_, p.z + (.24 + Math.max(0, vA.z) * .08) * r); f += Math.atan2(-vA.y, -vA.z) / 2; up += vA.z / 2; } f = Math.max(f, go * .9);      /* 걸을 때 앞으로 나온 허벅지가 옷자락을 뚫지 않고 밀고 나가게 함 */
    this.fold.rotation.x = -clamp(f, 0, 1.9); this.fold2.rotation.x = clamp(f, 0, 1.9) * .62; const c = clamp((up - .15) / .15, 0, 1), [y, z] = WEAR.FOLD, h = this.rest[0][1]; const e = clamp(f, 0, 1.4) / 1.4 * (1 - c); this.fold.position.set(0, y - h[1] - .018 * c, z - h[2] + .040 * c + AP_[0] * e); this.fold.scale.x = 1 + .30 * c + (this.act == 'floor' ? AP_[4] : AP_[1]) * e; }      // 쪼그리면 무릎이 엉덩이보다 높아지므로 앞치마를 들어 두 무릎 위에 걸침
  /** 겨울 겉옷을 입고 벗음. 속에 든 옷은 그리지 않음 */
  coat_(on) {
    if (!!this.co == !!on) return; const R = RAW[this.raw]; if (on && !this.coM) { const c = R.coat && (R.coatM ??= R.coat()); this.coM = []; if (c) { for (const m of this.root.children) if (m.isSkinnedMesh) { m.userData.g0 = m.geometry; m.userData.g1 = m.geometry.userData.co ??= c.cut(m.geometry, m.userData.k); } for (const { g, k } of c.parts) { const m = new THREE.SkinnedMesh(g, mat(k, true)); m.bind(this.sk, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = k == 'lit'; this.root.add(m); this.coM.push(m); } } }
    this.co = on ? 1 : 0; if (!this.coM?.length) return; for (const m of this.coM) m.visible = !!on; for (const m of this.root.children) if (m.userData.g0) m.geometry = on ? m.userData.g1 : m.userData.g0;
  }
  /** 이불 속에 든 팔다리는 접어 둠. 얇은 이불을 뚫고 나오지 않게 */
  cov_() {
    const on = this.act == 'sleep' && Object.values(PROPS).some(o => { const p = o.userData.cov || (o.name == 'i_cover' && o.position); return p && o.visible && Math.hypot(p.x - this.x, p.y - this.y) < .5; });
    const c = on ? 2 : this.act == 'recline' && PROPS.quilt ? 1 : 0;      // 병상에서는 두 팔을 이불 밖에 내놓으므로 다리만
    if ((this.cv || 0) != c) { this.cv = c; for (const n of ['thigh.L', 'thigh.R']) this.B[n].scale.setScalar(c ? .01 : 1); for (const n of ['forearm.L', 'forearm.R']) this.B[n].scale.setScalar(c == 2 ? .01 : 1); }
  }
  hide() { this.on = false; this.act = 'idle'; this.meal_(); TOOLS.drop(this); this.root.visible = false; this.path = null; return this; }
  do(act, opt = {}) { this.act = act; this.opt = opt; return this; }
  face_(x, y) { this.yawTo = Math.atan2(x - this.x, -(y - this.y)) * 180 / Math.PI; return this; }
  hold(o, side = 'R', p = [0, -.06, -.10], r = [0, 0, 0], k = 1) { this.drop(); if (o) { o.position.set(...p); o.rotation.set(...r.map(rad)); o.scale.setScalar(k / this.sc); if (side == 'both') this.both_(o, r); else this.gs = null; (side == 'both' ? this.B.chest : this.B['hand.' + side]).add(o); this.held = o; this.heldBoth = side == 'both'; if (side != 'both') this.one = [side, /bag|bottle/.test(o.name) ? 'fist' : 'ring']; } return this; }
  /** 두 손으로 드는 물건의 손 자리. 책과 종이는 네 손가락을 뒤에 대고 엄지만 앞에 올림. 나머지는 양옆에서 감쌈. 값은 가슴뼈에서 본 것 */
  both_(o, r) {
    const b = new THREE.Box3().setFromObject(o), c = b.getCenter(V3()), hw = (b.max.x - b.min.x) / 2, w = o.name == 'i_stool' ? hw * .88 : hw, book = /ledger|gido|memo|paper|note|album|phonebook/.test(o.name), a = rad(r[0]);
    this.gs = {}; for (const s of ['L', 'R']) {
      const q = s == 'L' ? 1 : -1;
      if (book) { const N = V3(0, -Math.sin(a), Math.cos(a)), U = V3(0, Math.cos(a), Math.sin(a)), F = V3(-q * .62, 0, 0).addScaledVector(U, -.78).normalize(), p = V3(c.x + q * (w - .004), c.y, c.z).addScaledVector(U, .055).addScaledVector(N, -.024); this.gs[s] = [...p.toArray(), F.toArray(), 0, N.toArray(), 'book', 1]; }
      else { const p = [c.x + q * ((o.name == 'i_stool' ? w : Math.min(w, .19)) + .026), c.y + .075, clamp(b.min.z + .035, c.z - .06, c.z + .02)]; this.gs[s] = [...p, [-q * .10, -1, -.12], 0, [-q, -.10, .28], w > .10 ? 'cup' : 'ring', 1]; }
    }
  }
  /** 아기를 품에 안음. 머리는 왼팔 오금에 얹고, 왼팔이 등 밑을 지나 엉덩이를 받치고, 오른손은 바깥에서 감쌈. pat 이 1이면 오른손으로 토닥임 */
  cradle(o) {
    this.hold(o, 'both', [.012, -.232, .018], [38, -20, -4]); this.crad = 1; this.pat = 0;
    this.gs = { L: [.045, -.222, -.098, [-1, -.12, .22], V3(1, .35, -.55), [0, -.05, 1], 'soft', 1], R: [-.150, -.325, -.050, [1, -.10, .34], V3(-1, .25, -.6), [.05, 1, .25], 'soft', 1] };
    return this;
  }
  /** 몸에 붙여 드는 것(우산, 지팡이): 팔 흔들림을 따라가지 않음 */
  carry(o, p = [0, 0, 0], r = [0, 0, 0], k = 1) { this.drop(); o.position.set(...p).divideScalar(this.sc); o.rotation.set(...r.map(rad)); o.scale.setScalar(k / this.sc); this.root.add(o); this.held = o; this.one = ['R', 'fist']; return this; }
  size(k) { this.sc = k; this.root.scale.setScalar(k); return this; }
  drop() { this.held?.removeFromParent(); this.held = null; this.heldBoth = 0; this.crad = 0; this.one = null; }
  pose(turns, hands, k) {
    for (const [n, , , p] of this.rest) {
      const wp = p < 0 ? qA.identity() : this.W[this.rest[p][0]], t = turns[n];
      if (t) { E_.set(rad(t[0]), rad(t[1]), rad(t[2]), 'ZYX'); qB.setFromEuler(E_); this.W[n].copy(qB).multiply(wp); } else this.W[n].copy(wp);
    }
    for (const s of ['L', 'R']) {
      const q = s == 'L' ? 1 : -1, full = this.B['hand.' + s].children.some(c => !c.isBone && c.visible);
      if (hands?.[s]) { if (hands[s][8] && full) hands[s] = hands[s].slice(0, 3); this.ik(s, hands[s]); continue; }   // hands[8]: 빈손일 때만 손 방향을 따름. 든 물건이 돌아가지 않게
      if (full) continue;   // 내려뜨린 팔: 손등이 앞을 조금 보게 아래팔과 손을 안으로 돌림
      const f = this.names.indexOf('forearm.' + s), e = V3(...this.rest[f][2]).sub(V3(...this.rest[f][1])).applyQuaternion(this.W['forearm.' + s]).normalize(); this.W['forearm.' + s].premultiply(qB.setFromAxisAngle(e, q * .28)); this.W['hand.' + s].premultiply(qB.setFromAxisAngle(e, q * .62)); this.W['fing.' + s].copy(this.W['hand.' + s]);
    }
    for (const [n, , , p] of this.rest) {
      const l = this.to[n].copy(this.W[n]); if (p >= 0) l.premultiply(qA.copy(this.W[this.rest[p][0]]).invert());
      this.cur[n].slerp(l, this.kl && /^(thigh|shin|foot)/.test(n) ? Math.max(k, this.kl) : k); this.B[n].quaternion.copy(this.cur[n]);
    }
    for (const s of ['L', 'R']) {
      const g = GRIP[hands?.[s]?.[6] || (this.held && this.one?.[0] == s ? this.one[1] : 0) || (this.moving ? this.run_ ? 'fist' : 'walk' : 0)] || GRIP.rest, S = s == 'L' ? 1 : -1; this.F[s].forEach((b, i) => {
        const [x, y] = HANDS.turn(g, i, S); E_.set(rad(x), rad(y), 0, 'ZYX');
        b.quaternion.slerp(qB.setFromEuler(E_), k);
      });
    }
  }
  at(n, out = V3()) {       // 목표 자세에서 뼈 머리의 자리(인물 안쪽 좌표)
    const i = this.names.indexOf(n), [, h, , p] = this.rest[i];
    if (p < 0) return out.set(...h);
    const ph = this.rest[p][1]; this.at(this.rest[p][0], out);
    return out.add(V3(h[0] - ph[0], h[1] - ph[1], h[2] - ph[2]).applyQuaternion(this.W[this.rest[p][0]]));
  }
  ik(s, tgt) {              // 팔 두 마디를 손목 자리에 맞춤
    const u = 'uparm.' + s, f = 'forearm.' + s, h = 'hand.' + s, q = s == 'L' ? 1 : -1;
    if (tgt[7]) { const Bn = tgt[7] === 1 ? 'chest' : tgt[7], C = this.W[Bn], t = V3(tgt[0], tgt[1], tgt[2]).applyQuaternion(C).add(this.at(Bn, V3())); tgt = [t.x, t.y, t.z, V3(...tgt[3]).applyQuaternion(C), tgt[4], V3(...tgt[5]).applyQuaternion(C).toArray()]; }   // tgt[7]: 1이면 가슴뼈, 이름이면 그 뼈에서 본 자리
    const S = this.at(u, vA), T = vB.set(tgt[0], tgt[1], tgt[2]);
    const ru = this.rest[this.names.indexOf(u)], rf = this.rest[this.names.indexOf(f)], d1 = V3(...ru[2]).sub(V3(...ru[1])), d2 = V3(...rf[2]).sub(V3(...rf[1])), a = d1.length(), b = d2.length();
    const D = T.clone().sub(S); let d = D.length(); if (d > (a + b) * .995) { D.multiplyScalar((a + b) * .995 / d); d = (a + b) * .995; } d = Math.max(d, .05);
    const n = D.clone().normalize(), ca = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), pole = (tgt[4] || V3(q * (tgt[5] ? .5 : .7), .55, tgt[5] ? -1 : -.75)); pole.addScaledVector(n, -pole.dot(n)).normalize();
    const E = n.clone().multiplyScalar(a * ca).addScaledVector(pole, a * Math.sqrt(1 - ca * ca)), e2 = D.sub(E);
    this.W[u].setFromUnitVectors(d1.normalize(), E.normalize()); this.W[f].setFromUnitVectors(d2.normalize(), e2.normalize()); this.W[h].copy(this.W[f]);
    const bend = F => { const g = F.normalize().angleTo(e2) - WRIST; return g > 0 ? F.applyAxisAngle(V3().crossVectors(F, e2).normalize(), g) : F; };      // 손목은 사람이 꺾을 수 있는 만큼만
    if (tgt[5]) {   // tgt[5]: 손바닥이 볼 쪽. 손목만 비틀리지 않게 아래팔이 절반을 나눠 돎
      const F = bend(V3(...(tgt[3].isVector3 ? tgt[3].toArray() : tgt[3]))), N = V3(...tgt[5]); N.addScaledVector(F, -N.dot(F)).normalize();
      this.W[h].setFromRotationMatrix(sM_.makeBasis(N, F, V3().crossVectors(N, F))); const n0 = V3(-q, 0, 0), f0 = V3(0, 0, -1); this.W[h].multiply(qB.setFromRotationMatrix(sM_.makeBasis(n0, f0, V3().crossVectors(n0, f0))).invert());
      qB.copy(this.W[f]).invert().premultiply(this.W[h]); const c = qB.x * e2.x + qB.y * e2.y + qB.z * e2.z; let an = 2 * Math.atan2(c, qB.w); if (an > Math.PI) an -= 2 * Math.PI; if (an < -Math.PI) an += 2 * Math.PI; this.W[f].premultiply(qB.setFromAxisAngle(e2, clamp(an, -2.4, 2.4) * .5));
    } else if (tgt[3]) this.W[h].premultiply(qB.setFromUnitVectors(e2, bend(V3(...(tgt[3].isVector3 ? tgt[3].toArray() : tgt[3]))))); this.W['fing.' + s].copy(this.W[h]);   // tgt[3]: 손끝이 향할 곳(없으면 팔뚝을 따라감)
  }
  /** 전화할 때와 문자를 볼 때 손에 들리는 것. 인물마다 그때의 전화기 */
  /** 뻗은 빈손이 물건 속으로 들어가지 않게, 어깨에서 손끝까지 처음 닿는 겉면에 손바닥을 얹음. 자리가 바뀌거나 1초마다 다시 잼 */
  rest_(o, dt) {
    if (this.moving || this.fresh || !/^(crouch|reach|lean)$/.test(this.act) || this.opt.type || !o.hands) { this.rs = null; return; }
    const key = [this.act, this.x.toFixed(2), this.y.toFixed(2), this.opt.h].join(), R = this.rs?.key == key ? this.rs : (this.rs = { key, t: .25 });
    if ((R.t -= dt) <= 0 && this.yawTo === undefined) {
      R.t = 1; this.root.updateMatrixWorld(true); const T = TOUCH_ ||= touchables_(); R.at = {};
      for (const s of ['L', 'R']) {
        const h = o.hands[s]; if (!h || h[7] || !h[3] || h[6] == 'knee' || this.B['hand.' + s].children.some(c => !c.isBone && c.visible)) continue;
        const a = this.B['uparm.' + s].getWorldPosition(V3()), f = V3(...h[3]).normalize(), e = this.root.localToWorld(V3(h[0], h[1], h[2]).addScaledVector(f, .15)), d = e.clone().sub(a), len = d.length();
        const q = surf_(T, a, a.clone().addScaledVector(d.normalize(), len + .07), .14 * this.sc); if (!q) continue;
        const inv = this.root.quaternion.clone().invert(), n = q.n; if (n.dot(d) > 0) n.negate(); n.applyQuaternion(inv);
        const p = this.root.worldToLocal(q.p), g = Math.abs(n.z) > .6 ? f.setZ(0) : f.set(f.x * .3, f.y * .3, 1); g.addScaledVector(n, -g.dot(n)).normalize();
        R.at[s] = { p: p.addScaledVector(g, -.10).addScaledVector(n, .016), g: g.toArray(), n, h0: V3(h[0], h[1], h[2]) };
      }
    }
    for (const s in R.at) { const A = R.at[s], h = o.hands[s]; if (!h) continue; const m = V3(h[0], h[1], h[2]).sub(A.h0); m.addScaledVector(A.n, -m.dot(A.n)).add(A.p); o.hands[s] = [m.x, m.y, m.z, A.g, 0, A.n.clone().negate().toArray(), 'flat', 0, 1]; }
  }
  tel_(act) {
    if (this.telAct == act) return;
    this.telAct = act; this.tel?.removeFromParent(); this.tel = null;
    for (const o of Object.values(PROPS)) if (/^i_(phone06|smart)$/.test(o.name)) o.visible = !act;   // 바닥에 놓인 것을 집어 든 것이니
    this.off?.removeFromParent(); this.off = null; if (this.cord) { this.cord.removeFromParent(); this.cord.geometry.dispose(); this.cord = null; }
    const n = 'i_' + ({ dad: Object.values(PROPS).some(o => o.name == 'i_homephone') ? 'handset' : 'handset86', oldmom: 'handset', mom: act == 'phone' && 'handset', olddad: act == 'phone' && 'handset', me27: 'tel06' }[this.opt?.tel ? 'me27' : this.id] || 'smart');
    for (const o of Object.values(PROPS)) if (/^i_(homephone|phone86)$/.test(o.name)) {   // 수화기를 들면 본체에는 받침만 남음
      const up = act && /^i_handset/.test(n) && RAW[n] && RAW[o.name + '_off']; o.visible = !up; if (up) { const q = this.off = model(o.name + '_off'); q.position.copy(o.position); q.quaternion.copy(o.quaternion); scene.add(q); }
    }
    if (typeof TEL != 'undefined' && act == 'phone' && this.opt?.ui !== 0) TEL.open({ handset86: 'dial', handset: 'desk', tel06: 'flip' }[n.slice(2)] || 'smart', this.opt?.who, this.opt?.st); else if (typeof TEL != 'undefined' && !act) TEL.close();
    if (!act || !RAW[n]) return;
    const o = this.tel = model(n, true);
    if (act == 'phone') { o.quaternion.setFromEuler(E_.set(rad(-14), 0, 0, 'ZYX')).multiply(qB.setFromEuler(E_.set(rad(90), 0, rad(-90), 'ZYX'))); o.position.set(.202, -.040, .055); this.telP = o.position.clone(); this.telQ = o.quaternion.clone(); this.B['hand.L'].add(o); if (this.off && n == 'i_handset') scene.add(this.cord = new THREE.Mesh(new THREE.BufferGeometry(), CORD)); }
    else { o.rotation.set(rad(42), 0, rad(180), 'ZYX'); o.position.set(-.01, -.40, .93); this.root.add(o); }
  }
  /** 대패질할 때 두 손 밑의 대패. 바닥이 작업대(마당에서 60cm)에 닿고 손과 함께 오감. 날이 바깥쪽 */
  plane_() {
    const saw = this.opt?.saw ? 1 : 0, n = saw ? 'i_plank' : 'i_plane', on = this.act == 'plane' && !this.moving && RAW[n]; if (!on) { if (this.pl) this.pl.visible = false; return; }
    if (!this.pl || this.pl.name != n) { this.pl?.removeFromParent(); this.pl = model(n, true); this.pl.name = n; this.pl.rotation.z = saw ? Math.PI / 2 : Math.PI; this.root.add(this.pl); }      // 기계톱 앞(saw)에서는 대패가 아니라 판자를 밀어 넣음
    this.pl.visible = true; this.pl.scale.setScalar(1 / this.sc); this.pl.position.set(0, -(saw ? .42 : .37) - Math.sin(this.t * 2.6) * .10, ((saw ? SAW_H : PLANE_H) - (this.z + .25)) / this.sc);
  }
  /** 귀에 댈 자리를 손에서 본 값으로 바꿈. 수화기가 손에 붙어 손과 함께 올라가고 내려옴 */
  telIn_() {
    const H = this.W['hand.L'], q = qA.copy(H).invert(), p = V3().copy(this.telP).applyQuaternion(this.W.head).add(this.at('head', V3())).sub(this.at('hand.L', V3())).applyQuaternion(q);
    this.tel.position.copy(p); this.tel.quaternion.copy(q).multiply(this.W.head).multiply(this.telQ); if (this.cord && this.off) this.cord_();
  }
  /** 집 전화의 꼬인 줄: 본체 옆구리에서 수화기 아래까지, 가운데가 처짐 */
  cord_() {
    this.tel.updateWorldMatrix(true, false); this.off.updateWorldMatrix(true, false); const a = this.off.localToWorld(V3(-.093, .046, .014)), b = this.tel.localToWorld(V3(0, -.104, .006)), a2 = this.off.localToWorld(V3(-.160, -.040, .020)), b2 = this.tel.localToWorld(V3(0, -.190, .004)), m = V3().lerpVectors(a2, b2, .5); m.addScaledVector(V3().subVectors(a2, a).setZ(0), .9); m.z -= .05 + .06 * a.distanceTo(b);
    const C = new THREE.CatmullRomCurve3([a, a2, m, b2, b]), n = 420, L = [], d = V3(), u = V3(), v = V3(), Z = V3(0, 0, 1); for (let i = 0; i <= n; i++) { const t = i / n, p = C.getPoint(t); C.getTangent(t, d); u.crossVectors(d, Z).normalize(); v.crossVectors(d, u); const w = t * 60 * Math.PI * 2, r = .0062 * Math.min(1, t * 20, (1 - t) * 20); L.push(p.addScaledVector(u, Math.cos(w) * r).addScaledVector(v, Math.sin(w) * r)); }
    const P = [], T = [], K = 4; for (let i = 0; i <= n; i++) { d.subVectors(L[Math.min(n, i + 1)], L[Math.max(0, i - 1)]).normalize(); u.crossVectors(d, Math.abs(d.z) < .9 ? Z : V3(1, 0, 0)).normalize(); v.crossVectors(d, u); for (let k = 0; k < K; k++) { const w = k / K * Math.PI * 2, c = Math.cos(w) * .0023, q = Math.sin(w) * .0023; P.push(L[i].x + u.x * c + v.x * q, L[i].y + u.y * c + v.y * q, L[i].z + u.z * c + v.z * q); if (i < n) { const e = i * K + k, f = i * K + (k + 1) % K; T.push(e, f, f + K, e, f + K, e + K); } } }
    const g = this.cord.geometry; if (!g.index) g.setIndex(T), g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); else { g.attributes.position.array.set(P); g.attributes.position.needsUpdate = true; } g.computeBoundingSphere();
  }
  /** 밥 먹을 때: 숟가락은 오른손에, 젓가락은 국 오른쪽에. 먹지 않는 동안은 숟가락도 상에 내려놓음. opt: {eat, meal 'end' 숟가락 없이, bowl [x,y] 국그릇 자리, top 상 높이, spoon 'spoon_y'} */
  meal_() {
    const o = /^(floor|sit)$/.test(this.act) && !this.moving && (this.opt.eat || this.opt.meal) ? this.opt : null;
    if (!o) { if (this.ml) { this.ml.sp.removeFromParent(); this.ml.ch.removeFromParent(); this.ml = null; } return; }
    const a = rad(this.yaw), f = [Math.sin(a), -Math.cos(a)], r = [-Math.cos(a), -Math.sin(a)], k = .55 + .45 * this.sc, top = o.top ?? .305, [bx, by] = o.bowl || [this.x + f[0] * .47 + r[0] * .05, this.y + f[1] * .47 + r[1] * .05];
    const m = this.ml ??= { sp: model('i_' + (o.spoon || 'spoon'), true), ch: model('i_chops', true) }; scene.add(m.sp, m.ch); m.b = [bx, by, top]; m.k = k; m.sp.visible = o.meal != 'end'; m.sp.scale.set(k * 1.6, k * 1.1, k * 1.2); m.ch.scale.set(k * 1.5, k * .98, k * .9); m.sp.shade ??= under(m.sp, .034, .20, -.037); m.ch.shade ??= under(m.ch, .026, .23, 0); m.sp.shade.visible = !o.eat;
    m.ch.position.set(bx + r[0] * .138 * k + f[0] * .03, by + r[1] * .138 * k + f[1] * .03, top); m.ch.rotation.set(0, 0, a + Math.PI);
    if (!o.eat) { m.sp.position.set(bx + r[0] * .100 * k, by + r[1] * .100 * k, top + .004); m.sp.rotation.set(0, 0, a + Math.PI); }
  }
  /** 숟가락질 한 번: 뜨고, 입으로 가져가 머물고, 내려놓음. 손목 자리를 돌려줌(인물 안쪽 좌표) */
  scoop_() {
    const m = this.ml; if (!m) return [-.12, -.40, .86];
    const c = (this.t / 3.9 + this.phase / 6.3) % 1, s = (a, b) => { const q = clamp((c - a) / (b - a), 0, 1); return q * q * (3 - 2 * q); }, e = s(.16, .42) - s(.62, .88), a = rad(this.yaw), dx = m.b[0] - this.x, dy = m.b[1] - this.y, L = .115 * m.k * 1.1 / this.sc;
    const D = V3((dx * Math.cos(a) + dy * Math.sin(a)) / this.sc, (-dx * Math.sin(a) + dy * Math.cos(a)) / this.sc, (m.b[2] - this.z) / this.sc + .052 * m.k / this.sc + .02 * Math.sin(Math.PI * clamp(c / .16, 0, 1)));
    const M = this.B.head.localToWorld(V3(0, -.184, .010)); this.root.worldToLocal(M); const d = m.d = V3(.42, -.30, -.80).lerp(V3(.74, .62, .04), e).normalize(); m.e = e;
    const tip = D.lerp(M, e); tip.z += .05 * Math.sin(Math.PI * e); return TOOLS.pinch(tip.addScaledVector(d, -L), d);
  }
  tick(dt) {
    if (!this.on) return;
    this.meal_();
    this.tel_(!this.moving && !this.opt?.book && !this.opt?.palm && /^(phone|read)$/.test(this.act) ? this.act : '');
    this.t += dt; this.plane_();
    this.follow(dt); this.pace_(dt);
    const keep = SUMMER.KEEP.test(this.act), A = ACTS[this.moving && !keep ? 'walk' : this.act] || ACTS.idle, o = A(this, this.t, this.moving && !keep ? {} : this.opt) || {};      // 업거나 짐을 든 채 걷는 몸짓은 걸어도 그대로
    if (o.hands && APRON.test(this.raw)) for (const s of ['L', 'R']) { const h = o.hands[s]; if (h?.[6] == 'knee') h[1] -= AP_[2]; else if (this.act == 'floor' && h?.[6] == 'soft' && !this.opt?.write) h[2] += AP_[3]; }      // 손을 앞치마 위에 얹음
    const T = { ...STAND, ...o.t };
    const sk = !this.moving && !this.opt.eat && !this.opt.write && !this.opt.work && !this.opt.d && SKIRT[this.id]?.[this.act]; if (sk) { o.lift = (o.lift || 0) + sk[2]; if (o.hands) o.hands = Object.fromEntries(Object.entries(o.hands).map(([s, h]) => [s, h && (/^thigh/.test(h[7]) ? [h[0], h[1] - sk[0], h[2] - sk[1], ...h.slice(3)] : [h[0], h[1] - sk[1], h[2] + sk[0], ...h.slice(3)])])); }      // 치마폭 위에 손을 얹음
    if (this.arm) o.hands = { ...o.hands, ...this.arm };
    const tl = TOOLS.hands(this); if (tl) o.hands = { ...o.hands, ...tl };      // 일하는 손에 들리는 것 (tool.js)
    if (!tl && !this.arm) this.rest_(o, dt);
    if (this.heldBoth && this.gs) o.hands = this.gs;   // 두 손은 든 물건의 너비에 맞춤
    if (this.crad) { const h = T.head || [0, 0, 0], n = T.neck || [0, 0, 0]; T.neck = [n[0] + 9, n[1], n[2] + 7]; T.head = [h[0] + 13, h[1], h[2] + 11]; if (this.pat) { const p = Math.max(0, Math.sin(this.t * 3.4)); o.hands = { L: this.gs.L, R: [this.gs.R[0], this.gs.R[1] - .022 * p, ...this.gs.R.slice(2)] }; } }   // 고개를 숙여 아기를 봄
    const lk = this.look || this.glance;
    if (lk && !this.moving) {
      const a = Math.atan2(lk.x - this.x, -(lk.y - this.y)) * 180 / Math.PI, d = clamp(((a - this.yaw + 540) % 360) - 180, -62, 62), hz = clamp(((lk.h ?? 1.2) - this.sc * 1.3 - (this.z - (lk.z || 0))) * -18, -22, 22);
      const h = T.head || [0, 0, 0], n = T.neck || [0, 0, 0]; T.neck = [n[0] + hz * .4, n[1], n[2] + d * .35]; T.head = [h[0] + hz * .5, h[1], h[2] + d * .45];
    }
    this.pose(T, o.hands, this.fresh ? 1 : 1 - Math.exp(-dt * (o.k || 11))); if (this.tel && this.telAct == 'phone') this.telIn_();
    this.lf = this.fresh ? o.lift || 0 : lerp(this.lf, o.lift || 0, 1 - Math.exp(-dt * (o.k || 11)));   // 몸 높이도 자세와 같은 빠르기로
    this.gw = this.tread_(); this.zt = o.z ?? this.gw;
    this.z = this.fresh ? this.zt : lerp(this.z, this.zt, 1 - Math.exp(-dt * 12));
    if (this.yawTo !== undefined) { const d = ((this.yawTo - this.yaw + 540) % 360) - 180; this.yaw += d * (1 - Math.exp(-dt * 10)); if (Math.abs(d) < 1) this.yawTo = undefined; }
    SHOES.tick(this); this.coat_(chilly_(this)); bump_(this, dt); this.root.position.set(this.x + this.ox, this.y + this.oy, this.z + this.lf * this.sc);
    E_.set(rad(o.tilt || 0), 0, rad(this.yaw), 'ZYX'); this.root.quaternion.setFromEuler(E_); this.hem_(); this.trim_(); this.plant_(dt);
    TOOLS.place(this); this.cov_();
    if (this.ml?.d && this.opt.eat) {   // 손에 쥔 숟가락: 자리는 손을 따르고 방향은 그릇과 입을 향함
      this.root.updateMatrixWorld(true); const m = this.ml.sp; this.B['hand.R'].localToWorld(m.position.set(...TOOLS.PIN)); vB.copy(this.ml.d).applyQuaternion(this.root.quaternion); vC.set(0, 0, 1).addScaledVector(vB, -vB.z).normalize(); vA.crossVectors(vB, vC); m.quaternion.setFromRotationMatrix(sM_.makeBasis(vA, vB, vC));
    }
    this.blink -= dt; if (this.blink < -.13) this.blink = rnd(1.8, 5);
    this.talk = Math.max(0, this.talk - dt);
    const pd = (T.spine?.[0] || 0) + (T.chest?.[0] || 0) + (T.neck?.[0] || 0) + (T.head?.[0] || 0);      // 고개를 깊이 숙이면 눈꺼풀도 내려와 손을 내려다봄
    const sh = o.shut ?? (this.blink < 0 ? 1 : Math.max(this.shut, .35 * clamp((pd - 20) / 12, 0, 1))), sm = this.smile + (this.talk ? .45 * Math.sin(this.t * 17) : 0);
    for (const m of this.face) { m.morphTargetInfluences[0] = lerp(m.morphTargetInfluences[0], sh, .5); m.morphTargetInfluences[1] = lerp(m.morphTargetInfluences[1], sm, .3); }
    this.fresh = 0;
  }
  /** 걸은 거리만큼만 발을 옮김. 시간으로 돌리면 디딘 발이 땅에서 미끄러짐. 한 걸음의 너비(st, 키 1 기준)는 빠르기에 따라 달라짐 */
  pace_(dt) {
    const a = rad(this.yaw), X = this.x + (this.ox || 0), Y = this.y + (this.oy || 0), dx = X - (this.gx_ ?? X), dy = Y - (this.gy_ ?? Y), d = Math.hypot(dx, dy), v = this.speed * (this.run_ ? 1.9 : 1) / this.sc; this.gx_ = X; this.gy_ = Y;
    if (!this.moving || this.fresh) { this.gt = 0; this.kl = 0; this.rn = 0; return; }
    if (!this.gt) this.phase = Math.round(this.phase / Math.PI) * Math.PI;      // 두 발이 몸 밑에 모인 때부터 걷기 시작
    const st = this.stride || (this.run_ ? clamp(.05 + .28 * v, .5, 1) : this.old ? clamp(.16 + .22 * v, .2, .46) : clamp(.14 + .23 * v, .2, this.id == 'dr' ? .42 : this.sc < .8 ? .62 : .56)), e = this.gt ? 1 - Math.exp(-dt * 9) : 1;
    this.gt += dt; this.st = lerp(this.st || st, st, e); this.rn = lerp(this.rn || 0, this.run_ ? 1 : 0, e);      // 걷다가 달릴 때 다리가 튀지 않게 천천히 바뀜
    if (d < .4) this.phase += Math.PI * d / (this.st * this.sc) * (this.back && dx * Math.sin(a) - dy * Math.cos(a) < 0 ? -1 : 1);
    this.kl = 1 - Math.exp(-dt * (10 + 400 * Math.min(1, this.gt / .25) ** 2));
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
  old: { t: { spine: [28.7, 0, 0], chest: [-12.3, 0, 0], neck: [2, 0, 0], head: [-15.3, -22.9, -13.2] }, R: [[.169, .149, .141], [-.0471, -.504, .176], [-.9, .2, -.35], [-.2, -1, -.2]], L: [[-.236, -.02, -.10], [.6, .3, -1], [.45, .85, .12], [1, -.45, 0]] },
  me: { t: { spine: [31.3, 0, 0], chest: [-2.6, 0, 0], neck: [2, 0, 0], head: [-10.9, -21.4, -18.9] }, R: [[.189, .145, .0823], [-1.63, -.128, -.411], [-.9, .25, -.3], [-.25, -1, 0]], L: [[-.246, .005, -.03], [.797, 1.16, -.116], [.45, .85, .15], [1, -.45, 0]] }
};
/** 발목이 놓일 자리에서 거꾸로 구한 다리. key 이름, L: {L|R: [발목 자리, 무릎이 향하는 쪽, 발끝이 향하는 쪽, 발등이 보는 쪽]} */
const legs_ = (w, key, L) => {
  const C = w.legs ??= {}; if (C[key]) return C[key]; const at = n => new THREE.Vector3(...w.rest.find(b => b[0] == n)[1]), v = a => new THREE.Vector3(...a), t = {};
  const frame = (d, f) => { const y = d.clone().normalize(), z = f.clone().addScaledVector(y, -f.dot(y)).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)); };
  const turn = (d0, f0, d1, f1) => frame(d1, f1).multiply(frame(d0, f0).invert()), deg = q => { const e = new THREE.Euler().setFromQuaternion(q, 'ZYX'); return [e.x, e.y, e.z].map(r => r * 180 / Math.PI); }, F = v([0, -1, 0]);
  for (const s in L) {
    const [g, pole, toe, top] = L[s].map(v), H = at('thigh.' + s), K = at('shin.' + s), A = at('foot.' + s), a = H.distanceTo(K), b = K.distanceTo(A), u = g.clone().sub(H), l = Math.min(u.length(), a + b - .004); u.normalize();
    const c = (a * a - b * b + l * l) / (2 * l), p = pole.addScaledVector(u, -pole.dot(u)).normalize(), N = H.clone().addScaledVector(u, c).addScaledVector(p, Math.sqrt(Math.max(0, a * a - c * c))), G = H.clone().addScaledVector(u, l);
    const q1 = turn(K.clone().sub(H), F, N.clone().sub(H), p), q2 = turn(A.clone().sub(K), F, G.sub(N), p), q3 = turn(F, v([0, 0, 1]), toe, top);
    t['thigh.' + s] = deg(q1); t['shin.' + s] = deg(q2.clone().multiply(q1.clone().invert())); t['foot.' + s] = deg(q3.multiply(q2.clone().invert()));
  }
  return C[key] = t;
};
/** 양반다리. 사람마다 다리뼈 길이로 무릎 자리를 구함: 발목은 가랑이 앞 가운데에서 엇갈리고(왼발이 앞), 무릎은 옆으로 벌어져 골반보다 조금 높고, 발은 옆날을 바닥에 대고 눕음 */
const cross_ = w => {
  if (w.cross) return w.cross; const at = n => new THREE.Vector3(...w.rest.find(b => b[0] == n)[1]), t = {};
  const frame = (d, f) => { const y = d.clone().normalize(), z = f.clone().addScaledVector(y, -f.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
  const turn = (d0, d1, f1) => frame(d1, f1).multiply(frame(d0, new THREE.Vector3(0, -1, 0)).invert()), deg = q => { const e = new THREE.Euler().setFromQuaternion(q, 'ZYX'); return [e.x, e.y, e.z].map(v => v * 180 / Math.PI); };
  for (const [s, k, y] of [['L', 1, -.250], ['R', -1, -.158]]) {
    const H = at('thigh.' + s), K = at('shin.' + s), A = at('foot.' + s), a = H.distanceTo(K), b = K.distanceTo(A), G = new THREE.Vector3(-.012 * k, y, .45 + .070), D = G.clone().sub(H), l = Math.min(D.length(), a + b - .01), u = D.clone().normalize(), c = (a * a - b * b + l * l) / (2 * l), h = Math.sqrt(Math.max(0, a * a - c * c));
    const p = new THREE.Vector3(k, -.15, .36); p.addScaledVector(u, -p.dot(u)).normalize(); const N = H.clone().addScaledVector(u, c).addScaledVector(p, h), d1 = N.clone().sub(H), d2 = G.clone().sub(N);
    const q1 = turn(K.clone().sub(H), d1, d2.clone().negate()), q2 = turn(A.clone().sub(K), d2, d1), toe = d2.clone().normalize().multiplyScalar(.80).add(new THREE.Vector3(0, -.42, .26)), top = new THREE.Vector3(0, -1, .12);
    const f0 = new THREE.Vector3(0, 0, 1), q3 = frame(toe, top).multiply(frame(new THREE.Vector3(0, -1, 0), f0).invert());
    t['thigh.' + s] = deg(q1); t['shin.' + s] = deg(q2.clone().multiply(q1.clone().invert())); t['foot.' + s] = deg(q3.multiply(q2.clone().invert()));
  }
  return w.cross = t;
};
const sit_ = (o, w, s) => { const c = (s?.seat ?? .367) - (s?.fg || 0) - .259 * w.sc, g = c > 0 && c < .20, h = g ? 84 - (c < .11 ? Math.min(12, c * 240) : Math.min(30, 12 + (c - .11) * 250)) : 84, f = g ? Math.asin(clamp((c - .24 * w.sc * (Math.cos(rad(h)) - .1045)) / (.13 * w.sc), 0, .45)) * 180 / Math.PI : 0; return { 'thigh.L': [-h, 0, 0], 'thigh.R': [-h, 0, 0], 'shin.L': [h, 0, 0], 'shin.R': [h, 0, 0], 'foot.L': [f, 0, 0], 'foot.R': [f, 0, 0], ...o }; };
/** 동작: {t: 뼈 각도, hands: 손목 자리(인물 안쪽), lift, z, tilt, shut} */
/** 걸터앉았을 때 무릎에 얹은 손. 허벅지 뼈에서 본 자리라 의자 높이가 달라도 무릎에 닿음. 손바닥은 무릎 위, 손끝은 무릎 앞으로 굽어 내려감 */
/** 허벅지 위에 얹은 손. u 는 허벅지뼈에서 손목까지의 높이(재서 정함: 앉으면 .129, 무릎 꿇으면 .118) */
const LAP_ = (d = .165, u = .129) => ({ L: [.022, -u, -d, [-.10, .30, -.95], 0, [-.10, 1, .30], 'knee', 'thigh.L'], R: [-.022, -u, -d, [.10, .30, -.95], 0, [.10, 1, .30], 'knee', 'thigh.R'] });
const KNEE_ = (w, x, y, z) => ({ L: [x, y, z, [-.30, -.92, -.22], 0, [0, .2, -1], 'soft'], R: [-x, y, z, [.30, -.92, -.22], 0, [0, .2, -1], 'soft'] });   // 손바닥을 아래로, 손끝을 앞으로
/** 두 손을 같은 모양으로. x 벌림, F 손끝, N 손바닥이 보는 쪽(왼손 기준), g 손 모양. 물건을 든 손은 방향을 바꾸지 않음 */
const PLANE_H = .602, SAW_H = .589;
/** 대패를 쥔 손: 왼손은 날 뒤를 감싸고 오른손은 몸통 가까운 쪽을 누름 */
let PH = { L: [.030, -.325, .685, [-.16, -.93, -.34], 0, [0, .34, -1], 'cup', 0, 1], R: [-.030, -.232, .660, [.16, -.95, -.26], 0, [0, .26, -1], 'cup', 0, 1] };
const planeH = (d, saw) => { const H = { L: [...PH.L], R: [...PH.R] }; if (saw) { H.L[0] = .085; H.R[0] = -.085; H.L[1] = H.R[1] = -.27; H.L[2] = H.R[2] = .680; } H.L[1] -= d; H.R[1] -= d; return H; };
const both2 = (x, y, z, F, N, g) => ({ L: [x, y, z, F, 0, N, g, 0, 1], R: [-x, y, z, [-F[0], F[1], F[2]], 0, [-N[0], N[1], N[2]], g, 0, 1] });
/** 앉으면 치마가 부푸는 사람: 자세마다 [손을 올리는 높이, 앞으로, 몸을 올리는 높이] */
const SKIRT = { mom: { sit: [.050, .004, 0], floor: [.050, .010, 0] }, gm: { sit: [.105, .010, 0], floor: [.115, .015, .026], kneel: [.045, .010, .034] }, su: { sit: [.105, .010, 0], floor: [.115, .015, .026], kneel: [.045, .010, .034] } };
/** 한 걸음의 두 다리. 달릴 때는 뜬 동안 뒷다리가 뒤로, 앞다리가 앞으로 뻗음. 디딘 발은 땅의 한 점에 붙어 있고(뒤꿈치로 닿고 발 앞쪽으로 밀어냄) 몸이 그 위를 지나감. 무릎은 발목 자리에서 거꾸로 구함 */
const LEG = { a: .2419, b: .2617, ta: 7.1, tb: -6.6, h: .08 };
function gait_(w) {
  const S = w.st || .5, r = w.rn || 0, D = Math.min(1, lerp(.56, .36, r) / S), q0 = (1 - D) / 2, [toe, heel] = w.shM?.length ? [.165, .060] : [.120, .040], up = w.old ? 10 : 24 + r * 8, hit = w.old ? 3 : 10 - r * 6, t = {}, G = LEG, R = rad, X0 = -.030;
  const ease = k => k * k * (3 - 2 * k), stand = q => {      // q 0~1: 닿아서 떠날 때까지. 발목의 앞뒤와 높이, 발의 기울기(+ 뒤꿈치가 들림)
    const x = X0 + S * D * (.5 - q), f = q < .18 ? -hit * (1 - ease(q / .18)) : q > .5 ? up * ease((q - .5) / .5) : 0, c = Math.cos(R(f)), s = Math.sin(R(f));
    return f < 0 ? [x - heel + heel * c + G.h * s, G.h * c - heel * s, f] : [x + toe - toe * c + G.h * s, G.h * c + toe * s, f]; };
  const A = stand(0), B = stand(1), at = p => { const q = (((p / Math.PI - .5) % 2) + 2) % 2, u = (q - q0) / D; if (u >= 0 && u <= 1) return stand(u); const s = ((q - q0 - D + 2) % 2) / (2 - D), e = ease(s); return [lerp(B[0], A[0], e) - r * (w.old ? .11 : .17) * Math.sin(2 * Math.PI * s), lerp(B[1], A[1], e) + (w.old ? .018 + r * .05 : .03 + r * .085) * Math.sin(Math.PI * s), lerp(B[2], A[2], ease(Math.min(1, s * 1.25)))]; };
  const L = { L: at(w.phase), R: at(w.phase + Math.PI) }, max = (G.a + G.b) * .996, low = Math.min(...[A, B].map(([x, z]) => z + Math.sqrt(max * max - x * x))), mid = Math.min(.580, low + .045), k = Math.sin(w.phase) ** 2, H = lerp(mid, low, k);
  w.q0 = q0; w.air = D < 1 ? .05 * r * Math.max(0, 1 - Math.abs((((w.phase / Math.PI - .5) % 1 + 1.5) % 1) - .5) / q0) : 0;
  for (const s of ['L', 'R']) {
    const [x, z, f] = L[s], h = H - z, d = Math.min(max, Math.hypot(x, h)), b0 = Math.atan2(x, h), b1 = b0 + Math.acos(clamp((G.a * G.a + d * d - G.b * G.b) / (2 * G.a * d), -1, 1)), kx = G.a * Math.sin(b1), kz = G.a * Math.cos(b1), b2 = Math.atan2(d * Math.sin(b0) - kx, d * Math.cos(b0) - kz);
    const t1 = -(b1 * 180 / Math.PI - G.ta), t2 = -(b2 * 180 / Math.PI - G.tb); t['thigh.' + s] = [t1, 0, 0]; t['shin.' + s] = [t2 - t1, 0, 0]; t['foot.' + s] = [f - t2, 0, 0];
  }
  return t;
}
const ACTS = {
  idle(w, t) { const b = Math.sin(t * 1.7), s = Math.sin(t * .43 + w.phase); return { t: { spine: [b * .9, 0, s * 2], chest: [b * .8, 0, 0], head: [2 + s * 2, s * 1.5, s * 5], 'uparm.L': [b, 15, 0], 'uparm.R': [b, -15, 0] }, lift: b * .002 }; },
  walk(w) {
    const r = w.run_ ? 1 : 0, p = w.phase, a = Math.sin(p), c = Math.cos(p);
    const el = a => -10 - r * 50 - Math.max(0, a) * 22;
    return { k: 24, t: { ...gait_(w),
      spine: [3 + r * 9 + (w.old ? 9 : 0), 0, -a * 2], chest: [1, 0, -a * 4], head: [-2 - r * 6, 0, a * 6], 'uparm.L': [4 + a * (24 + r * 20), 11, 0], 'uparm.R': [4 - a * (24 + r * 20), -11, 0], 'forearm.L': [el(-a), 0, 0], 'forearm.R': [el(a), 0, 0] }, lift: (.014 + r * .022) * Math.abs(c) };
  },
  reach(w, t, o) { const h = o.h ?? 1.0; if (o.type) return { t: { spine: [21, 0, 0], chest: [9, 0, 0], neck: [-9, 0, 0], head: [-3, 0, 0] }, hands: (H => { H.L[2] += .007 * Math.max(0, Math.sin(t * 13)); H.R[2] += .007 * Math.max(0, Math.sin(t * 11 + 2)); return H; })(both2(.085, -.262, h, [-.12, -1, -.20], [0, .1, -1], 'soft')) }; return { t: { spine: [h < .6 ? 34 : 6, 0, 0], chest: [h < .6 ? 14 : 2, 0, 0], head: [h < .6 ? 10 : 0, 0, 0] }, hands: (H => o.both ? H : o.left ? { L: H.L } : { R: H.R })(both2(o.both ? .135 : .09, -.42, h, [-.10, -1, h < .6 ? -.50 : .16], [-.85, 0, -.50], o.both ? 'cup' : 'soft')) }; },
  up(w, t) { return { lift: .072, t: { spine: [-6, 0, 0], neck: [-16, 0, 0], 'foot.L': [26, 0, 0], 'foot.R': [26, 0, 0] }, hands: ((H, d) => { H.R[2] += d; H.L[2] -= .05; return H; })(both2(.27, -.14, 1.43, [.10, -.12, 1], [-.15, -1, 0], 'soft'), Math.sin(t * 9) * .015) }; },
  /** 벽이나 유리, 나무에 오른손 바닥을 폄. gy 닿는 면의 y, h 높이 */
  against(w, t, o) { return { t: { spine: [5, 0, 0], neck: [3, 0, 0], head: [4, 0, 0] }, hands: { R: [-.12, -(o.gy - w.y) / w.sc + .012, o.h / w.sc, [.06, -.10, 1], 0, [0, -1, -.08], 'flat', 0, 1] } }; },
  /** 두 손으로 줄을 잡고 조금씩 풀어 내림. o.pay 풀어 낸 만큼 */
  lower(w, t, o) { const s = Math.sin((o.pay || 0) * 9 + (o.ph || 0)), q = Math.min(1, o.pay || 0); return { lift: -.045, t: { 'thigh.L': [-26, 0, 5], 'thigh.R': [-8, 0, -5], 'shin.L': [30, 0, 0], 'shin.R': [24, 0, 0], 'foot.L': [-4, 0, 0], 'foot.R': [-16, 0, 0], spine: [9 + q * 7, 0, 0], neck: [6, 0, 0], head: [10 + q * 5, 0, 0] }, hands: { R: [-.045, -.37 - s * .035, .86 - q * .10 - s * .02, [.75, -.55, -.35], 0, [.2, .35, -1], 'fist'], L: [.045, -.30 + s * .035, .92 - q * .10 + s * .02, [-.75, -.55, -.35], 0, [-.2, .35, -1], 'fist'] } }; },
  /** 쪼그려 앉아 손바닥으로 땅을 누름 */
  press(w, t, o) { const c = ACTS.crouch(w, t, {}); c.t.spine = [56, 0, 0]; c.t.chest = [16, 0, 0]; c.t.head = [-14, 0, 0]; c.hands = { R: [-.06, -.45, .352, [.06, -1, -.02], 0, [0, -.04, -1], 'flat', 0, 1], L: [.17, -.27, .70, [0, -.9, -.4], 0, [0, -.2, -1], 'soft'] }; return c; },
  /** 쪼그려 앉아 봉분을 쓸어 줌. o.sw 문지른 만큼 손이 오감 */
  sweep(w, t, o) { const c = ACTS.crouch(w, t, {}), g = w.sw_ = (w.sw_ || 0) + ((o.sw || 0) - (w.sw_ || 0)) * .10, x = Math.sin(g) * .13; c.t.spine = [30, 0, 0]; c.t.head = [4, 0, x * 40]; c.hands = { R: [-.10 + x, -(o.far || .475), (o.h || .3) / w.sc + .348, [.10, -.72, .68], 0, [0, -.68, -.72], 'flat', 0, 1], L: [.17, -.27, .70, [0, -.9, -.4], 0, [0, -.2, -1], 'soft'] }; return c; },
  crouch(w, t, o) { return { lift: -.348, t: { 'thigh.L': [-104, 0, 12], 'thigh.R': [-104, 0, -12], 'shin.L': [118, 0, 0], 'shin.R': [118, 0, 0], 'foot.L': [-14, 0, 0], 'foot.R': [-14, 0, 0], spine: [w.heldBoth ? 14 : 22, 0, 0], chest: [6, 0, 0], neck: [w.heldBoth ? -8 : 0, 0, 0], head: [w.heldBoth ? -8 : 6, 0, Math.sin(t) * 3] }, hands: both2(.10 - (o.busy ? Math.sin(t * 7) * .035 : 0), -.43, .545, [-.14, -.62, -.78], [-.30, .70, -.60], 'soft') }; },
  sit(w, t, o) { const b = Math.sin(t * 1.5), q = o.eat ? w.scoop_() : 0, e = o.eat ? w.ml?.e || 0 : 0, sw = o.swing ? Math.sin(t * 3.4) * 14 : 0; return { z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .503 * w.sc, t: sit_({ spine: [4 + b, 0, 0], head: [(o.down || 2) + (o.eat ? 7 - e * 5 : 0), 0, b * 2], ...(o.swing ? { 'shin.L': [64 + sw, 0, 0], 'shin.R': [64 - sw, 0, 0], 'foot.L': [0, 0, 0], 'foot.R': [0, 0, 0] } : {}) }, w, o), hands: o.work ? ((H, d) => { H.R[0] += d; return H; })(both2(.12, -.33, .79, [-.15, -1, -.12], [0, .1, -1], 'soft'), Math.sin(t * 5) * .08) : o.eat ? { R: q, L: both2(.16, -.34, .84, [-.40, -.92, -.10], [0, 0, -1], 'soft').L } : { ...LAP_(), ...(o.hold ? { L: both2(.44, -.25, .755, [.35, -.85, -.35], [0, .3, -1], 'soft').L } : {}), ...(o.dial ? { R: [-.13 + Math.sin(t * 2.2) * .018, -.27, .715 + Math.cos(t * 2.2) * .018, , , , 'pinch'] } : {}) } }; },
  floor(w, t, o) { const b = Math.sin(t * 1.5), q = o.eat ? w.scoop_() : 0, e = o.eat ? w.ml?.e || 0 : 0; return { z: groundZ(w.x, w.y) - .463 * w.sc, t: { ...cross_(w), spine: [(o.lean ?? 5) + b, 0, 0], neck: [o.down || 0, 0, 0], head: [(o.down || 0) + (o.eat ? 7 - e * 5 : 0), 0, 0] }, hands: o.write ? { R: [-.10 + Math.sin(t * 6) * .025, -.42, .83, , , , 'pinch'], L: [.15, -.40, .82, [-.5, -.86, -.1], 0, [0, 0, -1], 'soft'] } : o.eat ? { R: q, L: [.15, -.27, .70] } : KNEE_(w, .19, -.205, .700) }; },
  /** 반듯이 누운 자세: 등과 엉덩이가 요에 눌리고(bed 요 높이), 두 손은 배 위에 포개고, 팔꿈치와 발뒤꿈치는 요에 닿음. 무릎은 조금 굽고 발끝은 바깥으로 풀림. cov: 이불을 덮어 두 팔을 몸 옆에 둠 */
  sleep(w, t, o) {
    const b = Math.sin(t * 1.1), y = -.166 - b * .004;
    return { z: groundZ(w.x, w.y) + (o.bed ?? .123) + .118 * w.sc, tilt: -90, shut: o.open ? undefined : 1,
      t: { spine: [-3 + b * .5, 0, 0], neck: [-9, 0, (o.turn || 0) * .4], head: [o.open ? -1 : 1, 0, (o.turn ?? 7) * .6], 'thigh.L': [-9, 0, 9], 'shin.L': [38, 0, 0], 'foot.L': [16, 0, 10], 'thigh.R': [-17, 0, -13], 'shin.R': [52, 0, 0], 'foot.R': [10, 0, -10] },
      hands: o.cov ? { L: [.205, .05, .70, [.05, -.10, -1], V3(.8, .5, 0), [-.3, 1, 0], 'soft'], R: [-.205, .05, .70, [-.05, -.10, -1], V3(-.8, .5, 0), [.3, 1, 0], 'soft'] }
        : { L: [.105, y, .765, [-.96, -.06, -.20], V3(.75, .75, -.2), [0, 1, 0], 'soft'], R: [-.095, y - .034, .785, [.96, .02, -.20], V3(-.75, .75, -.2), [0, 1, 0], 'soft'] } };
  },
  /** 넘어져 바닥에 앉음: 다리는 앞으로 풀리고 두 손은 바닥을 짚음 */
  /** 세운 등받이에 기대어 앉음. 다리는 이불 속에 뻗고 두 손은 이불 위에. wave: 왼손을 조금 들어 보임 */
  recline(w, t, o) { const b = o.still ? 0 : Math.sin(t * 1.1), H = both2(.285, -.215, .515, [.05, -1, -.10], [0, 0, -1], 'soft'); return { k: 4, shut: o.shut, z: (o.bed ?? .45) + .10 * w.sc - .503 * w.sc, t: { hips: [-45, 0, 0], spine: [-6 + b * .5, 0, 0], neck: [o.shut ? 4 : 13, 0, 0], head: [o.shut ? 4 : 15, 0, o.turn || 0], 'thigh.L': [-37, 0, 4], 'thigh.R': [-36, 0, -4], 'shin.L': [1, 0, 0], 'shin.R': [0, 0, 0], 'foot.L': [o.shut ? 42 : 18, 0, 6], 'foot.R': [o.shut ? 42 : 18, 0, -6] }, hands: o.wave ? { L: [.300, -.225, .600 + Math.sin(t * 2.2) * .006, [.05, -.75, .75], 0, [0, -.6, -.7], 'soft', 0, 1], R: H.R } : H }; },
  /** 앉아서 오른발에 양말을 신음. pay 0~1: 발끝에서 발목까지 올라감. hold 로 멈춤 */
  sockon(w, t, o) { const c = ACTS.sit(w, t, { ...o }), q = o.pay ?? .3, z = .20 + q * .10; c.t = { ...c.t, spine: [44, 0, -4], chest: [18, 0, 0], neck: [4, 0, 0], head: [o.up ? -26 : 4, 0, 0], 'thigh.R': [-104, 0, -2], 'shin.R': [82, 0, 0], 'foot.R': [6, 0, 0] }; c.hands = { L: [-.01, -.42 + q * .05, z, [-.3, -.6, -.7], 0, [-1, 0, -.2], 'pinch'], R: [-.17, -.42 + q * .05, z, [.3, -.6, -.7], 0, [1, 0, -.2], 'pinch'] }; return c; },
  /** 두 손을 내밀고 기다렸다 함께 일어섬. to: 잡아 주는 사람, k 0~1: 앉은 데서 선 데까지. old: 일어서는 쪽 */
  rise(w, t, o) { const k = o.k_ ?? 0, e = k * k * (3 - 2 * k), M = o.mid(), h = s => { const v = w.root.worldToLocal(V3(M[0] + (o.old ? 1 : -1) * s * M[3], M[1] + (o.old ? 1 : -1) * s * M[4], M[2] + (o.old ? .012 : -.018))); return [v.x, v.y, v.z, [0, -1, o.old ? .1 : .05], 0, [0, 0, o.old ? -1 : 1], 'soft']; }; if (!o.old) return { k: 5, t: { spine: [lerp(24, 6, e), 0, 0], chest: [lerp(8, 2, e), 0, 0], neck: [4, 0, 0], head: [lerp(-6, 4, e), 0, 0], 'thigh.L': [-10 * (1 - e), 0, 4], 'shin.L': [12 * (1 - e), 0, 0] }, hands: { L: h(1), R: h(-1) } };
    const c = ACTS.sit(w, t, o), S1 = { hips: [0, 0, 0], spine: [16, 0, 0], neck: [6, 0, 0], head: [4, 0, 0] }, mixT = {}; for (const n of ['hips', 'spine', 'neck', 'head', 'thigh.L', 'thigh.R', 'shin.L', 'shin.R', 'foot.L', 'foot.R']) { const a = c.t[n] || [0, 0, 0], b = S1[n] || [/thigh/.test(n) ? -10 : /shin/.test(n) ? 12 : 0, 0, 0]; mixT[n] = a.map((x, i) => lerp(x, b[i], e)); } mixT.spine[0] += Math.sin(Math.PI * e) * 26; return { k: 7, z: lerp(c.z, groundZ(w.x, w.y) - .012, e), t: mixT, hands: { L: h(1), R: h(-1) } }; },
  fell(w, t) { const b = Math.sin(t * 1.3); return { k: 6, z: groundZ(w.x, w.y) - .45 * w.sc, t: { ...legs_(w, 'fell', { L: [[.15, -.455, .518], [.2, 0, 1], [.25, -.45, 1], [0, 1, .4]], R: [[-.16, -.30, .530], [-.35, -.2, 1], [-.25, -1, 0], [0, 0, 1]] }), spine: [-9 + b, 0, 4], chest: [6, 0, 0], neck: [10, 0, 0], head: [14, 0, -5] }, hands: { L: [.30, .10, .500, [.25, -.30, -1], V3(.5, .8, 0), [0, .2, -1], 'flat'], R: [-.30, .06, .500, [-.25, -.30, -1], V3(-.5, .8, 0), [0, .2, -1], 'flat'] } }; },
  /** 무릎을 꿇고 앞의 의자를 짚음 */
  /** 한쪽 무릎을 꿇고 의자를 짚음. rise 0~1: 의자를 밀며 엉덩이를 들고, 뒤의 발을 앞으로 옮겨 디딤 */
  prop(w, t, o) {
    const r = Math.round((o.rise || 0) * 48) / 48, e = (a, b) => { const c = clamp((r - a) / (b - a), 0, 1); return c * c * (3 - 2 * c); }, u = e(.18, .80), f = e(.42, .94), s = .045 * u, arc = Math.sin(f * Math.PI), lift = lerp(-.262, -.070, u), b = Math.sin(t * 7) * .5 * arc;
    return { k: r ? 9 : 4, lift, t: { ...legs_(w, 'prop' + r, { L: [[.105, lerp(.225, -.150, f) + s, .078 + .055 * arc - lift], [0, -1, lerp(-.6, .4, f)], [0, lerp(1, -1, f), -.50 * (1 - f) - .6 * arc], [0, -.15 - .85 * arc, lerp(-1, 1, f)]], R: [[-.11, -.225 + s, .080 - lift], [-.15, -1, .5], [0, -1, 0], [0, 0, 1]] }), spine: [lerp(18, 30, u) + b, 0, 0], chest: [lerp(6, 14, u), 0, 0], neck: [lerp(4, -6, u), 0, 0], head: [lerp(6, -8, u), 0, 0] }, hands: both2(.13, -.40 + s, .438 - lift, [-.05, -1, -.25], [0, .1, -1], 'flat') };
  },
  /** 보행기를 두 손으로 잡음 */
  /** 운구대의 손잡이를 두 손으로 잡음 */
  tiller(w, t, o) { return { ...(w.moving ? ACTS.walk(w, t, o) : { t: { spine: [4, 0, 0], neck: [6, 0, 0], head: [6, 0, 0] } }), hands: { L: [.128 / w.sc, -.415 / w.sc, 1.044 / w.sc, [0, -1, -.25], V3(.35, .5, -1), [0, 0, -1], 'ring'], R: [-.128 / w.sc, -.415 / w.sc, 1.044 / w.sc, [0, -1, -.25], V3(-.35, .5, -1), [0, 0, -1], 'ring'] } }; },
  walker(w, t, o) { return { ...(w.moving ? ACTS.walk(w, t, o) : { t: { spine: [12, 0, 0], chest: [4, 0, 0], neck: [2, 0, 0], head: [2, 0, 0] } }), hands: { L: [.265, -.20, .865, [0, -1, -.10], V3(.5, .8, 0), [0, 0, -1], 'ring'], R: [-.265, -.20, .865, [0, -1, -.10], V3(-.5, .8, 0), [0, 0, -1], 'ring'] } }; },
  cook(w, t) { const s = Math.sin(t * 4.2); return { t: { spine: [7, 0, s * 1.5], neck: [6, 0, 0], head: [9, 0, Math.sin(t * .5) * 4] }, hands: ((H, d) => { H.R[0] += d; H.R[2] += Math.abs(d) * .4; return H; })(both2(.12, -.33, .83, [-.32, -.94, .06], [-.88, .20, -.42], 'ring'), s * .05) }; },
  plane(w, t, o = {}) { const s = Math.sin(t * 2.6); return { t: { spine: [17 + s * 6, 0, 0], chest: [5, 0, s * 4], neck: [4, 0, 0], head: [6, 0, 0], 'thigh.L': [-14 - s * 5, 0, 0], 'shin.L': [14, 0, 0], 'thigh.R': [10, 0, 0] }, hands: planeH(s * .10, o.saw) }; },
  phone(w, t) { return { t: { spine: [4, 0, 0], neck: [4, 0, 0], head: [6, -6, Math.sin(t * .8) * 3] }, hands: { L: [.245, .024, .0, [-.10, -.75, .65], V3(.62, -.12, -.78), [-1, -.12, 0], /handset/.test(w.tel?.name) ? 'ring' : 'cup', 'head'], R: [-.24, -.10, .62] } }; },
  read(w, t, o) { if (o.palm) return { t: { spine: [6, 0, 0], neck: [12, 0, 0], head: [15, 0, Math.sin(t * .6) * 2] }, hands: { R: [-.075, -.30, .84, [.28, -.90, .18], V3(-.8, .5, -.8), [.20, .35, 1], 'soft'], L: [.085, -.29, .83, [-.28, -.90, .18], V3(.8, .5, -.8), [-.20, .35, 1], 'soft'] } }; return { t: { spine: [6, 0, 0], neck: [12, 0, 0], head: [14, 0, Math.sin(t * .6) * 2] }, hands: { R: [-.06, -.30, .86, , , , 'ring'], L: [.06, -.29, .85, , , , 'ring'] } }; },
  listen(w, t) { return { t: { spine: [6, 0, 0], neck: [2, 0, 22], head: [4, -4, 34] }, shut: 1, hands: ((H) => { H.L[2] -= .14; return H; })(both2(.21, -.27, 1.08, [.08, -.10, 1], [0, -1, -.05], 'flat')) }; },
  wash(w, t, o) { const s = Math.sin(t * 6); return { lift: -.348, t: { 'thigh.L': [-104, 0, 14], 'thigh.R': [-104, 0, -14], 'shin.L': [118, 0, 0], 'shin.R': [118, 0, 0], 'foot.L': [-14, 0, 0], 'foot.R': [-14, 0, 0], spine: [o.tool == 'rag' ? 56 : 40, 0, 0], chest: [o.tool == 'rag' ? 16 : 14, 0, 0], neck: [-14, 0, 0], head: [6, 0, 0] }, hands: ((H) => { H.R[1] += s * .028; H.R[2] += Math.abs(s) * .012; return H; })(both2(.075, -.585, .485, [-.40, -.80, -.45], [-.25, .30, -.90], 'fist')) }; },
  cover(w, t, o = {}) { return { k: 6, lift: -.432 + (o.bed || 0) / w.sc, t: { 'thigh.L': [-70, 0, 7], 'thigh.R': [-70, 0, -7], 'shin.L': [153, 0, 0], 'shin.R': [153, 0, 0], 'foot.L': [50, 0, 0], 'foot.R': [50, 0, 0], spine: [27, 0, 0], chest: [8, 0, 0], neck: [2, 0, 0], head: [4, 0, 0] }, hands: both2(.13, -.50, .751 + (o.up || 0), [-.12, -.90, -.35], [-.20, .30, -.90], 'ring') }; },
  cheer(w, t) { const s = Math.sin(t * 9); return { lift: Math.abs(s) * .05, t: { neck: [-12, 0, s * 4] }, hands: ((H) => { H.R[2] += s * .03; H.L[2] -= s * .03; return H; })(both2(.33, -.08, 1.40, [.22, -.10, 1], [-.25, -1, 0], 'soft')) }; },
  tall(w, t) { return { t: { head: [-2, 0, 0], 'uparm.L': [0, 8, 0], 'uparm.R': [0, -8, 0], chest: [-3, 0, 0] } }; },
  /** 난간 너머로 몸을 숙여, 누운 사람(o.w)의 왼손을 잡음. l: 왼손으로 밑을 받침, hem: 오른손이 잡을 이불 끝(세상 자리), g: 손가락 모양, up: 손을 뗀 높이, a: 더 숙인 정도 */
  clasp(w, t, o) {
    const B = o.w.B['hand.L'], at = (y, z, x = .062) => { const h = B.localToWorld(V3(0, 0, y)); h.z += z + (o.up || 0); h.x += x + (o.up || 0) * 1.2; return w.root.worldToLocal(h); }, r = o.hem ? w.root.worldToLocal(V3(...o.hem)) : at(-.045, .046), l = at(-.075, -.050, .045), a = o.a || 0;
    return { k: o.k || 3.2, t: { spine: [30 + a, 0, -5], chest: [10, 0, 0], neck: [4 + a * .5, 0, 0], head: [6 + a * .5, 0, 0] }, hands: {
      R: o.hem ? [r.x, r.y, r.z, [-.35, -.85, -.30], 0, [0, .30, -.95], 'pinch', 0, 1] : [r.x, r.y, r.z, [.04, -1, -.10], 0, [0, .10, -1], o.g || 'wrap', 0, 1],
      ...(o.l ? { L: [l.x, l.y, l.z, [-.04, -1, .06], V3(.6, .5, -.6), [0, .06, 1], o.g || 'under', 0, 1] } : {}) } };
  },
  lean(w, t, o) { return { t: { spine: [o.a ?? 48, 0, 0], chest: [10, 0, 0], neck: [6, 0, 0], head: [8, 0, Math.sin(t) * 3] }, hands: both2(.14, -.50, .54, [-.10, -.62, -.78], [-.65, .45, -.50], 'soft') }; },
  open(w, t) { return { lift: -.351, t: { 'thigh.L': [-104, 0, 14], 'thigh.R': [-104, 0, -14], 'shin.L': [118, 0, 0], 'shin.R': [118, 0, 0], 'foot.L': [-14, 0, 0], 'foot.R': [-14, 0, 0], spine: [16, 0, 0], head: [-4, 0, 0] }, hands: both2(.28, -.44, .69 + Math.sin(t * 2) * .01, [.12, -1, .10], [-.90, .05, .42], 'soft') }; },
  bow(w, t, o) { return { k: 4, t: { spine: [o.a ?? 38, 0, 0], chest: [8, 0, 0], neck: [10, 0, 0], head: [10, 0, 0] }, hands: ((a, up) => ({ L: [.075, -.205 - (up == 'L' ? .026 : 0), -.215, [-.86, -.10, -.50], 0, [0, 1, 0], 'soft', 1], R: [-.075, -.205 - (up == 'R' ? .026 : 0), -.215, [.86, -.10, -.50], 0, [0, 1, 0], 'soft', 1] }))(0, w.id == 'me_s' ? 'R' : 'L') }; },   // 공수: 두 손을 배 앞에 포갬. 상중에는 남자가 오른손을 위로
  kneel(w, t, o) { const d = o.d ?? 0; return { k: 5, lift: -.481, t: { 'thigh.L': [-82, 0, 7], 'thigh.R': [-82, 0, -7], 'shin.L': [165, 0, 0], 'shin.R': [165, 0, 0], 'foot.L': [50, 0, 0], 'foot.R': [50, 0, 0], spine: [8 + d * 47, 0, 0], chest: [d * 20, 0, 0], neck: [6 + d * 8, 0, 0], head: [6, 0, 0] }, hands: d ? { R: [-.07, -.56, .58, [.45, -1, 0], 0, [0, 0, -1], 'flat'], L: [.07, -.56, .58, [-.45, -1, 0], 0, [0, 0, -1], 'flat'] } : LAP_(.135, .118) }; },
  pray(w, t) { return { k: 4, t: { spine: [10, 0, 0], neck: [12, 0, 0], head: [12, 0, 0] }, hands: { R: [-.0185, -.262, .835, [.10, -.50, 1], 0, [1, 0, -.10], 'join'], L: [.0185, -.262, .835, [-.10, -.50, 1], 0, [-1, 0, -.10], 'join'] } }; },
  cross(w, t, o) { return { k: 9, t: { head: [6, 0, 0] }, hands: { R: [[-.100, -.362, 1.262, [.50, .10, .86], 0, [.1, 1, -.1], 'join'], [-.115, -.228, .90, [.96, .04, .26], 0, [0, 1, 0], 'join'], [.035, -.250, 1.00, [.86, .26, .44], 0, [-.2, 1, 0], 'join'], [-.125, -.270, .985, [-.28, .34, .90], 0, [.1, 1, -.3], 'join']][o.i || 0], L: [.10, -.225, .82, [-.97, .02, .14], 0, [0, 1, 0], 'join'] } }; },   // 이마, 가슴, 왼 어깨, 오른 어깨. 손끝이 닿고 손은 몸 앞에 있음
  give(w, t, o) { return { t: { spine: [7, 0, 0], head: [6, 0, 0] }, hands: { R: [-.075, -.40, o.h ?? .92, [.25, -1, .12], 0, [.55, 0, 1], 'cup'], L: [.075, -.40, o.h ?? .92, [-.25, -1, .12], 0, [-.55, 0, 1], 'cup'] } }; },
  hug(w, t, o) { const b = Math.sin(t * 1.2) * 1.2, q = o.side || 1; return { k: 2.2, z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .503 * w.sc, shut: 1, t: sit_({ hips: [0, 0, q * 5], spine: [5 + b, q * -4, q * 10], chest: [4, q * -4, q * 8], neck: [4, q * -5, 0], head: [5, q * -13, 0] }, w, o), hands: o.old ? { L: [.24 * q, -.30, .74], R: [-.05, -.30, .70] } : { L: [q * .42, -.20, .92], R: [q * .30, -.34, .80] } }; },
  /** 마주 앉아 안음. with: 안는 상대, open: 팔을 벌리고 있음(손 이름). 손은 상대의 가슴뼈에서 본 자리를 따라감. 몸이 서로 파고들지 않게 재어서 맞춘 값(HUG) */
  embrace(w, t, o) {
    const H = HUG[o.old ? 'old' : 'me'], c = o.with.B.chest, to = (x, y, z) => w.root.worldToLocal(c.localToWorld(V3(x, y, z)));
    const dir = (o, v) => to(o[0] + v[0], o[1] + v[1], o[2] + v[2]).sub(to(...o)).normalize(), on = s => { let [[x, y, z], e, F, N] = H[s]; if (!o.open?.includes(s)) { const p = [x, y, z]; return [...to(x, y, z).toArray(), dir(p, F), V3(...e), dir(p, N).toArray(), 'flat']; } if (o.open?.includes(s)) { const g = clamp((1.06 - Math.hypot(w.x - o.with.x, w.y - o.with.y)) / .42, 0, 1); x = Math.sign(x) * lerp(.37, .20, g); y = lerp(-.04, .18, g); } const k = clamp((y + .05) / .18, 0, 1), p = to(x, y, z); return [...p.toArray(), to(x - Math.sign(x) * k, y + (1 - k) * .8 + .1, z + .25).sub(p).normalize(), V3(...e)]; };
    return { k: 1.8, z: (o.gz ?? 0) + (o.seat ?? .367) - .503 * w.sc, shut: 1, t: sit_({ ...H.t, spine: [H.t.spine[0] + Math.sin(t * 1.1) * .3, 0, 0] }, w, o), hands: { L: on('L'), R: on('R') } };
  },
  beside(w, t, o) { const q = o.side || 1, b = Math.sin(t * 1.4), d = P.olddad, a = rad(d.yaw), h = d.B[q > 0 ? 'hand.R' : 'hand.L'].getWorldPosition(V3(0, 0, 0)), [x, y, z] = BESIDE; h.x += q * x * Math.cos(a) - y * Math.sin(a); h.y += q * x * Math.sin(a) + y * Math.cos(a); h.z += z; w.root.worldToLocal(h); // 손은 아버지의 손등을 따라감
    if (o.sh) { const c = d.B.chest.getWorldPosition(V3()), u = [q * .15, -.03]; h.set(c.x + u[0] * Math.cos(a) - u[1] * Math.sin(a), c.y + u[0] * Math.sin(a) + u[1] * Math.cos(a), c.z + .165); w.root.worldToLocal(h); return { z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .503 * w.sc, t: sit_({ spine: [4 + b, 0, q * 14], chest: [0, 0, q * 16], head: [8, 0, q * -14] }, w, o), hands: { [q > 0 ? 'L' : 'R']: [h.x, h.y, h.z, V3(q * .5, -.75, -.43).normalize(), V3(q * -.2, .9, .1), [0, -.35, -1], 'soft'], [q > 0 ? 'R' : 'L']: LAP_()[q > 0 ? 'R' : 'L'] } }; }   // 등 뒤로 팔을 둘러 먼 쪽 어깨에 손을 얹음
    if (o.btn) { const c = d.B.chest.getWorldPosition(V3()), CC = [-.103, -.2445, .0995], u = o.col ? [q * CC[0], CC[1]] : [q * .055, -.290]; h.set(c.x + u[0] * Math.cos(a) - u[1] * Math.sin(a), c.y + u[0] * Math.sin(a) + u[1] * Math.cos(a), c.z + (o.col ? CC[2] + Math.sin(t * 1.3) * .006 : .015 + Math.sin(t * .9) * .045)); w.root.worldToLocal(h); return { z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .503 * w.sc, t: sit_({ spine: [8 + b, 0, q * 12], chest: [4, 0, q * 16], head: [8, 0, 0] }, w, o), hands: { [q > 0 ? 'L' : 'R']: o.col ? [h.x, h.y, h.z, V3(q * .45, 0, .89).normalize(), 0, [q * .30, .9, -.15], 'pinch', 0, 1] : [h.x, h.y, h.z, V3(q * .85, .30, .10).normalize(), 0, [0, 1, -.25], 'pinch', 0, 1], [q > 0 ? 'R' : 'L']: LAP_()[q > 0 ? 'R' : 'L'] } }; }   // 옷 단추를 채워 줌: 아버지의 가슴 앞을 따라감
    return { z: (o.gz ?? groundZ(w.x, w.y)) + (o.seat ?? .367) - .503 * w.sc, t: sit_({ spine: [4 + b, 0, 0], head: [o.down || 3, 0, 0] }, w, o), hands: { [q > 0 ? 'L' : 'R']: [h.x, h.y, h.z, V3(q * .6, -1, -.69).normalize(), V3(q * -.73, -.09, .64), [q * .1, .35, -1], 'soft'], [q > 0 ? 'R' : 'L']: LAP_()[q > 0 ? 'R' : 'L'] } }; },
  measure(w, t) { return { t: { spine: [6, 0, 0], neck: [6, 0, 0], head: [14, 0, 0] }, hands: { R: [-.06, -.47, 1.18 + Math.sin(t * 8) * .008, [.12, -.62, .75], 0, [.35, -.80, -.45], 'pinch', 0, 1], L: [.175, -.38, 1.02, [-.05, -.18, 1], 0, [-.05, -1, 0], 'flat', 0, 1] } }; },
};

// ---------- 집의 생김새: 바닥 높이, 막힌 곳, 길 찾기 ----------
const HOME = (x, y) => x > 2.68 && y > -2.35 ? 'factory' : y > -1.5 && x < 2.7 && x > -9.3 ? x > -2.64 ? 'maru' : x > -6.24 ? 'an' : 'ai' : y > -2.27 && x < 2.65 && x > -9.25 ? 'porch' : 'yard';
const region = (x, y) => era == 'gyeot' ? 'gyeot' : PLACE[era]?.box ? era : HOME(x, y);
const STONES = [[-8.15, -7.22], [-4.88, -3.95], [-.70, .70]];      // 마루 앞 디딤돌 셋
const groundZ = (x, y) => { const p = PLACE[era]?.sets[0]; if (p == 'gyomun') return y > .54 ? .04 : y > .26 ? .08 : 0; if (p == 'gil73') return y > .4 ? .04 : 0; if (p == 'binso' || p == 'binso2') return x > .2 && x < 2.9 && y > .15 ? -.06 : 0; const r = region(x, y); return r == 'yard' && y > -2.76 && STONES.some(([a, b]) => x > a && x < b) ? -.12 : ['factory', 'yard'].includes(r) ? -.25 : 0; };   // 길턱과 보도, 빈소 현관은 한 단 낮음
/** 겉옷을 입을 만큼 추운 자리. COLD 1 바깥에서, 2 안에서도(찾아간 곳). 비운 옛집은 안에서도 벗지 않음 */
let COLD = 0;
const chilly_ = w => { if (w.outer !== undefined) return w.outer; if (/^(sleep|cover|laid)$/.test(w.act)) return 0; if (COLD > 1 || era == 'e25' && /^(me|me_s|hj)$/.test(w.id)) return 1; return (COLD || era == 'e97' || WX.kind == 'snow' || WX.kind == 'sleet') && (PLACE[era].box ? PLACE[era].out : ['yard', 'porch'].includes(region(w.x, w.y))) ? 1 : 0; };
const WALLS = [[-9.4, 2.72, 1.42, 1.7], [-2.70, -2.58, -1.55, -.58], [-2.70, -2.58, .28, 1.6], [-6.30, -6.18, -1.5, 1.6], [-9.35, -9.18, -2.3, 1.6], [2.58, 2.74, -1.55, -.18], [2.58, 2.74, .73, 1.8], [2.62, 2.86, -2.4, -1.5],
  [2.7, 9.2, 1.66, 1.9], [9.02, 9.3, -2.4, 1.9], [2.7, 3.95, -2.42, -2.24], [7.85, 9.2, -2.42, -2.24], [-9.3, -8.14, -1.57, -1.43], [-7.26, -4.84, -1.57, -1.43], [-3.96, -.88, -1.57, -1.43], [.88, 2.7, -1.57, -1.43],
  [-10.6, -9.95, -9, 2], [9.6, 10.2, -9, 2], [-11, 11, -8.6, -8.05], [-10.4, -9.3, -2.2, 2], [9.2, 9.8, -2.4, 2],
  [-2.95, -1.85, -4.42, -3.62], [1.0, 2.5, -3.66, -2.82], [-8.46, -6.74, -4.76, -3.64], [-5.56, -5.24, -5.36, -5.04], [.82, .98, -6.28, -6.12], [4.52, 4.68, -6.28, -6.12],
  [-.76, .77, 1.0, 1.5], [.78, 1.40, .96, 1.5], [5.65, 7.05, .46, 1.02]];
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
  e79: { sets: [...HS_, 'e79'] }, e80: { sets: [...HS_, 'spring', 'e79'], era: 'e79' }, e86: { sets: [...HS_, 'autumn', 'e86'] }, e91: { sets: [...HS_, 'summer', 'e86'], era: 'e86' }, e87: { sets: [...HS_, 'summer', 'e86'], era: 'e86' }, e14: { sets: [...HS_, 'summer', 'e06'], era: 'e06' },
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
  jeol: { sets: ['jeol'], box: [-3.5, 3.5, -3.0, .85], b: [], cam: [6.6, 24, -1.2, 1.2, .2], p1: [-1.9, -.6, 2.3], p2: [1.9, -.6, 2.3] },
  bam: { sets: ['bam'], box: [-4.2, 3.7, -1.6, 1.3], b: [[-3.72, -2.64, -.56, 1.5], [-1.28, -1.12, .36, 1.5], [1.42, 1.58, .36, 1.5], [2.15, 2.72, .72, 1.5], [3.2, 3.7, .95, 1.5]], cam: [7.0, 21, -2.6, 2.2, .2], p1: [.15, -.3, 2.2], p2: [2.7, -.1, 2.2] },
  gobyeol: { sets: ['gobyeol'], box: [-3.0, 3.0, -1.7, 1.5], b: [[1.45, 2.65, 1.06, 1.6], [-3.07, -2.03, 1.07, 1.6], [-.42, .42, -1.15, 1.15]], cam: [6.4, 23, -1.0, 1.0, .3], p1: [0, -.3, 2.3], p2: [0, 3.0, 2.3], hard: 1 },
  sugol: { sets: ['sugol'], box: [-2.4, 2.4, -1.7, 1.28], b: [[-2.42, -1.95, -.3, 1.0], [1.95, 2.42, -.3, 1.0], [-1.88, -1.42, 1.13, 1.6], [1.42, 1.88, 1.13, 1.6]], cam: [6.0, 23, -.8, .8, .3], p1: [0, -.2, 2.2], hard: 1 },
  bongan: { sets: ['bongan'], box: [-3.5, 3.5, -1.6, 1.22], b: [[-3.44, -2.76, -.27, .87], [2.62, 3.3, -.3, .9]], cam: [6.2, 20, -1.8, 1.8, .4], p1: [0, 0, 2.2], hard: 1 },
  sup: { sets: ['sup'], box: [-9, 9, -3.2, 2.7], b: [...T_([[-6.2, 1.6], [-3.9, .9], [-1.7, 1.9], [.9, .8], [3.2, 1.8], [5.4, .9], [7.6, 1.9]]), [-3.75, -2.25, -.68, -.05]], cam: [7.8, 20, -7, 7, .6], out: 1 },
  jandi: { sets: ['jandi'], box: [-9, 9, -3.2, 2.7], b: [[-6.3, -4.9, .75, 1.05], [-8.2, -6.6, .4, 1.2], [2.8, 6.4, -.55, 2.95], [.88, 2.32, -.1, .46]], cam: [7.8, 21, -7, 7, .5], out: 1 },
  bada: { sets: ['bada'], box: [-4.4, 4.1, -1.2, 1.38], b: [[-4.2, -2.4, -.56, 1.26], [-2.32, -.68, .95, 1.45]], cam: [7.6, 17, -1.5, 2.6, .8], out: 1 },
  bus: { sets: ['bus'], box: [-3.2, 3.2, -.45, .2], b: [], cam: [5.4, 16, -1.2, .8, .3], p1: [-1.2, 0, 2.0], p2: [1.6, 0, 2.0], hard: 1 },
  sijang: { sets: ['sijang'], box: [-9.6, 9.6, -2.6, .8], b: [[-9.6, -7.2, -.1, .8], [-5.75, -3.45, .15, .8], [-3.3, -2.8, .3, .8], [-1.9, .5, .25, .8], [1.6, 4.4, .25, .8], [6.1, 7.45, -.4, .8], [8.4, 9.6, -.1, .8]], cam: [6.8, 19, -8, 8, .5], p1: [-3.8, -.2, 2.4], p2: [6.8, -.2, 2.4], out: 1, hard: 1 },
  dwit: { sets: ['dwit'], box: [-2.2, 2.2, -1.4, 1.5], b: [[-1.75, -.55, .1, 1.3], [1.6, 2.2, -.4, 1.5]], cam: [5.8, 20, -.8, .8, .3], p1: [-1.1, .2, 1.9], p2: [1, -.3, 2.1] },
  gil73: { sets: ['gil73'], box: [-10.4, 10.4, -2.6, 1.5], b: [[-10.4, 3.4, 1.1, 1.5], [3.5, 5.2, .95, 1.5], [5.6, 10.4, 1.3, 1.5]], cam: [7.8, 17, -8, 8, .5], out: 1 },
  sajin: { sets: ['sajin'], box: [-2.7, 2.7, -1.8, 1.2], b: [[-.3, .3, .3, .8], [-2.2, -1.7, -.6, -.1], [1.7, 2.2, -.6, -.1], [2.0, 2.5, -1.1, -.6]], cam: [6.0, 19, -.8, .8, .3], p1: [-1.6, -.4, 2.0], p2: [1.6, -.4, 2.0] },
  myo: { sets: ['myo'], box: [-9, 9, -3.3, 2.7], b: [...[-7.4, -4.4, 4.4, 7.4].map(x => [x - 1.45, x + 1, -.72, 1.95]), [-.56, .56, -.26, 2.06], [1.68, 2.92, .20, 2.12]], cam: [7.8, 21, -7, 7, .5], out: 1 },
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
  for (const { g, k } of geos(w.raw)) if (k != 'ink') { const P = g.attributes.position.array, I = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array; for (let v = 0; v < P.length / 3; v++) if (I[v * 4] == i && W[v * 4] > 200) for (let c = 0; c < 3; c++) { const q = P[v * 3 + c]; if (q < lo[c]) lo[c] = q; if (q > hi[c]) hi[c] = q; } }
  return { c: V3((lo[0] + hi[0]) / 2 - h[0], (lo[1] + hi[1]) / 2 - h[1], (lo[2] + hi[2]) / 2 - h[2]), r: Math.max(hi[0] - lo[0], hi[1] - lo[1]) / 2, z: (hi[2] - lo[2]) / 2 };
}
const CORD = new THREE.MeshBasicMaterial({ color: '#2b2b30', side: THREE.DoubleSide });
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
  if (w.act == 'idle' || w.moving) for (const p of PEOPLE) if (p !== w && p.on && p.act == 'floor' && !p.moving) { const dx = w.x - p.x, dy = w.y - p.y, d = Math.hypot(dx, dy), m = .235 * (w.sc + p.sc) + .10 - d; if (m > 0 && d > .02) { ax += dx / d * m; ay += dy / d * m; } }      // 바닥에 앉은 사람의 무릎과 겹치지 않게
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
function rebuild() { const p = PLACE[era]; blocks = p.box ? [...p.b, ...extra.values()] : [...WALLS, ...(ERA[p.era || era] || []), ...TV.block(era), ...extra.values()]; }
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
const set_ = n => SETS[n] ??= (() => { const o = CUT[n] ? model('w_' + n, false, CUT[n], n) : model('w_' + n); const x = SALIM.extra(n); if (x) o.add(...x.children); if (n == 'summer') SUMMER.lush(o); if (n == 'e06' || n == 'e25') SUMMER.grown(o); scene.add(o); return o; })();
/** 고른 것에 따라 글씨와 사진이 달라지는 곳을 다시 붙임 */
function redress(n) { const o = SETS[n]; if (!o) return; for (const m of [...o.children]) if (!m.material) { m.removeFromParent(); for (const c of m.children) c.geometry.dispose(); } else if (m.material.map && m.material !== MAT.plaid0) { m.removeFromParent(); m.geometry.dispose(); } dress(o, 'w_' + n); }
function setEra(n) {
  if (typeof TEL != 'undefined') TEL.close();
  era = n; const P_ = PLACE[n]; U.tile.value = P_.hard ? .5 : 0; for (const k in SETS) SETS[k].visible = false;
  for (const k of P_.sets) { const o = set_(k); o.visible = true; o.position.y = P_.y || 0; }
  const b = P_.box; if (b) { X0 = b[0] - .2; Y0 = b[2] - .2; NX = Math.ceil((b[1] - b[0] + .4) / CELL); NY = Math.ceil((b[3] - b[2] + .4) / CELL); } else { X0 = -10.2; Y0 = -8.4; NX = 170; NY = 88; }
  const W_ = P_.sets.flatMap(k => (WIN['w_' + k] || []).map(w => [w[0], w[1], w[2] / 2, w[3] / 2, w[4] + (P_.y || 0)])).slice(0, 8); U.win.value.forEach((v, i) => W_[i] ? v.set(...W_[i].slice(0, 4)) : v.set(0, 0, 0, 0)); W_.forEach((w, i) => { U.winY.value[i] = w[4]; });
  LAMPS.maru.position.set(...(P_.p1 || LPOS.maru)); LAMPS.an.position.set(...(P_.p2 || LPOS.an));
  COLD = 0; extra.clear(); rebuild(); grid_(); weather(); FAR.show(n); SALIM.show(n); TV.show(n); CLOCK.show(n); CAL.show(n); LEAF.show(n); PHYS.reset(); sacra_(n);
}
/** 종교마다 다른 집안 살림. w: 마루 벽에 거는 것, d: 그 아래 서랍장에 두는 것, g: 아버지 곁의 새집. [이름, x, y, z, 도는 각, 크기]. 의식 없이(4)는 두지 않음 */
const SAC_ = [
  { d: [['jegi', -2.38, 1.21, .582, 8, .85]], g: [['jegi', 1.555, 41.175, .70, 0, .62]] },
  { w: ['jeoldal', -2.303, 1.47, 1.42], d: [['bo', -2.38, 1.20, .582], ['cho', -2.40, 1.25, .585, 22], ['bulgyeong', -2.36, .62, .582, 78], ['yeomju', -2.35, .64, .609, 100, .7]], g: [['yeomju', 1.55, 41.18, .70, 0, .85]] },
  { w: ['byeoksip', -2.29, 1.487, 1.48], d: [['bo', -2.38, 1.20, .582], ['chansong', -2.38, 1.20, .585, 68]], g: [['byeoksip', -1.42, 41.565, 1.62], ['chansong', 1.552, 41.185, .70, 84, .78]] },
  { w: ['gosang', -2.29, 1.487, 1.50], d: [['bo', -2.38, 1.20, .582], ['seongmo', -2.40, 1.25, .585, 22, 1.15], ['cho', -2.29, 1.17, .585, 22], ['seonggyeong', -2.36, .62, .582, 78], ['mukju', -2.35, .64, .623, 100, .62]], g: [['gosang', -1.42, 41.565, 1.62], ['seongmo', 1.52, 41.155, .70, -10, 1.1]] },
  {},
  { w: ['ilwonaek', -2.303, 1.495, 1.48], d: [['bo', -2.38, 1.20, .582], ['gyojeon', -2.38, 1.20, .585, 74], ['yeomju', -2.36, .62, .582, 100, .9]], g: [['ilwonaek', -1.42, 41.575, 1.62], ['gyojeon', 1.552, 41.185, .70, 84, .82]] },
];
const SACRA = () => { const q = SAC_[RT_()]; return [...new Set([...(q.w ? [q.w] : []), ...(q.d || []), ...(q.g || [])].map(a => 'i_' + a[0]))]; };
function sacra_(n) {
  for (const k in PROPS) if (k.startsWith('sac_')) take(k); const q = SAC_[RT_()]; if (!SACRA().every(k => RAW[k])) return; const a = ([m, ...r], w) => put('sac_' + (w ? 'gs' : m), m, ...r);
  if (q.w && ['e06', 'e14', 'e23', 'e24', 'e25'].includes(n)) a(q.w, 1);
  if (['e06', 'e14', 'e23', 'e24'].includes(n)) q.d?.forEach(p => a(p));
  if (n == 'gyeot' && moved_()) q.g?.forEach(p => a(p));
}
const moved_ = () => FLOW()[S.part]?.ci >= 9;
const PROPS = {};
/** 물건 놓기. o: 자리, yaw, k 크기, own 늘 색이 있음 */
/** 상에 놓인 납작한 물건 밑의 옅은 그림자. 없으면 떠 보임 */
const UNDER = new THREE.MeshBasicMaterial({ color: '#2a1408', transparent: true, opacity: .34, depthWrite: false });
function under(o, w, l, y) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), UNDER); m.position.set(.004, y, .0006); o.add(m); return m; }
function put(id, m, x, y, z, yaw = 0, k = 1, own = false) { take(id); const o = model('i_' + m, own); o.position.set(x, y, z); o.rotation.z = rad(yaw); o.scale.setScalar(k); scene.add(o); return PROPS[id] = o; }
function take(id) { PROPS[id]?.removeFromParent(); delete PROPS[id]; }
function clearProps() { for (const k in PROPS) take(k); }

// ---------- 비, 눈, 꽃잎 ----------
const WX = { kind: '', n: 0, m: null, p: [] };
const WK = { rain: [420, '#e9f2f6', .55, 8.5], sleet: [260, '#f2f5fa', .9, 2.6], snow: [220, '#ffffff', 1, .55], petal: [110, '#f4c6cf', 1, .42], leaf: [46, '#d98a3a', 1, .5], dust: [60, '#fff6dc', .55, .05] };
/** 하늘에서 내리는 것. 집 안에는 내리지 않음 */
function weather(k = '') {
  if (WX.kind == k) return; WX.kind = k; WX.m?.removeFromParent(); WX.m = null; if (!k) return;
  const [n, c, o] = WK[k], g = k == 'rain' ? new THREE.BoxGeometry(.006, .006, .34) : k == 'petal' ? new THREE.CircleGeometry(.026, 5) : k == 'leaf' ? new THREE.CircleGeometry(.05, 4) : new THREE.PlaneGeometry(...Array(2).fill(k == 'dust' ? .019 : k == 'sleet' ? .036 : .056)), soft = k != 'rain' && k != 'petal' && k != 'leaf';
  const m = WX.m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: c, map: soft ? flake_() : null, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false }), n); m.frustumCulled = false; scene.add(m);
  WX.p = Array.from({ length: n }, () => ({ x: rnd(-9, 9), y: rnd(-7, 9), z: rnd(-.2, 6), a: rnd(0, 6), s: rnd(.75, 1.25) }));
}
/** 가장자리가 부드러운 둥근 점(눈송이, 먼지)과 입김 한 덩이 */
const dot_ = (key, stops) => board(key, 64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); stops.forEach(([p, a]) => g.addColorStop(p, `rgba(255,255,255,${a})`)); x.clearRect(0, 0, 64, 64); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
const flake_ = () => dot_('flake', [[0, 1], [.46, 1], [.72, .55], [.9, .1], [1, 0]]);
// 눈 오는 바깥에서 내쉬는 입김. 걸으면 잦고 달리면 더 잦아짐
const BR = { m: null, n: 110, p: [], i: 0 };
function breathe_(dt) {
  const cold = WX.kind == 'snow' || WX.kind == 'sleet'; if (!cold && !BR.m?.visible) return;
  if (!BR.m) {
    const g = new THREE.PlaneGeometry(1, 1), mt = new THREE.MeshBasicMaterial({ map: dot_('puff', [[0, .62], [.3, .44], [.62, .15], [1, 0]]), color: '#f6f9ff', transparent: true, depthWrite: false }); BR.a = new THREE.InstancedBufferAttribute(new Float32Array(BR.n), 1); g.setAttribute('al', BR.a);
    mt.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('void main() {', 'attribute float al; varying float vA; void main() { vA = al;'); s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying float vA; void main() {').replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= vA;'); };
    BR.m = new THREE.InstancedMesh(g, mt, BR.n); BR.m.frustumCulled = false; BR.m.renderOrder = 3; scene.add(BR.m); BR.p = Array.from({ length: BR.n }, () => ({ t: 9, L: 1, p: V3(), v: V3() }));
  }
  let live = 0;
  if (cold) for (const w of Object.values(P)) {
    if (!w?.on || !w.root.visible || !w.B?.head || !(PLACE[era].box ? PLACE[era].out : ['yard', 'porch'].includes(region(w.x, w.y)))) continue;
    const T = w.run_ ? 1.25 : w.moving ? 2.2 : 3.3; w.br = (w.br ?? Math.random() * T) + dt; if (w.br > T) w.br -= T; if (w.br > (w.run_ ? .5 : .85)) { w.brn = 0; continue; }
    w.brn = (w.brn || 0) + dt; if (w.brn < .055) continue; w.brn = 0;
    const q = BR.p[BR.i = (BR.i + 1) % BR.n], a = w.B.head.localToWorld(V3(0, -.262, .010)), b = w.B.head.localToWorld(V3(0, -.60, -.05)); q.v.copy(b).sub(a).normalize().multiplyScalar(rnd(.30, .46)); q.v.x += rnd(-.04, .04); q.v.y += rnd(-.04, .04); q.p.copy(a); q.t = 0; q.L = rnd(1.1, 1.7); q.r = rnd(0, 6.28); q.k = w.sc < .8 ? .8 : 1; q.dm = lerp(.86, .42, clamp(q.v.dot(b.copy(cam.position).sub(a).normalize()) / q.v.length(), 0, 1) ** 2);
  }
  BR.p.forEach((q, i) => {
    q.t += dt; const u = q.t / q.L; if (u >= 1) { BR.a.array[i] = 0; wO.scale.setScalar(0); } else { live++; q.v.multiplyScalar(Math.exp(-dt * 1.9)); q.p.addScaledVector(q.v, dt); q.p.z += dt * .075; q.p.x += dt * .05; BR.a.array[i] = Math.min(1, u * 9) * (1 - u) ** 1.3 * (q.dm ?? .8); wO.scale.setScalar(q.k * (.045 + .20 * Math.sqrt(u))); }
    wO.position.copy(q.p); wO.quaternion.copy(cam.quaternion); wO.rotateZ(q.r || 0); wO.updateMatrix(); BR.m.setMatrixAt(i, wO.matrix);
  });
  BR.a.needsUpdate = true; BR.m.instanceMatrix.needsUpdate = true; BR.m.visible = cold || live > 0;
}
const wM = new THREE.Matrix4(), wO = new THREE.Object3D();
function tickWeather(dt) {
  if (!WX.m) return; const k = WX.kind, v = WK[k][3], cx = C.t.x, cy = C.t.y, home = !PLACE[era].box && era != 'gyeot', house = (x, y) => y > -2.75 && y < 2 && x > -9.6 && x < 9.4, near = home && k != 'dust' && house(cx, cy) ? cam.position.distanceTo(C.t) + .5 : 0;      // 방 안을 비출 때는 걷어 낸 앞벽 쪽의 눈과 비를 숨김
  WX.p.forEach((q, i) => {
    q.a += dt * 1.6; q.z -= v * q.s * dt; if (k != 'rain') { q.x += Math.sin(q.a) * dt * .32 + dt * .12; q.y += Math.cos(q.a * .7) * dt * .16; }
    if (q.z < -.25) { if (k == 'leaf' || k == 'petal') PHYS.land(cx + ((q.x - cx + 900) % 18) - 9, cy + ((q.y - cy + 1608) % 16) - 7, k); q.z += 6; q.x = rnd(-9, 9); q.y = rnd(-7, 9); }
    const x = cx + ((q.x - cx + 900) % 18) - 9, y = cy + ((q.y - cy + 1608) % 16) - 7, out = home && k != 'dust' && house(x, y);
    if (k == 'rain') wO.rotation.set(0, .04, 0); else if (k == 'dust' || k == 'snow' || k == 'sleet') wO.quaternion.copy(cam.quaternion); else wO.rotation.set(q.a, q.a * .7, q.a * .3);
    wO.position.set(x, y, k == 'dust' ? q.z % 2.2 : q.z); wO.scale.setScalar(out || near && cam.position.distanceTo(wO.position) < near || k == 'leaf' && cam.position.distanceTo(wO.position) < 3.6 || (k == 'rain' || k == 'snow' || k == 'sleet') && Math.hypot(x - cam.position.x, y - cam.position.y) < 2.2 ? 0 : k == 'snow' || k == 'sleet' ? q.s * q.s : 1); wO.updateMatrix(); WX.m.setMatrixAt(i, wO.matrix);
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
  const N = PHONE ? 1024 : 2048, rt = new THREE.WebGLRenderTarget(N, N, { type: THREE.HalfFloatType, generateMipmaps: false }), c = new THREE.OrthographicCamera(-7, 7, 7, -7, .1, 4), hid = [], col = new THREE.Color(), low = new THREE.Color().setRGB(-9, 0, 0);
  const m = new THREE.ShaderMaterial({ vertexShader: '#include <common>\n#include <skinning_pars_vertex>\nvarying float vZ;void main(){vec3 transformed=position;\n#include <skinbase_vertex>\n#include <skinning_vertex>\nvec4 w=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\nw=modelMatrix*w;vZ=w.z;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying float vZ;void main(){gl_FragColor=vec4(vZ,0.,0.,1.);}', toneMapped: false });
  c.up.set(0, 1, 0); U.top.value = rt.texture;
  return () => {
    const q = 14 / N, x = Math.round(C.t.x / q) * q, y = Math.round(C.t.y / q) * q; U.tc.value.set(x, y, 0);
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
  for (const p of PEOPLE) p.tick(dt);
  for (const s of spots) s.r += (s.to - s.r) * (1 - Math.exp(-dt * 1.3));
  if (U.all.to !== undefined) { U.all.value = U.all.to > .5 ? (U.all.value < 1 ? U.all.value + dt * .5 : 1) : 0; if (U.all.value > 1) U.all.value = 1; }
  const B = U.blobs.value; B.forEach((b, i) => { const s = spots[i]; s ? b.set(s.x, s.y, s.z, s.r) : b.w = 0; });
  if (hero && U.all.value < 1) B[23].set(hero.x, hero.y, hero.z + .5, 1.05 + .06 * Math.sin(performance.now() / 700));
  // 앞벽. 화면이 바뀐 직후에는 서서히가 아니라 바로 비킴
  const jump = C.p.distanceTo(L.at ??= V3(0, 0, 99)) > 1.2; L.at.copy(C.p);
  if (hero && !PLACE[era].box && era != 'gyeot') { const g = C.fix ? (C.fix.wall ? 'yard' : HOME(C.fix.t.x, C.fix.t.y)) : region(hero.x, hero.y); CUT.front.to = ['maru', 'an', 'ai', 'porch'].includes(g) ? 1 : 0; CUT.front2.to = g == 'factory' || g == 'maru' && (C.fix ? C.fix.t.x : hero.x) > (CUT.front2.to ? .55 : .8) ? 1 : 0; }      // 마루 오른쪽을 볼 때는 공장 앞벽과 지붕도 걷음(화면 오른쪽을 가림)
  for (const k in CUT) { const c = CUT[k]; c.value = clamp(c.value + Math.sign(c.to - c.value) * dt * 2.6, 0, 1); if (jump || Math.abs(c.to - c.value) < .02) c.value = c.to; if (SETS[k] && !PLACE[era].box && era != 'gyeot') { SETS[k].visible = c.value < 1; for (const m of SETS[k].children) { m.cast0 ??= m.castShadow; m.castShadow = m.cast0 && !c.to; } } }
  // 빛
  const e = 1 - Math.exp(-dt * .9), a = L.cur, b = L.to;
  const lit = () => { const r = L.in ? b.rm : b, e_ = L.snap || jump && L.was != L.in ? 1 : e; for (const k of ['sun', 'am', 'sky', 'glow']) a[k].lerp(r[k], e_); a.si = lerp(a.si, r.si, e_); a.ai = lerp(a.ai, r.ai, e_); U.sc.value.lerp(b.rm.w, e_); if (b.rm.d) U.sd.value.lerp(b.rm.d, e_).normalize(); L.snap = 0; L.was = L.in; };
  // 방 안에는 지붕이 있으니 해가 비스듬히 들지 않고 위에서 내려옴
  if (LAMPS.gyeot.intensity > .05 && era == 'gyeot') U.lp.value.set(...LPOS.gyeot, 1); else U.lp.value.w = 0;   // 스탠드 빛의 그림자
  const P_ = PLACE[era]; L.in = P_.box ? !P_.out : era == 'gyeot' || !!(CUT.front.to || CUT.front2.to); U.room.value = jump ? +L.in : lerp(U.room.value, +L.in, 1 - Math.exp(-dt * 2.5));
  lit(); if (jump) a.dir.copy(L.in ? b.room : b.dir); else a.dir.lerp(L.in ? b.room : b.dir, 1 - Math.exp(-dt * 2.5));
  const pz = 1 - U.all.value;
  sun.color.copy(a.sun); sun.intensity = a.si; ambient.color.copy(a.am).multiplyScalar(1.13); ambient.groundColor.copy(a.am).multiply(BOUNCE); ambient.intensity = a.ai; U.glow.value.copy(a.glow); EYE.value.set('#fff6e2').multiplyScalar(lerp(.34, 1, clamp(Math.max(a.glow.r, LAMPS.maru.intensity / 10, LAMPS.an.intensity / 10), 0, 1)) * EYE.k); U.pane.value.copy(a.glow).lerp(PANE, (1 - a.glow.r) * Math.min(1, LAMPS.maru.intensity / 14));   // 밤에 마루 불을 켜면 창살문이 따뜻하게 비침
  (L.hz ??= SKYL.uB.value.clone()).lerp(SKYL.uB.value, jump ? 1 : e); FAR.void_(scene.background.copy(a.sky).lerp(L.hz, .62)).lerp(U.paper.value, pz * .85); scene.fog.color.copy(scene.background);
  for (const k in LAMPS) { const l = LAMPS[k]; l.intensity = lerp(l.intensity, lampTo[k] || 0, 1 - Math.exp(-dt * 4)); }
  tickWeather(dt); breathe_(dt); PHYS.step(dt); SALIM.tick(dt); TV.tick(dt); CLOCK.tick(dt);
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
  if (introOn || POST.busy) { hold_ = 0; return; }
  tune(dt); POST.draw();
  if (snapWait) { const c = document.createElement('canvas'); c.width = 560; c.height = 350; const s = Math.min(cv.width / 560, cv.height / 350); c.getContext('2d').drawImage(cv, (cv.width - 560 * s) / 2, (cv.height - 350 * s) / 2, 560 * s, 350 * s, 0, 0, 560, 350); const w = snapWait; snapWait = null; w(c.toDataURL('image/jpeg', .76)); }
}
// 느린 컴퓨터에서는 그림자를 한 장 걸러 그리고 해상도를 낮춤
let slow = 0, acc = 0, cnt = 0, fr = 0, was = 0, bad = 0, hold_ = 0; gl.shadowMap.autoUpdate = false;
function tune(dt) { U.fine.value = slow < 1 ? 1 : 0; U.time.value += dt; LEAF.thin([1, .6, .35, .2, .1][slow]); gl.shadowMap.needsUpdate = slow < 1 || fr++ % (slow > 3 ? 6 : 2) == 0; acc += dt;
  const n = performance.now(), ms = n - was; was = n; hold_ ||= n + 2500; if (n < hold_) { acc = cnt = bad = 0; return; }      // 켠 직후와 새 장면의 첫 2.5초는 준비하느라 잠깐 버벅이는 때라 재지 않음
  bad = ms > 120 && !document.hidden ? bad + 1 : 0; const end = PHONE ? 3 : 4; if (bad == 4 && !AUTO.off && slow < end) { level(ms > 300 ? end : Math.min(end, slow + 2)); acc = cnt = bad = 0; }      // 아주 느리면 90장을 기다리지 않고 바로 내림
  if (++cnt == 90 || acc > 1.9) { if (!AUTO.off && acc / cnt > [.021, .024, .028][slow] && !document.hidden) level(slow + 1); acc = cnt = 0; } }
const AUTO = { off: 0 };
/** 그래픽 장치 없이 CPU 로만 그리는 브라우저인지 */
const CPU3D = (() => { const g = gl.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return /swiftshader|llvmpipe|software|basic render/i.test(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); })();
/** 화질 단계: 0 높음, 1 보통, 2 가벼움, 3 가장 가벼움, 4 아주 느린 컴퓨터(자동일 때만. 휴대폰과 태블릿은 3까지) */
function level(n) { const m = n > 3 || PHONE && n ? 1024 : n || PHONE ? 2048 : 4096; POST.msaa = n > 3 ? 0 : PHONE && n ? 2 : 4; slow = n; if (sun.shadow.mapSize.x != m) { sun.shadow.mapSize.set(m, m); sun.shadow.map?.dispose(); sun.shadow.map = null; } resize(); }
/** 설정에서 고른 화질. 자동이면 속도를 보며 내려감 */
function gfx() { AUTO.off = opt.gq || 0; level(opt.gq ? opt.gq - 1 : CPU3D ? 4 : PHONE ? 1 : 0); }
/** 장면이 바뀔 때 자동 화질을 다시 올려 봄. 첫 화면의 마당은 방 안보다 훨씬 무거워, 거기서 내려간 화질이 이야기 내내 남지 않게 함 */
function again_(first) { hold_ = 0; if (AUTO.off || CPU3D || slow < 2) return; level(first && slow < 4 ? 1 : slow - 1); acc = cnt = bad = 0; }
const snapshot = () => new Promise(r => { const q = snapWait; snapWait = u => { q?.(u); r(u); }; });
/** 높음을 직접 고른 때 말고는 그리는 점의 수에 1920x1080만큼 한도를 둠. 느려지면 이 크기는 지키고 효과부터 줄임(맨 아래 단계만 더 작게 그림) */
function resize() { const r = cv.parentElement.getBoundingClientRect(); gl.setPixelRatio(Math.min(devicePixelRatio, [2, 1.5, 1.2, 1, .55][slow], Math.sqrt((slow || !AUTO.off ? 2.1e6 : 1e9) / (r.width * r.height || 1)))); gl.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; }
addEventListener('resize', resize);
const project = (x, y, z) => { vC.set(x, y, z).project(cam); return [(vC.x + 1) / 2, (1 - vC.y) / 2, vC.z < 1]; };
